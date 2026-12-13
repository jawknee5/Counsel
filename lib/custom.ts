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
  error?: string;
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
  campaignId?: string;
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
  const { state, notes } = input;
  const files = dedupeFiles(input.files).slice(0, 25);
  const rawCombined = files.map((file) => file.text).filter(Boolean).join("\n");
  const combined = input.campaignId ? `${input.campaignId.toUpperCase()} CAMPAIGN SOURCE MATERIAL\n${rawCombined}` : rawCombined;
  const typedMatter = input.matterType?.trim() ? matchMatter(input.matterType) : null;
  const detectedMatter = typedMatter ?? matchMatter(combined);
  const allSentences = Array.from(new Set(sentences(rawCombined)));
  const campaignDefaults = input.campaignId === "fernley"
    ? { category: "assault" as const, matterType: "Domestic-violence allegation", clientName: "Johnathan Raias Rodriquez", venue: "Nevada misdemeanor case 25CR430 3F" }
    : input.campaignId === "garcia-perla"
      ? { category: "drug" as const, matterType: "Campsite search and property-trail case", clientName: "Johnathan Raias Rodriquez", venue: "Santa Clara County case F2600922" }
      : null;
  const category = campaignDefaults?.category ?? detectedMatter?.category ?? input.category;
  const matterType = input.matterType?.trim() || campaignDefaults?.matterType || detectedMatter?.label || CATEGORY_META[category].label;
  const clientName = input.clientName.trim() || campaignDefaults?.clientName || "the client";
  const statutes = state.statutes[category];
  const status = statutes[0];

  const factPool = allSentences.filter((line) => {
    const lower = line.toLowerCase();
    return KEYWORDS[category].some((keyword) => lower.includes(keyword));
  });
  // Prefer charge-matched details from any readable upload, including OCR text.
  // If none exist, keep the facts empty of invented default-case allegations.
  const extracted = input.campaignId
    ? allSentences.filter((line) => !/CAMPAIGN SOURCE MATERIAL/i.test(line))
    : factPool.length > 0 ? factPool : allSentences;
  const suppliedNotes = notes.trim() ? sentences(notes).slice(0, 4) : [];
  const facts = extracted.length > 0
    ? extracted
    : suppliedNotes.length > 0
      ? suppliedNotes
      : ["The uploaded material has no readable case details yet. Review each exhibit and ask the client to fill in the gaps."];

  const evidence: EvidenceItem[] = files.map((file, index) => ({
    id: `upload-${index}`,
    label: file.name,
    detail: file.text.trim()
      ? `${file.kind === "image" ? "Text recognized in photo: " : "Extracted text: "}${file.text.replace(/\s+/g, " ").trim().slice(0, 110)}…`
      : file.error
        ? `Extraction failed: ${file.error}`
        : file.kind === "image"
          ? "Uploaded photo, filed as an exhibit. No readable text was recognized."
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
    id: input.campaignId ? `campaign-${input.campaignId}` : `custom-${state.id}-${category}-${files.length}-${clientName.length}`,
    category,
    matterType,
    campaignId: input.campaignId,
    title: input.campaignId === "fernley"
      ? "State of Nevada v. Rodriquez · Fernley BWC & TPO file"
      : input.campaignId === "garcia-perla"
        ? "People v. Rodriquez · Campsite property-trail file"
        : `State v. ${lastInitial(clientName) || "Client"}`,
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
    sourceMaterial: combined,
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
    prosecutionOffer: input.campaignId
      ? "No verified written offer is present in the campaign source bundle. Review and record any actual offer before advising or deciding."
      : "No offer is on paper yet. The prosecutor wants to see what you do with the file.",
    defenseTheory:
      notes.trim() || (input.campaignId === "fernley"
        ? "The defense disputes whether the State can prove the charged elements. Test the redacted incident record, the documented request for body-worn camera footage, the complainant's attributed written communications, and the defense exhibits; distinguish allegations, advocacy claims, and independently verified facts."
        : input.campaignId === "garcia-perla"
          ? "The defense disputes whether the State can prove knowing possession or a lawful search. Compare the initial trespass warning with the later waterway recovery, test the consent and detention sequence, and audit every item in the property trail against the reports and declaration. Treat disputed accounts as disputed."
          : `The state must prove every element of ${status?.title ?? "the charge"} beyond a reasonable doubt with admissible evidence in this file.`),
    exposure: status?.penalty ?? "Exposure depends on the final charge and the record.",
    beats: buildCustomBeats({
      client: clientName,
      charge: status?.title ?? matterType,
      category,
      facts,
      evidenceCount: evidence.length,
      evidenceNames: evidence.map((item) => item.label),
      campaignId: input.campaignId,
      state,
    }),
  };
}
