"use client";

import { useEffect, useState } from "react";
import {
  SELF_HELP_CHECKLIST,
  SELF_HELP_SECTIONS,
  STATE_COURT_LINKS,
} from "@/lib/selfHelp";
import { Panel, Rule } from "./ui";

export default function SelfHelp({
  checked,
  onToggle,
  onClose,
  stateId,
}: {
  checked: string[];
  onToggle: (id: string) => void;
  onClose: () => void;
  stateId?: string;
}) {
  const [active, setActive] = useState("start");
  const [state, setState] = useState(() =>
    stateId && STATE_COURT_LINKS[stateId] ? stateId : "ca",
  );

  useEffect(() => {
    if (stateId && STATE_COURT_LINKS[stateId]) setState(stateId);
  }, [stateId]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const section = SELF_HELP_SECTIONS.find((item) => item.id === active) ?? SELF_HELP_SECTIONS[0];
  const done = SELF_HELP_CHECKLIST.filter((item) => checked.includes(item.id)).length;
  const links = STATE_COURT_LINKS[state] ?? STATE_COURT_LINKS.ca;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Self-help guide for representing yourself"
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 px-4 py-6 backdrop-blur-sm sm:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-soft pb-4">
          <div>
            <Rule>Self-help · representing yourself</Rule>
            <h2 className="mt-2 font-serif text-3xl text-parchment">Your case, step by step.</h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
              You can speak for yourself in court. This guide explains what the court expects,
              what to prepare, and when to ask for help. It uses plain words.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
          >
            Close
          </button>
        </div>

        <div className="mt-4 rounded-sm border border-brass/30 bg-brass/[0.06] px-4 py-3 text-[11px] leading-relaxed text-parchment-dim">
          This is general information, not legal advice. Court rules and forms differ by state
          and by judge. Check your court's website, the local rules, and the clerk's office.
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[230px_1fr]">
          <nav className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {SELF_HELP_SECTIONS.map((item) => {
              const isActive = item.id === section.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`w-full rounded-sm border px-3 py-2 text-left text-[11px] transition ${
                    isActive
                      ? "border-brass/60 bg-brass/10 text-parchment"
                      : "border-line-soft text-muted hover:border-line hover:text-parchment-dim"
                  }`}
                >
                  {item.title}
                  {item.id === "checklist" && (
                    <span className="ml-2 font-mono text-[9px] text-brass">
                      {done}/{SELF_HELP_CHECKLIST.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <Panel className="p-5">
            <Rule className="text-brass">{section.title}</Rule>
            <p className="mt-2 text-sm leading-relaxed text-parchment-dim">{section.intro}</p>

            {section.id === "state" ? (
              <div className="mt-4">
                <label
                  htmlFor="self-help-state"
                  className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
                >
                  State where your case is filed
                </label>
                <select
                  id="self-help-state"
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                  className="mt-2 w-full rounded-sm border border-line bg-panel px-3 py-2 text-sm text-parchment outline-none transition focus:border-brass/60"
                >
                  {Object.values(STATE_COURT_LINKS).map((item) => (
                    <option key={item.id} value={item.id} className="bg-panel text-parchment">
                      {item.name}
                    </option>
                  ))}
                </select>
                {stateId === state && (
                  <p className="mt-2 text-[10px] text-muted">
                    This is the state you chose in intake.
                  </p>
                )}

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a
                    href={links.selfHelpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-sm border border-line-soft bg-ink/40 p-4 transition hover:border-brass/50"
                  >
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
                      Self-help page
                    </div>
                    <div className="mt-1 font-serif text-base text-parchment">
                      {links.name} courts self-help
                    </div>
                    <div className="mt-2 break-all font-mono text-[9px] leading-relaxed text-muted group-hover:text-parchment-dim">
                      {links.selfHelpUrl}
                    </div>
                  </a>
                  <a
                    href={links.formsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-sm border border-line-soft bg-ink/40 p-4 transition hover:border-brass/50"
                  >
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
                      Court forms
                    </div>
                    <div className="mt-1 font-serif text-base text-parchment">
                      {links.name} official forms
                    </div>
                    <div className="mt-2 break-all font-mono text-[9px] leading-relaxed text-muted group-hover:text-parchment-dim">
                      {links.formsUrl}
                    </div>
                  </a>
                </div>

                <p className="mt-3 text-[10px] leading-relaxed text-muted">
                  Links go to the official court website. Rules and forms can change. Check the
                  date on the form, and ask the clerk if your local court needs a local form.
                </p>
              </div>
            ) : section.id === "checklist" ? (
              <div className="mt-4 space-y-1.5">
                {SELF_HELP_CHECKLIST.map((item) => {
                  const isChecked = checked.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => onToggle(item.id)}
                      className={`flex w-full items-start gap-3 rounded-sm border px-3 py-2 text-left transition ${
                        isChecked
                          ? "border-sage/40 bg-sage/[0.07]"
                          : "border-line-soft hover:border-line"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border text-[8px] ${
                          isChecked
                            ? "border-sage/60 bg-sage/20 text-sage"
                            : "border-line text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={`text-xs leading-snug ${
                          isChecked ? "text-muted line-through" : "text-parchment-dim"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
                <div className="pt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  {done}/{SELF_HELP_CHECKLIST.length} gathered
                </div>
              </div>
            ) : (
              <ol className="mt-4 space-y-3">
                {section.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brass/40 font-mono text-[9px] text-brass">
                      {index + 1}
                    </span>
                    <span className="text-xs leading-relaxed text-parchment-dim">{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>

        <p className="mt-4 text-[10px] leading-relaxed text-muted">
          A study aid, not legal advice. If a deadline is near, call the clerk or a legal aid
          office today.
        </p>
      </div>
    </div>
  );
}
