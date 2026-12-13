"use client";

import { useEffect, useRef, useState } from "react";
import type { ChargeCategory, Choice } from "@/lib/types";
import { CATEGORY_META } from "@/lib/types";
import type { Dossier } from "@/lib/dossier";
import { createWorld, type ViewMode, type WorldHandle } from "@/lib/game/world";
import type { LocationId } from "@/lib/game/buildings";
import { LOCATION_LABEL } from "@/lib/game/buildings";
import { NPCS } from "@/lib/game/npcs";
import { caseThreadText, investigationBranches, isStoryLocationUnlocked, type InvestigationBranch } from "@/lib/game/story";
import { milestoneFromProgress, type StoryMilestone } from "@/lib/game/atmosphere";
import { availableCaseScenes, nextSceneIndex } from "@/lib/game/cutscenes";
import { findingsFromFlags } from "@/lib/game/findings";
import { caseNumber, type Run } from "@/lib/engine";
import CaseRoom from "./CaseRoom";
import LibraryPanel from "./stations/LibraryPanel";
import HomePanel from "./stations/HomePanel";
import NpcDialogue from "./stations/NpcDialogue";
import SelfHelp from "./SelfHelp";
import CaseCutscene from "./CaseCutscene";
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
  onFinish,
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
  onFinish: () => void;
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
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [storyCueText, setStoryCueText] = useState<string | null>(null);
  const [cutsceneIndex, setCutsceneIndex] = useState<number | null>(null);
  const [cutsceneScenes, setCutsceneScenes] = useState<ReturnType<typeof availableCaseScenes>>([]);
  const [cutsceneReturn, setCutsceneReturn] = useState<"world" | "debrief">("world");
  const [seenClueIds, setSeenClueIds] = useState<string[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<InvestigationBranch | null>(null);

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
        isNpcSpeaking: (id) => npcId === id,
        onStoryCue: (_milestone, text) => {
          setStoryCueText(text);
          window.setTimeout(() => setStoryCueText(null), 5200);
        },
        isLocationUnlocked: (loc) => isStoryLocationUnlocked(loc, {
          discoveryReached: run.log.some((entry) => entry.stage === "discovery"),
          investigationReached: run.log.some((entry) => entry.stage === "investigation"),
          discoveries: findingsFromFlags(run.flags).length,
          hasSourceMaterial: Boolean(run.pack.sourceMaterial?.trim()),
        }),
        lockedLocationReason: (loc) => loc === "police"
          ? "Locked · review discovery first"
          : loc === "motel"
            ? "Locked · follow an investigation lead"
            : null,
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

  function onFindingWithCue(id: string) {
    const alreadyFound = run.flags.some((flag) => flag === `finding:${id}`);
    onFinding(id);
    if (!alreadyFound) {
      handleRef.current?.playClueCue();
      setSeenClueIds((current) => current.includes(id) ? current : [...current, id]);
      const next = findingsFromFlags([...run.flags, `finding:${id}`]).length;
      const scenes = availableCaseScenes(run);
      setCutsceneScenes(scenes);
      setCutsceneReturn("world");
      setCutsceneIndex(Math.min(scenes.length - 1, Math.max(0, next - 1)));
      setObjectivesOpen(true);
    }
  }

  const activeCutscene = cutsceneIndex === null ? null : cutsceneScenes[cutsceneIndex] ?? null;

  useEffect(() => {
    if (run.index !== 0 || run.log.length !== 0) return;
    setCutsceneScenes(availableCaseScenes(run));
    setCutsceneReturn("world");
    setCutsceneIndex(0);
  }, [run.pack.id]);

  useEffect(() => {
    if (!run.done) return;
    const outro = availableCaseScenes(run);
    const closingIndex = outro.findIndex((scene) => scene.id === "closing-record");
    setCutsceneScenes(outro);
    setCutsceneReturn("debrief");
    setCutsceneIndex(closingIndex >= 0 ? closingIndex : Math.max(0, outro.length - 1));
  }, [run.done, run.pack.id]);
  useEffect(() => {
    handleRef.current?.setPaused(Boolean(activeCutscene));
  }, [activeCutscene]);

  function toggleSound() {
    const next = !soundEnabled;
    setSoundEnabled(next);
    handleRef.current?.setSoundEnabled(next);
    if (next) handleRef.current?.playStoryCue(currentMilestone);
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
    const unlocked = isStoryLocationUnlocked(loc, {
      discoveryReached: run.log.some((entry) => entry.stage === "discovery"),
      investigationReached: run.log.some((entry) => entry.stage === "investigation"),
      discoveries: findingsFromFlags(run.flags).length,
      hasSourceMaterial: Boolean(run.pack.sourceMaterial?.trim()),
    });
    if (!unlocked) {
      setPrompt(loc === "police" ? "The station lead opens after discovery" : "The motel lead opens after investigation");
      return;
    }
    handleRef.current?.travel(loc);
    if (loc === "town") {
      setStation(null);
      handleRef.current?.setPaused(false);
    }
  }

  const proSe = Boolean(run.config.proSe);
  const currentMilestone: StoryMilestone = milestoneFromProgress(run.log.map((entry) => entry.stage), run.done);
  const priorMilestones = Array.from(new Set(run.log.map((entry) => entry.stage)));
  useEffect(() => {
    handleRef.current?.playStoryCue(currentMilestone);
  }, [currentMilestone]);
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
  const storyState = {
    discoveryReached: run.log.some((entry) => entry.stage === "discovery"),
    investigationReached: run.log.some((entry) => entry.stage === "investigation"),
    discoveries: findingsFromFlags(run.flags).length,
    hasSourceMaterial: Boolean(run.pack.sourceMaterial?.trim()),
  };
  const unlockedLocations = ["Town square", "Law library", "Home", "Courthouse"]
    .concat(isStoryLocationUnlocked("police", storyState) ? ["Police station"] : ["Police station (locked: review discovery)"])
    .concat(isStoryLocationUnlocked("motel", storyState) ? ["Sunset Motel"] : ["Sunset Motel (locked: investigate a lead)"]);
  const caseThread = caseThreadText(storyState);
  const branches = investigationBranches({ ...storyState, discoveryIds: findingsFromFlags(run.flags).map((item) => item.id) });

  return (
    <div className="fixed inset-0 z-10 overflow-hidden bg-ink">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        onClick={(event) => event.currentTarget.focus()}
        className="absolute inset-0 h-full w-full focus:outline-none"
        style={{ imageRendering: "auto", touchAction: "none" }}
      />

      {/* Gentle dusk vignette preserves the atmosphere without obscuring the scene. */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 68%, rgba(0,0,0,0.18) 100%)",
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
              <div className="mt-3 border-t border-brass/25 pt-3">
                <div className="font-mono text-[8px] uppercase tracking-[0.15em] text-brass">Case thread</div>
                <p className="mt-1 text-[10px] leading-relaxed text-parchment-dim">{caseThread}</p>
                <div className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">Open locations: {unlockedLocations.join(" · ")}</div>
                {branches.length > 0 && (
                  <div className="mt-3 space-y-1.5 border-t border-line-soft pt-2">
                    <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-oxblood">Investigation leads</div>
                    {branches.map((branch) => (
                      <button key={branch.id} onClick={() => setSelectedBranch(branch.id)} className="block w-full text-left text-[9px] text-parchment-dim hover:text-brass">› {branch.title}</button>
                    ))}
                  </div>
                )}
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
                onClick={toggleSound}
                className={`rounded-sm border border-line-soft bg-ink/80 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] backdrop-blur transition ${soundEnabled ? "text-brass" : "text-muted hover:text-parchment"}`}
                aria-label={soundEnabled ? "Mute ambient sound" : "Enable ambient sound"}
              >
                Sound · {soundEnabled ? "On" : "Off"}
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
            {storyCueText && (
              <div className="fade-rise rounded-sm border border-oxblood/45 bg-ink/90 px-4 py-2 font-serif text-sm text-parchment-dim shadow-lg" role="status">
                {storyCueText}
              </div>
            )}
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

      {selectedBranch && (
        <div className="absolute inset-0 z-[55] flex items-center justify-center bg-ink/90 p-5 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-md border border-oxblood/45 bg-panel p-7 shadow-2xl">
            {(() => { const branch = branches.find((item) => item.id === selectedBranch); return branch ? <><div className="rule-label text-oxblood">Investigation branch · add to dossier</div><h2 className="mt-3 font-serif text-3xl text-parchment">{branch.title}</h2><p className="mt-4 text-sm leading-relaxed text-parchment-dim">{branch.text}</p><div className="mt-4 rounded-sm border border-line-soft bg-ink-2 p-3"><div className="font-mono text-[8px] uppercase tracking-[0.12em] text-brass">Working document</div><p className="mt-1 text-xs text-parchment">{branch.artifact}</p></div></> : null; })()}
            <button onClick={() => setSelectedBranch(null)} className="mt-6 rounded-sm bg-brass px-5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">Return to the case</button>
          </div>
        </div>
      )}

      {activeCutscene && (
        <CaseCutscene
          scene={activeCutscene}
          index={cutsceneIndex ?? 0}
          count={cutsceneScenes.length}
          onPrevious={() => setCutsceneIndex((index) => nextSceneIndex(index ?? 0, -1, cutsceneScenes.length))}
          onContinue={() => {
            const next = (cutsceneIndex ?? 0) + 1;
            if (next >= cutsceneScenes.length) {
              setCutsceneIndex(null);
              if (cutsceneReturn === "debrief") onFinish();
              return;
            }
            setCutsceneIndex(next);
          }}
          onClose={() => {
            setCutsceneIndex(null);
            if (cutsceneReturn === "debrief") onFinish();
          }}
        />
      )}

      {npc && !station && !activeCutscene && !selectedBranch && (
        <div className="absolute inset-0 z-40 overflow-y-auto bg-ink/92 px-4 py-6 backdrop-blur-sm sm:px-8">
          <div key={npc.id} className="fade-rise">
            <NpcDialogue
              npc={npc}
              run={run}
              found={findingsFromFlags(run.flags).map((item) => item.id)}
              onFind={onFindingWithCue}
              onClose={closeNpc}
            />
          </div>
        </div>
      )}

      {/* Station panels */}
      {station && !activeCutscene && !selectedBranch && (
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
