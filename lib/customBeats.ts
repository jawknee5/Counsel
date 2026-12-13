import type { Beat, ChargeCategory, StateProfile } from "./types";

interface Context {
  client: string;
  charge: string;
  category: ChargeCategory;
  facts: string[];
  evidenceCount: number;
  evidenceNames?: string[];
  campaignId?: string;
  state: StateProfile;
}

/**
 * A full nine-stage run built from the student's own material.
 * The beats are generic in structure but use the client, charge, and facts
 * that came out of the uploaded documents.
 */
export function buildCustomBeats(ctx: Context): Beat[] {
  const { client, charge } = ctx;
  const factA = ctx.facts[0] ?? "The file does not answer every question yet.";
  const factB = ctx.facts[1] ?? "The uploaded record does not establish this detail yet.";
  const factC = ctx.facts[2] ?? "No other readable case detail was extracted from the exhibits.";
  const factD = ctx.facts[3] ?? "The uploaded record does not establish an additional detail yet.";
  const exhibitNames = ctx.evidenceNames?.length
    ? ctx.evidenceNames.join(", ")
    : "the uploaded exhibits";
  const campaignOpening = ctx.campaignId === "fernley"
    ? `${client}, Mallory Leon Simon is identified in the source materials as the complainant; Marshal Simon is identified as her brother. The redacted reports and defense exhibits contain disputed accounts, not established findings.`
    : ctx.campaignId === "garcia-perla"
      ? `${client} is charged after campsite contact near Gilroy Hot Springs Road and a later reported recovery of property from a waterway. The police report and defendant declaration are accounts to compare, not automatic findings.`
      : `${client} brings ${exhibitNames} for a ${charge} matter in ${ctx.state.name}. ${factA}`;

  return [
    {
      id: "custom-intake",
      stage: "intake",
      scene: `${campaignOpening} You review what the uploads establish and ask about any missing context.`,
      question: "How do you open the interview?",
      choices: [
        {
          id: "custom-intake-a",
          label: "Let the client tell it in order",
          detail: "Patient, open-ended",
          outcome:
            `You listen as ${client} adds context to ${factA.toLowerCase()}, and note what still needs independent confirmation.`,
          lesson:
            "The first interview is for gathering, not for arguing. Silence gives the client room to remember.",
          effects: { clientTrust: 10, caseStrength: 6 },
          flag: "Full client account taken",
        },
        {
          id: "custom-intake-b",
          label: "Walk the elements one by one",
          detail: "Clinical, structured",
          outcome:
            `You review the elements and ask what ${client} knows about each in light of ${factA.toLowerCase()}. Mark anything that needs corroboration.`,
          lesson:
            "The elements are your interview outline. Connect each question to the charge and evidence in this case.",
          effects: { clientTrust: 2, caseStrength: 9 },
        },
        {
          id: "custom-intake-c",
          label: "Confront the weakest fact first",
          detail: "Direct, high pressure",
          outcome:
            `The questions feel abrupt. ${client} gives short answers, so you pause and return to the source documents before asking about ${factA.toLowerCase()}.`,
          lesson:
            "Confrontation in the first meeting buys information now and costs candor later. Save it for when you have the document in hand.",
          effects: { clientTrust: -9, caseStrength: 4 },
        },
      ],
    },
    {
      id: "custom-assessment",
      stage: "assessment",
      scene: `You spread the file across the table: ${ctx.evidenceCount} exhibits (${exhibitNames}) and the applicable statute. ${factB} The charge is ${charge}; the proof has to come from this file.`,
      question: "What is the first move on the file?",
      choices: [
        {
          id: "custom-assessment-a",
          label: "Map each element to evidence",
          detail: "Methodical, time-consuming",
          outcome:
            `You map each element against ${factA.toLowerCase()} and the listed exhibits. Mark unsupported points for investigation instead of treating them as established gaps.`,
          lesson:
            "Build the case element by element. Treat unverified details as questions for investigation, not proven gaps.",
          effects: { caseStrength: 10, ethics: 3 },
          flag: "Element-by-element case map",
        },
        {
          id: "custom-assessment-b",
          label: "Check whether procedure is supported by the record",
          detail: "Aggressive, legal theory first",
          outcome:
            `You compare the procedure described in ${exhibitNames} with ${factB.toLowerCase()}. If the documents do not establish a search or seizure, mark that issue as unverified rather than filing a motion on assumption.`,
          lesson:
            "A procedural issue matters only if the record and governing rule support it. Verify both before relying on it.",
          effects: { caseStrength: 7, jury: -2 },
        },
        {
          id: "custom-assessment-c",
          label: "Call the prosecutor for the offer",
          detail: "Pragmatic, early",
          outcome:
            `The prosecutor explains any terms actually available. You record them and compare them with the uploaded facts before advising ${client}.`,
          lesson:
            "Never price a case before you know what the state can prove. The first offer is a guess about your preparation.",
          effects: { caseStrength: -4, clientTrust: 2 },
        },
      ],
    },
    {
      id: "custom-arraignment",
      stage: "arraignment",
      scene: `The ${ctx.state.trialCourt} calendar is long and the room smells like floor wax. ${client} stands beside you. The clerk reads the charge. ${ctx.state.prosecutor} asks for the schedule and mentions release conditions.`,
      question: "How do you handle bail?",
      choices: [
        {
          id: "custom-arraignment-a",
          label: "Argue release on ties to the community",
          detail: "Full argument, on the record",
          outcome:
            `You rely on stability details actually supported by the file, request appropriate conditions, and confirm the next date with ${client}.`,
          lesson:
            "Bail is about risk and flight, not punishment. Facts about stability belong in the record.",
          effects: { clientTrust: 9, jury: 2 },
          flag: "Release argued on the record",
        },
        {
          id: "custom-arraignment-b",
          label: "Accept the bail schedule",
          detail: "Fast, no argument",
          outcome:
            `The court sets release conditions. You explain the next steps and confirm ${client} understands the schedule and available review process.`,
          lesson:
            "The schedule is a starting point, not a ruling. Ask for what the client can actually meet.",
          effects: { clientTrust: -7, caseStrength: 2 },
        },
        {
          id: "custom-arraignment-c",
          label: "Challenge probable cause",
          detail: "Technical, preserves the issue",
          outcome:
            `You ask the court to identify the basis for the charge using the evidence actually submitted, and preserve any supported objection.`,
          lesson:
            "Even a losing argument can protect the record. Make the state name its proof early.",
          effects: { caseStrength: 7, ethics: 2 },
          flag: "Probable cause challenged",
        },
      ],
    },
    {
      id: "custom-discovery",
      stage: "discovery",
      scene: `You receive the available discovery. ${factC} Compare it with ${exhibitNames} and list records referenced but not yet provided. Verify the current discovery rule at ${ctx.state.discovery.citation}.`,
      question: "How do you work the file?",
      choices: [
        {
          id: "custom-discovery-a",
          label: "Demand the complete file in writing",
          detail: "Formal, documented",
          outcome:
            "You serve a written demand and calendar the deadline. When records arrive, compare them with the uploaded exhibits and record what remains outstanding.",
          lesson:
            "A written request creates a record. The date matters as much as the document.",
          effects: { caseStrength: 10, ethics: 3 },
          flag: "Written discovery demand served",
        },
        {
          id: "custom-discovery-b",
          label: "Work from the uploaded narrative alone",
          detail: "Efficient, incomplete",
          outcome:
            "You build the theory on the uploaded narrative alone. At conference, unreviewed records could change the analysis, so you list what has not been obtained.",
          lesson:
            "The narrative is a summary. Compare each claim against the actual exhibits and source documents.",
          effects: { caseStrength: -7, clientTrust: -2 },
        },
        {
          id: "custom-discovery-c",
          label: "Request records needed to check the file",
          detail: "Slow, independent",
          outcome:
            `You request records that could independently confirm or challenge ${factC.toLowerCase()}. Compare them with ${exhibitNames}; do not assume a recording or a gap exists until a source establishes it.`,
          lesson:
            "Request independent records where they exist, then compare them with the uploaded account before drawing conclusions.",
          effects: { caseStrength: 9, jury: 3 },
          flag: "Records requested to verify uploaded facts",
        },
      ],
    },
    {
      id: "custom-investigation",
      stage: "investigation",
      scene: `You have ${exhibitNames}. ${factA} ${client} asks what additional record or witness could confirm or challenge that account.`,
      question: "Where do you put your time?",
      choices: [
        {
          id: "custom-investigation-a",
          label: "Interview the witness yourself",
          detail: "Careful, personal",
          outcome:
            `You ask the witness what they personally observed about ${factA.toLowerCase()}. You write a neutral memo and identify what still needs corroboration.`,
          lesson:
            "Interview for information, never for a signature. A witness who feels handled becomes a witness for the other side.",
          effects: { caseStrength: 8, ethics: 4 },
          flag: "Witness interviewed and memo filed",
        },
        {
          id: "custom-investigation-b",
          label: "Evaluate a motion tied to documented procedure",
          detail: "Bold, hearing-dependent",
          outcome:
            `You identify what legal issue, if any, is supported by ${exhibitNames}. Before filing, verify the governing rule and connect every factual assertion to ${factB.toLowerCase()}.`,
          lesson:
            "A motion must identify a legal basis and cite facts supported by the record. Do not assume a search, seizure, or violation the uploads do not establish.",
          effects: { caseStrength: 9, jury: -2 },
          flag: "Potential motion issue documented for rule verification",
        },
        {
          id: "custom-investigation-c",
          label: "Send an investigator to the scene",
          detail: "Thorough, costly",
          outcome:
            `The investigator documents relevant locations and compares them with ${factB.toLowerCase()}. Findings may corroborate or challenge the account; the file does not predetermine which.`,
          lesson:
            "Document the physical scene carefully, preserve your methods, and compare results with the source material without presuming the outcome.",
          effects: { caseStrength: 7, jury: 2 },
          flag: "Scene investigation completed",
        },
      ],
    },
    {
      id: "custom-plea",
      stage: "plea",
      scene: `${client} asks whether to accept any offer that may be made. Compare written terms, if provided, with ${factA.toLowerCase()} and the exhibits before advising.`,
      question: "What do you do with the offer?",
      choices: [
        {
          id: "custom-plea-a",
          label: "Explain the offer in plain terms",
          detail: "Client-centered",
          outcome:
            `You explain only terms actually in the offer, identify what the file cannot yet answer, and let ${client} decide after informed advice.`,
          lesson:
            "The client decides. Your job is to make the consequences clear enough to decide with.",
          effects: { clientTrust: 9, ethics: 5 },
          flag: "Plea advice documented",
        },
        {
          id: "custom-plea-b",
          label: "Press the client to take it",
          detail: "Risk-averse, heavy-handed",
          outcome:
            `${client} feels pressured and stops sharing information. You pause, explain the options neutrally, and document their decision.`,
          lesson:
            "A plea taken under pressure is still a plea. It is also a complaint waiting to be written.",
          effects: { clientTrust: -10, ethics: -8 },
        },
        {
          id: "custom-plea-c",
          label: "Counter with a lesser count",
          detail: "Negotiation",
          outcome:
            `You make a counterproposal tied to ${factB.toLowerCase()} and the exhibits. The prosecutor evaluates it against the actual record.`,
          lesson:
            "Counter with a reason tied to the proof, not with outrage. Prosecutors move when the record gives them a reason.",
          effects: { caseStrength: 6, clientTrust: 4 },
        },
      ],
    },
    {
      id: "custom-pretrial",
      stage: "pretrial",
      scene: `The file is open and the exhibits are tabbed. Recheck the material issue before trial. ${factB} The court asks both sides for any remaining issues.`,
      question: "How do you spend the last hour?",
      choices: [
        {
          id: "custom-pretrial-a",
          label: "Write the theory in one paragraph",
          detail: "Disciplined",
          outcome:
            `You assemble the final theory around ${factA.toLowerCase()} and ${exhibitNames}. Each proposed point has a source, each inference is labelled, and the charge elements are separated from what the documents actually show.`,
          lesson:
            "A concise theory helps the decision-maker follow source-supported facts and the issue that remains disputed.",
          effects: { caseStrength: 8, ethics: 3 },
          flag: "One-paragraph trial theory",
        },
        {
          id: "custom-pretrial-b",
          label: "Address any undisclosed material",
          detail: "Procedural",
          outcome:
            "You ask the court to address the specific disclosure issue shown by the file and request a proportionate remedy.",
          lesson:
            "Ask for a remedy supported by the actual disclosure record and proportionate to any demonstrated prejudice.",
          effects: { caseStrength: 6, jury: 3 },
          flag: "Disclosure issue addressed on the record",
        },
        {
          id: "custom-pretrial-c",
          label: "Stipulate to the undisputed facts",
          detail: "Efficient, honest",
          outcome:
            `You identify facts actually undisputed by the source documents and stipulate only to those. The remaining issue stays tied to ${factA.toLowerCase()}.`,
          lesson:
            "Concede what you cannot win. It makes your one real point louder.",
          effects: { caseStrength: 5, ethics: 4 },
        },
      ],
    },
    {
      id: "custom-trial",
      stage: "trial",
      scene: `The state calls its first witness. The testimony is measured against the record: ${factA} You keep the relevant exhibit, ${exhibitNames}, in view as the witness explains the events.`,
      question: `What question tests the witness's account of ${factA.toLowerCase()}?`,
      choices: [
        {
          id: "custom-trial-a",
          label: "Question the witness against the record",
          detail: "Precise, documented",
          outcome:
            `You ask the witness to compare their account of ${factA.toLowerCase()} with ${exhibitNames}. The fact-finder hears what the source material does and does not establish.`,
          lesson:
            "Cross-examination is a series of short, closed questions. A documented fact is more persuasive than unsupported argument.",
          effects: { caseStrength: 11, jury: 6 },
          flag: "Record-based question asked on cross",
        },
        {
          id: "custom-trial-b",
          label: "Attack the witness's character",
          detail: "Aggressive, risky",
          outcome:
            `The witness bristles and the fact-finder shifts. The judge sustains an objection and tells you to move on. Your question is redirected to the source: ${factD}.`,
          lesson:
            "Credibility questions should test material inconsistencies supported by the record, not attack character without a factual basis.",
          effects: { caseStrength: -5, jury: -8, ethics: -4 },
        },
        {
          id: "custom-trial-c",
          label: "Keep the cross short and clean",
          detail: "Controlled",
          outcome:
            "You ask what the witness saw, what they could not see, and how that matches the record. You sit down. The state's case is narrower than it was an hour ago.",
          lesson:
            "Stop while you are ahead. A focused cross the fact-finder understands beats a long one that obscures the issue.",
          effects: { caseStrength: 6, jury: 5 },
        },
      ],
    },
    {
      id: "custom-verdict",
      stage: "verdict",
      scene: `The fact-finder asks to review ${exhibitNames}. ${client} looks at the table, then at you. The court waits for your response.`,
      question: "What do you ask for?",
      choices: [
        {
          id: "custom-verdict-a",
          label: "Ask for a limiting instruction",
          detail: "Frames the exhibit",
          outcome:
            "The judge reads the exhibit and explains what it does and does not establish for the fact-finder.",
          lesson:
            "When the fact-finder focuses on one piece of evidence, identify its limits accurately.",
          effects: { caseStrength: 7, jury: 4 },
          flag: "Limiting instruction requested",
        },
        {
          id: "custom-verdict-b",
          label: "Object to the read-back",
          detail: "Protective, risky",
          outcome:
            "The judge overrules you and reads it twice. The fact-finder hears the objection and then reviews the exhibit anyway. Neither helps.",
          lesson:
            "Do not fight a request to review evidence. Ask the court to clarify its proper scope.",
          effects: { caseStrength: -4, jury: -4 },
        },
        {
          id: "custom-verdict-c",
          label: "Prepare the client for either outcome",
          detail: "Client-centered",
          outcome:
            "You tell the client what happens if the verdict is guilty, who speaks at sentencing, and what you will do next. The client's hands stop shaking.",
          lesson:
            "Representation does not stop at the verdict. The client needs the plan before the news.",
          effects: { clientTrust: 8, ethics: 4 },
          flag: "Post-verdict plan explained",
        },
      ],
    },
  ];
}
