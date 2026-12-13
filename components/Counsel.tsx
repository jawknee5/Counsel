"use client";

import { useEffect, useState } from "react";
import type { Choice, RunConfig } from "@/lib/types";
import { applyChoice, advance, caseNumber, createRun, type Run } from "@/lib/engine";
import { EMPTY_DOSSIER, type Dossier } from "@/lib/dossier";
import { buildCustomPack, type CustomInput } from "@/lib/custom";
import { buildCampaignPack, CAMPAIGNS, getCampaign, type CampaignId } from "@/lib/campaigns";
import { ALL_PACKS } from "@/lib/scenarios";
import { proSeBeat } from "@/lib/proSeCourt";
import { findingFlag } from "@/lib/game/findings";
import { STATES } from "@/lib/states";
import {
  activateProfile,
  addProfile,
  loadStore,
  persistStore,
  removeProfile,
  saveSnapshot,
  serializeRun,
  setProfileSelfHelp,
  snapshotSummary,
  stripPreviews,
  type ProfileSnapshot,
  type Store,
} from "@/lib/profiles";
import Intake from "./Intake";
import World from "./World";
import Debrief from "./Debrief";
import ProfileModal from "./ProfileModal";
import SelfHelp from "./SelfHelp";
import { Wordmark } from "./ui";
import { useSmoothWheel } from "./useSmoothWheel";

export default function Counsel() {
  useSmoothWheel();

  const [phase, setPhase] = useState<"landing" | "intake" | "world" | "debrief">(
    "landing",
  );
  const [run, setRun] = useState<Run | null>(null);
  const [chosen, setChosen] = useState<Choice | null>(null);
  const [researched, setResearched] = useState<string[]>([]);
  const [dossier, setDossier] = useState<Dossier>({ ...EMPTY_DOSSIER });
  const [customSource, setCustomSource] = useState<CustomInput | null>(null);
  const [store, setStore] = useState<Store>({ profiles: [], activeId: null });
  const [hydrated, setHydrated] = useState(false);
  const [showProfiles, setShowProfiles] = useState(false);
  const [showSelfHelp, setShowSelfHelp] = useState(false);
  const [guideStateId, setGuideStateId] = useState<string | undefined>(undefined);

  useEffect(() => {
    let current = loadStore();
    if (current.profiles.length === 0) {
      current = addProfile(current, "Profile 1").store;
    }
    if (!current.activeId) {
      current = activateProfile(current, current.profiles[0].id);
    }
    persistStore(current);
    setStore(current);
    setHydrated(true);
  }, []);

  // Every choice, research item, and dossier edit is written to the active profile.
  useEffect(() => {
    if (!hydrated || !run) return;
    if (phase !== "world" && phase !== "debrief") return;
    const activeId = store.activeId;
    if (!activeId) return;
    const snapshot: ProfileSnapshot = {
      run: serializeRun(run),
      researched,
      dossier,
      customSource: customSource ? stripPreviews(customSource) : null,
      chosenId: chosen?.id ?? null,
      phase,
      savedAt: new Date().toISOString(),
    };
    setStore((prev) => {
      const next = saveSnapshot(prev, activeId, snapshot);
      persistStore(next);
      return next;
    });
  }, [hydrated, store.activeId, phase, run, researched, dossier, customSource, chosen]);

  const activeProfile =
    store.profiles.find((profile) => profile.id === store.activeId) ?? null;

  function currentSnapshot(): ProfileSnapshot | null {
    if (!run) return null;
    if (phase !== "world" && phase !== "debrief") return null;
    return {
      run: serializeRun(run),
      researched,
      dossier,
      customSource: customSource ? stripPreviews(customSource) : null,
      chosenId: chosen?.id ?? null,
      phase,
      savedAt: new Date().toISOString(),
    };
  }

  function withCurrentRunSaved(base: Store): Store {
    const snapshot = currentSnapshot();
    if (!snapshot || !base.activeId) return base;
    return saveSnapshot(base, base.activeId, snapshot);
  }

  function restoreSnapshot(snapshot: ProfileSnapshot) {
    // Take display text from the current pack, so new fields reach saved runs.
    const known = ALL_PACKS.find((pack) => pack.id === snapshot.run.pack.id);
    const run = known ? { ...snapshot.run, pack: known } : snapshot.run;
    setRun(run);
    setResearched(snapshot.researched);
    setDossier(snapshot.dossier);
    setCustomSource(snapshot.customSource);
    const beat = run.beats[run.index];
    const choices = run.config.proSe
      ? proSeBeat(beat?.stage ?? "intake", run.pack).choices
      : (beat?.choices ?? []);
    setChosen(choices.find((choice) => choice.id === snapshot.chosenId) ?? null);
    setPhase(snapshot.phase);
  }

  function clearCase() {
    setRun(null);
    setChosen(null);
    setResearched([]);
    setDossier({ ...EMPTY_DOSSIER });
    setCustomSource(null);
    setPhase("landing");
  }

  function switchProfile(id: string) {
    const base = withCurrentRunSaved(store);
    const target = base.profiles.find((profile) => profile.id === id);
    const next = activateProfile(base, id);
    persistStore(next);
    setStore(next);
    if (target?.snapshot) restoreSnapshot(target.snapshot);
    else clearCase();
    setShowProfiles(false);
  }

  function createProfile(name: string) {
    const base = withCurrentRunSaved(store);
    const { store: next } = addProfile(base, name);
    persistStore(next);
    setStore(next);
    clearCase();
    setShowProfiles(false);
  }

  function deleteProfile(id: string) {
    if (store.profiles.length <= 1) return;
    const base = withCurrentRunSaved(store);
    const next = removeProfile(base, id);
    persistStore(next);
    setStore(next);
    if (id === store.activeId) clearCase();
  }

  function resume() {
    if (!activeProfile?.snapshot) return;
    restoreSnapshot(activeProfile.snapshot);
  }

  function startCampaign(campaignId: CampaignId) {
    const campaign = getCampaign(campaignId);
    const custom: CustomInput = {
      files: [],
      category: campaign.category,
      campaignId,
      matterType: campaign.matterType,
      clientName: campaign.clientName,
      notes: campaign.notes,
      state: STATES.find((item) => item.id === campaign.stateId) ?? STATES[0],
    };
    const pack = buildCampaignPack(campaignId);
    const config: RunConfig = {
      studentName: "",
      stateId: campaign.stateId,
      mode: "specific",
      requestedCharge: campaign.title,
      category: campaign.category,
      packId: pack.id,
      proSe: false,
      court: "general",
      trial: "jury",
    };
    setCustomSource(custom);
    setRun(createRun(config, "specific", pack));
    setChosen(null);
    setResearched([]);
    setDossier({ ...EMPTY_DOSSIER });
    setPhase("world");
  }

  function begin(config: RunConfig, custom?: CustomInput) {
    const customPack = custom?.campaignId
      ? buildCampaignPack(custom.campaignId as "fernley" | "garcia-perla")
      : custom
        ? buildCustomPack(custom)
        : undefined;
    setCustomSource(custom ?? null);
    setRun(
      createRun(
        config,
        config.mode === "random" ? "random" : "specific",
        customPack,
      ),
    );
    setChosen(null);
    setResearched([]);
    setDossier({ ...EMPTY_DOSSIER });
    setPhase("world");
  }

  function choose(choice: Choice) {
    if (!run || chosen) return;
    setRun(applyChoice(run, choice));
    setChosen(choice);
  }

  function next() {
    if (!run) return;
    const advanced = advance(run);
    setRun(advanced);
    setChosen(null);
  }

  function toggleSelfHelp(id: string) {
    const activeId = store.activeId;
    if (!activeId) return;
    setStore((prev) => {
      const profile = prev.profiles.find((item) => item.id === activeId);
      if (!profile) return prev;
      const next = profile.selfHelp.includes(id)
        ? profile.selfHelp.filter((item) => item !== id)
        : [...profile.selfHelp, id];
      const updated = setProfileSelfHelp(prev, activeId, next);
      persistStore(updated);
      return updated;
    });
  }

  function recordFinding(id: string) {
    setRun((current) => {
      if (!current) return current;
      const flag = findingFlag(id);
      if (current.flags.includes(flag)) return current;
      return {
        ...current,
        flags: [...current.flags, flag],
        meters: {
          ...current.meters,
          caseStrength: Math.min(100, current.meters.caseStrength + 3),
        },
      };
    });
  }

  function onResearch(id: string, add: boolean) {
    setResearched((current) =>
      add ? Array.from(new Set([...current, id])) : current.filter((item) => item !== id),
    );
  }

  function retry() {
    if (!run) return;
    const customPack = customSource ? buildCustomPack(customSource) : undefined;
    setRun(
      createRun(
        { ...run.config, packId: run.pack.id, mode: customSource ? "custom" : "specific" },
        customSource ? "specific" : "specific",
        customPack,
      ),
    );
    setChosen(null);
    setResearched([]);
    setDossier({ ...EMPTY_DOSSIER });
    setPhase("world");
  }

  if (phase === "intake") {
    return (
      <>
        <Intake
          onBegin={begin}
          onBack={() => setPhase("landing")}
          onOpenGuide={(stateId) => {
            setGuideStateId(stateId);
            setShowSelfHelp(true);
          }}
        />
        {showSelfHelp && (
          <SelfHelp
            checked={activeProfile?.selfHelp ?? []}
            onToggle={toggleSelfHelp}
            onClose={() => setShowSelfHelp(false)}
            stateId={guideStateId}
          />
        )}
      </>
    );
  }

  if (phase === "world" && run) {
    return (
      <World
        run={run}
        chosen={chosen}
        researched={researched}
        dossier={dossier}
        onChoose={choose}
        onNext={next}
        onResearch={onResearch}
        onDossier={setDossier}
        onFinding={recordFinding}
        onLeaveWorld={() => setPhase("landing")}
        onFinish={() => setPhase("debrief")}
        selfHelp={activeProfile?.selfHelp ?? []}
        onSelfHelpToggle={toggleSelfHelp}
      />
    );
  }

  if (phase === "debrief" && run) {
    return (
      <Debrief
        run={run}
        researched={researched}
        dossier={dossier}
        onRetry={retry}
        onNewIntake={() => {
          setRun(null);
          setChosen(null);
          setPhase("intake");
        }}
      />
    );
  }

  const activeSnapshot = activeProfile?.snapshot ?? null;
  const resumeInfo = activeSnapshot ? snapshotSummary(activeSnapshot) : null;

  return (
    <>
      <Landing
        onStart={() => setPhase("intake")}
        onStartCampaign={startCampaign}
        onResume={resume}
        resume={resumeInfo}
        profileName={activeProfile?.name ?? "Profile"}
        onManageProfiles={() => setShowProfiles(true)}
        onSelfHelp={() => setShowSelfHelp(true)}
      />
      {showSelfHelp && (
        <SelfHelp
          checked={activeProfile?.selfHelp ?? []}
          onToggle={toggleSelfHelp}
          onClose={() => setShowSelfHelp(false)}
          stateId={guideStateId ?? run?.state.id}
        />
      )}
      {showProfiles && (
        <ProfileModal
          store={store}
          onSwitch={switchProfile}
          onCreate={createProfile}
          onDelete={deleteProfile}
          onClose={() => setShowProfiles(false)}
        />
      )}
    </>
  );
}

function Landing({
  onStart,
  onStartCampaign,
  onResume,
  onManageProfiles,
  onSelfHelp,
  profileName,
  resume,
}: {
  onStart: () => void;
  onStartCampaign: (campaignId: CampaignId) => void;
  onResume: () => void;
  onManageProfiles: () => void;
  onSelfHelp: () => void;
  profileName: string;
  resume: { title: string; stage: string } | null;
}) {
  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8">
      <header className="flex items-center justify-between gap-4">
        <Wordmark />
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
            For law students · self-help for civilians
          </span>
          <button
            onClick={onManageProfiles}
            title="Manage profiles and saved progress"
            className="flex items-center gap-2 rounded-sm border border-line-soft bg-panel/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-parchment-dim transition hover:border-brass/50 hover:text-parchment"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            <span className="max-w-[140px] truncate">{profileName}</span>
            <span className="text-muted">▾</span>
          </button>
        </div>
      </header>

      <main className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <section className="fade-rise">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-brass/60" />
            <span className="rule-label">Criminal defense · simulated practice</span>
          </div>

          <h1 className="mt-6 font-serif text-[2.8rem] leading-[1.04] tracking-tight text-parchment sm:text-[3.5rem]">
            Walk the town.
            <br />
            <span className="text-brass">Argue the case.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-parchment-dim">
            You are the defense attorney in a small low-poly town. Research the statutes
            in the law library, build the dossier at home, and take the lectern in the
            courthouse. Talk to the officer, the clerk, the prosecutor, and the judge.
            Every choice follows you.
          </p>
          <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
            Representing yourself? The self-help guide explains the steps, the papers,
            and what the court expects from a person without a lawyer.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {resume ? (
              <>
                <button
                  onClick={onResume}
                  className="group inline-flex items-center gap-3 rounded-sm bg-brass px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-[#d8b25a]"
                >
                  Resume case
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </button>
                <button
                  onClick={onStart}
                  className="rounded-sm border border-line px-5 py-3 text-sm text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
                >
                  Begin a new case
                </button>
              </>
            ) : (
              <button
                onClick={onStart}
                className="group inline-flex items-center gap-3 rounded-sm bg-brass px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-[#d8b25a]"
              >
                Begin intake
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            )}
          </div>

          <div className="mt-6 max-w-xl rounded-md border border-line-soft bg-panel/70 p-4">
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass">
              Source-based campaigns
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Start either case directly, or use Begin intake to configure a different simulation.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {CAMPAIGNS.map((campaign) => (
                <button
                  key={campaign.id}
                  onClick={() => onStartCampaign(campaign.id)}
                  className="rounded-sm border border-brass/35 bg-ink-2/70 px-3 py-2.5 text-left transition hover:border-brass hover:bg-brass/[0.08]"
                >
                  <span className="block font-serif text-sm text-parchment">{campaign.title}</span>
                  <span className="mt-1 block text-[10px] leading-relaxed text-muted">{campaign.subtitle}</span>
                  <span className="mt-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-brass">Play campaign →</span>
                </button>
              ))}
            </div>
          </div>

          {resume && (
            <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              Saved · {resume.title} · {resume.stage}
            </div>
          )}
          <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Arrows move · WASD look · third or first person
          </div>

          <button
            onClick={onSelfHelp}
            className="mt-4 inline-flex items-center gap-2 border-b border-brass/40 pb-0.5 text-xs text-brass transition hover:border-brass hover:text-[#d8b25a]"
          >
            Representing yourself? Open the self-help guide
            <span aria-hidden>→</span>
          </button>

          <div className="mt-10 grid max-w-xl gap-4 border-t border-line-soft pt-5 sm:grid-cols-3">
            {[
              ["Law library", "Pull the state statutes and procedure into your file."],
              ["Home", "Choose the theory, exhibit list, and sign the dossier."],
              ["Courthouse", "Arraignment, motions, plea, trial, verdict."],
            ].map(([title, body]) => (
              <div key={title}>
                <div className="font-serif text-sm text-parchment">{title}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
            {STATES.length} states · six cases + your files
          </div>
        </section>

        <section className="fade-rise relative" style={{ animationDelay: "120ms" }}>
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-brass/[0.05] blur-3xl" />
          <div className="relative overflow-hidden rounded-md border border-line-soft bg-panel/90 paper shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
            <div className="flex items-center justify-between border-b border-line-soft px-5 py-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">
                Township map · 1:400
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                N ↑
              </span>
            </div>

            <svg viewBox="0 0 420 340" className="block w-full">
              <defs>
                <pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse">
                  <path d="M21 0H0V21" fill="none" stroke="#24303f" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="420" height="340" fill="#0b1017" />
              <rect width="420" height="340" fill="url(#grid)" opacity="0.8" />

              {/* Plaza and roads */}
              <rect x="120" y="100" width="180" height="140" fill="#141c24" stroke="#2c3a47" />
              <path d="M0 170H120M300 170H420M210 0V100M210 240V340" stroke="#202a35" strokeWidth="14" />
              <path d="M0 170H120M300 170H420M210 0V100M210 240V340" stroke="#3a4653" strokeWidth="1" strokeDasharray="6 6" />

              {/* Buildings */}
              <g stroke="#c8a24a" fill="rgba(200,162,74,0.07)" strokeWidth="1.5">
                <rect x="160" y="18" width="100" height="52" />
                <rect x="30" y="140" width="66" height="60" />
                <rect x="330" y="140" width="66" height="60" />
              </g>
              <g fill="#ece3d0" fontFamily="Georgia, serif" fontSize="11">
                <text x="210" y="40" textAnchor="middle">County</text>
                <text x="210" y="53" textAnchor="middle">Courthouse</text>
                <text x="63" y="166" textAnchor="middle">Law</text>
                <text x="63" y="179" textAnchor="middle">Library</text>
                <text x="363" y="166" textAnchor="middle">Your</text>
                <text x="363" y="179" textAnchor="middle">Home</text>
              </g>

              {/* Fountain */}
              <circle cx="210" cy="196" r="16" fill="none" stroke="#4a6f78" strokeWidth="1.5" />
              <circle cx="210" cy="196" r="4" fill="#4a6f78" />

              {/* Paths */}
              <g stroke="#8e743a" strokeWidth="1" strokeDasharray="3 4" fill="none">
                <path d="M210 100V70M210 240V290" />
                <path d="M120 170H96M300 170H324" />
              </g>

              {/* Player marker */}
              <g transform="translate(210 262)">
                <circle r="7" fill="#c8a24a" opacity="0.25" />
                <circle r="3" fill="#c8a24a" />
              </g>
              <text x="232" y="266" fill="#c8a24a" fontFamily="monospace" fontSize="8">
                YOU
              </text>

              <text x="16" y="326" fill="#5b6673" fontFamily="monospace" fontSize="8">
                CASE NO. {caseNumberPreview()}
              </text>
              <text x="404" y="326" textAnchor="end" fill="#5b6673" fontFamily="monospace" fontSize="8">
                LOW-POLY DISTRICT
              </text>
            </svg>

            <div className="grid grid-cols-3 divide-x divide-line-soft border-t border-line-soft">
              {[
                ["ARROWS", "Move"],
                ["V", "View"],
                ["E", "Interact"],
              ].map(([key, label]) => (
                <div key={key} className="px-4 py-3">
                  <div className="font-mono text-[10px] text-brass">{key}</div>
                  <div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line-soft py-5">
        <div className="flex flex-col gap-2 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            Fictional cases. Real statutes, simplified for teaching. Not legal advice.
          </span>
          <span className="font-mono uppercase tracking-[0.14em] text-muted/70">
            Browser · keyboard
          </span>
        </div>
      </footer>
    </div>
  );
}

function caseNumberPreview(): string {
  return "2026-CR-0417";
}
