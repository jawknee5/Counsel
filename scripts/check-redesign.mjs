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
  assert.match(beats, /const campaignOpening = ctx\.campaignId === "fernley"/);
  assert.match(beats, /exhibitNames/);
  assert.match(beats, /factA\.toLowerCase/);
  const world = await readFile(new URL("../lib/game/world.ts", import.meta.url), "utf8");
  assert.match(world, /const footprint = \{[\s\S]*?npc\.def\.x - 0\.42[\s\S]*?built\.colliders\.push\(footprint\)/);
  assert.match(world, /Math\.hypot\(x - npc\.def\.x, z - npc\.def\.z\)/);
  assert.match(world, /PLAYER_RADIUS \+ radius\) return true/);
  assert.match(world, /FogExp2/);
  assert.match(world, /toneMappingExposure = 1\.52/);
  assert.match(world, /FogExp2\(0x3d4a57, 0\.004\)/);
  assert.match(world, /HemisphereLight\(0xb8c7dc, 0x4a5059, 1\.28\)/);
  assert.match(world, /moonGlow/);
  const worldComponent = await readFile(new URL("../components/World.tsx", import.meta.url), "utf8");
  assert.match(worldComponent, /rgba\(0,0,0,0\.18\)/);
  assert.match(worldComponent, /setCutsceneIndex\(closingIndex >= 0 \? closingIndex : Math\.max\(0, outro\.length - 1\)\)/);
  assert.match(worldComponent, /count=\{cutsceneScenes\.length\}/);
  assert.match(worldComponent, /if \(cutsceneReturn === "debrief"\) onFinish\(\)/);
  assert.match(worldComponent, /const scenes = availableCaseScenes\(run\)/);
  const cutscenes = await readFile(new URL("../lib/game/cutscenes.ts", import.meta.url), "utf8");
  assert.match(cutscenes, /id: "opening-night"/);
  assert.match(cutscenes, /id: "paper-trail"/);
  assert.match(cutscenes, /id: "closing-record"/);
  assert.match(cutscenes, /This is fictional staging, not new evidence/);
  assert.match(cutscenes, /The simulation's result is not a real court ruling/);
  assert.match(cutscenes, /campaignId === "fernley"/);
  assert.match(cutscenes, /campaignId === "garcia-perla"/);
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
  assert.match(npcSource, /id: "ada-cole",[\s\S]*?x: 8,[\s\S]*?z: 598/);
  assert.match(npcSource, /id: "lena-ortiz",[\s\S]*?x: 3\.4,[\s\S]*?z: 900\.4/);
  const npcLines = npcSource.split("\n");
  const npcPositions = [];
  let currentNpc = null;
  for (const line of npcLines) {
    const id = line.match(/id: "([a-z-]+)"/);
    if (id) currentNpc = { id: id[1] };
    const location = line.match(/location: "([a-z-]+)"/);
    if (location && currentNpc) currentNpc.location = location[1];
    const x = line.match(/x: (-?[\d.]+)/);
    if (x && currentNpc) currentNpc.x = Number(x[1]);
    if (/pose: "sit"/.test(line)) {
      if (currentNpc) currentNpc.pose = "sit";
      else if (npcPositions.length > 0) npcPositions[npcPositions.length - 1].pose = "sit";
    }
    const z = line.match(/z: (-?[\d.]+)/);
    if (z && currentNpc) {
      currentNpc.z = Number(z[1]);
      if (currentNpc.location && Number.isFinite(currentNpc.x)) npcPositions.push(currentNpc);
      currentNpc = null;
    }
  }
  const colliderAreas = {
    library: [[-307.2,-307.8,-296.9,-296.7],[-295.6,-301.6,-293.5,-299.5]],
    home: [[-5.6,-0.4,-3.0,-2.2],[-0.8,-1.0,2.0,1.2],[2.4,3.4,6.4,4.8]],
    court: [[-2.7,-3.6,2.7,-2.4],[-6.1,595.4,-3.9,596.6],[4.7,596.2,6.9,597.2]],
    diner: [[-6.0,896.0,-0.5,898.0],[-5.0,896.0,-3.6,898.0],[5.2,895.0,7.6,899.4]],
    market: [[-4.1,1194.1,-3.1,1199.1],[-0.5,1194.1,0.5,1199.1],[3.1,1194.1,4.1,1199.1]],
    police: [[-1.35,1497.8,1.35,1499.0],[-6.4,1495.6,-4.6,1496.4],[4.2,1495.6,6.2,1496.4]],
    motel: [[-5.2,1800.2,-3.6,1801.8],[3.6,1800.2,5.2,1801.8]],
  };
  for (const npc of npcPositions) {
    if (npc.pose === "sit") continue; // Seated NPC footprints intentionally sit within their matching seat colliders.
    for (const [minX, minZ, maxX, maxZ] of colliderAreas[npc.location] ?? []) {
      assert.ok(npc.x + 0.42 < minX || npc.x - 0.42 > maxX || npc.z + 0.42 < minZ || npc.z - 0.42 > maxZ, `${npc.id} intersects furniture in ${npc.location}`);
    }
  }
  assert.ok(npcPositions.length >= 15, "NPC blockers require locations and positions for all NPCs");
  assert.ok(npcPositions.filter((npc) => npc.pose === "sit").every((npc) => ["diner", "police", "motel"].includes(npc.location)), "Seated NPCs must use locations with intentional seats");
  assert.match(world, /const footprint = \{[\s\S]*?npc\.def\.x - 0\.42[\s\S]*?spec\.colliders\.push\(footprint\)/);
  console.log("Redesign checks passed: story locks, NPC grounding, cutscene flow, collider coverage, and furniture clearances.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
