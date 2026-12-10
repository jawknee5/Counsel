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
      : `A ${CATEGORY_META[category].label.toLowerCase()} matter built from your material.`);

  return {
    id: `custom-${state.id}-${category}-${files.length}-${clientName.length}`,
    category,
    title: `State v. ${lastInitial(clientName) || "Client"}`,
    tagline: `Custom case · ${files.length} uploaded ${files.length === 1 ? "file" : "files"}`,
    keywords: [CATEGORY_META[category].short, ...KEYWORDS[category].slice(0, 4)],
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
      charge: status?.title ?? CATEGORY_META[category].label,
      category,
      facts,
      evidenceCount: evidence.length,
      state,
    }),
  };
}
