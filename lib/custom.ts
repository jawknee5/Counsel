import type {
  ChargeCategory,
  EvidenceItem,
  ScenarioPack,
  StateProfile,
} from "./types";
import { CATEGORY_META } from "./types";
import { buildCustomBeats } from "./customBeats";

export interface ExtractedFile {
  name: string;
  type: string;
  kind: "document" | "image" | "other";
  text: string;
  size: number;
  preview?: string;
}

export interface CustomInput {
  files: ExtractedFile[];
  category: ChargeCategory;
  /** Matter type the player typed, or the one read from the files. */
  matterType?: string;
  clientName: string;
  notes: string;
  state: StateProfile;
}

const KEYWORDS: Record<ChargeCategory, string[]> = {
  dui: ["dui", "drunk", "driving under", "breath", "blood alcohol", "23152", "dwi", "field sobriety"],
  theft: ["theft", "steal", "stole", "burglary", "shoplift", "embezzle", "larceny", "robbery", "breaking and entering"],
  drug: ["drug", "possession", "controlled substance", "cocaine", "heroin", "meth", "marijuana", "fentanyl", "paraphernalia", "narcotic"],
  assault: ["assault", "battery", "fight", "punch", "struck", "self-defense", "self defense", "strangulation", "domestic violence"],
};

// Named matters, used to name the case from the uploaded text. Each one maps
// to the law bucket that supplies the statutes.
const MATTER_TYPES: Array<{
  label: string;
  category: ChargeCategory;
  phrases: string[];
}> = [
  {
    label: "Driving under the influence",
    category: "dui",
    phrases: [
      "driving under the influence",
      "drunk driving",
      "impaired driving",
      "dui",
      "dwi",
      "23152",
      "breath test",
      "blood alcohol",
      "field sobriety",
    ],
  },
  { label: "Burglary", category: "theft", phrases: ["burglary", "breaking and entering", "unlawful entry"] },
  { label: "Robbery", category: "theft", phrases: ["robbery", "stole by force", "armed robbery"] },
  { label: "Embezzlement", category: "theft", phrases: ["embezzle", "embezzlement", "misappropriated funds"] },
  { label: "Shoplifting", category: "theft", phrases: ["shoplift", "shoplifting", "loss prevention"] },
  { label: "Theft", category: "theft", phrases: ["theft", "larceny", "stolen property", "petty theft", "grand theft"] },
  { label: "Possession for sale", category: "drug", phrases: ["possession for sale", "intent to sell", "intent to distribute", "with intent to deliver"] },
  { label: "Drug possession", category: "drug", phrases: ["controlled substance", "drug possession", "cocaine", "methamphetamine", "heroin", "fentanyl", "marijuana", "paraphernalia"] },
  { label: "Domestic violence", category: "assault", phrases: ["domestic violence", "domestic battery", "strangulation", "family member", "household member", "intimate partner"] },
  { label: "Assault with a deadly weapon", category: "assault", phrases: ["assault with a deadly weapon", "deadly weapon", "brandished"] },
  { label: "Battery", category: "assault", phrases: ["battery", "punched", "struck", "slapped"] },
  { label: "Assault", category: "assault", phrases: ["assault", "fight", "self-defense", "self defense"] },
];

/** Finds a named matter in the text, or nothing when no phrase matches. */
export function matchMatter(text: string): { category: ChargeCategory; label: string } | null {
  const haystack = text.toLowerCase();
  let best: { category: ChargeCategory; label: string } | null = null;
  let bestScore = 0;
  for (const matter of MATTER_TYPES) {
    let score = 0;
    for (const phrase of matter.phrases) {
      if (haystack.includes(phrase)) score += phrase.length > 6 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = { category: matter.category, label: matter.label };
    }
  }
  return best;
}

/** Names the matter from the file text, and picks the law bucket it belongs to. */
export function detectMatter(text: string): { category: ChargeCategory; label: string } {
  const best = matchMatter(text);
  if (best) return best;
  const category = detectCategory(text);
  return { category, label: CATEGORY_META[category].label };
}

export function detectCategory(text: string): ChargeCategory {
  const haystack = text.toLowerCase();
  let best: ChargeCategory = "theft";
  let bestScore = 0;
  for (const category of Object.keys(KEYWORDS) as ChargeCategory[]) {
    let score = 0;
    for (const keyword of KEYWORDS[category]) {
      if (haystack.includes(keyword)) score += keyword.length > 6 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = category;
    }
  }
  return best;
}

const FALLBACK_FACTS: Record<ChargeCategory, string[]> = {
  dui: [
    "The traffic stop began before any test was given.",
    "The chemical test result is the center of the state's case.",
    "The client says the driving was short and the stop was not explained.",
  ],
  theft: [
    "The value of what was taken drives the grade of the charge.",
    "The state's proof depends on ownership and intent.",
    "The client says the items were taken by mistake or with permission.",
  ],
  drug: [
    "The search came before any warrant was produced.",
    "The state must tie the items to the client, not just to the place.",
    "The client denies knowing what was in the container.",
  ],
  assault: [
    "The injury and the cause of the injury are separate questions.",
    "Witnesses gave different accounts of who started the contact.",
    "The client says the force was used to stop a threat.",
  ],
};

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 30 && line.length < 280);
}

function lastInitial(value: string): string {
  return value.trim().split(/\s+/).slice(-1)[0] ?? "";
}

function fileKey(file: { name: string; size: number }): string {
  return `${file.name.trim().toLowerCase()}::${file.size}`;
}

/** Remove repeated uploads before they become exhibits or facts. */
export function dedupeFiles(files: ExtractedFile[]): ExtractedFile[] {
  const seen = new Set<string>();
  return files.filter((file) => {
    const key = fileKey(file);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function buildCustomPack(input: CustomInput): ScenarioPack {
  const { category, state, notes } = input;
  const matterType = input.matterType?.trim() || CATEGORY_META[category].label;
  const files = dedupeFiles(input.files).slice(0, 12);
  const documents = files.filter((file) => file.kind === "document" && file.text.trim());
  const combined = documents.map((file) => file.text).join("\n");
  const allSentences = Array.from(new Set(sentences(combined)));
  const clientName = input.clientName.trim() || "the client";
  const statutes = state.statutes[category];
  const status = statutes[0];

  const factPool = allSentences.filter((line) => {
    const lower = line.toLowerCase();
    return KEYWORDS[category].some((keyword) => lower.includes(keyword));
  });
  // Facts come from the uploaded text. Only an empty file falls back to
  // category prompts, so the file never mixes in a contradictory fact.
  const extracted = (factPool.length > 0 ? factPool : allSentences).slice(0, 4);
  const facts = extracted.length > 0 ? extracted : FALLBACK_FACTS[category];

  const evidence: EvidenceItem[] = files.slice(0, 8).map((file, index) => ({
    id: `upload-${index}`,
    label: file.name,
    detail:
      file.kind === "image"
        ? "Uploaded photo, filed as an exhibit."
        : file.text.trim()
          ? `${file.text.replace(/\s+/g, " ").trim().slice(0, 110)}…`
          : "Uploaded file. No readable text was found; treated as a documentary exhibit.",
    side: file.kind === "image" ? "defense" : "neutral",
    image: file.preview,
  }));

  const summary =
    allSentences[0] ??
    (notes.trim()
      ? notes.trim()
      : `A ${matterType.toLowerCase()} matter built from your material.`);

  return {
    id: `custom-${state.id}-${category}-${files.length}-${clientName.length}`,
    category,
    matterType,
    title: `State v. ${lastInitial(clientName) || "Client"}`,
    tagline: `Custom case · ${files.length} uploaded ${files.length === 1 ? "file" : "files"}`,
    keywords: [matterType, CATEGORY_META[category].short, ...KEYWORDS[category].slice(0, 4)],
    client: {
      name: clientName,
      age: 0,
      occupation: "Client",
      background:
        notes.trim() ||
        summary ||
        "The client is here because of the documents you were given.",
      goal: "Resolve the matter with the least harm to work, family, and record.",
    },
    arrestSummary: summary,
    facts,
    evidence:
      evidence.length > 0
        ? evidence
        : [
            {
              id: "upload-none",
              label: "No exhibits yet",
              detail: "Add files to build the exhibit list.",
              side: "neutral",
            },
          ],
    prosecutor: state.prosecutor,
    prosecutionOffer:
      "No offer is on paper yet. The prosecutor wants to see what you do with the file.",
    defenseTheory:
      notes.trim() ||
      `The state cannot prove every element of ${status?.title ?? "the charge"} beyond a reasonable doubt with the material in this file.`,
    exposure: status?.penalty ?? "Exposure depends on the final charge and the record.",
    beats: buildCustomBeats({
      client: clientName,
      charge: status?.title ?? matterType,
      category,
      facts,
      evidenceCount: evidence.length,
      state,
    }),
  };
}
