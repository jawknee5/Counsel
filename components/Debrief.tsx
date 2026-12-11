"use client";

import { STAGES, stageMeta } from "@/lib/types";
import {
  caseNumber,
  evaluate,
  reviewNotes,
  type Run,
} from "@/lib/engine";
import { preparationBonus, type Dossier } from "@/lib/dossier";
import { MeterGrid, Panel, Rule, Stamp, Wordmark } from "./ui";

export default function Debrief({
  run,
  researched,
  dossier,
  onRetry,
  onNewIntake,
}: {
  run: Run;
  researched: string[];
  dossier: Dossier;
  onRetry: () => void;
  onNewIntake: () => void;
}) {
  const bonus = preparationBonus(researched, dossier);
  const verdict = evaluate(run, bonus);
  const notes = reviewNotes(run);
  const clean =
    verdict.kind === "acquittal" || verdict.kind === "dismissal";
  const tone = clean ? "sage" : verdict.kind === "reduced" ? "brass" : "oxblood";
  const statutes = run.state.statutes[run.pack.category];
  const proSe = Boolean(run.config.proSe);

  return (
    <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-center justify-between">
        <Wordmark small />
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {caseNumber(run)} · closed
        </span>
      </div>

      <div className="fade-rise mt-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Rule>The verdict · {run.state.name}</Rule>
          <h1 className="mt-3 font-serif text-4xl text-parchment sm:text-5xl">
            {verdict.headline}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-parchment-dim">
            {verdict.detail}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {verdict.discipline && (
              <span className="rounded-sm border border-oxblood/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood">
                {proSe ? "Court sanction" : "Bar complaint filed"}
              </span>
            )}
            {verdict.lostClient && (
              <span className="rounded-sm border border-oxblood/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-oxblood">
                {proSe ? "You lost confidence" : "Client changed counsel"}
              </span>
            )}
            <span className="rounded-sm border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-parchment-dim">
              {researched.length} documents researched
            </span>
            <span className="rounded-sm border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-parchment-dim">
              {proSe ? "Case file" : "Dossier"} {dossier.signed ? "signed" : "unfinished"}
            </span>
          </div>
        </div>
        <div className="pb-2">
          <Stamp tone={tone}>{clean ? "Not guilty" : verdict.kind === "reduced" ? "Reduced" : "Guilty"}</Stamp>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
        <Panel className="p-5">
          <Rule className="text-muted">Case score</Rule>
          <div className="mt-2 font-serif text-6xl text-brass">{verdict.score}</div>
          <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            out of 100
          </div>
          <div className="mt-4 space-y-1.5 text-[10px] text-muted">
            <div className="flex justify-between">
              <span>Preparation</span>
              <span className="text-sage">+{bonus}</span>
            </div>
            <div className="flex justify-between">
              <span>Research</span>
              <span>{researched.length} docs</span>
            </div>
            <div className="flex justify-between">
              <span>{proSe ? "Case file" : "Dossier"}</span>
              <span>{dossier.signed ? "signed" : "none"}</span>
            </div>
          </div>
          <div className="mt-5 border-t border-line-soft pt-4">
            <MeterGrid
            meters={run.meters}
            proSe={run.config.proSe}
            bench={run.config.trial === "bench"}
          />
          </div>
        </Panel>

        <div className="space-y-3">
          <Panel className="p-5">
            <Rule className="text-muted">
              {run.config.proSe ? "Review of your case" : "Supervising attorney's review"}
            </Rule>
            <div className="mt-3 space-y-3">
              {notes.map((note) => (
                <div
                  key={note.title}
                  className={`border-l-2 pl-3 ${
                    note.tone === "good" ? "border-sage/70" : "border-oxblood/60"
                  }`}
                >
                  <div className="text-xs text-parchment">{note.title}</div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                    {note.body}
                  </p>
                </div>
              ))}
              {notes.length === 0 && (
                <p className="text-xs leading-relaxed text-muted">
                  No decisions were recorded. Run the case again to build a review.
                </p>
              )}
            </div>
          </Panel>

          <Panel className="p-5">
            <Rule className="text-muted">Law this case turned on</Rule>
            <div className="mt-3 space-y-2">
              {statutes.map((statute) => (
                <div key={statute.citation} className="border-l border-line pl-3">
                  <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-brass/80">
                    {statute.citation}
                  </div>
                  <div className="text-[11px] text-parchment-dim">{statute.title}</div>
                </div>
              ))}
              <div className="border-l border-line pl-3">
                <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-brass/80">
                  {run.state.discovery.citation}
                </div>
                <div className="text-[11px] text-parchment-dim">Discovery obligations</div>
              </div>
            </div>
            <a
              href={run.state.codeSource.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block border-b border-brass/40 pb-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-brass/90 hover:text-brass"
            >
              {run.state.codeSource.label} ↗
            </a>
          </Panel>
        </div>
      </div>

      <Panel className="mt-4 p-5">
        <Rule className="text-muted">Decision record</Rule>
        <div className="mt-3 space-y-2">
          {run.log.map((entry, i) => {
            const baseStage = STAGES.find((s) => s.id === entry.stage);
            const stage = baseStage ? stageMeta(baseStage, proSe) : baseStage;
            return (
              <div key={`${entry.choiceId}-${i}`} className="flex gap-3">
                <span className="w-6 shrink-0 font-mono text-[9px] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-brass/70">
                    {stage?.label}
                  </div>
                  <div className="text-[11px] text-parchment-dim">{entry.choiceLabel}</div>
                  {entry.flag && (
                    <div className="text-[10px] text-muted">File: {entry.flag}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {dossier.note.trim() && (
        <Panel className="mt-4 p-5">
          <Rule className="text-muted">Your note to the file</Rule>
          <p className="mt-2 whitespace-pre-wrap font-serif text-sm leading-relaxed text-parchment-dim">
            {dossier.note}
          </p>
        </Panel>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          onClick={onRetry}
          className="rounded-sm bg-brass px-6 py-3 text-sm font-medium text-ink transition hover:bg-[#d8b25a]"
        >
          Run this case again
        </button>
        <button
          onClick={onNewIntake}
          className="rounded-sm border border-line px-6 py-3 text-sm text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
        >
          {proSe ? "Start a new case" : "New intake"}
        </button>
      </div>

      <p className="mt-6 text-[10px] leading-relaxed text-muted/80">
        Fictional case. Statutes and procedure are simplified for teaching and are not
        legal advice. Verify every citation against the official {run.state.name} code
        before you rely on it.
      </p>
    </div>
  );
}
