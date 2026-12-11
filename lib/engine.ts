import { STAGES } from "./types";
import type {
  Beat,
  Choice,
  LogEntry,
  MeterKey,
  Meters,
  RunConfig,
  ScenarioPack,
  StateProfile,
} from "./types";
import { ALL_PACKS, pickPack } from "./scenarios";
import { benchBeat } from "./bench";
import { getState } from "./states";

export const STARTING_METERS: Meters = {
  clientTrust: 50,
  caseStrength: 50,
  ethics: 50,
  jury: 50,
};

const METER_KEYS: MeterKey[] = ["clientTrust", "caseStrength", "ethics", "jury"];

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export interface Run {
  config: RunConfig;
  state: StateProfile;
  pack: ScenarioPack;
  beats: Beat[];
  index: number;
  meters: Meters;
  log: LogEntry[];
  flags: string[];
  done: boolean;
}

export function buildBeats(pack: ScenarioPack): Beat[] {
  const order = new Map(STAGES.map((stage, i) => [stage.id, i]));
  return [...pack.beats].sort(
    (a, b) => (order.get(a.stage) ?? 99) - (order.get(b.stage) ?? 99),
  );
}

export function createRun(
  config: RunConfig,
  mode: "random" | "specific",
  customPack?: ScenarioPack,
): Run {
  const state = getState(config.stateId);
  const pinned = config.packId
    ? ALL_PACKS.find((pack) => pack.id === config.packId)
    : undefined;
  const pack =
    customPack ?? pinned ?? pickPack(config.category, config.requestedCharge, mode);
  const beats = buildBeats(pack);
  return {
    config: { ...config, packId: pack.id },
    state,
    pack,
    beats: config.trial === "bench" ? beats.map(benchBeat) : beats,
    index: 0,
    meters: { ...STARTING_METERS },
    log: [],
    flags: [],
    done: false,
  };
}

export function currentBeat(run: Run): Beat | undefined {
  return run.beats[run.index];
}

/** Court that hears this case, from the intake choice. */
export function courtLabel(run: Run): string {
  if (run.config.court === "limited") {
    return run.state.limitedCourt ?? "Justice Court";
  }
  return run.state.trialCourt;
}

/** Who decides the facts, from the intake choice. */
export function trialLabel(run: Run): string {
  return run.config.trial === "bench" ? "Bench trial" : "Jury trial";
}

export function applyChoice(run: Run, choice: Choice): Run {
  const meters = { ...run.meters };
  for (const key of METER_KEYS) {
    const delta = choice.effects[key] ?? 0;
    if (delta !== 0) meters[key] = clamp(meters[key] + delta);
  }

  const beat = currentBeat(run);
  const entry: LogEntry = {
    stage: beat?.stage ?? "",
    beatId: beat?.id ?? "",
    choiceId: choice.id,
    choiceLabel: choice.label,
    outcome: choice.outcome,
    lesson: choice.lesson,
    effects: choice.effects,
    flag: choice.flag,
  };

  return {
    ...run,
    meters,
    log: [...run.log, entry],
    flags: choice.flag ? [...run.flags, choice.flag] : run.flags,
  };
}

export function advance(run: Run): Run {
  const next = run.index + 1;
  if (next >= run.beats.length) {
    return { ...run, index: run.beats.length - 1, done: true };
  }
  return { ...run, index: next };
}

export function progress(run: Run): number {
  if (run.beats.length === 0) return 0;
  return Math.round(((run.index + (run.done ? 1 : 0)) / run.beats.length) * 100);
}

export type VerdictKind =
  | "acquittal"
  | "dismissal"
  | "reduced"
  | "convicted"
  | "maximum";

export interface Verdict {
  kind: VerdictKind;
  headline: string;
  detail: string;
  score: number;
  discipline: boolean;
  lostClient: boolean;
}

export function evaluate(run: Run, preparation = 0): Verdict {
  const { caseStrength, jury, clientTrust, ethics } = run.meters;
  const bench = run.config.trial === "bench";
  const score = clamp(
    Math.round(
      caseStrength * 0.45 +
        jury * 0.3 +
        clientTrust * 0.12 +
        ethics * 0.13 +
        preparation,
    ),
  );

  const discipline = ethics < 30;
  const lostClient = clientTrust < 25;

  let kind: VerdictKind;
  if (score >= 70) kind = "acquittal";
  else if (score >= 58) kind = "dismissal";
  else if (score >= 45) kind = "reduced";
  else if (score >= 32) kind = "convicted";
  else kind = "maximum";

  const copy: Record<VerdictKind, { headline: string; detail: string }> = {
    acquittal: {
      headline: "Not guilty",
      detail: bench
        ? "The judge finds you not guilty on all counts. Your cross-examination and the holes in the state's proof carried the day."
        : "The jury acquits on all counts. Your cross-examination and the holes in the state's proof carried the day.",
    },
    dismissal: {
      headline: "Dismissed before verdict",
      detail:
        "The court dismisses the count after your motion. The record shows the state could not carry its burden on the element you attacked.",
    },
    reduced: {
      headline: "Reduced charge",
      detail: run.config.proSe
        ? "The case resolves on a lesser count. The outcome is survivable, but the conviction stays on your record."
        : "The case resolves on a lesser count. The outcome is survivable, but the conviction stays on the client's record.",
    },
    convicted: {
      headline: "Convicted",
      detail: bench
        ? "The judge finds you guilty. Mitigation at sentencing will matter more than anything said at trial."
        : "The jury convicts. Mitigation at sentencing will matter more than anything said at trial.",
    },
    maximum: {
      headline: "Convicted at the top count",
      detail: bench
        ? "The judge finds you guilty on the original charge. The weaknesses in the file were never repaired."
        : "The jury convicts on the original charge. The weaknesses in the file were never repaired.",
    },
  };

  return {
    kind,
    headline: copy[kind].headline,
    detail: copy[kind].detail,
    score,
    discipline,
    lostClient,
  };
}

export interface ReviewNote {
  title: string;
  body: string;
  tone: "good" | "warn";
}

/** Turn the decision log into a supervising attorney's review. */
export function reviewNotes(run: Run): ReviewNote[] {
  const notes: ReviewNote[] = [];
  const { caseStrength, jury, clientTrust, ethics } = run.meters;

  const strongest = run.log
    .map((entry) => ({
      entry,
      delta:
        (entry.effects.caseStrength ?? 0) +
        (entry.effects.jury ?? 0) +
        (entry.effects.ethics ?? 0) +
        (entry.effects.clientTrust ?? 0),
    }))
    .sort((a, b) => b.delta - a.delta)[0];

  const weakest = run.log
    .map((entry) => ({
      entry,
      delta:
        (entry.effects.caseStrength ?? 0) +
        (entry.effects.jury ?? 0) +
        (entry.effects.ethics ?? 0) +
        (entry.effects.clientTrust ?? 0),
    }))
    .sort((a, b) => a.delta - b.delta)[0];

  const proSe = Boolean(run.config.proSe);
  const best = proSe ? "Best step" : "Best move";
  const costliest = proSe ? "Costliest step" : "Costliest move";

  if (strongest && strongest.delta > 0) {
    notes.push({
      title: `${best}: ${strongest.entry.choiceLabel}`,
      body: strongest.entry.lesson,
      tone: "good",
    });
  }
  if (weakest && weakest.delta < 0) {
    notes.push({
      title: `${costliest}: ${weakest.entry.choiceLabel}`,
      body: weakest.entry.lesson,
      tone: "warn",
    });
  }

  if (clientTrust < 45) {
    notes.push(
      proSe
        ? {
            title: "You lost confidence",
            body: "Your confidence dropped and your preparation slipped. Ask for an explanation at each step before you decide.",
            tone: "warn",
          }
        : {
            title: "The client stopped talking",
            body: "Trust dropped and the client withheld facts. Intake and plea advice are where trust is won or lost; explain the process before the pressure arrives.",
            tone: "warn",
          },
    );
  } else if (clientTrust >= 70) {
    notes.push(
      proSe
        ? {
            title: "You stayed steady",
            body: "You kept your papers in order and your account steady. A person who understands the plan makes fewer mistakes in court.",
            tone: "good",
          }
        : {
            title: "The client stayed with you",
            body: "You kept the client informed and the account stable. A client who understands the plan gives you better facts and fewer surprises.",
            tone: "good",
          },
    );
  }

  if (ethics < 45) {
    notes.push({
      title: "Conduct risk",
      body: proSe
        ? "At least one choice traded candor for leverage. A short-term win at a hearing can cost you the judge's trust and hurt your record."
        : "At least one choice traded candor or confidentiality for leverage. A short-term win in a hearing can cost a license, and it can poison the record.",
      tone: "warn",
    });
  } else if (ethics >= 70) {
    notes.push({
      title: "Clean record",
      body: proSe
        ? "You stayed candid with the court. That is what lets you make hard arguments later without losing credibility."
        : "You protected privilege and stayed candid with the court. That is what lets you make hard arguments later without losing credibility.",
      tone: "good",
    });
  }

  if (caseStrength < 45) {
    notes.push({
      title: "Thin file at trial",
      body: "The theory was never tested against the evidence. Build the timeline in discovery, then decide what to attack.",
      tone: "warn",
    });
  }
  if (jury < 45) {
    notes.push(
      run.config.trial === "bench"
        ? {
            title: "The judge did not follow the theory",
            body: "The judge heard a defense that did not fit the record. Tie every fact to the charge, and say plainly what you want the court to do.",
            tone: "warn",
          }
        : {
            title: "Jury did not follow the theory",
            body: "The jury heard a defense it could not use. Ask what a juror with no legal training takes from each fact, and argue that story.",
            tone: "warn",
          },
    );
  }

  return notes.slice(0, 5);
}

export function stageList(run: Run): { id: string; label: string; short: string }[] {
  const present = new Set(run.beats.map((beat) => beat.stage));
  return STAGES.filter((stage) => present.has(stage.id)).map((stage) => ({
    id: stage.id,
    label: stage.label,
    short: stage.short,
  }));
}

export function meterDelta(choice: Choice): { key: MeterKey; value: number }[] {
  return METER_KEYS.filter((key) => (choice.effects[key] ?? 0) !== 0).map(
    (key) => ({ key, value: choice.effects[key] ?? 0 }),
  );
}

/** Stable docket number for a run, e.g. "2026-CR-4821". */
export function caseNumber(run: Run): string {
  const source = `${run.pack.id}-${run.state.id}-${run.config.studentName}`;
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const number = Math.abs(hash % 9000) + 1000;
  return `2026-CR-${number}`;
}
