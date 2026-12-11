"use client";

import type { Choice } from "@/lib/types";
import { CATEGORY_META, STAGES, meterMeta, stageMeta } from "@/lib/types";
import { caseNumber, courtLabel, meterDelta, stageList, trialLabel, type Run } from "@/lib/engine";
import { lawForStage } from "@/lib/law";
import { proSeBeat } from "@/lib/proSeCourt";
import { findingChoices, findingsFromFlags } from "@/lib/game/findings";
import { DeltaChip, MeterGrid, Panel, Rule, SideDot } from "./ui";

export default function CaseRoom({
  run,
  chosen,
  onChoose,
  onNext,
  onExit,
  prepared,
}: {
  run: Run;
  chosen: Choice | null;
  onChoose: (choice: Choice) => void;
  onNext: () => void;
  onExit: () => void;
  prepared: { docs: number; signed: boolean };
}) {
  const baseBeat = run.beats[run.index];
  const stageId = baseBeat?.stage ?? "intake";
  const bench = run.config.trial === "bench";
  const beat = run.config.proSe ? proSeBeat(stageId, run.pack, bench) : baseBeat;
  const baseMeta = STAGES.find((stage) => stage.id === stageId);
  const meta = baseMeta ? stageMeta(baseMeta, Boolean(run.config.proSe)) : baseMeta;
  const stages = stageList(run).map((stage) => stageMeta(stage, Boolean(run.config.proSe)));
  const currentStageIndex = stages.findIndex((stage) => stage.id === stageId);
  const law = lawForStage(run.state, run.pack.category, stageId);
  const proSe = Boolean(run.config.proSe);
  const facts =
    proSe && run.pack.proSeFacts?.length === run.pack.facts.length
      ? run.pack.proSeFacts
      : run.pack.facts;
  const exposure = proSe ? (run.pack.proSe?.exposure ?? run.pack.exposure) : run.pack.exposure;
  const fieldFindings = findingsFromFlags(run.flags);
  const options = beat ? [...beat.choices, ...findingChoices(stageId, run.flags)] : [];
  const developments = run.flags.filter((flag) => !flag.startsWith("finding:"));
  const isLast = run.index === run.beats.length - 1;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-soft pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Rule>{caseNumber(run)}</Rule>
            <span className="h-3 w-px bg-line" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {courtLabel(run)} · {run.state.name}
            </span>
            <span className="rounded-sm border border-brass/35 bg-brass/[0.07] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-brass/90">
              {trialLabel(run)}
            </span>
          </div>
          <h2 className="mt-2 font-serif text-2xl text-parchment">
            {run.pack.title}
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Preparation
            </div>
            <div className="font-serif text-sm text-brass">
              {prepared.docs} docs ·{" "}
              {run.config.proSe
                ? prepared.signed
                  ? "case file signed"
                  : "no case file"
                : prepared.signed
                  ? "dossier signed"
                  : "no dossier"}
            </div>
          </div>
          <button
            onClick={onExit}
            className="rounded-sm border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
          >
            Leave court
          </button>
        </div>
      </div>

      {/* Stage rail */}
      <div className="mt-4 flex items-stretch gap-1 overflow-x-auto pb-1">
        {stages.map((stage, i) => {
          const done = i < currentStageIndex || run.done;
          const current = i === currentStageIndex && !run.done;
          return (
            <div
              key={stage.id}
              className={`flex-1 border-t-2 pt-1.5 ${
                current
                  ? "border-brass"
                  : done
                    ? "border-brass/40"
                    : "border-line-soft"
              }`}
            >
              <div
                className={`whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.12em] ${
                  current ? "text-brass" : done ? "text-parchment-dim" : "text-muted/60"
                }`}
              >
                {stage.short}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)_270px]">
        {/* Case file */}
        <aside className="order-2 space-y-3 lg:order-1">
          <Panel className="p-4">
            <Rule className="text-muted">{run.config.proSe ? "You" : "Client"}</Rule>
            <div className="mt-2 font-serif text-lg text-parchment">
              {run.pack.client.name}
            </div>
            <div className="text-[11px] text-muted">
              {run.pack.client.age > 0 ? `${run.pack.client.age} · ` : ""}
              {run.pack.client.occupation}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-parchment-dim">
              {proSe
                ? (run.pack.proSeBackground ?? run.pack.client.background)
                : run.pack.client.background}
            </p>
            <p className="mt-2 border-t border-line-soft pt-2 text-[11px] leading-relaxed text-muted">
              Goal: {proSe ? (run.pack.proSe?.goal ?? run.pack.client.goal) : run.pack.client.goal}
            </p>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">Charged with</Rule>
            <div className="mt-2 text-xs text-parchment">
              {run.pack.matterType ?? CATEGORY_META[run.pack.category].label}
            </div>
            <ul className="mt-2 space-y-1">
              {run.state.statutes[run.pack.category].map((statute) => (
                <li
                  key={statute.citation}
                  className="font-mono text-[9px] leading-relaxed text-brass/80"
                >
                  {statute.citation}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[10px] leading-relaxed text-muted">
              {exposure}
            </p>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">Facts</Rule>
            <ul className="mt-2 space-y-2">
              {facts.map((fact) => (
                <li key={fact} className="flex gap-2 text-[11px] leading-relaxed text-parchment-dim">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass/60" />
                  {fact}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">Evidence</Rule>
            <ul className="mt-2 space-y-2.5">
              {run.pack.evidence.map((item) => (
                <li key={item.id} className="flex gap-2">
                  <SideDot side={item.side} />
                  <div>
                    <div className="text-[11px] leading-tight text-parchment">
                      {proSe ? (item.proSeLabel ?? item.label) : item.label}
                    </div>
                    <div className="text-[10px] leading-snug text-muted">
                      {proSe ? (item.proSeDetail ?? item.detail) : item.detail}
                    </div>
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.label}
                        className="mt-1.5 h-16 w-full rounded-sm border border-line-soft object-cover"
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          {fieldFindings.length > 0 && (
            <Panel className="p-4">
              <Rule className="text-muted">Found by talking</Rule>
              <ul className="mt-2 space-y-2.5">
                {fieldFindings.map((finding) => (
                  <li key={finding.id}>
                    <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-brass/80">
                      {finding.kind === "evidence" ? "Evidence" : "Fact"}
                    </div>
                    <div className="text-[11px] leading-tight text-parchment">{finding.title}</div>
                    <div className="text-[10px] leading-snug text-muted">
                      {proSe ? (finding.proSeDetail ?? finding.detail) : finding.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          {developments.length > 0 && (
            <Panel className="p-4">
              <Rule className="text-muted">Developments</Rule>
              <ul className="mt-2 space-y-1.5">
                {developments.map((flag, i) => (
                  <li
                    key={`${flag}-${i}`}
                    className="border-l border-brass/40 pl-2 text-[10px] leading-snug text-parchment-dim"
                  >
                    {flag}
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </aside>

        {/* Scene */}
        <main className="order-1 lg:order-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.18em] text-brass">
              {String(currentStageIndex + 1).padStart(2, "0")}
            </span>
            <span className="rule-label text-parchment-dim">{meta?.label}</span>
            <span className="h-px flex-1 bg-line-soft" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Decision {run.index + 1} / {run.beats.length}
            </span>
          </div>

          <div key={beat?.id} className="fade-rise">
            <p className="mt-4 font-serif text-[19px] leading-[1.7] text-parchment">
              {beat?.scene}
            </p>

            <div className="mt-5 border-l-2 border-brass/60 pl-3">
              <div className="rule-label text-[8px] text-muted">What do you do?</div>
              <p className="mt-1 font-serif text-lg text-parchment">{beat?.question}</p>
            </div>

            <div className="mt-4 space-y-2">
              {options.map((choice, i) => {
                const picked = chosen?.id === choice.id;
                return (
                  <button
                    key={choice.id}
                    onClick={() => onChoose(choice)}
                    disabled={!!chosen}
                    data-picked={picked}
                    className={`choice-btn flex w-full items-start gap-3 rounded-sm border p-3.5 text-left ${
                      chosen && !picked
                        ? "border-line-soft/60 opacity-40"
                        : "border-line-soft"
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-line font-mono text-[10px] text-brass">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-parchment">{choice.label}</span>
                      <span className="mt-0.5 block text-[11px] text-muted">
                        {choice.detail}
                      </span>
                      {choice.id.startsWith("found-") && (
                        <span className="mt-1 inline-block rounded-sm border border-brass/35 bg-brass/[0.07] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-brass/90">
                          From your notes
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {chosen && (
            <div className="fade-rise mt-4">
              <Panel className="border-l-2 border-l-brass p-4">
                <Rule className="text-muted">What follows</Rule>
                <p className="mt-2 text-sm leading-relaxed text-parchment-dim">
                  {chosen.outcome}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {meterDelta(chosen).map((delta) => (
                    <DeltaChip
                      key={delta.key}
                      label={meterMeta(delta.key, Boolean(run.config.proSe), bench).short}
                      value={delta.value}
                    />
                  ))}
                  {chosen.flag && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-brass/30 bg-brass/[0.07] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brass/90">
                      File: {chosen.flag}
                    </span>
                  )}
                </div>

                <div className="mt-4 rounded-sm border border-line-soft bg-ink-2/60 p-3">
                  <div className="rule-label text-[8px] text-sage">
                    {run.config.proSe ? "Self-help note" : "Supervising note"}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-parchment-dim">
                    {chosen.lesson}
                  </p>
                </div>

                <button
                  onClick={onNext}
                  className="mt-4 w-full rounded-sm bg-brass px-4 py-3 text-sm font-medium text-ink transition hover:bg-[#d8b25a] sm:w-auto"
                >
                  {isLast ? "Hear the verdict" : "Continue"}
                </button>
              </Panel>
            </div>
          )}
        </main>

        {/* Law and meters */}
        <aside className="order-3 space-y-3">
          <Panel className="p-4">
            <Rule className="text-muted">Standing</Rule>
            <div className="mt-3">
              <MeterGrid meters={run.meters} proSe={run.config.proSe} bench={bench} />
            </div>
            <p className="mt-3 border-t border-line-soft pt-2 text-[10px] leading-relaxed text-muted">
              Your record matters, not just the verdict.
            </p>
          </Panel>

          {law.map((card) => (
            <Panel key={card.label} className="p-4">
              <Rule className="text-brass/80">{card.label}</Rule>
              {card.citation && (
                <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-brass/80">
                  {card.citation}
                </div>
              )}
              <p className="mt-1.5 text-[11px] leading-relaxed text-parchment-dim">
                {card.body}
              </p>
              {card.bullets && (
                <ul className="mt-2 space-y-1">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-1.5 text-[10px] leading-snug text-muted">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-brass/60" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          ))}

          <p className="px-1 text-[9px] leading-relaxed text-muted/80">
            Study aid. Verify each citation against the official{" "}
            <a
              href={run.state.codeSource.url}
              target="_blank"
              rel="noreferrer"
              className="text-brass/80 underline decoration-brass/30 underline-offset-2"
            >
              {run.state.name} code
            </a>
            .
          </p>
        </aside>
      </div>
    </div>
  );
}
