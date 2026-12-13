import { NextResponse } from "next/server";
import { createWorker } from "tesseract.js";
import { extractZipDocument } from "@/lib/archiveText";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_FILES = 25;
const MAX_BYTES = 50 * 1024 * 1024;
const TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|log|xml|html?|rtf|srt|vtt|yaml|yml|ini|conf|properties|sql|js|jsx|ts|tsx|py|java|c|cpp|h|sh|bat)$/i;
const ZIP_DOC_EXT = /\.(docx|odt|pptx|odp|xlsx|xlsm|ods|epub|zip)$/i;
const LEGACY_PRESENTATION_EXT = /\.(ppt|pps|xls)$/i;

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

  const submitted = form
    .getAll("files")
    .filter((value): value is File => value instanceof File);
  const uploads = submitted.slice(0, MAX_FILES);

  const files = [];
  if (submitted.length > MAX_FILES) {
    for (const file of submitted.slice(MAX_FILES)) {
      files.push({ name: file.name || "upload", type: file.type, kind: "other", size: file.size, text: "", error: `Only the first ${MAX_FILES} files can be processed per upload.` });
    }
  }
  let ocrWorker: Awaited<ReturnType<typeof createWorker>> | undefined;

  try {
    for (const file of uploads) {
      const name = file.name || "upload";
      const type = file.type || "";
      const extension = name.split(".").pop()?.toLowerCase() ?? "";
      const isUnsupportedImage = extension === "heic" || extension === "heif" || type === "image/heic" || type === "image/heif";
      const isImage =
        !isUnsupportedImage && (type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp|tiff?)$/i.test(name));

      if (isUnsupportedImage) {
        files.push({ name, type, kind: "other", size: file.size, text: "", error: "HEIC/HEIF photos are unsupported. Convert them to JPEG or PNG before upload." });
        continue;
      }

      if (file.size > MAX_BYTES) {
        files.push({
          name,
          type,
          kind: "other",
          size: file.size,
          text: "",
          error: "File is larger than the 50 MB per-file limit.",
        });
        continue;
      }

      let text = "";
      let error: string | undefined;
      let kind: "document" | "image" | "other" = isImage ? "image" : "other";
      let pages: number | undefined;
      let ocrAttempted = false;

      try {
        const buffer = Buffer.from(await file.arrayBuffer());

        if (isImage) {
          ocrAttempted = true;
          ocrWorker ??= await createWorker("eng", undefined, {
            workerPath: "/app/node_modules/tesseract.js/src/worker-script/node/index.js",
            corePath: "/app/node_modules/tesseract.js-core",
            langPath: "https://tessdata.projectnaptha.com/4.0.0",
            gzip: true,
          });
          const result = await ocrWorker.recognize(buffer);
          text = result.data.text;
        } else if (ZIP_DOC_EXT.test(name)) {
          text = extractZipDocument(name, buffer);
          kind = "document";
        } else if (/\.doc$/i.test(name) || type === "application/msword") {
          throw new Error("Legacy .doc extraction is not supported. Convert to DOCX or PDF and upload the converted file.");
        } else if (LEGACY_PRESENTATION_EXT.test(name)) {
          throw new Error("Legacy binary Office formats are not supported. Convert to DOCX, PPTX, XLSX, or PDF and upload the converted file.");
        } else if (/\.pdf$/i.test(name) || type === "application/pdf") {
          const { extractText, getDocumentProxy } = await import("unpdf");
          const pdf = await getDocumentProxy(new Uint8Array(buffer));
          const parsed = await extractText(pdf, { mergePages: true });
          pages = pdf.numPages;
          text = Array.isArray(parsed.text) ? parsed.text.join("\n") : parsed.text;
          if (!text.trim()) {
            throw new Error("This PDF has no embedded text. Upload a text-enabled PDF or convert its scanned pages to PNG/JPEG images for OCR.");
          }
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
          const decoded = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
          text = stripMarkup(decoded, name);
          kind = "document";
        } else {
          throw new Error(`Unsupported file format (${type || "unknown type"}). Text could not be extracted.`);
        }
        if (!text.trim()) throw new Error("No readable text was extracted from this file.");
      } catch (caught) {
        console.error("extract failed", name, caught);
        text = "";
        error = caught instanceof Error ? caught.message : "Could not extract this file.";
      }

      files.push({
        name,
        type,
        kind,
        size: file.size,
        text: clean(text),
        ...(pages !== undefined ? { pages } : {}),
        ...(ocrAttempted ? { ocrAttempted: true } : {}),
        ...(error ? { error } : {}),
      });
    }

  } finally {
    if (ocrWorker) await ocrWorker.terminate();
  }
  return NextResponse.json({ files });
}
