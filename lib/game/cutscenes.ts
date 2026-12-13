import type { Run } from "../engine";

export interface CaseScene {
  id: string;
  title: string;
  chapter: string;
  mood: string;
  narration: string[];
  practiceNote: string;
  visual: "rain" | "headlights" | "evidence" | "streetlight" | "courtroom" | "epilogue";
}

export function availableCaseScenes(run: Run): CaseScene[] {
  const reached = new Set(run.log.map((entry) => entry.stage));
  const client = run.pack.client.name;
  const facts = run.pack.facts;
  const evidence = run.pack.evidence.filter((item) => item.id !== "upload-none");
  const exhibitName = evidence[0]?.label ?? "the case file";
  const campaignId = run.pack.campaignId;
  const scenes: CaseScene[] = [];

  const opening = campaignId === "fernley"
    ? {
        title: "Fernley after midnight",
        mood: "Rain lashes the courthouse windows. A dispatch radio cracks once, then goes silent.",
        lines: [
          "The town is fictional; the case file is not. Inside the folder: a redacted complaint, an incomplete incident narrative, and a reported dispute over body-camera production.",
          "Mallory Leon Simon is identified as the complainant. Marshal Simon is her brother. The names stay separate; every claim waits for its source.",
          facts[0] ?? "The complete incident narrative is not available in the supplied materials.",
        ],
      }
    : campaignId === "garcia-perla"
      ? {
          title: "Where the road goes dark",
          mood: "Headlights sweep across a cut fence. Water moves beneath the brush; a radio call breaks the quiet.",
          lines: [
            "This is fictional staging, not new evidence. The case file describes a campsite warning followed by later contact and reported property recovery near a waterway.",
            facts[0] ?? "The timeline needs to be checked against the original records.",
            "The warning, search, consent, recovery and custody of each item are separate questions. The documents—not the atmosphere—must answer them.",
          ],
        }
      : {
          title: "A file after dark",
          mood: "Rain gathers at the curb; the courthouse clock keeps moving.",
          lines: [
            `${client} has brought ${evidence.map((item) => item.label).join(", ") || "a case file"}.`,
            facts[0] ?? "The uploaded file has no readable case facts yet.",
            "The town is dramatic staging. The case begins with what the documents actually say.",
          ],
        };
  scenes.push({
    id: "opening-night",
    title: opening.title,
    chapter: "Prologue",
    mood: opening.mood,
    narration: opening.lines,
    practiceNote: "Atmosphere is not evidence. Separate source-supported facts from dramatic staging and keep each disputed claim attributed.",
    visual: campaignId === "garcia-perla" ? "headlights" : "rain",
  });

  if (reached.has("discovery") || reached.has("investigation") || reached.has("plea") || reached.has("pretrial") || reached.has("trial") || run.done) {
    scenes.push({
      id: "paper-trail",
      title: campaignId === "fernley" ? "The recording that isn't here" : campaignId === "garcia-perla" ? "Consent in the dark" : "The paper trail",
      chapter: "Discovery",
      mood: "A fluorescent light hums over the records table. The clock keeps ticking while the pages are compared.",
      narration: [
        `The next source to examine is ${exhibitName}.`,
        facts[3] ?? facts[1] ?? "The file leaves another question open.",
        "The ticking clock is theatrical framing only. Log what was requested, what arrived, and which original record remains unreviewed.",
      ],
      practiceNote: "Compare each copy with its original, identify who produced it, and track material requested but not received without assuming why it is absent.",
      visual: "evidence",
    });
  }

  if (reached.has("investigation") || reached.has("plea") || reached.has("pretrial") || reached.has("trial") || run.done) {
    const fernley = campaignId === "fernley";
    const creek = campaignId === "garcia-perla";
    scenes.push({
      id: "streetlight-lead",
      title: fernley ? "Two names. Two accounts." : creek ? "The water keeps moving" : "Under the streetlight",
      chapter: "Investigation",
      mood: fernley
        ? "A phone lights up in the rain. The names on the screen must not be confused."
        : creek
          ? "A flashlight beam cuts over the waterline. Every recovered item needs its own trail."
          : "A distant siren fades; the next question comes into focus.",
      narration: [
        facts[4] ?? facts[2] ?? facts[0] ?? "The file leaves a question open.",
        facts[5] ?? facts[1] ?? "The source does not establish what happened next.",
        fernley
          ? "Authenticate the original communications and verify the order's terms; do not turn either side's account into a finding."
          : creek
            ? "Compare the warning, search, recovery location and property ledger. A missing link is a question to investigate, not proof of tampering."
            : "No new witness, event, or recording is introduced here. Verify leads through lawful requests and reliable sources.",
      ],
      practiceNote: "Use neutral questions, preserve exact wording, and distinguish firsthand observation from inference or hearsay.",
      visual: campaignId === "garcia-perla" ? "headlights" : "streetlight",
    });
  }

  if (reached.has("trial") || run.done) {
    scenes.push({
      id: "courtroom-threshold",
      title: "Before the doors open",
      chapter: run.config.trial === "bench" ? "Bench trial" : "Trial",
      mood: "The corridor lights snap on. Footsteps approach, then stop outside the courtroom door.",
      narration: [
        `The file identifies ${exhibitName} as a source to examine.`,
        facts[7] ?? facts[6] ?? "The trial record must be built from authenticated evidence.",
        "The corridor and footsteps are dramatic staging only. The fact-finder decides from admitted evidence and applicable law.",
      ],
      practiceNote: run.config.proSe
        ? "Self-represented people follow the same court rules as lawyers. Verify local procedure, organize exhibits, and ask the clerk about logistics."
        : "Connect every question and exhibit to an element, preserve objections respectfully, and avoid arguing facts not in evidence.",
      visual: "courtroom",
    });
  }

  if (run.done) {
    scenes.push({
      id: "closing-record",
      title: campaignId === "fernley" ? "The last page stays open" : campaignId === "garcia-perla" ? "What the evidence can carry" : "After the verdict",
      chapter: "Epilogue",
      mood: "The courtroom empties. One desk lamp stays lit over the written record.",
      narration: [
        facts[8] ?? "The supplied materials do not establish a real-world outcome.",
        "The simulation's result is not a real court ruling. Request the written order, confirm dates and review deadlines, and preserve the record.",
        "Outside, the town exhales. The unanswered questions remain tied to sources, not suspicion.",
      ],
      practiceNote: "Distinguish the simulation outcome from any real case result. Use the actual written order and official court sources for next steps.",
      visual: "epilogue",
    });
  }

  return scenes;
}

export function nextSceneIndex(index: number, direction: -1 | 1, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(length - 1, index + direction));
}
