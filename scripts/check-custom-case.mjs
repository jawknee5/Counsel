import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "custom-case-check-"));
try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "lib/scenarios.ts",
    "lib/custom.ts",
    "lib/states.ts",
    "--outDir", out,
    "--rootDir", "lib",
    "--module", "commonjs",
    "--moduleResolution", "node",
    "--target", "es2022",
    "--skipLibCheck",
  ], { stdio: "inherit" });

  const require = createRequire(import.meta.url);
  const { buildCustomPack } = require(path.join(out, "custom.js"));
  const { getState } = require(path.join(out, "states.js"));
  const pack = buildCustomPack({
    files: [{
      name: "receipt.png",
      type: "image/png",
      kind: "image",
      size: 25731,
      text: "Receipt confirms Jordan Ellis was at market at 8:15 PM. The theft allegation concerns a blue bicycle.",
    }],
    category: "assault",
    clientName: "Jordan Ellis",
    notes: "",
    state: getState("nv"),
  });

  assert.equal(pack.category, "theft", "OCR text should select the matching case category");
  assert.ok(pack.facts.some((fact) => fact.includes("blue bicycle")));
  assert.ok(pack.evidence[0].detail.includes("Text recognized in photo"));
  assert.ok(pack.evidence.length === 1, "All uploaded files should be retained as exhibits");
  const playerText = [pack.title, ...pack.facts, ...pack.beats.flatMap((beat) => [beat.scene, ...beat.choices.map((choice) => choice.outcome)])].join(" ").toLowerCase();
  assert.ok(!playerText.includes("marcus"));
  assert.ok(!playerText.includes("nine-minute gap"));
  assert.ok(!playerText.includes("assault and battery"));
  console.log("Custom-case check passed: OCR facts select theft, populate scenario text, and avoid stock-case fallback.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
