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
  const repliesByNpc = new Map();
  const forbiddenLabels = /\b(?:campaign|simulation|Fernley File|The Creekside Property Trail|Garcia.?Perla)\b/i;

  for (const npc of NPCS) {
    assert.ok(guideIds.includes(npc.id), `Missing role-specific guide for ${npc.id}`);
    for (const proSe of [false, true]) {
      for (const mode of ["jury", "bench"]) {
        const topics = buildCustomNpcTopics(npc, { ...context, mode }, proSe);
        assert.equal(topics.length, 3, `${npc.id} should have three dialogue topics`);
        const npcReplies = repliesByNpc.get(npc.id) ?? new Set();
        for (const topic of topics) {
          assert.ok(topic.label.length > 10, `${npc.id}/${topic.id} has an empty question`);
          assert.ok(topic.reply.length > 100 && topic.reply !== "The character considers the case file.", `${npc.id}/${topic.id} should give a substantive role-specific response`);
          assert.ok(topic.reply.length > 100, `${npc.id}/${topic.id} has a short generic answer`);
          const sourceAnchored = context.facts.some((fact) => topic.reply.includes(fact)) || /uploads do not establish|record does not provide another readable|no additional readable case detail/i.test(topic.reply);
          assert.ok(sourceAnchored, `${npc.id}/${topic.id} must use a source fact or identify absent source detail`);
          assert.ok(!topic.reply.includes("The character considers the case file"));
          assert.doesNotMatch(topic.reply, forbiddenLabels, `${npc.id} must not expose campaign/game labels`);
          npcReplies.add(topic.reply);
          if (proSe) assert.doesNotMatch(topic.proSeReply ?? "", forbiddenLabels, `${npc.id} self-represented reply must not expose campaign/game labels`);
          questionSet.add(topic.label);
          replySet.add(topic.reply);
          if (context.campaignId === "fernley") fernleyReplies.add(topic.reply);
          if (/\b(?:prepare|create|write|record|build|request|preserve|compare|verify|check)\b/i.test(topic.reply)) artifacts.add(topic.reply);
        }
        repliesByNpc.set(npc.id, npcReplies);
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
  const officer = NPCS.find((npc) => npc.id === "officer-marsh");
  const stageFactIndex = { intake: 0, discovery: 3, investigation: 4, trial: 7, verdict: 8 };
  for (const [stage, factIndex] of Object.entries(stageFactIndex)) {
    const staged = buildCustomNpcTopics(officer, { ...context, stage });
    assert.ok(staged[0].reply.includes(context.facts[factIndex]), `Officer opening should use the ${stage} fact`);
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
    assert.doesNotMatch(intro, forbiddenLabels, `${npc.id} intro must not expose campaign/game labels`);
    const topics = buildCustomNpcTopics(npc, garciaContext);
    for (const topic of topics) {
      assert.doesNotMatch(topic.reply, forbiddenLabels, `${npc.id}/${topic.id} must not expose campaign/game labels`);
      assert.ok(topic.reply.includes(garciaContext.facts[0]) || topic.reply.includes(garciaContext.facts[1]) || topic.reply.includes(garciaContext.facts[2]) || /file has no later stage fact/i.test(topic.reply), `${npc.id}/${topic.id} should use active-case material or disclose the missing stage source`);
    }
  }
  assert.equal(guideIds.length, NPCS.length, "Every NPC needs exactly one tailored guide");
  assert.ok(questionSet.size >= NPCS.length * 3, "NPC questions should not be shared generic prompts");
  assert.ok(replySet.size >= NPCS.length * 3, "NPC fallback replies should be distinct");
  for (const npc of NPCS) assert.ok((repliesByNpc.get(npc.id)?.size ?? 0) >= 3, `${npc.id} needs distinct role-specific responses`);
  assert.ok(artifacts.size >= NPCS.length, "NPC replies should contribute concrete dossier/case-file work");
  console.log(`NPC guide checks passed for ${NPCS.length} NPCs, both roles, both trial types, and dossier actions.`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
