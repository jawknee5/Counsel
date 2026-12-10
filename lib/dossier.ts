import type { ChargeCategory, ScenarioPack, StateProfile } from "./types";

export interface ResearchDoc {
  id: string;
  label: string;
  citation?: string;
  body: string;
  bullets?: string[];
}

/** The five documents a student can pull in the law library. */
export function researchDocs(
  state: StateProfile,
  category: ChargeCategory,
): ResearchDoc[] {
  const statutes = state.statutes[category] ?? [];
  const docs: ResearchDoc[] = [];

  statutes.forEach((statute, i) => {
    docs.push({
      id: `${state.id}-${category}-statute-${i}`,
      label: statute.title,
      citation: statute.citation,
      body: statute.summary,
      bullets: statute.elements,
    });
  });

  docs.push({
    id: `${state.id}-${category}-procedure`,
    label: "Arraignment and bail practice",
    citation: "Criminal procedure",
    body: state.arraignment,
  });
  docs.push({
    id: `${state.id}-${category}-discovery`,
    label: "Discovery obligations",
    citation: state.discovery.citation,
    body: state.discovery.summary,
  });
  docs.push({
    id: `${state.id}-${category}-conduct`,
    label: "Professional conduct",
    citation: state.ethics.citation,
    body: state.ethics.summary,
  });

  return docs;
}

export function isReviewed(researched: string[], docId: string): boolean {
  return researched.includes(docId);
}

export interface Dossier {
  theory: string;
  featured: string[];
  note: string;
  signed: boolean;
}

export const EMPTY_DOSSIER: Dossier = {
  theory: "",
  featured: [],
  note: "",
  signed: false,
};

export interface TheoryOption {
  id: string;
  label: string;
  note: string;
}

const CATEGORY_THEORIES: Record<ChargeCategory, TheoryOption[]> = {
  dui: [
    {
      id: "stop",
      label: "Contest the stop",
      note: "Argue the officer lacked reasonable suspicion. If the stop falls, the test result follows.",
    },
    {
      id: "test",
      label: "Attack the chemical test",
      note: "Challenge the device, the operator, and the 15-minute observation period.",
    },
    {
      id: "mitigate",
      label: "Mitigate toward diversion",
      note: "Concede the stop and contest the consequences: treatment, ignition interlock, license work.",
    },
  ],
  theft: [
    {
      id: "intent",
      label: "No intent to deprive",
      note: "A mistake is not a taking. Build the timeline around what you believed.",
    },
    {
      id: "value",
      label: "Fight the value or ownership",
      note: "Value drives the grade. Contest what was taken, who owned it, and what it was worth.",
    },
    {
      id: "restitution",
      label: "Restitution and reduction",
      note: "Accept responsibility where it exists and trade restitution for a lower charge.",
    },
  ],
  drug: [
    {
      id: "search",
      label: "Suppress the search",
      note: "No warrant, no valid exception, no consent. The stop has to be lawful before the search is.",
    },
    {
      id: "possession",
      label: "Dispute constructive possession",
      note: "Proximity is not possession. Put the jacket and the apartment in someone else's name.",
    },
    {
      id: "diversion",
      label: "Diversion and treatment",
      note: "For someone with no record, the best outcome may be a program that keeps the charge off the record.",
    },
  ],
  assault: [
    {
      id: "self-defense",
      label: "Self-defense",
      note: "Force is justified against a threat. Lock the timeline to the shove and the one punch.",
    },
    {
      id: "causation",
      label: "Contest injury and causation",
      note: "The fall, the head injury, and the medical record may not trace back to the blow.",
    },
    {
      id: "identification",
      label: "Identification and provocation",
      note: "A crowded bar at closing time is an identification problem first, and a fight second.",
    },
  ],
};

export function theoryOptions(pack: ScenarioPack, proSe = false): TheoryOption[] {
  return [
    {
      id: "filed",
      label: "Follow the theory in the file",
      note: proSe ? (pack.proSe?.theory ?? pack.defenseTheory) : pack.defenseTheory,
    },
    ...CATEGORY_THEORIES[pack.category],
  ];
}

/** Points added to the final evaluation for work done before court. */
export function preparationBonus(researched: string[], dossier: Dossier): number {
  const docs = Math.min(12, researched.length * 3);
  const signed = dossier.signed ? 8 : 0;
  const featured = Math.min(6, dossier.featured.length * 2);
  return Math.min(22, docs + signed + featured);
}
