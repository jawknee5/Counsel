import { benchText } from "./bench";
import { ALL_PACKS } from "./scenarios";
import { CATEGORY_META, type Choice, type ScenarioPack } from "./types";

// Courtroom decisions for a person who represents themselves.
// The steps are procedural, but every scene and outcome names the case's
// charge, key evidence, and one fact from the file, so each case reads
// differently.

export interface ProSeBeat {
  id: string;
  scene: string;
  question: string;
  choices: Choice[];
}

const BEATS: Record<string, Omit<ProSeBeat, "id">> = {
  intake: {
    scene:
      "You are at the courthouse with your papers. You have no lawyer. The charge is {charge}. One fact stands out: {fact}",
    question: "What do you do first?",
    choices: [
      {
        id: "pro-se-intake-a",
        label: "Ask the clerk for the forms and the next date",
        detail: "The clerk can explain the process, not the law.",
        outcome:
          "The clerk gives you the forms and writes the next date on a slip of paper. The form lists the charge: {charge}. You put it in your folder and read it twice.",
        lesson:
          "The clerk is the front door to the process. Ask for forms and dates, not legal advice.",
        effects: { caseStrength: 3, ethics: 2 },
      },
      {
        id: "pro-se-intake-b",
        label: "Ask the judge for more time to find a lawyer",
        detail: "A short delay is better than a rushed decision.",
        outcome:
          "The judge asks if you want to represent yourself. You say you are not sure. The judge gives you two weeks and tells you to come back with an answer. You use the time to read the report about the {evidence}.",
        lesson:
          "You can ask for time. Say why you need it, and come back on the date the judge sets.",
        effects: { caseStrength: 2, clientTrust: 4 },
      },
      {
        id: "pro-se-intake-c",
        label: "Ask the clerk how to put {evidence} in your case file",
        detail: "Say you will represent yourself, then ask about the exhibit.",
        outcome:
          "The clerk explains the exhibit form and how to file a copy of {evidence}. You write each step down and repeat the date back.",
        lesson:
          "Say clearly that you represent yourself. Ask the judge to explain each step until you understand it.",
        effects: { ethics: 3, caseStrength: 2 },
      },
    ],
  },
  assessment: {
    scene:
      "You read the charging document at the library table. The statute lists the elements, but you do not have {evidence} yet.",
    question: "How do you test the charge?",
    choices: [
      {
        id: "pro-se-assessment-a",
        label: "Write each element on a page and match it to the facts",
        detail: "The state must prove every element.",
        outcome:
          "You make a chart. Two elements have no evidence behind them. You mark those lines. You also write down one fact from the report: {fact}",
        lesson:
          "Write the elements down and check each one against the evidence. A gap is your best argument.",
        effects: { caseStrength: 5 },
      },
      {
        id: "pro-se-assessment-b",
        label: "Ask the clerk how to get {evidence}",
        detail: "You can ask for {evidence}.",
        outcome:
          "The clerk gives you a discovery request form for {evidence} and tells you to file it and serve the prosecutor. You do both and keep a copy.",
        lesson:
          "Ask for {evidence} in writing. Keep proof that you sent it.",
        effects: { caseStrength: 3, ethics: 2 },
      },
      {
        id: "pro-se-assessment-c",
        label: "Ask for a public defender application",
        detail: "Free help may be available.",
        outcome:
          "The clerk gives you the form and explains the income rules. You may qualify for free counsel on the {charge} charge.",
        lesson:
          "Ask about a public defender before you decide to go alone. Free help is not a failure.",
        effects: { clientTrust: 4, ethics: 2 },
      },
    ],
  },
  arraignment: {
    scene:
      "The judge reads the charge: {charge}. The prosecutor sits at the next table. You stand at the lectern alone.",
    question: "The judge asks how you plead.",
    choices: [
      {
        id: "pro-se-arraignment-a",
        label: "Plead not guilty and ask for {evidence}",
        detail: "A not guilty plea keeps your options open.",
        outcome:
          "The judge accepts the plea and sets a discovery deadline for {evidence}. You write the date down before you leave the lectern.",
        lesson:
          "A not guilty plea does not end the case. It gives you time to read the evidence.",
        effects: { caseStrength: 4 },
      },
      {
        id: "pro-se-arraignment-b",
        label: "Ask the judge to explain the bail conditions",
        detail: "You must follow every condition.",
        outcome:
          "The judge explains each condition slowly. You ask about the curfew and the no-contact order, and you write both down.",
        lesson:
          "Ask about any condition you do not understand. A violation can add a new charge.",
        effects: { clientTrust: 4, ethics: 2 },
      },
      {
        id: "pro-se-arraignment-c",
        label: "Ask for time before you enter a plea",
        detail: "Do not plead before you understand the charge.",
        outcome:
          "The judge gives you one week. You use it to read the report about the {evidence} and look for help.",
        lesson:
          "You can ask for time. Do not plead guilty just to get the hearing over with.",
        effects: { caseStrength: 3, clientTrust: 2 },
      },
    ],
  },
  discovery: {
    scene:
      "The prosecutor hands you a folder. You do not have {evidence}, and some pages are blank.",
    question: "What do you do with the file?",
    choices: [
      {
        id: "pro-se-discovery-a",
        label: "File a written discovery request at the clerk's window",
        detail: "Ask for the missing pages and {evidence}.",
        outcome:
          "The clerk stamps your request for {evidence} and gives you a copy. You serve the prosecutor the same day and keep the receipt.",
        lesson:
          "Ask in writing and keep proof you filed. A request you cannot prove is easy to ignore.",
        effects: { caseStrength: 5, ethics: 2 },
      },
      {
        id: "pro-se-discovery-b",
        label: "Ask the prosecutor for {evidence} in person",
        detail: "A polite request can work, but put it in writing too.",
        outcome:
          "The prosecutor says she will send {evidence}. You write down the date and her name, then file a short written request as well.",
        lesson:
          "Be polite and follow up in writing. Write down who said what and when.",
        effects: { caseStrength: 2, ethics: 1 },
      },
      {
        id: "pro-se-discovery-c",
        label: "Write down what the file does not show",
        detail: "Missing evidence can help you.",
        outcome:
          "You write down what is missing, including {evidence}, and the gaps in the timeline. You also write down this fact: {fact}",
        lesson:
          "What is missing can matter as much as what is there. Write it down.",
        effects: { caseStrength: 3, jury: 2 },
      },
    ],
  },
  investigation: {
    scene:
      "You have two weeks before the next hearing. You want to find the person who can speak about the {evidence}.",
    question: "How do you build your case?",
    choices: [
      {
        id: "pro-se-investigation-a",
        label: "Ask the clerk how to subpoena a witness",
        detail: "A subpoena makes a witness come to court.",
        outcome:
          "The clerk explains the form and the fee. You file it for the witness who can speak about {evidence}, pay the fee, and keep a copy.",
        lesson:
          "Ask the clerk for the subpoena form. File it early, and keep proof of service.",
        effects: { caseStrength: 4, ethics: 2 },
      },
      {
        id: "pro-se-investigation-b",
        label: "File a motion on {issue}",
        detail: "File it at the clerk's window. A motion is a written request to the judge.",
        outcome:
          "The clerk files your motion on {issue} and sets a hearing date. You serve the prosecutor and keep a copy.",
        lesson:
          "File before the deadline in the rules. Keep the original and one copy for each side.",
        effects: { caseStrength: 4, clientTrust: 2 },
      },
      {
        id: "pro-se-investigation-c",
        label: "Ask the judge for more time to find the witness",
        detail: "Ask early, with a reason.",
        outcome:
          "The judge asks why you waited. You explain. The judge gives you one short delay and a new date.",
        lesson:
          "Ask for time before the deadline, not after. Give the judge a clear reason.",
        effects: { clientTrust: 2, ethics: 1 },
      },
    ],
  },
  plea: {
    scene:
      "The prosecutor offers a plea on the {charge} charge: a fine and a program, no jail. The judge has not accepted it yet.",
    question: "What do you do with the offer?",
    choices: [
      {
        id: "pro-se-plea-a",
        label: "Ask how the plea treats {evidence}",
        detail: "Get every term on paper.",
        outcome:
          "The prosecutor writes the terms on a form. It says {evidence} will remain in the court file. You read each line about the {charge} charge before you sign anything.",
        lesson:
          "Get every term in writing. A promise you cannot prove is not a deal.",
        effects: { ethics: 4, caseStrength: 2 },
      },
      {
        id: "pro-se-plea-b",
        label: "Ask the judge for time to think",
        detail: "A plea is final.",
        outcome:
          "The judge gives you until the next date. You read the offer at home and write down your questions.",
        lesson:
          "You can say no or ask for time. Do not sign a plea you do not understand.",
        effects: { clientTrust: 3, caseStrength: 2 },
      },
      {
        id: "pro-se-plea-c",
        label: "Say no and ask for a trial date",
        detail: "You have the right to a trial.",
        outcome:
          "The judge sets a trial date and tells you to bring the {evidence}. You write the date and the list down.",
        lesson:
          "You have the right to trial. Prepare for the date the judge sets.",
        effects: { jury: 3, caseStrength: 2 },
      },
    ],
  },
  pretrial: {
    scene:
      "The trial is in two weeks. You plan to use {evidence}, and one witness is not sure she can come.",
    question: "What do you do before trial?",
    choices: [
      {
        id: "pro-se-pretrial-a",
        label: "Bring your witness list and {evidence} to the clerk",
        detail: "Tell the court what evidence you will use.",
        outcome:
          "The clerk files your witness list and {evidence}, and tells you how many copies to bring. You make one for the judge, one for the prosecutor, and one for you.",
        lesson:
          "File your witness list and exhibit list before trial. Bring extra copies.",
        effects: { caseStrength: 4, ethics: 2 },
      },
      {
        id: "pro-se-pretrial-b",
        label: "Ask the judge to explain the trial steps",
        detail: "Ask until you understand the order.",
        outcome:
          "The judge explains openings, questions, and closing. You write the order on the first page of your notes.",
        lesson:
          "Ask for an explanation. The judge decides the law; the jury decides the facts.",
        effects: { clientTrust: 3, jury: 2 },
      },
      {
        id: "pro-se-pretrial-c",
        label: "Ask for an interpreter or an accommodation",
        detail: "The court provides help at no cost.",
        outcome:
          "The clerk gives you the request form. The court arranges an interpreter for the trial date.",
        lesson:
          "Ask early for an interpreter or a disability accommodation. It is free.",
        effects: { ethics: 3, clientTrust: 2 },
      },
    ],
  },
  trial: {
    scene:
      "The jury is seated. The prosecutor gives an opening about {evidence}. Then the judge looks at you.",
    question: "The state calls its first witness. What do you do?",
    choices: [
      {
        id: "pro-se-trial-a",
        label: "Stand, say you represent yourself, then ask the witness about {evidence}",
        detail: "Ask one fact per question.",
        outcome:
          "The judge says yes. You ask the witness about {evidence} one fact at a time and write down each answer. You also ask about this fact: {fact}",
        lesson:
          "Tell the judge you represent yourself. Ask one fact per question, and do not argue with the witness.",
        effects: { caseStrength: 4, jury: 3 },
      },
      {
        id: "pro-se-trial-b",
        label: "Object once, calmly, and give the rule",
        detail: "Object only when you know the rule.",
        outcome:
          "The judge hears you, then rules on {evidence}. You write the ruling down and continue.",
        lesson:
          "Say \"Objection\" and the rule. Do not interrupt or argue with the judge.",
        effects: { ethics: 3, caseStrength: 2 },
      },
      {
        id: "pro-se-trial-c",
        label: "Ask for a short recess to check your notes",
        detail: "You can ask for a short break.",
        outcome:
          "The judge calls a five-minute recess. You find the page you need and return to the lectern.",
        lesson:
          "You can ask for a short break. Use it to check your notes, not to talk to the witness.",
        effects: { clientTrust: 2, caseStrength: 2 },
      },
    ],
  },
  verdict: {
    scene:
      "The jury comes back. The judge reads the verdict on the {charge} charge and sets a sentencing date.",
    question: "What do you do after the verdict?",
    choices: [
      {
        id: "pro-se-verdict-a",
        label: "Ask the clerk how to appeal the ruling on {issue}",
        detail: "The deadline is short.",
        outcome:
          "The clerk explains the notice of appeal and the deadline. You write the date down before you leave.",
        lesson:
          "Ask about the appeal deadline before you leave the courtroom. Write it down.",
        effects: { ethics: 3, clientTrust: 3 },
      },
      {
        id: "pro-se-verdict-b",
        label: "Ask for a payment plan or a program",
        detail: "Ask about fines and programs.",
        outcome:
          "The judge asks about your income and sets a payment plan. You get the terms in writing.",
        lesson:
          "Ask about fines, programs, and payment. Get the terms in writing.",
        effects: { clientTrust: 4 },
      },
      {
        id: "pro-se-verdict-c",
        label: "Ask the clerk for a copy of the judgment",
        detail: "Keep a copy of every order.",
        outcome:
          "The clerk prints the judgment and stamps it. You add it to your folder.",
        lesson:
          "Keep a copy of every order. You need it for an appeal, a job, or a license.",
        effects: { ethics: 2, caseStrength: 2 },
      },
    ],
  },
};

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function evidencePhrase(label: string): string {
  // A name like "Maya Okafor's statement" needs no article and keeps its capital.
  return label.includes("'s") ? label : `the ${lowerFirst(label)}`;
}

function fill(text: string, tokens: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => tokens[key] ?? match);
}

export function proSeBeat(stage: string, pack: ScenarioPack, bench = false): ProSeBeat {
  const beat = BEATS[stage] ?? BEATS.intake;
  const tokens: Record<string, string> = {
    client: pack.client.name,
    charge: (pack.matterType ?? CATEGORY_META[pack.category].label)
      .toLowerCase()
      .replace(" & ", " and "),
    evidence: evidencePhrase(pack.evidence[0]?.label ?? "evidence"),
    fact: pack.facts[0] ?? pack.arrestSummary,
    // A saved run may hold a pack from before this field existed.
    issue:
      pack.issue ??
      ALL_PACKS.find((known) => known.id === pack.id)?.issue ??
      "whether the evidence against you is reliable",
  };
  // Fill the case details first, then speak about the judge in a bench trial.
  const shape = (text: string) => {
    const filled = fill(text, tokens);
    return bench ? benchText(filled) : filled;
  };

  return {
    id: `pro-se-${stage}`,
    scene: shape(beat.scene),
    question: shape(beat.question),
    choices: beat.choices.map((choice) => ({
      ...choice,
      label: shape(choice.label),
      detail: shape(choice.detail),
      outcome: shape(choice.outcome),
      lesson: shape(choice.lesson),
    })),
  };
}
