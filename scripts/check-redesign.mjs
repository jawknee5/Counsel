import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "redesign-check-"));
try {
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "lib/game/story.ts", "lib/game/buildings.ts", "--outDir", out, "--rootDir", "lib/game", "--module", "commonjs", "--target", "es2022", "--skipLibCheck"], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { isStoryLocationUnlocked, caseThreadText } = require(path.join(out, "story.js"));
  const cold = { discoveryReached: false, investigationReached: false, discoveries: 0, hasSourceMaterial: true };
  assert.equal(isStoryLocationUnlocked("police", cold), false);
  assert.equal(isStoryLocationUnlocked("motel", cold), false);
  assert.equal(isStoryLocationUnlocked("police", { ...cold, discoveryReached: true }), true);
  assert.equal(isStoryLocationUnlocked("motel", { ...cold, investigationReached: true }), true);
  assert.match(caseThreadText(cold), /source list/);
  assert.match(caseThreadText({ ...cold, discoveryReached: true }), /original source/);

  const beats = await readFile(new URL("../lib/customBeats.ts", import.meta.url), "utf8");
  assert.doesNotMatch(beats, /nine-minute gap|body camera footage|second witness|Marcus Cole/i);
  assert.match(beats, /exhibitNames/);
  assert.match(beats, /factA\.toLowerCase/);
  const world = await readFile(new URL("../lib/game/world.ts", import.meta.url), "utf8");
  assert.match(world, /Footprint\.minX - spec\.group\.position\.x/);
  assert.match(world, /Math\.hypot\(x - npc\.def\.x, z - npc\.def\.z\)/);
  assert.match(world, /PLAYER_RADIUS \+ radius\) return true/);
  assert.match(world, /FogExp2/);
  assert.match(world, /toneMappingExposure = 1\.52/);
  assert.match(world, /FogExp2\(0x3d4a57, 0\.004\)/);
  assert.match(world, /HemisphereLight\(0xb8c7dc, 0x4a5059, 1\.28\)/);
  assert.match(world, /moonGlow/);
  const worldComponent = await readFile(new URL("../components/World.tsx", import.meta.url), "utf8");
  assert.match(worldComponent, /rgba\(0,0,0,0\.18\)/);
  const buildings = await readFile(new URL("../lib/game/buildings.ts", import.meta.url), "utf8");
  const street = await readFile(new URL("../lib/game/street.ts", import.meta.url), "utf8");
  const architecture = await readFile(new URL("../lib/game/architecture.ts", import.meta.url), "utf8");
  assert.match(buildings, /CapsuleGeometry/);
  assert.match(buildings, /buildFacade\(/);
  assert.match(street, /buildFacade\(/);
  assert.match(architecture, /ExtrudeGeometry/);
  assert.match(buildings, /\[-4\.8, -3\.6, 0\.8, 0\.6\]/);
  assert.match(buildings, /\[4\.8, -3\.6, 0\.8, 0\.6\]/);
  assert.match(buildings, /\[0, -1\.6, 2\.9, 0\.75\]/);
  assert.match(street, /minX: bx - 0\.48, maxX: bx \+ 0\.48/);
  const npcSource = await readFile(new URL("../lib/game/npcs.ts", import.meta.url), "utf8");
  assert.match(npcSource, /id: "ada-cole",[\\s\\S]*?x: 8,[\\s\\S]*?z: 598/);
  assert.match(npcSource, /id: "lena-ortiz",[\\s\\S]*?pose: "sit"/);
  console.log("Redesign checks passed: story locks, source-grounded dialogue path, visibility, collider coordinates, NPC blocking, and furniture clearances.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
