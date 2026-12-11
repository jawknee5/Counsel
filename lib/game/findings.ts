import type { Choice, Meters } from "../types";

/**
 * Facts and evidence the player can find by talking to people in town.
 * Asking the right question adds one finding to the case file.
 */
export interface Finding {
  id: string;
  kind: "fact" | "evidence";
  title: string;
  detail: string;
  proSeDetail?: string;
}

export const FINDINGS: Record<string, Finding> = {
  "diner-timeline": {
    id: "diner-timeline",
    kind: "fact",
    title: "Diner closing time",
    detail:
      "The register tape shows the last order at 1:31 a.m. The diner was open long after the police call.",
    proSeDetail:
      "The register tape shows your last order at 1:31 a.m. The diner was open long after the police call.",
  },
  "diner-room": {
    id: "diner-room",
    kind: "fact",
    title: "Room of witnesses",
    detail:
      "Three regulars were in the diner at closing. Each can give a time, and their times can be checked against the report.",
    proSeDetail:
      "Three regulars were in the diner at closing. Each can give a time, and their times can be checked against the report.",
  },
  "street-cruisers": {
    id: "street-cruisers",
    kind: "fact",
    title: "Cruiser route",
    detail:
      "Two cruisers passed the diner heading out, then came back slower. The order places the stop before the arrest.",
    proSeDetail:
      "Two cruisers passed the diner heading out, then came back slower. The order places the stop before the arrest.",
  },
  "market-receipt": {
    id: "market-receipt",
    kind: "evidence",
    title: "Market receipt",
    detail:
      "A cash receipt timed 11:40 p.m. puts your side of the story at the market before the arrest. Ask the store for a copy.",
    proSeDetail:
      "A cash receipt timed 11:40 p.m. puts you at the market before the arrest. Ask the store for a copy.",
  },
  "market-video": {
    id: "market-video",
    kind: "evidence",
    title: "Store camera footage",
    detail:
      "The market camera covers the door and the register and keeps about two weeks. Request a copy in writing.",
    proSeDetail:
      "The market camera covers the door and the register and keeps about two weeks. Request a copy in writing before it records over.",
  },
  "booking-log": {
    id: "booking-log",
    kind: "evidence",
    title: "Booking log extract",
    detail:
      "The desk log records the booking time to the minute. Set it against the time in the officer's report.",
    proSeDetail:
      "The desk log records the booking time to the minute. Set it against the time in the officer's report.",
  },
  "bodycam-request": {
    id: "bodycam-request",
    kind: "fact",
    title: "Body camera request",
    detail:
      "The desk sergeant says the footage request goes to the prosecutor. Put the request in writing and keep the date.",
    proSeDetail:
      "The desk sergeant says the footage request goes to the prosecutor. Put the request in writing and keep the date.",
  },
  "warrant-mixup": {
    id: "warrant-mixup",
    kind: "fact",
    title: "Warrant mix-up",
    detail:
      "A woman at the station says a warrant was served on the wrong person this month. Ask the sergeant for the booking sheet.",
    proSeDetail:
      "A woman at the station says a warrant was served on the wrong person this month. Ask the sergeant for the booking sheet.",
  },
  "motel-log": {
    id: "motel-log",
    kind: "evidence",
    title: "Motel guest log",
    detail:
      "The guest log shows who checked in late and who left before dawn on the night of the arrest.",
    proSeDetail:
      "The guest log shows who checked in late and who left before dawn on the night of the arrest.",
  },
  "motel-walls": {
    id: "motel-walls",
    kind: "fact",
    title: "Room six",
    detail:
      "A guest in room four heard a door and a car around two in the morning. Room six came back late and left early.",
    proSeDetail:
      "A guest in room four heard a door and a car around two in the morning. Room six came back late and left early.",
  },
};

/** Which question unlocks which finding, keyed by "npcId:topicId". */
export const TOPIC_FINDINGS: Record<string, string> = {
  "nora-vance:night": "diner-timeline",
  "nora-vance:witness": "diner-room",
  "dot-ferris:outside": "street-cruisers",
  "ellis-ward:receipt": "market-receipt",
  "ellis-ward:camera": "market-video",
  "ada-pike:log": "booking-log",
  "ada-pike:footage": "bodycam-request",
  "nita-cobb:waiting": "warrant-mixup",
  "wes-darrow:guests": "motel-log",
  "rudy-salas:heard": "motel-walls",
};

/**
 * A trial or preparation choice that only appears when its finding is in the
 * case file.
 */
export interface FindingChoice {
  /** The finding that must be in the file. */
  requires: string;
  /** The stage where the choice is offered. */
  stage: string;
  label: string;
  detail: string;
  outcome: string;
  lesson: string;
  effects: Partial<Meters>;
}

export const FINDING_CHOICES: FindingChoice[] = [
  {
    requires: "diner-timeline",
    stage: "trial",
    label: "Read the diner register time into the record",
    detail: "The tape puts the last order at 1:31 a.m.",
    outcome:
      "You hand up a copy of the register tape and read the last order time aloud. The prosecutor checks the page against the report and says nothing for a moment.",
    lesson:
      "A small time that cannot move is stronger than a witness who is sure but unsure of the clock.",
    effects: { caseStrength: 7, jury: 4 },
  },
  {
    requires: "diner-room",
    stage: "investigation",
    label: "Subpoena the three diner regulars",
    detail: "Each can give a time from that night.",
    outcome:
      "You file three subpoenas with the diner addresses and the times each person gave. Two agree to appear, and their times match the register tape.",
    lesson:
      "Three plain witnesses who agree are hard to shake. Serve them early and keep the receipts.",
    effects: { caseStrength: 6, clientTrust: 2 },
  },
  {
    requires: "street-cruisers",
    stage: "trial",
    label: "Walk the officer through the cruiser route",
    detail: "The order places the stop before the arrest.",
    outcome:
      "You ask the officer to step through the route in order. He lists the diner, the call, and the stop, and the order does not match the time in his report.",
    lesson:
      "Ask a witness to go in order. A route that cannot be reversed is a fact you can use.",
    effects: { caseStrength: 6, jury: 3 },
  },
  {
    requires: "market-receipt",
    stage: "discovery",
    label: "Add the market receipt to the discovery letter",
    detail: "The receipt is timed 11:40 p.m.",
    outcome:
      "You name the receipt and its time in the discovery letter. The store sends a stamped copy, and the prosecutor adds it to the exhibit list without objection.",
    lesson:
      "Name each item and its date in writing. A clear request is harder to refuse.",
    effects: { caseStrength: 5, ethics: 1 },
  },
  {
    requires: "market-video",
    stage: "investigation",
    label: "Ask the market for the camera footage",
    detail: "The camera keeps about two weeks.",
    outcome:
      "You send a written request and a preservation letter to the market. The manager saves the file that covers the door and the register, and sends a copy to both sides.",
    lesson:
      "Ask before the footage records over. A preservation letter costs one page and saves the case.",
    effects: { caseStrength: 6, ethics: 2 },
  },
  {
    requires: "booking-log",
    stage: "trial",
    label: "Compare the booking time to the report",
    detail: "The desk log records the time to the minute.",
    outcome:
      "You put the booking log beside the report on the exhibit table. The two times differ by forty minutes, and the officer cannot explain the gap.",
    lesson:
      "Two records of the same event are a test. One of them is wrong, and the witness must say which.",
    effects: { caseStrength: 8, jury: 3 },
  },
  {
    requires: "bodycam-request",
    stage: "pretrial",
    label: "File the body camera request with the court",
    detail: "The request goes to the prosecutor in writing.",
    outcome:
      "You file the request and serve a copy. The judge asks the prosecutor for the camera file before the trial date, and the answer goes on the record.",
    lesson:
      "Put every request in writing and file it. A request you can date is a request the court can enforce.",
    effects: { caseStrength: 5, ethics: 3 },
  },
  {
    requires: "warrant-mixup",
    stage: "plea",
    label: "Ask the prosecutor about the warrant mix-up",
    detail: "A warrant was served on the wrong person this month.",
    outcome:
      "You tell the prosecutor what the woman at the station said. He pulls the booking sheet, reads it twice, and asks for a short break. When he comes back, the offer has a lower fine.",
    lesson:
      "A problem in the state's own paperwork is leverage. Describe it plainly and let the prosecutor check it.",
    effects: { caseStrength: 5, clientTrust: 3 },
  },
  {
    requires: "motel-log",
    stage: "trial",
    label: "Read the motel guest log into the record",
    detail: "It shows who came in late and left before dawn.",
    outcome:
      "You read the room numbers and times from the guest log. The clerk confirms the handwriting, and the time of the late check-in lands close to the call.",
    lesson:
      "A business record that someone else keeps is better than a note you wrote yourself.",
    effects: { caseStrength: 7, jury: 4 },
  },
  {
    requires: "motel-walls",
    stage: "trial",
    label: "Call the guest from room four",
    detail: "She heard a door and a car around two in the morning.",
    outcome:
      "The guest from room four takes the stand and gives what she heard, not what she guessed. She keeps to the door, the car, and the time, and the room writes it down.",
    lesson:
      "Keep a witness to what she saw and heard. Guesses on the stand give the other side an opening.",
    effects: { caseStrength: 7, jury: 5 },
  },
];

/** Choices for this stage that the player has unlocked by talking to people. */
export function findingChoices(stage: string, flags: string[]): Choice[] {
  const found = new Set(
    flags.filter((flag) => flag.startsWith(FLAG_PREFIX)).map((flag) => flag.slice(FLAG_PREFIX.length)),
  );
  return FINDING_CHOICES.filter((choice) => choice.stage === stage && found.has(choice.requires)).map(
    (choice) => ({
      id: `found-${choice.requires}`,
      label: choice.label,
      detail: choice.detail,
      outcome: choice.outcome,
      lesson: choice.lesson,
      effects: choice.effects,
    }),
  );
}

const FLAG_PREFIX = "finding:";

export function findingFlag(id: string): string {
  return `${FLAG_PREFIX}${id}`;
}

export function findingsFromFlags(flags: string[]): Finding[] {
  return flags
    .filter((flag) => flag.startsWith(FLAG_PREFIX))
    .map((flag) => FINDINGS[flag.slice(FLAG_PREFIX.length)])
    .filter((finding): finding is Finding => Boolean(finding));
}
