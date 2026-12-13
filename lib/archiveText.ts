import { inflateRawSync } from "node:zlib";

interface ZipEntry {
  name: string;
  data: Buffer;
}

function zipEntries(buffer: Buffer): ZipEntry[] {
  const min = Math.max(0, buffer.length - 65557);
  let end = -1;
  for (let i = buffer.length - 22; i >= min; i -= 1) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("Invalid or unsupported ZIP-based document.");
  const count = buffer.readUInt16LE(end + 10);
  let cursor = buffer.readUInt32LE(end + 16);
  const entries: ZipEntry[] = [];
  let expandedTotal = 0;
  for (let i = 0; i < count; i += 1) {
    if (buffer.readUInt32LE(cursor) !== 0x02014b50) throw new Error("Corrupt ZIP directory.");
    const method = buffer.readUInt16LE(cursor + 10);
    const compressedSize = buffer.readUInt32LE(cursor + 20);
    const nameLength = buffer.readUInt16LE(cursor + 28);
    const extraLength = buffer.readUInt16LE(cursor + 30);
    const commentLength = buffer.readUInt16LE(cursor + 32);
    const localOffset = buffer.readUInt32LE(cursor + 42);
    const name = buffer.toString("utf8", cursor + 46, cursor + 46 + nameLength);
    cursor += 46 + nameLength + extraLength + commentLength;
    if (buffer.readUInt32LE(localOffset) !== 0x04034b50) continue;
    const localNameLength = buffer.readUInt16LE(localOffset + 26);
    const localExtraLength = buffer.readUInt16LE(localOffset + 28);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = buffer.subarray(start, start + compressedSize);
    const remainingLimit = 50 * 1024 * 1024 - expandedTotal;
    const data = method === 0
      ? compressed
      : method === 8
        ? inflateRawSync(compressed, { maxOutputLength: remainingLimit })
        : null;
    if (data) {
      expandedTotal += data.length;
      if (expandedTotal > 50 * 1024 * 1024) throw new Error("Expanded archive contents exceed the 50 MB safety limit.");
      entries.push({ name, data });
    }
  }
  return entries;
}

function xmlText(xml: string): string {
  return xml
    .replace(/<w:tab\b[^>]*\/>|<a:tab\b[^>]*\/>/g, "\t")
    .replace(/<\/(?:w:p|a:p|text:p|table:table-row|row)\s*>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function attr(tag: string, name: string): string | undefined {
  const match = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match?.[1];
}

function extractSpreadsheet(entries: ZipEntry[]): string {
  const sharedXml = entries.find((entry) => entry.name === "xl/sharedStrings.xml")?.data.toString("utf8") ?? "";
  const shared = Array.from(sharedXml.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g), (match) => xmlText(match[1]));
  const sheets = entries.filter((entry) => /^xl\/worksheets\/sheet\d+\.xml$/.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return sheets.map((sheet) => {
    const xml = sheet.data.toString("utf8");
    return Array.from(xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g), (row) =>
      Array.from(row[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/g), (match) => {
        const type = attr(match[1], "t");
        const value = match[2].match(/<v>([\s\S]*?)<\/v>/)?.[1] ?? "";
        const inline = match[2].match(/<is>([\s\S]*?)<\/is>/)?.[1];
        if (type === "s") return shared[Number(value)] ?? "";
        if (inline) return xmlText(inline);
        return xmlText(value);
      }).join("\t"),
    ).filter((row) => row.trim()).join("\n");
  }).filter(Boolean).join("\n");
}

export function extractZipDocument(name: string, buffer: Buffer): string {
  const entries = zipEntries(buffer);
  const lower = name.toLowerCase();
  if (/\.(docx|odt)$/.test(lower)) {
    const content = entries.find((entry) => entry.name === (lower.endsWith(".docx") ? "word/document.xml" : "content.xml"));
    if (!content) throw new Error("Document text XML was not found in the archive.");
    return xmlText(content.data.toString("utf8"));
  }
  if (/\.(pptx|odp)$/.test(lower)) {
    const files = entries.filter((entry) => /^(ppt\/slides\/slide\d+\.xml|content\.xml)$/.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    return files.map((entry) => xmlText(entry.data.toString("utf8"))).filter(Boolean).join("\n");
  }
  if (/\.(xlsx|ods)$/.test(lower)) {
    if (lower.endsWith(".xlsx")) return extractSpreadsheet(entries);
    const content = entries.find((entry) => entry.name === "content.xml");
    if (!content) throw new Error("Spreadsheet content XML was not found in the archive.");
    return xmlText(content.data.toString("utf8"));
  }
  if (/\.epub$/.test(lower)) {
    return entries.filter((entry) => /\.(xhtml|html|htm)$/i.test(entry.name))
      .map((entry) => xmlText(entry.data.toString("utf8"))).filter(Boolean).join("\n");
  }
  if (/\.zip$/.test(lower)) {
    const readable = entries.filter((entry) => /\.(txt|md|csv|tsv|json|xml|html?|rtf)$/i.test(entry.name));
    if (!readable.length) throw new Error("Archive contains no supported text documents.");
    return readable.map((entry) => `\n--- ${entry.name} ---\n${xmlText(entry.data.toString("utf8"))}`).join("\n");
  }
  throw new Error("Unsupported archive-based document format.");
}
