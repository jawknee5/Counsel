import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const out = mkdtempSync(path.join(tmpdir(), "npc-guides-check-"));
try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "components/stations/customNpcDialogue.ts",
    "lib/game/npcs.ts",
    "lib/game/buildings.ts",
    "lib/types.ts",
    "--outDir", out,
    "--rootDir", ".",
    "--module", "commonjs",
    "--moduleResolution", "node",
    "--target", "es2022",
    "--skipLibCheck",
  ], { stdio: "inherit" });

  const require = createRequire(import.meta.url);
  const { NPCS } = require(path.join(out, "lib/game/npcs.js"));
  const { buildCustomNpcTopics, buildCustomNpcIntro, npcGuideIds } = require(path.join(out, "components/stations/customNpcDialogue.js"));
  const guideIds = npcGuideIds();
  const context = {
    facts: ["A redacted complaint is present; the full incident narrative is unavailable.", "The identity list names Mallory Leon Simon as complainant and Marshal Simon as her brother.", "The filed Nevada misdemeanor count and court dates require confirmation.", "The discovery file lists body-camera footage but does not include the complete recording.", "Authenticate the attributed messages and verify the protective-order terms.", "No verified written plea offer appears in the provided materials.", "The exhibit packet and redacted state materials need authentication.", "Compare testimony with admitted records and any produced recording.", "Use the written order for the actual outcome and any review date."],
    evidence: [{ label: "redacted-complaint.pdf", detail: "Filed misdemeanor complaint; exact count must be checked against the court copy." }],
    matterType: "Nevada misdemeanor domestic-violence allegation",
    title: "State of Nevada v. Rodriquez · The Fernley File",
    defenseTheory: "Compare allegations to original records and keep claims attributed.",
    mode: "jury",
    campaignId: "fernley",
    stage: "discovery",
  };
  const questionSet = new Set();
  const replySet = new Set();
  const fernleyReplies = new Set();
  const artifacts = new Set();

  for (const npc of NPCS) {
    assert.ok(guideIds.includes(npc.id), `Missing role-specific guide for ${npc.id}`);
    for (const proSe of [false, true]) {
      for (const mode of ["jury", "bench"]) {
        const topics = buildCustomNpcTopics(npc, { ...context, mode }, proSe);
        assert.equal(topics.length, 3, `${npc.id} should have three dialogue topics`);
        for (const topic of topics) {
          assert.ok(topic.label.length > 10, `${npc.id}/${topic.id} has an empty question`);
          assert.ok(topic.reply.length > 100 && topic.reply !== "The character considers the case file.", `${npc.id}/${topic.id} should give a substantive role-specific response`);
          assert.ok(topic.reply.length > 100, `${npc.id}/${topic.id} has a short generic answer`);
          const sourceAnchored = context.facts.some((fact) => topic.reply.includes(fact)) || /uploads do not establish|record does not provide another readable|no additional readable case detail/i.test(topic.reply);
          assert.ok(sourceAnchored, `${npc.id}/${topic.id} must use a source fact or identify absent source detail`);
          assert.ok(!topic.reply.includes("The character considers the case file"));
          assert.doesNotMatch(topic.reply, /campaign|Fernley File|Garcia.?Perla|simulation/i, `${npc.id} must not mention being in a game campaign`);
          questionSet.add(topic.label);
          replySet.add(topic.reply);
          if (context.campaignId === "fernley") fernleyReplies.add(topic.reply);
          if (topic.reply.includes("prepare ")) artifacts.add(topic.reply);
        }
        if (proSe) {
          for (const topic of topics) {
            assert.ok(topic.proSeReply?.length > 100, `${npc.id}/${topic.id} needs self-represented guidance`);
            assert.match(topic.proSeReply, /self-represented|your|you/i);
          }
        }
      }
    }
  }

  assert.ok(fernleyReplies.size >= NPCS.length * 3, "Campaign NPC replies should vary by role and question");
  for (const stage of ["intake", "discovery", "investigation", "trial", "verdict"]) {
    const staged = buildCustomNpcTopics(NPCS.find((npc) => npc.id === "officer-marsh"), { ...context, stage });
    assert.notEqual(staged[0].reply, buildCustomNpcTopics(NPCS.find((npc) => npc.id === "officer-marsh"), { ...context, stage: "intake" })[0].reply, `Officer reply should respond to the ${stage} phase`);
  }
  const garciaContext = {
    ...context,
    facts: ["The timeline describes a campsite warning before the later waterway recovery.", "The police report alleges consent and recovered property.", "The declaration disputes the itemized property accounting."],
    matterType: "California campsite search and property-chain case",
    title: "People v. Rodriquez · The Creekside Property Trail",
    campaignId: "garcia-perla",
    jurisdiction: "California",
    stage: "investigation",
  };
  for (const npc of NPCS) {
    if (!guideIds.includes(npc.id)) continue;
    const intro = buildCustomNpcIntro(npc, garciaContext);
    assert.doesNotMatch(intro, /campaign|Garcia.?Perla|simulation/i);
    const topics = buildCustomNpcTopics(npc, garciaContext);
    for (const topic of topics) assert.doesNotMatch(topic.reply, /campaign|Garcia.?Perla|simulation/i);
  }
  assert.equal(guideIds.length, NPCS.length, "Every NPC needs exactly one tailored guide");
  assert.ok(questionSet.size >= NPCS.length * 3, "NPC questions should not be shared generic prompts");
  assert.ok(replySet.size >= NPCS.length * 3, "NPC fallback replies should be distinct");
  assert.ok(artifacts.size >= NPCS.length, "NPC replies should contribute concrete dossier/case-file work");
  console.log(`NPC guide checks passed for ${NPCS.length} NPCs, both roles, both trial types, and dossier actions.`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
