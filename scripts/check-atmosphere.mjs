import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "atmosphere-check-"));
try {
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "lib/game/atmosphere.ts", "lib/game/buildings.ts", "--outDir", out, "--rootDir", "lib/game", "--module", "commonjs", "--target", "es2022", "--skipLibCheck"], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { milestoneFromProgress, suspenseCue, createAmbientSound } = require(path.join(out, "atmosphere.js"));
  assert.equal(milestoneFromProgress([], false), "intake");
  assert.equal(milestoneFromProgress(["discovery"], false), "discovery");
  assert.equal(milestoneFromProgress(["investigation"], false), "investigation");
  assert.equal(milestoneFromProgress(["trial"], false), "trial");
  assert.equal(milestoneFromProgress(["trial"], true), "verdict");
  const cues = ["intake", "discovery", "investigation", "trial", "verdict", "clue", "police-arrival", "motel-arrival"].map(suspenseCue);
  assert.equal(new Set(cues.map((cue) => cue.id)).size, cues.length);
  assert.ok(cues.every((cue) => cue.text.length > 20 && cue.tones.length === 2));
  assert.equal(createAmbientSound(), null, "Audio must initialize only in a browser environment");

  const world = await import("node:fs/promises").then((fs) => fs.readFile("lib/game/world.ts", "utf8"));
  assert.match(world, /audio\?\.setLocation\(loc\)/);
  assert.match(world, /audio\?\.start\(\)/);
  assert.match(world, /playClueCue\(\)/);
  assert.match(world, /previousLocation !== loc/);
  console.log("Atmosphere checks passed: distinct milestone cues, browser-safe audio, and room-aware ambience.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
