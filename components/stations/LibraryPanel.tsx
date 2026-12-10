"use client";

import { useMemo, useState } from "react";
import type { ChargeCategory, StateProfile } from "@/lib/types";
import { researchDocs, isReviewed } from "@/lib/dossier";
import { Panel, Rule } from "../ui";

export default function LibraryPanel({
  state,
  category,
  researched,
  onResearch,
  onClose,
  proSe = false,
}: {
  state: StateProfile;
  category: ChargeCategory;
  researched: string[];
  onResearch: (id: string, add: boolean) => void;
  onClose: () => void;
  proSe?: boolean;
}) {
  const docs = useMemo(() => researchDocs(state, category), [state, category]);
  const [open, setOpen] = useState<string>(docs[0]?.id ?? "");

  const added = docs.filter((doc) => isReviewed(researched, doc.id)).length;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-soft pb-4">
        <div>
          <Rule>Law library · {state.name}</Rule>
          <h2 className="mt-2 font-serif text-3xl text-parchment">Pull the law.</h2>
          <p className="mt-1 text-xs text-muted">
            Take what you need into the case file. Documents you add raise your
            preparation for court.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-right">
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              Reviewed
            </div>
            <div className="font-serif text-xl text-brass">
              {added}
              <span className="text-sm text-muted">/{docs.length}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
          >
            Close
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-2">
          {docs.map((doc) => {
            const reviewed = isReviewed(researched, doc.id);
            const expanded = open === doc.id;
            return (
              <Panel key={doc.id} className={reviewed ? "border-brass/35" : ""}>
                <button
                  onClick={() => setOpen(expanded ? "" : doc.id)}
                  className="flex w-full items-start justify-between gap-4 p-4 text-left"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass/90">
                      {doc.citation ?? "Reference"}
                    </div>
                    <div className="mt-1 font-serif text-lg text-parchment">{doc.label}</div>
                  </div>
                  <span
                    className={`mt-1 shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] ${
                      reviewed ? "text-sage" : "text-muted"
                    }`}
                  >
                    {reviewed ? "In file ✓" : expanded ? "Close" : "Read"}
                  </span>
                </button>

                {expanded && (
                  <div className="fade-rise border-t border-line-soft px-4 py-4">
                    <p className="text-sm leading-relaxed text-parchment-dim">{doc.body}</p>
                    {doc.bullets && (
                      <ul className="mt-3 space-y-1.5">
                        {doc.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2 text-xs text-muted">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass/70" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                    <button
                      onClick={() => onResearch(doc.id, !reviewed)}
                      className={`mt-4 rounded-sm px-4 py-2 text-xs font-medium transition ${
                        reviewed
                          ? "border border-line text-parchment-dim hover:border-oxblood/50 hover:text-oxblood"
                          : "bg-brass text-ink hover:bg-[#d8b25a]"
                      }`}
                    >
                      {reviewed ? "Remove from case file" : "Add to case file"}
                    </button>
                  </div>
                )}
              </Panel>
            );
          })}
        </div>

        <div className="space-y-3">
          <Panel className="p-4">
            <Rule className="text-muted">Your file</Rule>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Every document you take adds 3 points of preparation, up to 12. A signed
              {proSe ? " case file" : " dossier"} adds more.
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line-soft">
              <div
                className="h-full rounded-full bg-brass transition-[width] duration-500"
                style={{ width: `${Math.min(100, added * 20)}%` }}
              />
            </div>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {added * 3} preparation points
            </div>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">Still in your bag</Rule>
            <ul className="mt-2 space-y-2">
              {docs
                .filter((doc) => !isReviewed(researched, doc.id))
                .map((doc) => (
                  <li key={doc.id} className="text-[11px] leading-snug text-muted">
                    {doc.label}
                  </li>
                ))}
              {added === docs.length && (
                <li className="text-[11px] leading-snug text-sage">
                  All five documents are in the file.
                </li>
              )}
            </ul>
          </Panel>

          <Panel className="p-4">
            <Rule className="text-muted">Use of the library</Rule>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              Read the elements, then look at the facts. Ask which element the state
              cannot prove with the evidence it actually has.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
