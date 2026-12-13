import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "branch-check-"));
try {
  execFileSync(process.execPath, ["node_modules/typescript/bin/tsc", "lib/game/story.ts", "lib/game/buildings.ts", "--outDir", out, "--rootDir", "lib/game", "--module", "commonjs", "--target", "es2022", "--skipLibCheck"], { stdio: "inherit" });
  const require = createRequire(import.meta.url);
  const { investigationBranches } = require(path.join(out, "story.js"));
  const base = { discoveryReached: true, investigationReached: true, discoveries: 0, hasSourceMaterial: true };
  assert.equal(investigationBranches({ ...base, discoveryIds: ["market-receipt"] })[0].id, "timeline");
  assert.equal(investigationBranches({ ...base, discoveryIds: ["market-video"] })[0].id, "identity");
  assert.equal(investigationBranches({ ...base, discoveryIds: ["bodycam-request"] })[0].id, "procedure");
  const none = investigationBranches({ ...base, discoveryIds: [] });
  assert.equal(none.length, 1, "No named clues should yield only a generic investigation plan");
  const all = investigationBranches({ ...base, discoveryIds: ["market-receipt", "booking-log", "bodycam-request"] });
  assert.equal(all.length, 3);
  assert.ok(all.every((branch) => branch.text.length > 40 && branch.artifact.length > 5));
  console.log("Investigation branch checks passed: timeline, identity, procedure, and multi-lead paths.");
} finally {
  rmSync(out, { recursive: true, force: true });
}
