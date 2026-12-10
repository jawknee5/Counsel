import type { Beat, ChargeCategory, StateProfile } from "./types";

interface Context {
  client: string;
  charge: string;
  category: ChargeCategory;
  facts: string[];
  evidenceCount: number;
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
  const factB = ctx.facts[1] ?? "The timeline is not yet fully documented.";
  const factC = ctx.facts[2] ?? "Not every exhibit has been reviewed yet.";

  return [
    {
      id: "custom-intake",
      stage: "intake",
      scene: `${client} arrives with a folder of papers and a phone full of photos. You set your own file on the table beside it: ${charge}, in ${ctx.state.name}. ${factA} The client watches you read the first page and says nothing.`,
      question: "How do you open the interview?",
      choices: [
        {
          id: "custom-intake-a",
          label: "Let the client tell it in order",
          detail: "Patient, open-ended",
          outcome:
            "You ask one question and then stay quiet. Twenty minutes later you have names, times, and one detail that is not in the report: who else was there.",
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
            "You read the elements aloud and ask what the client knows about each. The account is narrower, but you now know exactly where the state's proof has to land.",
          lesson:
            "The elements are your interview outline. Every question should connect to something the state must prove.",
          effects: { clientTrust: 2, caseStrength: 9 },
        },
        {
          id: "custom-intake-c",
          label: "Confront the weakest fact first",
          detail: "Direct, high pressure",
          outcome:
            "The client folds their arms. 'I already told the officer that.' You get a short answer and a long silence. The detail you needed stays out of the room.",
          lesson:
            "Confrontation in the first meeting buys information now and costs candor later. Save it for when you have the document in hand.",
          effects: { clientTrust: -9, caseStrength: 4 },
        },
      ],
    },
    {
      id: "custom-assessment",
      stage: "assessment",
      scene: `You spread the file across the table: ${ctx.evidenceCount} exhibits, the report, and the statute. ${factB} The charging language is broad, but the proof has to be specific.`,
      question: "What is the first move on the file?",
      choices: [
        {
          id: "custom-assessment-a",
          label: "Map each element to evidence",
          detail: "Methodical, time-consuming",
          outcome:
            "You draw a grid. Three elements have proof behind them. One has a gap the state will have to fill with inference. You put the gap at the top of the page.",
          lesson:
            "Build the case element by element. The gap you can name is the gap you can attack.",
          effects: { caseStrength: 10, ethics: 3 },
          flag: "Element-by-element case map",
        },
        {
          id: "custom-assessment-b",
          label: "Look for a defect in the seizure",
          detail: "Aggressive, legal theory first",
          outcome:
            "You read the stop and search closely. There is an argument on the scope of the search, but it needs the officer's notes to be sure. You write the question down and move on.",
          lesson:
            "A legal defect can end a case, but only if the record supports it. Theory first, proof second.",
          effects: { caseStrength: 7, jury: -2 },
        },
        {
          id: "custom-assessment-c",
          label: "Call the prosecutor for the offer",
          detail: "Pragmatic, early",
          outcome:
            "The prosecutor gives you a number and a deadline. You write both down. Without your own valuation of the case, the number sounds reasonable.",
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
            "You put the job, the family, and the length of residence on the record. The court releases the client with conditions and a next date. The client exhales.",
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
            "The court sets the scheduled amount. The client cannot make it that day. You spend the afternoon explaining a process you did not try to change.",
          lesson:
            "The schedule is a starting point, not a ruling. Ask for what the client can actually meet.",
          effects: { clientTrust: -7, caseStrength: 2 },
        },
        {
          id: "custom-arraignment-c",
          label: "Challenge probable cause",
          detail: "Technical, preserves the issue",
          outcome:
            "You ask for a probable cause finding on the record and preserve the objection. The court finds cause, but the transcript will show exactly what the state relied on.",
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
      scene: `Discovery arrives as a link and a promise of more. ${factC} The report is three pages. The exhibits are numbered, but two are missing. ${ctx.state.discovery.citation} is the hook you have.`,
      question: "How do you work the file?",
      choices: [
        {
          id: "custom-discovery-a",
          label: "Demand the complete file in writing",
          detail: "Formal, documented",
          outcome:
            "You serve a written demand and calendar the deadline. The missing exhibits arrive four days later, with a note that they were 'located'. The record now shows when.",
          lesson:
            "A written request creates a record. The date matters as much as the document.",
          effects: { caseStrength: 10, ethics: 3 },
          flag: "Written discovery demand served",
        },
        {
          id: "custom-discovery-b",
          label: "Work from the report alone",
          detail: "Efficient, incomplete",
          outcome:
            "You build the theory on the narrative. At the pretrial conference you learn the report left out the second witness. The theory bends.",
          lesson:
            "The report is a summary written by your opponent. The exhibits are the evidence.",
          effects: { caseStrength: -7, clientTrust: -2 },
        },
        {
          id: "custom-discovery-c",
          label: "Subpoena the recordings and logs",
          detail: "Slow, independent",
          outcome:
            "You subpoena the camera footage and the dispatch log. The log shows a nine-minute gap between the call and the stop, and the footage ends before the search.",
          lesson:
            "Records kept by institutions are often more truthful than memories. Go get them.",
          effects: { caseStrength: 9, jury: 3 },
          flag: "Camera and dispatch records subpoenaed",
        },
      ],
    },
    {
      id: "custom-investigation",
      stage: "investigation",
      scene: `You have the file. ${factA} The state's witness list has one name you have not met, and the exhibit list has one item you have not seen. ${client} asks what happens next.`,
      question: "Where do you put your time?",
      choices: [
        {
          id: "custom-investigation-a",
          label: "Interview the witness yourself",
          detail: "Careful, personal",
          outcome:
            "The witness tells you they never saw the part of the event the report attributes to them. You write a memo, not a statement, and do not put words in their mouth.",
          lesson:
            "Interview for information, never for a signature. A witness who feels handled becomes a witness for the other side.",
          effects: { caseStrength: 8, ethics: 4 },
          flag: "Witness interviewed and memo filed",
        },
        {
          id: "custom-investigation-b",
          label: "File the suppression motion",
          detail: "Bold, hearing-dependent",
          outcome:
            "You file the motion with the facts you can prove. The court sets a hearing. The officer's report and the video gap are your whole case, and the prosecutor knows it.",
          lesson:
            "A suppression motion is only as strong as the record you can put in front of the judge.",
          effects: { caseStrength: 9, jury: -2 },
          flag: "Suppression motion filed",
        },
        {
          id: "custom-investigation-c",
          label: "Send an investigator to the scene",
          detail: "Thorough, costly",
          outcome:
            "The investigator photographs the site and measures the distances. The measurements contradict the officer's account of where the client was standing.",
          lesson:
            "Physical facts do not change their story. Measure, photograph, and preserve what the state did not.",
          effects: { caseStrength: 7, jury: 2 },
          flag: "Scene investigation completed",
        },
      ],
    },
    {
      id: "custom-plea",
      stage: "plea",
      scene: `The prosecutor offers a reduced count with a condition and a date. ${client} wants your answer in the hallway, now. The offer is better than the top charge and worse than an acquittal.`,
      question: "What do you do with the offer?",
      choices: [
        {
          id: "custom-plea-a",
          label: "Explain the offer in plain terms",
          detail: "Client-centered",
          outcome:
            "You lay out the sentence, the record, and the collateral consequences. The client asks two good questions and makes the decision themselves. You document the advice.",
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
            "The client signs. Later they tell the probation officer they felt pushed. The plea holds, but the relationship does not.",
          lesson:
            "A plea taken under pressure is still a plea. It is also a complaint waiting to be written.",
          effects: { clientTrust: -10, ethics: -8 },
        },
        {
          id: "custom-plea-c",
          label: "Counter with a lesser count",
          detail: "Negotiation",
          outcome:
            "You offer a lesser included count and a shorter term. The prosecutor pauses, then says he will ask his supervisor. The offer moves for the first time.",
          lesson:
            "Counter with a reason tied to the proof, not with outrage. Prosecutors move when the record gives them a reason.",
          effects: { caseStrength: 6, clientTrust: 4 },
        },
      ],
    },
    {
      id: "custom-pretrial",
      stage: "pretrial",
      scene: `The morning of trial. The file is open, the exhibits are tabbed, and the state has added one late witness. ${factB} The court asks both sides for any remaining issues.`,
      question: "How do you spend the last hour?",
      choices: [
        {
          id: "custom-pretrial-a",
          label: "Write the theory in one paragraph",
          detail: "Disciplined",
          outcome:
            "You write it, read it aloud, and cut it in half. Every question you plan now connects to that paragraph. The case has a spine.",
          lesson:
            "If the theory does not fit on one page, the jury will not be able to hold it either.",
          effects: { caseStrength: 8, ethics: 3 },
          flag: "One-paragraph trial theory",
        },
        {
          id: "custom-pretrial-b",
          label: "Move to exclude the late witness",
          detail: "Procedural",
          outcome:
            "The court allows the witness but limits the testimony to what was disclosed. You get the limit on the record, which is what you actually needed.",
          lesson:
            "Ask for the narrow remedy you can win. A limited witness is better than an excluded witness you cannot get.",
          effects: { caseStrength: 6, jury: 3 },
          flag: "Late witness limited on the record",
        },
        {
          id: "custom-pretrial-c",
          label: "Stipulate to the undisputed facts",
          detail: "Efficient, honest",
          outcome:
            "You agree to the facts nobody contests and save the jury an hour of boring proof. The fight narrows to the one fact that matters.",
          lesson:
            "Concede what you cannot win. It makes your one real point louder.",
          effects: { caseStrength: 5, ethics: 4 },
        },
      ],
    },
    {
      id: "custom-trial",
      stage: "trial",
      scene: `The state calls its first witness. The direct examination is smooth, and the timeline is clean until the moment the witness reaches the search. There, the story skips forward. The jury is taking notes.`,
      question: "How do you cross?",
      choices: [
        {
          id: "custom-trial-a",
          label: "Cross on the gap in the timeline",
          detail: "Precise, documented",
          outcome:
            "You take the witness to the report, then to the video, then to the missing nine minutes. The witness cannot fill the gap. The jury hears it twice.",
          lesson:
            "Cross-examination is a series of short, closed questions. One documented gap is worth ten speeches.",
          effects: { caseStrength: 11, jury: 6 },
          flag: "Timeline gap established on cross",
        },
        {
          id: "custom-trial-b",
          label: "Attack the witness's character",
          detail: "Aggressive, risky",
          outcome:
            "The witness bristles and the jury shifts. The judge sustains an objection and tells you to move on. You have spent your credibility on a point the record did not need.",
          lesson:
            "Credibility attacks must be tied to a fact the jury cares about. Otherwise you look like the aggressor.",
          effects: { caseStrength: -5, jury: -8, ethics: -4 },
        },
        {
          id: "custom-trial-c",
          label: "Keep the cross short and clean",
          detail: "Controlled",
          outcome:
            "Three questions: what the witness saw, what they did not, and when. You sit down. The state's case is narrower than it was an hour ago.",
          lesson:
            "Stop while you are ahead. A short cross the jury understood beats a long one they forgot.",
          effects: { caseStrength: 6, jury: 5 },
        },
      ],
    },
    {
      id: "custom-verdict",
      stage: "verdict",
      scene: `The jury sends a note. They want one exhibit read back. ${client} looks at the table, then at you. The room is very quiet while the judge decides.`,
      question: "What do you ask for?",
      choices: [
        {
          id: "custom-verdict-a",
          label: "Ask for a limiting instruction",
          detail: "Frames the exhibit",
          outcome:
            "The judge reads the exhibit and instructs the jury on what it does not prove. The note goes back with the jury, and the instruction goes with it.",
          lesson:
            "When the jury focuses on one piece of evidence, tell them what it cannot establish.",
          effects: { caseStrength: 7, jury: 4 },
          flag: "Limiting instruction requested",
        },
        {
          id: "custom-verdict-b",
          label: "Object to the read-back",
          detail: "Protective, risky",
          outcome:
            "The judge overrules you and reads it twice. The jury hears your objection and hears the exhibit again. Neither helps.",
          lesson:
            "Do not fight the jury's request for information. Shape it instead.",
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
