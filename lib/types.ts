// Shared domain types for the Counsel simulation.

export type ChargeCategory = "dui" | "theft" | "drug" | "assault";

export const CATEGORY_META: Record<
  ChargeCategory,
  { label: string; short: string; blurb: string }
> = {
  dui: {
    label: "Driving under the influence",
    short: "DUI",
    blurb: "Stop, seizure, field tests, breath or blood evidence, implied consent.",
  },
  theft: {
    label: "Theft & burglary",
    short: "Theft",
    blurb: "Intent, value thresholds, ownership, entry, and restitution.",
  },
  drug: {
    label: "Drug possession",
    short: "Drugs",
    blurb: "Search and seizure, constructive possession, lab proof, diversion.",
  },
  assault: {
    label: "Assault & battery",
    short: "Assault",
    blurb: "Self-defense, intent, injury, witnesses, and charging decisions.",
  },
};

export const CATEGORY_ORDER: ChargeCategory[] = [
  "dui",
  "theft",
  "drug",
  "assault",
];

export interface StageMeta {
  id: string;
  label: string;
  short: string;
  blurb: string;
}

/** The nine stages every simulated case passes through. */
export const STAGES: StageMeta[] = [
  {
    id: "intake",
    label: "Client intake",
    short: "Intake",
    blurb: "Meet the client, learn the facts, set expectations.",
  },
  {
    id: "assessment",
    label: "Case assessment",
    short: "Assess",
    blurb: "Test the elements, find the weaknesses, form a theory.",
  },
  {
    id: "arraignment",
    label: "Arraignment & bail",
    short: "Arraign",
    blurb: "Charges are read, a plea is entered, bail is argued.",
  },
  {
    id: "discovery",
    label: "Discovery review",
    short: "Discovery",
    blurb: "Read the police file and find what the state missed.",
  },
  {
    id: "investigation",
    label: "Investigation & motions",
    short: "Investigate",
    blurb: "Interview witnesses, subpoena records, move to suppress.",
  },
  {
    id: "plea",
    label: "Plea negotiation",
    short: "Plea",
    blurb: "Weigh the offer, advise the client, document the decision.",
  },
  {
    id: "pretrial",
    label: "Pretrial strategy",
    short: "Pretrial",
    blurb: "Set the trial theory, handle last-minute problems.",
  },
  {
    id: "trial",
    label: "Trial",
    short: "Trial",
    blurb: "Voir dire, openings, examinations, objections, closing.",
  },
  {
    id: "verdict",
    label: "Verdict & sentencing",
    short: "Verdict",
    blurb: "Hear the outcome, protect the record, debrief the case.",
  },
];

/** Stage labels that change when the player speaks for themselves. */
export const PRO_SE_STAGE_META: Record<string, Partial<StageMeta>> = {
  intake: {
    label: "Your first court date",
    short: "First date",
    blurb: "Check in, tell the judge you represent yourself, and get the next date.",
  },
  assessment: {
    label: "Check the charge",
    short: "Charge",
    blurb: "List what the state must prove and find the gaps.",
  },
  arraignment: {
    label: "Enter your plea",
    short: "Plea",
    blurb: "The judge reads the charge. Say how you plead.",
  },
  discovery: {
    label: "Get the evidence",
    short: "Evidence",
    blurb: "Ask the prosecutor for the police file and the video.",
  },
  investigation: {
    label: "Gather proof and file motions",
    short: "Motions",
    blurb: "Ask the clerk about subpoenas and file your motions.",
  },
  plea: {
    label: "Answer the plea offer",
    short: "Offer",
    blurb: "Read the offer, ask questions, and decide.",
  },
  pretrial: {
    label: "Get ready for trial",
    short: "Prepare",
    blurb: "File your witness list and exhibits.",
  },
  trial: {
    label: "Tell your side",
    short: "Trial",
    blurb: "Question witnesses and make your points.",
  },
  verdict: {
    label: "Hear the verdict",
    short: "Verdict",
    blurb: "Listen to the verdict, the sentence, and the appeal deadline.",
  },
};

export function stageMeta<T extends { id: string }>(
  stage: T,
  proSe: boolean,
): T & Partial<StageMeta> {
  return proSe ? { ...stage, ...PRO_SE_STAGE_META[stage.id] } : stage;
}

export interface StatuteRef {
  citation: string;
  title: string;
  summary: string;
  elements: string[];
  penalty: string;
}

export interface StateProfile {
  id: string;
  name: string;
  abbr: string;
  /** Trial court of general jurisdiction, e.g. "Superior Court". */
  trialCourt: string;
  /** Court of limited jurisdiction, e.g. "Justice Court" in Nevada. */
  limitedCourt: string;
  /** Who charges the case, e.g. "District Attorney". */
  prosecutor: string;
  arraignment: string;
  bail: string;
  preliminaryHearing: string;
  discovery: { citation: string; summary: string };
  speedyTrial: string;
  ethics: { citation: string; summary: string };
  statutes: Record<ChargeCategory, StatuteRef[]>;
  codeSource: { label: string; url: string };
}

export type MeterKey = "clientTrust" | "caseStrength" | "ethics" | "jury";

export interface Meters {
  clientTrust: number;
  caseStrength: number;
  ethics: number;
  jury: number;
}

/** Meter labels that change when the player speaks for themselves. */
export const PRO_SE_METER_META: Partial<
  Record<MeterKey, { label: string; short: string; hint: string; tone: string }>
> = {
  clientTrust: {
    label: "Your confidence",
    short: "Confidence",
    hint: "Do you trust your preparation and follow the court's rules?",
    tone: "sage",
  },
};

export const METER_META: Record<
  MeterKey,
  { label: string; short: string; hint: string; tone: string }
> = {
  clientTrust: {
    label: "Client trust",
    short: "Trust",
    hint: "Does the client tell you the truth and follow your advice?",
    tone: "sage",
  },
  caseStrength: {
    label: "Case strength",
    short: "Case",
    hint: "How well the file holds up against the state's proof.",
    tone: "brass",
  },
  ethics: {
    label: "Professional conduct",
    short: "Ethics",
    hint: "Your duties under the rules of professional conduct.",
    tone: "parchment",
  },
  jury: {
    label: "Jury sympathy",
    short: "Jury",
    hint: "How a jury is likely to read your client and your theory.",
    tone: "oxblood",
  },
};

/** In a bench trial the same meter measures how the judge reads the case. */
const BENCH_METER_META: Partial<
  Record<MeterKey, { label: string; short: string; hint: string; tone: string }>
> = {
  jury: {
    label: "Judge's view",
    short: "Judge",
    hint: "How the judge is likely to read your client and your theory.",
    tone: "oxblood",
  },
};

export function meterMeta(
  key: MeterKey,
  proSe: boolean,
  bench = false,
): { label: string; short: string; hint: string; tone: string } {
  const base = { ...METER_META[key], ...(bench ? BENCH_METER_META[key] : undefined) };
  return proSe ? { ...base, ...PRO_SE_METER_META[key] } : base;
}

export interface EvidenceItem {
  id: string;
  label: string;
  detail: string;
  side: "defense" | "prosecution" | "neutral";
  /** Second-person label and detail, used when the player represents themselves. */
  proSeLabel?: string;
  proSeDetail?: string;
  /** Object URL for an uploaded photo. */
  image?: string;
}

export interface ClientProfile {
  name: string;
  age: number;
  occupation: string;
  background: string;
  goal: string;
}

export interface Choice {
  id: string;
  /** Short action the student takes, e.g. "Move to suppress the stop". */
  label: string;
  /** One-line hint at the style or risk of the choice. */
  detail: string;
  /** What happens next. Written in second person, past tense. */
  outcome: string;
  /** Why it matters, as a supervising attorney would explain. */
  lesson: string;
  effects: Partial<Meters>;
  /** Recorded as a development in the case file. */
  flag?: string;
}

export interface Beat {
  id: string;
  stage: string;
  scene: string;
  question: string;
  choices: Choice[];
}

export interface ScenarioPack {
  id: string;
  category: ChargeCategory;
  /** Free-text name of the matter, e.g. "Domestic violence". Falls back to the category label. */
  matterType?: string;
  title: string;
  tagline: string;
  keywords: string[];
  client: ClientProfile;
  arrestSummary: string;
  facts: string[];
  evidence: EvidenceItem[];
  /** Extracted upload text, retained as source context for the custom case. */
  sourceMaterial?: string;
  /** Campaign based on a source-document folder. */
  campaignId?: string;
  prosecutor: string;
  prosecutionOffer: string;
  defenseTheory: string;
  /** Short clause naming the case's key dispute, used in self-represented actions. */
  issue?: string;
  /** Second-person facts, used when the player represents themselves. */
  proSeFacts?: string[];
  /** Second-person background, used when the player represents themselves. */
  proSeBackground?: string;
  /** Second-person versions of the client text, used when the player represents themselves. */
  proSe?: {
    arrestSummary?: string;
    exposure?: string;
    goal?: string;
    theory?: string;
  };
  exposure: string;
  beats: Beat[];
}

export type CourtLevel = "general" | "limited";
export type TrialMode = "jury" | "bench";

export interface RunConfig {
  studentName: string;
  stateId: string;
  mode: "random" | "specific" | "custom";
  requestedCharge: string;
  category: ChargeCategory;
  packId: string;
  /** True when the player represents themselves instead of playing counsel. */
  proSe?: boolean;
  /** Which court hears the case. "limited" is a Justice Court type of court. */
  court?: CourtLevel;
  /** Who decides the facts: a jury, or the judge alone. */
  trial?: TrialMode;
}

export type Phase = "landing" | "intake" | "world" | "debrief";

export interface LogEntry {
  stage: string;
  beatId: string;
  choiceId: string;
  choiceLabel: string;
  outcome: string;
  lesson: string;
  effects: Partial<Meters>;
  flag?: string;
}
