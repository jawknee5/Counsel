import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { deflateRawSync } from "node:zlib";

const out = mkdtempSync(path.join(tmpdir(), "archive-text-check-"));
try {
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "lib/archiveText.ts", "--outDir", out, "--rootDir", "lib", "--module", "commonjs", "--target", "es2022", "--skipLibCheck", "--types", "node"], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { extractZipDocument } = require(path.join(out, "archiveText.js"));

  function zip(entries) {
    const locals = [];
    const centrals = [];
    let offset = 0;
    for (const [name, text] of entries) {
      const nameBytes = Buffer.from(name);
      const data = Buffer.from(text);
      const compressed = deflateRawSync(data);
      const local = Buffer.alloc(30 + nameBytes.length + compressed.length);
      local.writeUInt32LE(0x04034b50, 0);
      local.writeUInt16LE(20, 4);
      local.writeUInt16LE(8, 8);
      local.writeUInt32LE(compressed.length, 18);
      local.writeUInt32LE(data.length, 22);
      local.writeUInt16LE(nameBytes.length, 26);
      nameBytes.copy(local, 30);
      compressed.copy(local, 30 + nameBytes.length);
      locals.push(local);

      const central = Buffer.alloc(46 + nameBytes.length);
      central.writeUInt32LE(0x02014b50, 0);
      central.writeUInt16LE(20, 4);
      central.writeUInt16LE(20, 6);
      central.writeUInt16LE(8, 10);
      central.writeUInt32LE(compressed.length, 20);
      central.writeUInt32LE(data.length, 24);
      central.writeUInt16LE(nameBytes.length, 28);
      central.writeUInt32LE(offset, 42);
      nameBytes.copy(central, 46);
      centrals.push(central);
      offset += local.length;
    }
    const centralBytes = Buffer.concat(centrals);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50, 0);
    end.writeUInt16LE(entries.length, 8);
    end.writeUInt16LE(entries.length, 10);
    end.writeUInt32LE(centralBytes.length, 12);
    end.writeUInt32LE(offset, 16);
    return Buffer.concat([...locals, centralBytes, end]);
  }

  const cases = [
    ["case.docx", [["word/document.xml", "<w:document><w:p><w:r><w:t>Jordan receipt confirms market at 8:15 PM.</w:t></w:r></w:p></w:document>"]], /Jordan receipt confirms market/],
    ["evidence.pptx", [["ppt/slides/slide1.xml", "<a:p><a:r><a:t>Blue bicycle identified in exhibit.</a:t></a:r></a:p>"]], /Blue bicycle identified/],
    ["records.xlsx", [["xl/sharedStrings.xml", "<sst><si><t>Receipt confirms transaction.</t></si></sst>"], ["xl/worksheets/sheet1.xml", "<worksheet><sheetData><row r=\"1\"><c r=\"A1\" t=\"s\"><v>0</v></c><c r=\"B1\"><v>21.50</v></c></row></sheetData></worksheet>"]], /Receipt confirms transaction.*21.50/],
    ["case.epub", [["OPS/chapter.xhtml", "<html><body><p>Witness statement describes the market visit.</p></body></html>"]], /Witness statement describes/],
    ["attachments.zip", [["notes.txt", "Affidavit notes the bicycle was blue."]], /Affidavit notes/],
  ];
  for (const [name, files, expected] of cases) {
    assert.match(extractZipDocument(name, zip(files)), expected, `${name} should expose its document text`);
  }
  assert.throws(() => extractZipDocument("legacy.doc", Buffer.from("not a zip")), /Invalid or unsupported ZIP/);
  const extractRoute = await (await import("node:fs/promises")).readFile("app/api/extract/route.ts", "utf8");
  assert.match(extractRoute, /HEIC\/HEIF photos are unsupported/);
  assert.doesNotMatch(extractRoute, /jpe?g\|webp\|gif\|heic/);
  assert.match(extractRoute, /This PDF has no embedded text/);
  assert.match(extractRoute, /convert its scanned pages to PNG\/JPEG images for OCR/);
  assert.match(extractRoute, /const MAX_FILES = 25/);
  console.log("Archive-format extraction checks passed.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
