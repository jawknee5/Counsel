import type { ChargeCategory, ScenarioPack } from "./types";
import { DUI_THEFT_PACKS } from "./scenarios-dui-theft";
import { DRUG_ASSAULT_PACKS } from "./scenarios-drug-assault";

export const ALL_PACKS: ScenarioPack[] = [
  ...DUI_THEFT_PACKS,
  ...DRUG_ASSAULT_PACKS,
];

export function packsFor(category: ChargeCategory): ScenarioPack[] {
  return ALL_PACKS.filter((pack) => pack.category === category);
}

function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Find the pack that best fits a student's typed charge or issue.
 * Falls back to null when nothing matches, so the caller can offer a category.
 */
export function matchPack(
  query: string,
  category: ChargeCategory,
): { pack: ScenarioPack; score: number } | null {
  const q = normalise(query);
  if (!q) return null;
  const words = q.split(" ").filter((w) => w.length > 2);

  let best: { pack: ScenarioPack; score: number } | null = null;

  for (const pack of packsFor(category)) {
    let score = 0;
    const haystack = normalise(
      [pack.title, pack.tagline, pack.keywords.join(" "), pack.arrestSummary].join(" "),
    );
    for (const keyword of pack.keywords) {
      const k = normalise(keyword);
      if (k && (q.includes(k) || k.includes(q))) score += 5;
    }
    for (const word of words) {
      if (haystack.includes(word)) score += 1;
    }
    if (!best || score > best.score) best = { pack, score };
  }

  return best && best.score > 0 ? best : null;
}

export function pickPack(
  category: ChargeCategory,
  requestedCharge: string,
  mode: "random" | "specific",
): ScenarioPack {
  if (mode === "random") {
    const pool = category ? packsFor(category) : ALL_PACKS;
    const source = pool.length > 0 ? pool : ALL_PACKS;
    return source[Math.floor(Math.random() * source.length)];
  }
  const matched = matchPack(requestedCharge, category);
  if (matched) return matched.pack;
  const pool = packsFor(category);
  return pool[0] ?? ALL_PACKS[0];
}

/** Short display label for the charge, built from the pack's category. */
export function chargeLabel(pack: ScenarioPack): string {
  return pack.title;
}
