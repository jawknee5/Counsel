import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_FILES = 12;
const MAX_BYTES = 50 * 1024 * 1024;
const TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|log|xml|html?|rtf|srt|vtt)$/i;

function clean(text: string): string {
  return text.replace(/\u0000/g, " ").replace(/\s+/g, " ").trim();
}

function stripMarkup(text: string, name: string): string {
  if (/\.(html?|xml)$/i.test(name)) {
    return text
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
  }
  if (/\.rtf$/i.test(name)) {
    return text.replace(/\\[a-z]+-?\d* ?/gi, " ").replace(/[{}]/g, " ");
  }
  return text;
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Could not read the upload." }, { status: 400 });
  }

  const uploads = form
    .getAll("files")
    .filter((value): value is File => value instanceof File)
    .slice(0, MAX_FILES);

  const files = [];

  for (const file of uploads) {
    const name = file.name || "upload";
    const type = file.type || "";
    const isImage =
      type.startsWith("image/") ||
      /\.(png|jpe?g|webp|gif|heic|bmp|tiff?)$/i.test(name);

    if (file.size > MAX_BYTES) {
      files.push({
        name,
        type,
        kind: "other",
        size: file.size,
        text: "",
        error: "File is larger than 50 MB.",
      });
      continue;
    }

    let text = "";
    let kind: "document" | "image" | "other" = isImage ? "image" : "other";

    try {
      const buffer = Buffer.from(await file.arrayBuffer());

      if (/\.pdf$/i.test(name) || type === "application/pdf") {
        const { extractText, getDocumentProxy } = await import("unpdf");
        const pdf = await getDocumentProxy(new Uint8Array(buffer));
        const parsed = await extractText(pdf, { mergePages: true });
        text = Array.isArray(parsed.text) ? parsed.text.join("\n") : parsed.text;
        kind = "document";
      } else if (
        /\.docx$/i.test(name) ||
        type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        const mammoth = await import("mammoth");
        text = (await mammoth.extractRawText({ buffer })).value;
        kind = "document";
      } else if (type.startsWith("text/") || TEXT_EXT.test(name)) {
        text = stripMarkup(buffer.toString("utf8"), name);
        kind = "document";
      }
    } catch (error) {
      console.error("extract failed", name, error);
      text = "";
    }

    files.push({
      name,
      type,
      kind,
      size: file.size,
      text: clean(text).slice(0, 20000),
    });
  }

  return NextResponse.json({ files });
}
