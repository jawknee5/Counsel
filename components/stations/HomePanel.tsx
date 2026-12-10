"use client";

import { useState } from "react";
import type { ChargeCategory, ScenarioPack, StateProfile } from "@/lib/types";
import { theoryOptions, type Dossier } from "@/lib/dossier";
import { Panel, Rule } from "../ui";

export default function HomePanel({
  pack,
  state,
  category,
  dossier,
  onDossier,
  onClose,
  proSe = false,
}: {
  pack: ScenarioPack;
  state: StateProfile;
  category: ChargeCategory;
  dossier: Dossier;
  onDossier: (next: Dossier) => void;
  onClose: () => void;
  proSe?: boolean;
}) {
  const theories = theoryOptions(pack, proSe);
  const [note, setNote] = useState(dossier.note);
  const summary = proSe ? (pack.proSe?.arrestSummary ?? pack.arrestSummary) : pack.arrestSummary;
  const exposure = proSe ? (pack.proSe?.exposure ?? pack.exposure) : pack.exposure;
  const goal = proSe ? (pack.proSe?.goal ?? pack.client.goal) : pack.client.goal;

  function patch(next: Partial<Dossier>) {
    onDossier({ ...dossier, ...next });
  }

  function toggleFeatured(id: string) {
    const has = dossier.featured.includes(id);
    if (!has && dossier.featured.length >= 3) return;
    patch({
      featured: has
        ? dossier.featured.filter((item) => item !== id)
        : [...dossier.featured, id],
    });
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-soft pb-4">
        <div>
          <Rule>Home · Case file work</Rule>
          <h2 className="mt-2 font-serif text-3xl text-parchment">
            {proSe ? "Build your case file." : "Build the dossier."}
          </h2>
          <p className="mt-1 text-xs text-muted">
            Decide the theory. Choose the evidence you will lead with. The file follows
            you into court.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span
            className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
              dossier.signed ? "text-sage" : "text-brass"
            }`}
          >
            {dossier.signed ? (proSe ? "Case file signed ✓" : "Dossier signed ✓") : "Unsigned"}
          </span>
          <button
            onClick={onClose}
            className="rounded-sm border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
          >
            Close
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-3">
          <Panel className="p-4">
            <Rule className="text-muted">Theory of the case</Rule>
            <div className="mt-3 space-y-2">
              {theories.map((theory) => {
                const active = dossier.theory === theory.id;
                return (
                  <button
                    key={theory.id}
                    onClick={() => patch({ theory: theory.id })}
                    className={`w-full rounded-sm border p-3 text-left transition ${
                      active
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft hover:border-line"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active ? "border-brass" : "border-line"
                        }`}
                      >
                        {active && <span className="h-2 w-2 rounded-full bg-brass" />}
                      </span>
                      <span className="text-sm text-parchment">{theory.label}</span>
                    </div>
                    <p className="mt-1.5 pl-7 text-[11px] leading-relaxed text-muted">
                      {theory.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </Panel>

          <Panel className="p-4">
            <div className="flex items-center justify-between">
              <Rule className="text-muted">Evidence to lead with</Rule>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {dossier.featured.length}/3
              </span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {pack.evidence.map((item) => {
                const active = dossier.featured.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleFeatured(item.id)}
                    className={`rounded-sm border p-3 text-left transition ${
                      active
                        ? "border-brass/70 bg-brass/[0.06]"
                        : "border-line-soft hover:border-line"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-parchment">
                        {proSe ? (item.proSeLabel ?? item.label) : item.label}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          item.side === "defense"
                            ? "bg-sage"
                            : item.side === "prosecution"
                              ? "bg-oxblood"
                              : "bg-brass"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-[10px] leading-relaxed text-muted">
                      {proSe ? (item.proSeDetail ?? item.detail) : item.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </Panel>

          <Panel className="p-4">
            <label htmlFor="dossier-note" className="rule-label mb-2 block text-muted">
              Note to the file
            </label>
            <textarea
              id="dossier-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              onBlur={() => patch({ note })}
              rows={4}
              placeholder="What has to be proved, and what is missing? Write it down before you walk into court."
              className="w-full resize-none rounded-sm border border-line-soft bg-ink-2 px-3 py-2.5 text-sm leading-relaxed text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
            />
          </Panel>
        </div>

        <div className="space-y-3">
          <Panel className="p-4">
            <Rule className="text-muted">The case</Rule>
            <div className="mt-2 font-serif text-xl text-parchment">{pack.title}</div>
            <div className="mt-1 text-[11px] text-muted">
              {pack.client.name}
              {pack.client.age > 0 ? `, ${pack.client.age}` : ""} · {state.name}
            </div>
            <div className="mt-3 border-t border-line-soft pt-3 text-[11px] leading-relaxed text-parchment-dim">
              {summary}
            </div>
            <div className="mt-3 rounded-sm border border-line-soft bg-ink-2/70 p-3">
              <div className="rule-label text-[8px]">Exposure</div>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{exposure}</p>
            </div>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">{proSe ? "Your goal" : "Client's goal"}</Rule>
            <p className="mt-2 text-[11px] leading-relaxed text-parchment-dim">
              {goal}
            </p>
          </Panel>

          <Panel className="p-4">
            <button
              onClick={() => {
                patch({ note, signed: true });
                onClose();
              }}
              disabled={!dossier.theory}
              className="w-full rounded-sm bg-brass px-4 py-3 text-sm font-medium text-ink transition enabled:hover:bg-[#d8b25a] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {proSe ? "Sign your case file" : "Sign the dossier"}
            </button>
            <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              {dossier.theory
                ? dossier.signed
                  ? "Prepared · return to court"
                  : "Then walk to the courthouse"
                : "Select a theory first"}
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
