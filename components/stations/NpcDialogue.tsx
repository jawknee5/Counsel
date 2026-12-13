"use client";

import { useState } from "react";
import type { NpcDef } from "@/lib/game/npcs";
import { LOCATION_LABEL } from "@/lib/game/buildings";
import { fillTokens } from "@/lib/game/npcs";
import { FINDINGS, TOPIC_FINDINGS } from "@/lib/game/findings";
import { courtLabel, type Run } from "@/lib/engine";
import { CATEGORY_META } from "@/lib/types";
import { Panel, Rule } from "../ui";

import { buildCustomNpcIntro, buildCustomNpcTopics, npcGuideIds } from "./customNpcDialogue";

export default function NpcDialogue({
  npc,
  run,
  found,
  onFind,
  onClose,
}: {
  npc: NpcDef;
  run: Run;
  /** Findings already in the case file. */
  found: string[];
  onFind: (id: string) => void;
  onClose: () => void;
}) {
  const [topicId, setTopicId] = useState<string | null>(null);
  const [justFound, setJustFound] = useState<string | null>(null);
  const proSe = Boolean(run.config.proSe);
  const customCase = run.pack.id.startsWith("custom-");
  const campaignCase = Boolean(run.pack.campaignId);
  const tailoredCase = customCase || campaignCase;
  const hasCustomGuide = npcGuideIds().includes(npc.id);
  const dialogueContext = {
    facts: run.pack.facts,
    evidence: run.pack.evidence.map(({ label, detail }) => ({ label, detail })),
    matterType: run.pack.matterType ?? CATEGORY_META[run.pack.category].label,
    title: run.pack.title,
    defenseTheory: run.pack.defenseTheory,
    mode: run.config.trial === "bench" ? "bench" as const : "jury" as const,
    proSe,
    jurisdiction: run.state.name,
    stage: run.beats[run.index]?.stage,
    campaignId: run.pack.campaignId,
  };
  const topics = tailoredCase && hasCustomGuide
    ? buildCustomNpcTopics(npc, dialogueContext, proSe)
    : npc.topics;
  const intro = tailoredCase && hasCustomGuide
    ? buildCustomNpcIntro(npc, dialogueContext, proSe)
    : proSe ? (npc.proSeIntro ?? npc.intro) : npc.intro;
  const displayName = tailoredCase && npc.id === "ada-cole" ? "Assigned Prosecutor" : npc.name;
  const values = {
    client: run.pack.client.name,
    charge: run.pack.matterType ?? CATEGORY_META[run.pack.category].label,
    state: run.state.name,
    court: courtLabel(run),
    arraign: run.state.arraignment,
    discovery: run.state.discovery.summary,
    prosecutor: run.state.prosecutor,
  };
  const topic = topics.find((item) => item.id === topicId) ?? null;
  const findingId = !tailoredCase && topicId ? TOPIC_FINDINGS[`${npc.id}:${topicId}`] : undefined;
  const finding = findingId ? FINDINGS[findingId] : undefined;

  function ask(itemId: string) {
    setTopicId(itemId);
    const id = tailoredCase ? undefined : TOPIC_FINDINGS[`${npc.id}:${itemId}`];
    if (id && !found.includes(id)) {
      setJustFound(id);
      onFind(id);
    } else {
      setJustFound(null);
    }
  }


  return (
    <div className="mx-auto w-full max-w-2xl">
      <Panel className="overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-line-soft bg-ink-2/60 p-5">
          <div>
            <Rule className="text-brass/80">{npc.role}</Rule>
            <h2 className="mt-1 font-serif text-2xl text-parchment">{displayName}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
          >
            End
          </button>
        </div>

        <div className="p-5">
          <p className="border-l-2 border-brass/50 pl-3 font-serif text-[15px] leading-relaxed text-parchment-dim">
            {fillTokens(intro, values)}
          </p>

          {!topic ? (
            <div className="mt-5">
              <Rule className="text-muted">What do you ask?</Rule>
              <div className="mt-2 space-y-2">
                {topics.map((item) => {
                  const id = TOPIC_FINDINGS[`${npc.id}:${item.id}`];
                  const inFile = Boolean(id && found.includes(id));
                  return (
                    <button
                      key={item.id}
                      onClick={() => ask(item.id)}
                      className="choice-btn flex w-full items-center justify-between gap-3 rounded-sm border border-line-soft px-3.5 py-3 text-left"
                    >
                      <span className="text-sm text-parchment">
                        {proSe ? (item.proSeLabel ?? item.label) : item.label}
                      </span>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.12em] ${
                          inFile ? "text-sage" : "text-muted"
                        }`}
                      >
                        {inFile ? "In file ✓" : "Ask"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="fade-rise mt-5">
              <div className="rounded-sm border border-line-soft bg-ink-2/60 p-4">
                <div className="rule-label text-[8px] text-sage">Reply</div>
                <p className="mt-1.5 text-sm leading-relaxed text-parchment-dim">
                  {fillTokens(
                    tailoredCase
                      ? topic.reply
                      : proSe
                        ? (topic.proSeReply ?? topic.reply)
                        : topic.reply,
                    values,
                  )}
                </p>
              </div>
              {finding && (
                <div className="mt-3 rounded-sm border border-brass/35 bg-brass/5 p-3">
                  <div className="rule-label text-[8px] text-brass">
                    {justFound === finding.id ? "Added to your case file" : "Already in your case file"}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-parchment-dim">
                    <span className="text-parchment">
                      {finding.kind === "evidence" ? "Evidence" : "Fact"}: {finding.title}.
                    </span>{" "}
                    {proSe ? (finding.proSeDetail ?? finding.detail) : finding.detail}
                  </p>
                </div>
              )}
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setTopicId(null)}
                  className="rounded-sm border border-line px-4 py-2 text-xs text-parchment-dim transition hover:border-brass/50 hover:text-parchment"
                >
                  Ask something else
                </button>
                <button
                  onClick={onClose}
                  className="rounded-sm bg-brass px-4 py-2 text-xs font-medium text-ink transition hover:bg-[#d8b25a]"
                >
                  End conversation
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-line-soft px-5 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            {npc.role} · {LOCATION_LABEL[npc.location]}
          </p>
        </div>
      </Panel>
    </div>
  );
}
