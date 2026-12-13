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
  assert.match(scenes[0].practiceNote, /Atmosphere is not evidence/);
  assert.ok(scenes.flatMap((scene) => scene.narration).some((line) => /dramatic staging|fictional staging|The town is dramatic staging/i.test(line)));
  assert.equal(nextSceneIndex(0, 1, scenes.length), 0);
  assert.equal(nextSceneIndex(1, -1, scenes.length), 0);
  assert.equal(nextSceneIndex(0, -1, scenes.length), 0);
  const fs = await import("node:fs/promises");
  const component = await fs.readFile("components/CaseCutscene.tsx", "utf8");
  assert.match(component, /onContinue/);
  assert.match(component, /onPrevious/);
  assert.match(component, /index \+ 1 >= count \? "Finish" : "Continue"/);
  const worldComponent = await fs.readFile("components/World.tsx", "utf8");
  const cutscenes = await fs.readFile("lib/game/cutscenes.ts", "utf8");
  assert.match(worldComponent, /count=\{cutsceneScenes\.length\}/);
  assert.match(worldComponent, /if \(cutsceneReturn === "debrief"\) onFinish\(\)/);
  assert.match(worldComponent, /closingIndex >= 0 \? closingIndex : Math\.max\(0, outro\.length - 1\)/);
  assert.match(worldComponent, /const scenes = availableCaseScenes\(run\)/);
  assert.match(cutscenes, /campaignId === "fernley"[\s\S]*?campaignId === "garcia-perla"/);
  assert.match(cutscenes, /This is fictional staging, not new evidence/);
  assert.match(cutscenes, /No new witness, event, or recording is introduced here/);
  assert.doesNotMatch(component, /setTimeout|setInterval/);
  console.log("Cutscene checks passed: source-grounded scenes, explicit manual navigation, and no timed auto-advance.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
