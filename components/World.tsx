"use client";

import { useEffect, useRef, useState } from "react";
import type { ChargeCategory, Choice } from "@/lib/types";
import { CATEGORY_META } from "@/lib/types";
import type { Dossier } from "@/lib/dossier";
import { createWorld, type ViewMode, type WorldHandle } from "@/lib/game/world";
import type { LocationId } from "@/lib/game/buildings";
import { LOCATION_LABEL } from "@/lib/game/buildings";
import { NPCS } from "@/lib/game/npcs";
import { findingsFromFlags } from "@/lib/game/findings";
import { caseNumber, type Run } from "@/lib/engine";
import CaseRoom from "./CaseRoom";
import LibraryPanel from "./stations/LibraryPanel";
import HomePanel from "./stations/HomePanel";
import NpcDialogue from "./stations/NpcDialogue";
import SelfHelp from "./SelfHelp";
import { Wordmark } from "./ui";

export default function World({
  run,
  chosen,
  researched,
  dossier,
  onChoose,
  onNext,
  onResearch,
  onDossier,
  onFinding,
  onLeaveWorld,
  selfHelp,
  onSelfHelpToggle,
}: {
  run: Run;
  chosen: Choice | null;
  researched: string[];
  dossier: Dossier;
  onChoose: (choice: Choice) => void;
  onNext: () => void;
  onResearch: (id: string, add: boolean) => void;
  onDossier: (next: Dossier) => void;
  onFinding: (id: string) => void;
  onLeaveWorld: () => void;
  selfHelp: string[];
  onSelfHelpToggle: (id: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<WorldHandle | null>(null);
  const [location, setLocation] = useState<LocationId>("town");
  const [station, setStation] = useState<"library" | "home" | "court" | null>(null);
  const [npcId, setNpcId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [view, setView] = useState<ViewMode>("third");
  const [error, setError] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [objectivesOpen, setObjectivesOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.code !== "KeyO" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      event.preventDefault();
      setObjectivesOpen((open) => !open);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let world: WorldHandle | null = null;
    try {
      world = createWorld(canvas, {
        onPrompt: (label) => setPrompt(label),
        onLocation: (loc) => {
          setLocation(loc);
          if (loc === "library" || loc === "home" || loc === "court") {
            setStation(loc);
            handleRef.current?.setPaused(true);
          } else {
            setStation(null);
          }
        },
        onStation: (next) => {
          setStation(next);
          handleRef.current?.setPaused(true);
        },
        onNpc: (next) => {
          setNpcId(next);
          handleRef.current?.setPaused(true);
        },
        onLock: (isLocked) => setLocked(isLocked),
        onView: (next) => setView(next),
      });
      handleRef.current = world;
      canvas.focus();
    } catch (caught) {
      console.error(caught);
      setError("This device could not start the 3D renderer. Try a desktop browser with WebGL.");
    }

    return () => {
      world?.dispose();
      handleRef.current = null;
    };
  }, []);

  function closeStation() {
    setStation(null);
    handleRef.current?.setPaused(false);
  }

  function closeNpc() {
    setNpcId(null);
    handleRef.current?.setPaused(false);
  }

  function openGuide() {
    setGuideOpen(true);
    handleRef.current?.setPaused(true);
  }

  function closeGuide() {
    setGuideOpen(false);
    handleRef.current?.setPaused(false);
  }

  const npc = npcId ? NPCS.find((item) => item.id === npcId) ?? null : null;

  function quickTravel(loc: LocationId) {
    handleRef.current?.travel(loc);
    if (loc === "town") {
      setStation(null);
      handleRef.current?.setPaused(false);
    }
  }

  const proSe = Boolean(run.config.proSe);
  const objectives = [
    {
      id: "library",
      label: proSe
        ? "Read the law at the law library"
        : "Pull two authorities at the law library",
      subs: [
        {
          label: "Read the charge statute",
          done: researched.some((id) => id.includes("-statute-")),
        },
        {
          label: "Read the procedure note",
          done: researched.some((id) => id.endsWith("-procedure")),
        },
        {
          label: proSe ? "Add a second authority to your file" : "Add a second authority",
          done: researched.length >= 2,
        },
      ],
    },
    {
      id: "home",
      label: proSe ? "Build your case file at home" : "Build and sign the dossier at home",
      subs: [
        {
          label: proSe ? "Choose your defense theory" : "Choose a theory of defense",
          done: Boolean(dossier.theory),
        },
        {
          label: proSe ? "List the evidence you will use" : "Feature the evidence to lead with",
          done: dossier.featured.length > 0,
        },
        { label: proSe ? "Sign your case file" : "Sign the dossier", done: dossier.signed },
      ],
    },
    {
      id: "court",
      label: proSe ? "Speak for yourself at the courthouse" : "Argue the case at the courthouse",
      subs: [
        {
          label: proSe ? "Check in and tell the judge you represent yourself" : "Enter your appearance",
          done: run.log.length > 0,
        },
        {
          label: "Argue the motion and the plea",
          done: run.log.some((entry) =>
            ["investigation", "plea", "pretrial"].includes(entry.stage),
          ),
        },
        { label: "Hear the verdict", done: run.done },
      ],
    },
  ].map((item) => ({ ...item, done: item.subs.every((sub) => sub.done) }));
  const completed = objectives.filter((item) => item.done).length;

  return (
    <div className="fixed inset-0 z-10 overflow-hidden bg-ink">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        onClick={(event) => event.currentTarget.focus()}
        className="absolute inset-0 h-full w-full focus:outline-none"
        style={{ imageRendering: "pixelated", touchAction: "none" }}
      />

      {/* PS2-era screen treatment */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* HUD */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="pointer-events-auto">
            <Wordmark small />
            <div className="mt-3 inline-flex items-center gap-2 rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-parchment-dim">
                {LOCATION_LABEL[location]}
              </span>
            </div>

            <div className={`mt-3 w-64 ${locked ? "" : "invisible"}`}>
              <button
                onClick={() => setObjectivesOpen((open) => !open)}
                className="flex w-full items-center justify-between gap-2 rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1.5 text-left backdrop-blur transition hover:border-brass/50"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-parchment-dim">
                  Objectives
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-brass">
                  {completed}/3 · O {objectivesOpen ? "▴" : "▾"}
                </span>
              </button>
              {objectivesOpen && (
              <div className="mt-2 rounded-sm border border-line-soft bg-ink/85 p-3 backdrop-blur">
              <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-brass">
                {caseNumber(run)} · {run.pack.matterType ?? CATEGORY_META[run.pack.category].short}
              </div>
              <div className="mt-1 truncate font-serif text-sm text-parchment">
                {run.pack.title}
              </div>
              <div className="text-[10px] text-muted">
                {run.pack.client.name} · {run.state.abbr}
              </div>
              {proSe && (
                <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-brass">
                  Self-represented
                </div>
              )}
              <div className="mt-3 space-y-2 border-t border-line-soft pt-2">
                {objectives.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border text-[7px] ${
                          item.done
                            ? "border-sage/60 bg-sage/20 text-sage"
                            : "border-line text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={`text-[10px] leading-tight ${
                          item.done ? "text-muted line-through" : "text-parchment-dim"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <div className="ml-[5px] mt-1 space-y-0.5 border-l border-line-soft pl-3">
                      {item.subs.map((sub) => (
                        <div key={sub.label} className="flex items-start gap-1.5">
                          <span
                            className={`mt-[3px] h-1 w-1 shrink-0 rounded-full ${
                              sub.done ? "bg-sage" : "bg-line"
                            }`}
                          />
                          <span
                            className={`text-[9px] leading-snug ${
                              sub.done ? "text-muted line-through" : "text-muted"
                            }`}
                          >
                            {sub.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                {completed}/3 objectives · press O to hide
              </div>
              </div>
              )}
            </div>
          </div>

          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <div className="flex overflow-hidden rounded-sm border border-line-soft bg-ink/80 backdrop-blur">
              {(["library", "home", "court"] as const).map((loc) => (
                <button
                  key={loc}
                  onClick={() => quickTravel(loc)}
                  className={`border-r border-line-soft px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] transition last:border-r-0 ${
                    location === loc
                      ? "bg-brass/15 text-brass"
                      : "text-muted hover:text-parchment"
                  }`}
                >
                  {loc === "library" ? "Library" : loc === "home" ? "Home" : "Court"}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={openGuide}
                className="rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-brass backdrop-blur transition hover:border-brass/50"
              >
                Guide
              </button>
              <button
                onClick={() => handleRef.current?.toggleView()}
                className="rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted backdrop-blur transition hover:text-parchment"
              >
                {view === "third" ? "3rd person" : "1st person"} · V
              </button>
              <button
                onClick={onLeaveWorld}
                className="rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted backdrop-blur transition hover:border-oxblood/50 hover:text-oxblood"
              >
                Exit
              </button>
            </div>

          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="hidden max-w-xs font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-muted/80 sm:block">
            Arrows move · WASD look · Shift run · Space interact · V view · O objectives
          </div>
          <div className="flex flex-1 flex-col items-center gap-2">
            {prompt && !station && !npc && (
              <div className="rounded-sm border border-brass/40 bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-parchment backdrop-blur">
                <span className="mr-2 rounded-[2px] border border-brass/60 px-1 text-brass">
                  E
                </span>
                {prompt}
              </div>
            )}
            {!prompt && !station && location === "town" && (
              <div className="text-center font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
                {completed === 3
                  ? "The court is waiting"
                  : "Find a door · press Space to enter"}
              </div>
            )}
          </div>
          <div className="hidden w-28 sm:block" />
        </div>
      </div>

      {/* Click to look */}
      {!locked && !station && !npc && !error && (
        <div className="pointer-events-none absolute inset-0 z-[15] flex items-center justify-center bg-ink/45 px-6 backdrop-blur-[2px]">
          <div className="pointer-events-auto w-full max-w-sm rounded-md border border-line-soft bg-panel/95 p-6 text-center shadow-2xl">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">
              Enter the town
            </div>
            <p className="mt-2 font-serif text-lg text-parchment">
              Take control of the town
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Walk with the arrow keys. Look around with W, A, S and D. Press Space at a door or
              desk.
            </p>
            {proSe && (
              <p className="mt-2 text-[11px] leading-relaxed text-brass/90">
                You are representing yourself. The court holds you to the same rules as a
                lawyer. Open the guide if you need the steps.
              </p>
            )}
            <button
              onClick={() => handleRef.current?.lock()}
              className="mt-4 w-full rounded-sm bg-brass px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-[#d8b25a]"
            >
              Look around
            </button>
            <button
              onClick={() => quickTravel("library")}
              className="mt-2 w-full rounded-sm border border-line px-4 py-2 text-[11px] text-parchment-dim transition hover:border-brass/50"
            >
              Or jump to the law library
            </button>
          </div>
        </div>
      )}

      {guideOpen && (
        <SelfHelp
          checked={selfHelp}
          onToggle={onSelfHelpToggle}
          onClose={closeGuide}
          stateId={run.state.id}
        />
      )}

      {error && (
        <div className="absolute inset-0 z-30 flex items-center justify-center px-6">
          <div className="max-w-sm rounded-md border border-line-soft bg-panel p-6 text-center">
            <p className="font-serif text-lg text-parchment">The town did not load</p>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">{error}</p>
            <button
              onClick={onLeaveWorld}
              className="mt-4 rounded-sm border border-line px-4 py-2 text-xs text-parchment-dim"
            >
              Leave
            </button>
          </div>
        </div>
      )}

      {npc && !station && (
        <div className="absolute inset-0 z-40 overflow-y-auto bg-ink/92 px-4 py-6 backdrop-blur-sm sm:px-8">
          <div key={npc.id} className="fade-rise">
            <NpcDialogue
              npc={npc}
              run={run}
              found={findingsFromFlags(run.flags).map((item) => item.id)}
              onFind={onFinding}
              onClose={closeNpc}
            />
          </div>
        </div>
      )}

      {/* Station panels */}
      {station && (
        <div className="absolute inset-0 z-40 overflow-y-auto bg-ink/92 px-4 py-6 backdrop-blur-sm sm:px-8">
          <div key={station} className="fade-rise">
            {station === "library" && (
              <LibraryPanel
                state={run.state}
                category={run.pack.category as ChargeCategory}
                researched={researched}
                onResearch={onResearch}
                onClose={closeStation}
                proSe={run.config.proSe}
              />
            )}
            {station === "home" && (
              <HomePanel
                pack={run.pack}
                state={run.state}
                category={run.pack.category}
                dossier={dossier}
                onDossier={onDossier}
                onClose={closeStation}
                proSe={run.config.proSe}
              />
            )}
            {station === "court" && (
              <CaseRoom
                run={run}
                chosen={chosen}
                onChoose={onChoose}
                onNext={onNext}
                onExit={closeStation}
                prepared={{ docs: researched.length, signed: dossier.signed }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
