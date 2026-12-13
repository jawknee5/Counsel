import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "campaigns-check-"));
try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "lib/campaigns.ts", "lib/custom.ts", "lib/customBeats.ts", "lib/scenarios.ts", "lib/states.ts", "lib/game/story.ts", "lib/game/buildings.ts",
    "--outDir", out, "--rootDir", "lib", "--module", "commonjs", "--moduleResolution", "node", "--target", "es2022", "--skipLibCheck",
  ], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { buildCampaignPack, getCampaign } = require(path.join(out, "campaigns.js"));
  const fernley = buildCampaignPack("fernley");
  const garcia = buildCampaignPack("garcia-perla");
  assert.equal(fernley.campaignId, "fernley");
  assert.equal(fernley.client.name, "Johnathan Raias Rodriquez");
  assert.equal(fernley.category, "assault");
  assert.match(fernley.sourceMaterial, /Mallory Leon Simon/);
  assert.match(fernley.sourceMaterial, /Marshal Simon/);
  assert.match(fernley.sourceMaterial, /body-worn-camera footage/);
  assert.ok(fernley.beats.some((beat) => beat.scene.includes("redacted complaint")));
  assert.ok(fernley.sourceMaterial.includes("STAGE FACTS"));
  assert.ok(fernley.sourceMaterial.includes("[discovery] The missing recording"));
  assert.ok(fernley.sourceMaterial.includes("[investigation] The December message"));
  assert.doesNotMatch(fernley.sourceMaterial, /undefined|STORY ARC/);

  assert.equal(garcia.campaignId, "garcia-perla");
  assert.equal(garcia.category, "drug");
  assert.match(garcia.sourceMaterial, /Gilroy Hot Springs Road/);
  assert.match(garcia.sourceMaterial, /waterway/);
  assert.match(garcia.sourceMaterial, /property accounting/);
  assert.ok(garcia.sourceMaterial.includes("STAGE FACTS"));
  assert.ok(garcia.sourceMaterial.includes("[assessment] The creekside recovery"));
  assert.ok(garcia.sourceMaterial.includes("[investigation] Where did the property go?"));
  assert.doesNotMatch(garcia.sourceMaterial, /undefined|STORY ARC/);
  assert.doesNotMatch(garcia.sourceMaterial, /Mallory Leon Simon|Marshal Simon/);
  assert.notEqual(fernley.beats[0].scene, garcia.beats[0].scene);
  assert.equal(fernley.beats.length, 9);
  assert.equal(garcia.beats.length, 9);
  assert.equal(getCampaign("fernley").id, "fernley");
  const fs = await import("node:fs/promises");
  const intake = await fs.readFile("components/Intake.tsx", "utf8");
  const counsel = await fs.readFile("components/Counsel.tsx", "utf8");
  assert.match(counsel, /Source-based campaigns/);
  assert.match(counsel, /CAMPAIGNS\.map\(\(campaign\)/);
  assert.match(counsel, /onStartCampaign=\{startCampaign\}/);
  assert.match(counsel, /function startCampaign\(campaignId: CampaignId\)/);
  assert.match(intake, /Start this campaign/);
  assert.equal((intake.match(/stateId: campaignId \?/g) ?? []).length, 1);
  assert.match(intake, /campaignId === "fernley" \? "nv" : "ca"/);
  assert.match(intake, /setCampaignId\(null\)/);
  console.log("Campaign checks passed: two distinct source-grounded nine-stage campaigns with separate facts, characters, legal contexts, and intake selection.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
