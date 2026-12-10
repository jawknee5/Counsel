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
