// Flags jury wording that survives the bench-trial rewrite in any case pack.
// Run with: npm run check:bench
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

// Text that may keep the word, with the reason. Everything else must be clean.
const ALLOWED = [
  // The legal name for the instructions the court reads before it decides.
  "Jury instructions are the law the court applies",
];

const JURY = /\bjur(y|or|ors|ies)\b/i;

const out = mkdtempSync(path.join(tmpdir(), "bench-check-"));
let failures = 0;

try {
  execFileSync(
    process.execPath,
    [
      "node_modules/typescript/bin/tsc",
      "lib/scenarios.ts",
      "lib/bench.ts",
      "lib/custom.ts",
      "lib/states.ts",
      "lib/proSeCourt.ts",
      "--outDir",
      out,
      "--rootDir",
      "lib",
      "--module",
      "commonjs",
      "--moduleResolution",
      "node",
      "--target",
      "es2022",
      "--skipLibCheck",
    ],
    { stdio: "inherit" },
  );

  const require = createRequire(import.meta.url);
  const { ALL_PACKS } = require(path.join(out, "scenarios.js"));
  const { benchBeat } = require(path.join(out, "bench.js"));
  const { buildCustomPack } = require(path.join(out, "custom.js"));
  const { getState } = require(path.join(out, "states.js"));
  const { STAGES } = require(path.join(out, "types.js"));
  const { proSeBeat } = require(path.join(out, "proSeCourt.js"));

  // A pack built from uploaded files, so custom case text is checked too.
  const customPack = buildCustomPack({
    files: [
      {
        name: "case-memo.txt",
        type: "text/plain",
        kind: "document",
        size: 220,
        text:
          "Police report and defense memo. The charge is assault and battery. The officer wore a body camera at the scene and the client says the contact was an accident. The witness gave a statement to the deputy.",
      },
    ],
    category: "assault",
    clientName: "Test Client",
    notes: "",
    state: getState("nv"),
  });

  const packs = [...ALL_PACKS, customPack];

  /** Every player-visible line in a pack, with a label for the report. */
  const lines = (pack) => {
    const found = [
      ["title", pack.title],
      ["tagline", pack.tagline],
      ["arrestSummary", pack.arrestSummary],
      ["proSec.arrestSummary", pack.proSe?.arrestSummary],
      ["first fact", pack.facts[0]],
      ...pack.facts.map((fact, i) => [`fact ${i + 1}`, fact]),
      ...(pack.proSeFacts ?? []).map((fact, i) => [`pro se fact ${i + 1}`, fact]),
      ...pack.evidence.map((item) => [`evidence ${item.id}`, item.detail]),
      ...pack.evidence.map((item) => [`evidence ${item.id} pro se`, item.proSeDetail]),
      ["prosecutionOffer", pack.prosecutionOffer],
      ["defenseTheory", pack.defenseTheory],
      ["exposure", pack.exposure],
      ["proSec.exposure", pack.proSe?.exposure],
      ...pack.beats.map((beat) => [`${beat.stage} scene`, beat.scene]),
      ...pack.beats.map((beat) => [`${beat.stage} question`, beat.question]),
      ...pack.beats.flatMap((beat) =>
        beat.choices.flatMap((choice) => [
          [`${beat.stage} ${choice.id} label`, choice.label],
          [`${beat.stage} ${choice.id} detail`, choice.detail],
          [`${beat.stage} ${choice.id} outcome`, choice.outcome],
          [`${beat.stage} ${choice.id} lesson`, choice.lesson],
        ]),
      ),
    ];
    return found.filter(([, text]) => typeof text === "string" && text.length > 0);
  };

  /** Report one line if it still mentions a jury. */
  const check = (packId, label, text) => {
    if (typeof text !== "string" || text.length === 0) return;
    if (!JURY.test(text)) return;
    if (ALLOWED.some((allowed) => text.includes(allowed))) return;
    failures += 1;
    console.error(`FAIL ${packId} · ${label}\n  ${text}`);
  };

  for (const pack of packs) {
    const rewritten = {
      ...pack,
      beats: pack.beats.map(benchBeat),
    };
    for (const [label, text] of lines(rewritten)) check(pack.id, label, text);

    // Self-represented courtroom text, rebuilt for a bench trial.
    for (const stage of STAGES) {
      const beat = proSeBeat(stage.id, pack, true);
      check(pack.id, `pro se ${stage.id} scene`, beat.scene);
      check(pack.id, `pro se ${stage.id} question`, beat.question);
      for (const choice of beat.choices) {
        check(pack.id, `pro se ${stage.id} ${choice.id} label`, choice.label);
        check(pack.id, `pro se ${stage.id} ${choice.id} detail`, choice.detail);
        check(pack.id, `pro se ${stage.id} ${choice.id} outcome`, choice.outcome);
        check(pack.id, `pro se ${stage.id} ${choice.id} lesson`, choice.lesson);
      }
    }
  }

  console.log(
    failures === 0
      ? `Bench-trial check passed: ${packs.length} packs, lawyer and self-represented text, have no jury wording left.`
      : `Bench-trial check failed: ${failures} line(s) still mention a jury.`,
  );
} finally {
  rmSync(out, { recursive: true, force: true });
}

process.exit(failures === 0 ? 0 : 1);
