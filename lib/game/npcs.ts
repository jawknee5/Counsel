import type { LocationId } from "./buildings";

export interface NpcPalette {
  suit: number;
  shirt: number;
  skin: number;
  hair: number;
  tie: number;
  legs: number;
  cap?: boolean;
  longHair?: boolean;
  glasses?: boolean;
}

export interface NpcTopic {
  id: string;
  label: string;
  /** Label shown when the player represents themselves. */
  proSeLabel?: string;
  reply: string;
  /** Reply shown when the player represents themselves. */
  proSeReply?: string;
}

export interface NpcDef {
  id: string;
  name: string;
  role: string;
  location: LocationId;
  x: number;
  z: number;
  yaw: number;
  palette: NpcPalette;
  intro: string;
  /** Intro shown when the player represents themselves. */
  proSeIntro?: string;
  /** A seated person keeps the sit pose and does not turn to the player. */
  pose?: "sit";
  /** How far the seated body drops to reach the seat. */
  sitY?: number;
  topics: NpcTopic[];
}

/**
 * People in the town. Replies may use tokens:
 * {client} {charge} {state} {court} {arraign} {discovery} {prosecutor}
 */
export const NPCS: NpcDef[] = [
  {
    id: "officer-marsh",
    name: "Dale Marsh",
    role: "Patrol officer",
    location: "town",
    x: 6.4,
    z: 3.5,
    yaw: Math.PI,
    palette: {
      suit: 0x2c3d55,
      shirt: 0x46607d,
      skin: 0xbe8a60,
      hair: 0x2a211a,
      tie: 0x1c2733,
      legs: 0x232c36,
      cap: true,
    },
    intro:
      "Marsh stands by the crosswalk with his arms folded. He has the report in his hand before you ask for it.",
    proSeIntro:
      "Marsh stands by the crosswalk with his arms folded. He has the report in his hand before you ask for it. He arrested you, and he knows it.",
    topics: [
      {
        id: "report",
        label: "Ask about the arrest report",
        reply:
          "He flips to the narrative page. 'Everything I saw is in there. If your client says something different, that is between the two of you.' He does not offer the body camera footage. You will have to request it in discovery.",
        proSeReply:
          "He flips to the narrative page. 'Everything I saw is in there. If you say something different, that is between you and the judge.' He does not offer the body camera footage. You will have to request it in discovery.",
      },
      {
        id: "stop",
        label: "Ask why the stop happened",
        reply:
          "'I had a reason. I always have a reason.' He recites it the way he wrote it. Listen for the gap between what he noticed first and what he wrote first.",
        proSeReply:
          "'I had a reason. I always have a reason.' He recites it the way he wrote it. Listen for the gap between what he noticed first and what he wrote first. That gap is where you can press him.",
      },
      {
        id: "advice",
        label: "Ask how officers prepare for court",
        reply:
          "'I read my report the morning of. I do not guess.' Officers testify from notes. If their notes and the video disagree, the notes lose.",
        proSeReply:
          "'I read my report the morning of. I do not guess.' Officers testify from notes. If his notes and the video disagree, say so when you question him.",
      },
    ],
  },
  {
    id: "marisol-reyes",
    name: "Marisol Reyes",
    role: "Neighbor",
    location: "town",
    x: -22,
    z: 6,
    yaw: 0,
    palette: {
      suit: 0x6b4a42,
      shirt: 0xc7b79c,
      skin: 0x9c6a48,
      hair: 0x241a16,
      tie: 0x8a6a4a,
      legs: 0x3e3a34,
    },
    intro:
      "She is carrying groceries and stops when you introduce yourself. She has already told one officer what she saw.",
    proSeIntro:
      "She is carrying groceries and stops when you say hello. She has already told one officer what she saw.",
    topics: [
      {
        id: "saw",
        label: "Ask what she saw",
        reply:
          "'I saw enough to know it was late and loud. I did not see the part everyone says I saw.' Witnesses remember the feeling first and the details last. Find out which part she actually observed.",
        proSeReply:
          "'I saw enough to know it was late and loud. I did not see the part everyone says I saw.' She remembers the feeling first and the details last. Find out which part she actually observed.",
      },
      {
        id: "statement",
        label: "Ask about her statement",
        reply:
          "'The officer wrote it down and I signed it. I did not read it as careful as I should have.' Ask for the original statement, not the summary in the report.",
        proSeReply:
          "'The officer wrote it down and I signed it. I did not read it as careful as I should have.' Ask her for the original statement, not the summary in the report.",
      },
      {
        id: "court",
        label: "Ask if she will testify",
        reply:
          "'I have work.' Most civilian witnesses do not want to come. A subpoena gets them there, but a prepared, respectful witness tells a better story than a hostile one.",
        proSeReply:
          "'I have work.' Most civilian witnesses do not want to come. A subpoena gets her there, but a witness treated with respect tells a better story than a hostile one.",
      },
    ],
  },
  {
    id: "gus-whitfield",
    name: "Gus Whitfield",
    role: "Neighbor",
    location: "town",
    x: 27,
    z: 10,
    yaw: Math.PI * 0.75,
    palette: {
      suit: 0x585140,
      shirt: 0x9a9484,
      skin: 0xb98a63,
      hair: 0x6b6257,
      tie: 0x4a453a,
      legs: 0x36322c,
    },
    intro:
      "Gus is watering a strip of grass that does not need it. He nods at the house behind you.",
    proSeIntro:
      "Gus is watering a strip of grass that does not need it. He nods at you, then at the house behind you.",
    topics: [
      {
        id: "client",
        label: "Ask what he knows about your client",
        proSeLabel: "Ask what he knows about you",
        reply:
          "'{client} keeps to themselves. That is more than I can say for some people on this street.' Character evidence rarely wins a trial, but neighbors can carry a sentencing argument.",
        proSeReply:
          "'You keep to yourself. That is more than I can say for some people on this street.' Character evidence rarely wins a trial, but a neighbor who speaks well of you can help at sentencing.",
      },
      {
        id: "night",
        label: "Ask about the night of the arrest",
        reply:
          "'I heard a car door, then nothing. I sleep with the window open in summer.' He is not a witness to much. Still, the timeline he gives you may contradict the report.",
        proSeReply:
          "'I heard a car door, then nothing. I sleep with the window open in summer.' He did not see much. Still, the time he gives you may contradict the report.",
      },
    ],
  },
  {
    id: "terrance-boyle",
    name: "Terrance Boyle",
    role: "Courthouse regular",
    location: "town",
    x: 10,
    z: -23,
    yaw: Math.PI,
    palette: {
      suit: 0x3b3f3a,
      shirt: 0xb8ae98,
      skin: 0x8d5c3c,
      hair: 0x1f1a16,
      tie: 0x5a4a3a,
      legs: 0x2a2a26,
    },
    intro:
      "A man in a worn jacket sits on the courthouse steps. 'You look new,' he says. 'Everybody does, the first time.'",
    proSeIntro:
      "A man in a worn jacket sits on the courthouse steps. 'You look new,' he says. 'Everybody does, the first time they stand up alone.'",
    topics: [
      {
        id: "docket",
        label: "Ask how the docket runs",
        reply:
          "'Judge Helm starts at nine. If your case is called and you are in the hall, you are late.' Arrive early, check in with the clerk, and know your docket number.",
        proSeReply:
          "'Judge Helm starts at nine. If your case is called and you are in the hall, you are late.' Get there early, check in with the clerk, and know your docket number.",
      },
      {
        id: "judge",
        label: "Ask about the judge",
        reply:
          "'Reads the file before anyone speaks. Do not try a speech he has heard a hundred times.' Know the record and answer the question you were asked.",
        proSeReply:
          "'Reads the file before anyone speaks. Do not try a speech he has heard a hundred times.' Know your record and answer the question he asked you.",
      },
    ],
  },
  {
    id: "ruth-ellery",
    name: "Ruth Ellery",
    role: "Law librarian",
    location: "library",
    x: -303.2,
    z: 2.8,
    yaw: Math.PI / 2,
    palette: {
      suit: 0x4a4440,
      shirt: 0xb8b0a0,
      skin: 0xc79877,
      hair: 0xcfc4b0,
      tie: 0x7a5c3a,
      legs: 0x33302c,
    },
    intro:
      "Ruth looks up from a cart of returns. 'The statutes are on the shelf. The procedure is in the digests. Ask before you photocopy.'",
    proSeIntro:
      "Ruth looks up from a cart of returns. 'The statutes are on the shelf. The procedure is in the digests. Anyone can read them, including you. Ask before you photocopy.'",
    topics: [
      {
        id: "research",
        label: "Ask where to start",
        reply:
          "Start with the charge, then the procedure. In {state}, the elements tell you what the state must prove, and the rules tell you when it must prove it. Take the citation, not just the summary.",
        proSeReply:
          "Start with the charge, then the procedure. In {state}, the elements tell you what the state must prove against you, and the rules tell you when it must prove it. Take the citation, not just the summary.",
      },
      {
        id: "procedure",
        label: "Ask about arraignment",
        reply:
          "{arraign} Write the deadline on the first page of the file. Miss it and the client pays for your mistake.",
        proSeReply:
          "{arraign} Write the deadline on the first page of your file. Miss it and you lose the chance to argue.",
      },
      {
        id: "discovery",
        label: "Ask about discovery",
        reply:
          "{discovery} Ask for the complete file in writing, and keep a record of what you asked for and when it arrived.",
        proSeReply:
          "{discovery} Ask the prosecutor for the complete file in writing, and keep a record of what you asked for and when it arrived.",
      },
    ],
  },
  {
    id: "avery-chen",
    name: "Avery Chen",
    role: "Public defender",
    location: "library",
    x: -297,
    z: -1.4,
    yaw: -Math.PI / 2,
    palette: {
      suit: 0x2f3c3a,
      shirt: 0xd0c8b6,
      skin: 0xc59570,
      hair: 0x181410,
      tie: 0x6b3a3a,
      legs: 0x262a28,
    },
    intro:
      "Avery is surrounded by three open files and a cold coffee. 'Sit. You can have ten minutes of my bad advice.'",
    proSeIntro:
      "Avery is surrounded by three open files and a cold coffee. 'You are the one with the case. Sit. You can have ten minutes of my bad advice.'",
    topics: [
      {
        id: "theory",
        label: "Ask how they pick a theory",
        reply:
          "Pick the story you can prove with the evidence in the file, not the story you wish you had. If the theory needs a fact you cannot find, it is not a theory. It is a hope.",
        proSeReply:
          "Pick the story you can prove with the evidence you have, not the story you wish you had. If your theory needs a fact you cannot find, it is not a theory. It is a hope.",
      },
      {
        id: "plea",
        label: "Ask about plea offers",
        reply:
          "Do not let the offer set the pace. Value the case first, then decide whether the offer is better than the risk. And put the advice in terms the client can repeat back to you.",
        proSeReply:
          "Do not let the offer set the pace. Value your case first, then decide whether the offer is better than the risk of trial. Write down why you chose it, so you can tell the judge in one sentence.",
      },
      {
        id: "trial",
        label: "Ask about trial nerves",
        reply:
          "The jury wants one clear reason to doubt. Give them that reason in the opening, prove it in the evidence, and say it once more in closing. Everything else is noise.",
        proSeReply:
          "The jury wants one clear reason to doubt. Give them that reason in your opening, prove it with your evidence, and say it once more in closing. Everything else is noise.",
      },
    ],
  },
  {
    id: "viola-frye",
    name: "Viola Frye",
    role: "Court clerk",
    location: "court",
    x: 3.2,
    z: 596.2,
    yaw: 0,
    palette: {
      suit: 0x40354a,
      shirt: 0xd3c9b6,
      skin: 0xa97552,
      hair: 0x2b211c,
      tie: 0x7a6a8a,
      legs: 0x2c2730,
    },
    intro:
      "The clerk does not look up from her screen. 'Case number and your name. Then I can help you.'",
    proSeIntro:
      "The clerk does not look up from her screen. 'Case number and your name. Then I can tell you where to stand.'",
    topics: [
      {
        id: "docket",
        label: "Ask when your matter is called",
        reply:
          "'Your matter is on after the morning calendar. Do not leave the room.' The clerk controls the file and the call. Be polite, be early, and know your number.",
        proSeReply:
          "'Your matter is on after the morning calendar. Do not leave the room.' She controls the file and the call. Be polite, be early, and know your number.",
      },
      {
        id: "filings",
        label: "Ask how to file a motion",
        reply:
          "'File with me, serve the prosecutor, and bring a copy for the judge.' Keep the proof of service. A motion that was never served is a motion that was never filed.",
        proSeReply:
          "'File with me, serve the prosecutor, and bring a copy for the judge.' Keep the proof of service. A motion that was never served is a motion that was never filed, and you may have to show her that slip of paper.",
      },
      {
        id: "arraign",
        label: "Ask about arraignment",
        reply:
          "{arraign} That is the first date that matters. After that, the clock runs.",
        proSeReply:
          "{arraign} That is the first date you must not miss. After that, the clock runs against you.",
      },
    ],
  },
  {
    id: "ada-cole",
    name: "Marcus Cole",
    role: "Prosecutor",
    location: "court",
    x: -3.6,
    z: 597.2,
    yaw: 0,
    palette: {
      suit: 0x2b2f3a,
      shirt: 0xd9d3c4,
      skin: 0x7c5238,
      hair: 0x1a1614,
      tie: 0x3f5b6b,
      legs: 0x24272e,
    },
    intro:
      "Cole has the file closed and his hands folded. 'I have five minutes before the judge takes the bench.'",
    proSeIntro:
      "Cole has the file closed and his hands folded. 'You are representing yourself. I have five minutes before the judge takes his seat.'",
    topics: [
      {
        id: "offer",
        label: "Ask about the offer",
        reply:
          "'The offer stands until the jury is sworn. After that it gets worse.' Offers are leverage, not truth. Ask what he needs to prove and whether he can prove it.",
        proSeReply:
          "'The offer stands until the jury is sworn. After that it gets worse.' An offer is leverage, not truth. Ask what he needs to prove against you, and whether he can prove it.",
      },
      {
        id: "evidence",
        label: "Ask what he intends to prove",
        reply:
          "He lists the elements in order, confident and short. Listen for the element he moves past fastest. Prosecutors usually spend the least time on the weakest proof.",
        proSeReply:
          "He lists the elements in order, confident and short. Listen for the element he moves past fastest. A prosecutor usually spends the least time on the proof he is least sure of.",
      },
      {
        id: "trial",
        label: "Ask if he wants to try the case",
        reply:
          "'I try cases I can win.' A prosecutor with a thin file wants a plea. A prosecutor with a strong file wants a trial. Read which one is sitting across from you.",
        proSeReply:
          "'I try cases I can win.' A prosecutor with a thin file wants a plea. A prosecutor with a strong file wants a trial. Decide which one is sitting across from you.",
      },
    ],
  },
  {
    id: "judge-helm",
    name: "Judge Helm",
    role: "Presiding judge",
    location: "court",
    x: 0,
    z: 588.8,
    yaw: 0,
    palette: {
      suit: 0x1b1c22,
      shirt: 0xe0d8c6,
      skin: 0xb08260,
      hair: 0x8f8b82,
      tie: 0x2a2a30,
      legs: 0x15161a,
    },
    intro:
      "Judge Helm is writing on the file before her. She does not look up until she finishes the thought.",
    proSeIntro:
      "Judge Helm is writing on the file before her. She does not look up until she finishes the thought. When she does, she looks at you, not past you.",
    topics: [
      {
        id: "decorum",
        label: "Ask about courtroom expectations",
        reply:
          "'Stand when you address me. Ask permission before you approach. Do not argue with my rulings.' She turns a page. 'And do not tell me what the evidence shows. Tell me what you want me to do.'",
        proSeReply:
          "'Stand when you address me. Ask permission before you approach the bench. Do not argue with my rulings.' She turns a page. 'And do not tell me what the evidence shows. Tell me what you want me to do.'",
      },
      {
        id: "elements",
        label: "Ask what the state must prove",
        reply:
          "'Read the charge. Then read the elements. If you cannot say them from memory, you are not ready to try it.' In this matter she expects the {charge} elements proved in order, with evidence, not argument.",
        proSeReply:
          "'Read the charge. Then read the elements. If you cannot say them from memory, you are not ready to try it.' In your matter she will expect the {charge} elements proved in order, with evidence, not argument.",
      },
      {
        id: "record",
        label: "Ask about making a record",
        reply:
          "'When I rule against you, state your objection and the ground. One sentence is enough.' The record is all an appellate court will see. Make it clear the first time.",
        proSeReply:
          "'When I rule against you, state your objection and the ground. One sentence is enough.' The record is all an appellate court will see, and you are the one who has to make it.",
      },
    ],
  },
  {
    id: "nora-vance",
    name: "Nora Vance",
    role: "Diner waitress",
    location: "diner",
    x: -1.2,
    z: 895.9,
    yaw: 0,
    palette: {
      suit: 0x7d3a30,
      shirt: 0xd8cfae,
      skin: 0xc79877,
      hair: 0x3b2a20,
      tie: 0x8a6a4a,
      legs: 0x33302c,
    },
    intro:
      "Nora is wiping the same clean spot on the counter. 'If you are here about the arrest, you are not the first.'",
    proSeIntro:
      "Nora is wiping the same clean spot on the counter. 'You are the one they arrested. People have been talking about it all week.'",
    topics: [
      {
        id: "night",
        label: "Ask what she saw that night",
        reply:
          "She points at the corner booth. '{client} sat there until closing, left a tip, and ate a clean plate. The police lights came later, up the street.' The clock on the register tape matches when she closed.",
        proSeReply:
          "She points at the corner booth. 'You sat there until closing, left a tip, and ate a clean plate. The police lights came later, up the street.' The clock on the register tape matches when she closed.",
      },
      {
        id: "rumor",
        label: "Ask what people are saying",
        reply:
          "'That your client was drunk and loud. I served them coffee and pie.' A rumor is not evidence, but it tells you which story the state will lean on.",
        proSeReply:
          "'That you were drunk and loud. I served you coffee and pie.' A rumor is not evidence, but it tells you which story the state will lean on.",
      },
      {
        id: "witness",
        label: "Ask if she would testify",
        reply:
          "'If I am called, I will come. But put it in writing.' A witness who was in the room at the time beats three who heard about it later.",
        proSeReply:
          "'If I am called, I will come. But put it in writing.' A witness who was in the room at the time beats three who only heard about it later.",
      },
    ],
  },
  {
    id: "ellis-ward",
    name: "Ellis Ward",
    role: "Night cashier",
    location: "market",
    x: -5.0,
    z: 1202.3,
    yaw: 0,
    palette: {
      suit: 0x4a5a52,
      shirt: 0xb8b0a0,
      skin: 0x8d5c3c,
      hair: 0x241a16,
      tie: 0x6b5a44,
      legs: 0x2c2f2a,
    },
    intro:
      "Ellis is stacking cans he has already stacked. 'Register is closed. If it is about that night, I was working it.'",
    proSeIntro:
      "Ellis is stacking cans he has already stacked. 'Register is closed. If it is about your case, I was working it.'",
    topics: [
      {
        id: "receipt",
        label: "Ask about the receipt",
        reply:
          "'{client} bought a coffee and a candy bar at eleven forty. Paid cash. I remember because the drawer came up short.' A receipt with a time can fix the timeline for the whole night.",
        proSeReply:
          "'You bought a coffee and a candy bar at eleven forty. Paid cash. I remember because the drawer came up short.' A receipt with a time can fix the timeline for the whole night.",
      },
      {
        id: "camera",
        label: "Ask about the store camera",
        reply:
          "'It watches the door and the register. Keeps a week, maybe two.' Store footage leaves only by subpoena. Ask for it early, before it records over.",
        proSeReply:
          "'It watches the door and the register. Keeps a week, maybe two.' Store footage leaves only by subpoena. Ask for it early, before it records over itself.",
      },
      {
        id: "police",
        label: "Ask when the police came",
        reply:
          "'Two cars, fast, maybe ten minutes after the coffee. They did not stop here.' A time he can give from memory is a time you can check against the report.",
        proSeReply:
          "'Two cars, fast, maybe ten minutes after the coffee. They did not stop here.' A time he can give from memory is a time you can check against the report.",
      },
    ],
  },
  {
    id: "ada-pike",
    name: "Ada Pike",
    role: "Desk sergeant",
    location: "police",
    x: 0.8,
    z: 1497.2,
    yaw: 0,
    palette: {
      suit: 0x2c3d55,
      shirt: 0x9aa3a6,
      skin: 0xbe8a60,
      hair: 0x4a3a2c,
      tie: 0x1c2733,
      legs: 0x232c36,
      cap: true,
    },
    intro:
      "The sergeant has the log open and does not close it. 'You can ask. I decide what I answer.'",
    proSeIntro:
      "The sergeant has the log open and does not close it. 'You can ask. I decide what I answer.' Your name is already in the book in front of her.",
    topics: [
      {
        id: "log",
        label: "Ask about the booking time",
        reply:
          "She runs a finger down the page. 'Booked at twelve fifty-two. Held until morning.' The clock in the report and the clock in the log should match. If they do not, ask why.",
        proSeReply:
          "She runs a finger down the page. 'Booked at twelve fifty-two. Held until morning.' The clock in the report and the clock in the log should match. If they do not, ask why.",
      },
      {
        id: "report",
        label: "Ask for the incident report",
        reply:
          "'It is public record. The narrative is what the officer wrote.' Read the narrative against the body camera before you rely on either one.",
        proSeReply:
          "'It is public record. The narrative is what the officer wrote.' Read the narrative against the body camera before you rely on either one.",
      },
      {
        id: "footage",
        label: "Ask about body camera footage",
        reply:
          "'That request goes to the prosecutor, not to me.' Put the request in writing and keep the date. A request you cannot prove you made is a request the state can forget.",
        proSeReply:
          "'That request goes to the prosecutor, not to me.' Put the request in writing and keep the date. A request you cannot prove you made is a request the state can forget.",
      },
    ],
  },
  {
    id: "lena-ortiz",
    name: "Lena Ortiz",
    role: "Diner regular",
    location: "diner",
    x: 6.4,
    z: 897.6,
    yaw: 0,
    pose: "sit",
    sitY: -0.12,
    palette: {
      suit: 0x4a5a6b,
      shirt: 0xd8cfae,
      skin: 0x9c6a48,
      hair: 0x2a1d16,
      tie: 0x8a3a30,
      legs: 0x33302c,
      longHair: true,
    },
    intro:
      "Lena has a half-finished plate and no interest in leaving it. 'You are the one asking questions about the arrest.'",
    proSeIntro:
      "Lena has a half-finished plate and no interest in leaving it. 'You are the one they arrested. Sit down if you want.'",
    topics: [
      {
        id: "heard",
        label: "Ask what she heard that night",
        reply:
          "'Sirens. Two of them, late.' She was inside until closing. Not much, but the time is something you can check against the report.",
        proSeReply:
          "'Sirens. Two of them, late.' She was inside until closing. Not much, but the time is something you can check against the report.",
      },
      {
        id: "room",
        label: "Ask who else was here",
        reply:
          "She nods at the corner booth. 'Regulars mostly. Your client had a coffee and left a clean plate.' A room full of people can fix a timeline.",
        proSeReply:
          "She nods at the corner booth. 'Regulars mostly. You had a coffee and left a clean plate.' A room full of people can fix a timeline.",
      },
    ],
  },
  {
    id: "hobart-keel",
    name: "Hobart Keel",
    role: "Retired teacher",
    location: "diner",
    x: 6.4,
    z: 899.6,
    yaw: Math.PI,
    pose: "sit",
    sitY: -0.12,
    palette: {
      suit: 0x585140,
      shirt: 0xb8b0a0,
      skin: 0xbe8a60,
      hair: 0x8f8b82,
      tie: 0x4a453a,
      legs: 0x36322c,
      glasses: true,
    },
    intro:
      "Hobart is reading a newspaper he has already read. 'If you are a lawyer, I have heard every joke.'",
    proSeIntro:
      "Hobart is reading a newspaper he has already read. 'If you are representing yourself, I have heard every joke about that too.'",
    topics: [
      {
        id: "town",
        label: "Ask about the town",
        reply:
          "'Small town. Everybody saw something, and nobody saw it clearly.' That is worth remembering when a witness sounds certain.",
        proSeReply:
          "'Small town. Everybody saw something, and nobody saw it clearly.' That is worth remembering when a witness sounds certain about you.",
      },
      {
        id: "police",
        label: "Ask how the police treat people here",
        reply:
          "'Depends who you are and how you talk to them.' He folds the paper. 'It should not. That is the whole point of a record.'",
        proSeReply:
          "'Depends who you are and how you talk to them. It should not.' He folds the paper. 'That is the whole point of a record.'",
      },
    ],
  },
  {
    id: "dot-ferris",
    name: "Dot Ferris",
    role: "Night-shift nurse",
    location: "diner",
    x: 6.4,
    z: 903.4,
    yaw: 0,
    pose: "sit",
    sitY: -0.12,
    palette: {
      suit: 0x3f5a55,
      shirt: 0xd8d2c0,
      skin: 0x7c5238,
      hair: 0x1f1a16,
      tie: 0x3f5b6b,
      legs: 0x2c2f2a,
      longHair: true,
    },
    intro:
      "Dot has her coat over the seat and coffee in both hands. 'I have twenty minutes. Ask.'",
    proSeIntro:
      "Dot has her coat over the seat and coffee in both hands. 'I have twenty minutes. Ask me what you need.'",
    topics: [
      {
        id: "outside",
        label: "Ask what she saw outside",
        reply:
          "'An ambulance once, a fight twice. That night, just cruisers.' She thinks. 'Two, and they were not in a hurry going out.'",
        proSeReply:
          "'An ambulance once, a fight twice. That night, just cruisers.' She thinks. 'Two, and they were not in a hurry going out.'",
      },
      {
        id: "hospital",
        label: "Ask about the hospital",
        reply:
          "'If there was an injury, there is a record of it. Ask for the record, not for the story.' A medical record can settle what a report only hints at.",
        proSeReply:
          "'If there was an injury, there is a record of it. Ask for the record, not for the story.' A medical record can settle what a report only hints at.",
      },
    ],
  },
  {
    id: "sam-okafor",
    name: "Sam Okafor",
    role: "Shopper",
    location: "market",
    x: 6.2,
    z: 1201.8,
    yaw: -Math.PI / 2,
    palette: {
      suit: 0x5a4a3c,
      shirt: 0xa8b0a0,
      skin: 0x6b4630,
      hair: 0x1a1410,
      tie: 0x7a5c3a,
      legs: 0x2c2f2a,
    },
    intro:
      "Sam is comparing two cans of the same soup. 'I am not a witness. I am just here.'",
    proSeIntro:
      "Sam is comparing two cans of the same soup. 'I am not a witness. I am just here for soup.'",
    topics: [
      {
        id: "lights",
        label: "Ask if he saw anything",
        reply:
          "'Police lights. A lot of them, down by the motel.' He puts one can back. 'I did not stay to watch.'",
        proSeReply:
          "'Police lights. A lot of them, down by the motel.' He puts one can back. 'I did not stay to watch.'",
      },
      {
        id: "store",
        label: "Ask about the store",
        reply:
          "'Ellis works nights. He notices things other people walk past.' The cashier is worth a second conversation.",
        proSeReply:
          "'Ellis works nights. He notices things other people walk past.' The cashier is worth a second conversation.",
      },
    ],
  },
  {
    id: "nita-cobb",
    name: "Nita Cobb",
    role: "Waiting on a friend",
    location: "police",
    x: 4.6,
    z: 1502.05,
    yaw: Math.PI,
    pose: "sit",
    sitY: -0.22,
    palette: {
      suit: 0x6b5a44,
      shirt: 0xc7b79c,
      skin: 0x9c6a48,
      hair: 0x3b2a20,
      tie: 0x8a6a4a,
      legs: 0x3e3a34,
    },
    intro:
      "Nita sits with a paper cup and a folded form. 'They said an hour. That was two hours ago.'",
    proSeIntro:
      "Nita sits with a paper cup and a folded form. 'They said an hour. That was two hours ago.'",
    topics: [
      {
        id: "waiting",
        label: "Ask what she is waiting for",
        reply:
          "'My brother. They picked him up on a warrant that is not his.' She taps the form. 'Nobody here will tell me when they will fix it.'",
        proSeReply:
          "'My brother. They picked him up on a warrant that is not his.' She taps the form. 'Nobody here will tell me when they will fix it.'",
      },
      {
        id: "desk",
        label: "Ask how the desk works",
        reply:
          "'Slow, until someone makes them move.' She looks at the sergeant. 'Ask in writing. They answer writing.'",
        proSeReply:
          "'Slow, until someone makes them move.' She looks at the sergeant. 'Ask in writing. They answer writing.'",
      },
    ],
  },
  {
    id: "rudy-salas",
    name: "Rudy Salas",
    role: "Traveler",
    location: "motel",
    x: -4.4,
    z: 1800.75,
    yaw: Math.PI,
    pose: "sit",
    sitY: -0.26,
    palette: {
      suit: 0x3d4a44,
      shirt: 0xb8b0a0,
      skin: 0xb98a63,
      hair: 0x241a16,
      tie: 0x5a4a3a,
      legs: 0x2a2a26,
    },
    intro:
      "Rudy has a duffel bag at his feet and a bus schedule in his hand. 'Room four. One night, maybe two.'",
    proSeIntro:
      "Rudy has a duffel bag at his feet and a bus schedule in his hand. 'Room four. One night, maybe two.'",
    topics: [
      {
        id: "heard",
        label: "Ask if he heard anything",
        reply:
          "'A door, then a car. Maybe two in the morning.' He shrugs. 'Thin walls. I hear everything.'",
        proSeReply:
          "'A door, then a car. Maybe two in the morning.' He shrugs. 'Thin walls. I hear everything.'",
      },
      {
        id: "walls",
        label: "Ask which rooms were loud",
        reply:
          "'Six, mostly. Somebody came in late and left before the sun.' The guest log will have a name for room six.",
        proSeReply:
          "'Six, mostly. Somebody came in late and left before the sun.' The guest log will have a name for room six.",
      },
    ],
  },
  {
    id: "wes-darrow",
    name: "Wes Darrow",
    role: "Motel clerk",
    location: "motel",
    x: 0.9,
    z: 1796.9,
    yaw: 0,
    palette: {
      suit: 0x5c3a3a,
      shirt: 0xd8d2c0,
      skin: 0xb98a63,
      hair: 0x6b6257,
      tie: 0x4a453a,
      legs: 0x36322c,
    },
    intro:
      "Wes leans on the counter with the guest book open. 'Rooms are full this week. Most weeks they are not.'",
    proSeIntro:
      "Wes leans on the counter with the guest book open. 'You are the one from the paper. Ask your questions.'",
    topics: [
      {
        id: "guests",
        label: "Ask who was staying that night",
        reply:
          "He turns the book around. 'Room four had a couple from out of town. Room six paid cash and left before dawn.' A guest who left early can be a witness or a problem.",
        proSeReply:
          "He turns the book around. 'Room four had a couple from out of town. Room six paid cash and left before dawn.' A guest who left early can be a witness or a problem.",
      },
      {
        id: "lights",
        label: "Ask what he saw from the office",
        reply:
          "'I saw the cruisers go by, then come back slower.' He watched from the office window. The order of what he saw matters more than the speed.",
        proSeReply:
          "'I saw the cruisers go by, then come back slower.' He watched from the office window. The order of what he saw matters more than the speed.",
      },
      {
        id: "records",
        label: "Ask to read the guest log",
        reply:
          "'You can read it here. Copies need a subpoena.' Write down the names and times while he has the book open in front of you.",
        proSeReply:
          "'You can read it here. Copies need a subpoena.' Write down the names and times while he has the book open in front of you.",
      },
    ],
  },
];

export function fillTokens(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
