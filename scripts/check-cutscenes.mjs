import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "cutscene-check-"));
try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "lib/game/cutscenes.ts", "lib/engine.ts", "lib/bench.ts", "lib/scenarios.ts", "lib/states.ts",
    "--outDir", out, "--rootDir", "lib/game/..", "--module", "commonjs",
    "--moduleResolution", "node", "--target", "es2022", "--skipLibCheck",
  ], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { availableCaseScenes, nextSceneIndex } = require(path.join(out, "game/cutscenes.js"));
  const { createRun } = require(path.join(out, "engine.js"));
  const { getState } = require(path.join(out, "states.js"));
  const pack = {
    id: "custom-nv-theft-fixture", category: "theft", matterType: "Theft", title: "State v. Ellis",
    tagline: "Custom evidence file", keywords: ["theft"],
    client: { name: "Jordan Ellis", age: 0, occupation: "Client", background: "", goal: "" },
    arrestSummary: "Receipt identifies a market visit.",
    facts: ["Receipt places Jordan Ellis at the market at 8:15 PM.", "The allegation concerns a blue bicycle."],
    evidence: [{ id: "receipt", label: "market-receipt.txt", detail: "Receipt time 8:15 PM.", side: "neutral" }],
    sourceMaterial: "Receipt places Jordan Ellis at the market at 8:15 PM. The allegation concerns a blue bicycle.",
    prosecutor: "District Attorney", prosecutionOffer: "No written offer", defenseTheory: "Compare source records.", exposure: "Verify statute.",
    beats: [],
  };
  const run = createRun({ studentName: "", stateId: "nv", mode: "custom", requestedCharge: "", category: "theft", packId: "", trial: "jury" }, "specific", pack);
  const scenes = availableCaseScenes(run);
  assert.ok(scenes.length >= 1);
  assert.ok(scenes[0].narration.some((line) => line.includes("Receipt places Jordan Ellis")));
  assert.ok(scenes.flatMap((scene) => scene.narration).some((line) => /not additional evidence|not case evidence/i.test(line)));
  assert.equal(nextSceneIndex(0, 1, scenes.length), 0);
  assert.equal(nextSceneIndex(1, -1, scenes.length), 0);
  assert.equal(nextSceneIndex(0, -1, scenes.length), 0);
  const component = await (await import("node:fs/promises")).readFile("components/CaseCutscene.tsx", "utf8");
  assert.match(component, /onContinue/);
  assert.match(component, /onPrevious/);
  assert.doesNotMatch(component, /setTimeout|setInterval/);
  console.log("Cutscene checks passed: source-grounded scenes, explicit manual navigation, and no timed auto-advance.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
