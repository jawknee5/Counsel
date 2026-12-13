import type { NpcDef, NpcTopic } from "../../lib/game/npcs";

interface NpcGuide {
  questions: [string, string, string];
  focus: string;
  lesson: string;
}

const NPC_GUIDES: Record<string, NpcGuide> = {
  "officer-marsh": {
    questions: ["Which report entry supports this?", "What happened before and after the event?", "What procedure or recording should be checked?"],
    focus: "separate what you personally observed from what you inferred, then compare each claim with the report and available recordings",
    lesson: "Preserve the exact report, timestamps, dispatch records, and any body-camera or scene footage. Treat a discrepancy as a question to verify, not proof by itself.",
  },
  "marisol-reyes": {
    questions: ["What did you personally see or hear?", "How certain are you about the time and distance?", "What would help refresh your memory?"],
    focus: "distinguish what you directly saw or heard from what someone later told you, and mark any uncertainty about time, distance, or view",
    lesson: "Record a witness’s own words and vantage point. Do not suggest answers or turn uncertainty into certainty.",
  },
  "gus-whitfield": {
    questions: ["What did you notice about the timeline?", "What could you hear or see from your location?", "Which detail can you independently confirm?"],
    focus: "describe only what your location let you observe and what detail in the uploaded record you can independently confirm",
    lesson: "A witness’s limits matter as much as their observations. Verify time and vantage point before relying on either.",
  },
  "terrance-boyle": {
    questions: ["What should I confirm on the court calendar?", "What filing or service step is easy to miss?", "What should I ask the clerk before court?"],
    focus: "explain the practical next procedural step without predicting a ruling or inventing a deadline absent from the case file",
    lesson: "Confirm dates, filing rules, service requirements, and accommodations with the court’s official clerk or published rules.",
  },
  "ruth-ellery": {
    questions: ["Which element and authority fit this issue?", "What rule governs the next procedural step?", "How do I verify the current citation?"],
    focus: "do not guess a legal element or citation from a charge label alone; identify only what the provided records establish and direct the player to verify legal elements in the official Nevada code or court rules",
    lesson: "No statute or rule citation is supplied in this file. Do not invent one; use the official Nevada code, court rules, or a qualified legal professional to verify the exact authority.",
  },
  "avery-chen": {
    questions: ["What is the strongest source-supported theory?", "Which fact needs corroboration first?", "What should the final case file contain?"],
    focus: "help organize a defense theory around the best-supported fact, identify a weakness that needs checking, and avoid claiming an unverified defense",
    lesson: "A persuasive theory links each claim to an exhibit or witness, flags contradictions honestly, and separates established facts from open questions.",
  },
  "viola-frye": {
    questions: ["What filing should be checked with the clerk?", "How should service be documented?", "Which date or form must be confirmed?"],
    focus: "explain filing logistics and what to confirm with the clerk, without giving a ruling or inventing a deadline",
    lesson: "Verify forms, filing method, service, and deadlines against the court’s official instructions; keep copies and proof of service.",
  },
  "ada-cole": {
    questions: ["Which element does the evidence actually support?", "What part of the record remains disputed?", "What disclosure can the defense request?"],
    focus: "speak as a measured prosecutor who identifies the element and evidence being discussed while acknowledging any limits or missing disclosure in this record",
    lesson: "The prosecution must prove each charged element with admissible evidence. A charge or allegation alone is not proof.",
  },
  "judge-helm": {
    questions: ["What specific relief is being requested?", "Which fact in the record supports that request?", "What must be preserved for the record?"],
    focus: "ask the player to state a precise, lawful request and connect it to a record-supported fact; do not predict or impersonate an actual judge’s ruling",
    lesson: "In court, state the requested relief, the supporting record, and the legal basis. Preserve objections respectfully and follow local rules.",
  },
  "nora-vance": {
    questions: ["What do you remember firsthand?", "What were the lighting and viewing conditions?", "Which receipt or record could confirm the time?"],
    focus: "describe firsthand observations, viewing conditions, and the specific uploaded exhibit that might corroborate the timeline",
    lesson: "A witness should distinguish memory from later information. Corroborate time and identity using original records where possible.",
  },
  "ellis-ward": {
    questions: ["What does the receipt or register record show?", "Who had access to the relevant records?", "How can the original record be preserved?"],
    focus: "explain the limits of the uploaded receipt or record, its timestamp, and what it does not establish about identity or conduct",
    lesson: "Preserve original records and metadata. A timestamp may corroborate presence or timing but may not establish who acted or why.",
  },
  "ada-pike": {
    questions: ["What do the logs show about sequence and time?", "Is footage missing or merely not yet obtained?", "What exact record should be requested?"],
    focus: "describe only what the uploaded logs or footage establish, distinguish missing evidence from evidence not yet obtained, and identify a precise records request",
    lesson: "Request complete recordings, logs, retention policies, and timestamps. Do not call a gap misconduct until the underlying record is verified.",
  },
  "lena-ortiz": {
    questions: ["What did you personally hear?", "Where were you when it happened?", "Which part of the account is uncertain?"],
    focus: "give a careful first-person witness account limited to what the uploaded materials establish and identify what remains uncertain",
    lesson: "Separate direct knowledge from rumor or inference; document the witness’s location, opportunity to observe, and uncertainty.",
  },
  "hobart-keel": {
    questions: ["What did you observe about the event?", "What is firsthand and what is hearsay?", "What detail could another source verify?"],
    focus: "give a restrained account limited to firsthand observations and clearly identify details that need another source",
    lesson: "Do not convert neighborhood talk into evidence. Trace each material assertion to a witness or document that can establish it.",
  },
  "dot-ferris": {
    questions: ["What did you observe at the location?", "What did you know at the time?", "What can you not verify?"],
    focus: "explain only the witness’s own observations and limits, using uploaded facts as questions rather than assumed truths",
    lesson: "A useful interview preserves exact wording, timing, and limits; never coach a witness toward a preferred answer.",
  },
  "sam-okafor": {
    questions: ["What did the lights or scene reveal?", "Which details were visible from your position?", "What can be corroborated independently?"],
    focus: "describe the scene as observed from the person’s position and connect observations only to named uploaded exhibits",
    lesson: "Scene observations are limited by angle, distance, lighting, and duration. Verify each before using it in a theory.",
  },
  "nita-cobb": {
    questions: ["What did you see while waiting?", "What was said in your presence?", "What detail should be checked against the record?"],
    focus: "offer a distinct, cautious witness perspective based only on first-hand material, and direct the player to corroborate it",
    lesson: "Document who was present and what each person could hear or see. Avoid treating silence or presence alone as proof.",
  },
  "rudy-salas": {
    questions: ["What could you hear through the walls?", "Can you identify who was speaking?", "Which sound or time is uncertain?"],
    focus: "distinguish an audible sound from a reliable identification of speaker or event, and identify uncertainty in the source material",
    lesson: "Perception evidence has limits. Ask about distance, barriers, duration, and whether another source confirms identity or timing.",
  },
  "wes-darrow": {
    questions: ["What records or guests can confirm the timeline?", "Who controlled the relevant records?", "What preservation step is needed?"],
    focus: "identify records or witnesses mentioned in the uploads that could corroborate the account, without inventing any",
    lesson: "Preserve relevant records promptly and request them through lawful channels. Track source, date, and chain of custody.",
  },
};


interface DossierLane {
  voice: string;
  artifact: string;
  task: string;
}

const DOSSIER_LANES: Record<string, DossierLane> = {
  "officer-marsh": { voice: "measured and guarded, with pauses before details about his report", artifact: "an event-by-event report comparison", task: "log each report assertion beside its source, timestamp, and any contradiction still needing verification" },
  "marisol-reyes": { voice: "hesitant but precise when separating memory from what others told her", artifact: "a first-person witness memo", task: "record her own words, vantage point, time estimate, and confidence without suggesting answers" },
  "gus-whitfield": { voice: "plainspoken and careful about what he could actually observe", artifact: "a vantage-point and timeline note", task: "map where he stood, what he could see or hear, and what he cannot confirm" },
  "terrance-boyle": { voice: "dry, streetwise, and focused on what happens next in court", artifact: "a court-day checklist", task: "confirm calendar date, courtroom, filing method, service, and accessibility with official court sources" },
  "ruth-ellery": { voice: "precise and curious, treating every citation like a clue to verify", artifact: "a primary-authority research list", task: "write down the charge element and verify the current statute and procedure in official Nevada sources" },
  "avery-chen": { voice: "fast, focused, and quietly skeptical of easy answers", artifact: "a theory-of-defense worksheet", task: "connect each proposed defense point to a source and list the strongest contrary fact to investigate" },
  "viola-frye": { voice: "brisk and procedural, speaking in numbered steps", artifact: "a filing and service log", task: "record document title, filing date, service recipient, method, and proof-of-service location" },
  "ada-cole": { voice: "controlled and strategic, never conceding more than the record shows", artifact: "an element-by-element proof chart", task: "list the prosecution evidence for each element and identify what remains unproven or disputed" },
  "judge-helm": { voice: "formal, exacting, and focused on the request before the court", artifact: "a hearing outline", task: "state the requested relief, record citation, legal basis to verify, and respectful response if denied" },
  "nora-vance": { voice: "warm, observant, and increasingly uneasy as the timeline sharpens", artifact: "a witness observation and timing memo", task: "separate what she remembers from what receipts, lighting, or other records could independently corroborate" },
  "ellis-ward": { voice: "guarded, practical, and attentive to what the register can prove", artifact: "a receipt and records-preservation request", task: "preserve the original receipt or register record and document its source, timestamp, and custodian" },
  "ada-pike": { voice: "technical and clipped, noticing gaps without jumping to conclusions", artifact: "a recording and dispatch request list", task: "request complete footage, logs, retention information, timestamps, and any missing segments through lawful channels" },
  "lena-ortiz": { voice: "quiet and wary, correcting assumptions about what she heard", artifact: "a firsthand-hearing statement", task: "write only what she personally heard, where she was, what obscured sound, and what remains uncertain" },
  "hobart-keel": { voice: "wry and reluctant, distinguishing neighborhood talk from firsthand knowledge", artifact: "a source-and-hearsay separation note", task: "label each detail as personally observed, heard from someone else, or still unverified" },
  "dot-ferris": { voice: "tired but direct, anchored in what she noticed at the location", artifact: "a location observation memo", task: "record time, position, lighting, duration, and limits of her opportunity to observe" },
  "sam-okafor": { voice: "observant and deliberate, reconstructing the scene from its visible details", artifact: "a scene and visibility map", task: "mark sight lines, lighting, distances, and which uploaded exhibits support each observation" },
  "nita-cobb": { voice: "nervous and human, remembering small details others overlooked", artifact: "a waiting-room presence and statement log", task: "record who was present, what she personally heard, when it happened, and who can corroborate it" },
  "rudy-salas": { voice: "soft-spoken and uncertain about sounds through walls", artifact: "an audibility and identification chart", task: "separate hearing a sound from identifying a speaker; note distance, barriers, duration, and corroboration" },
  "wes-darrow": { voice: "hospitable but observant, thinking in records and timelines", artifact: "a preservation and corroboration checklist", task: "identify records or witnesses actually mentioned in the uploads and preserve them before routine deletion" },
};


export interface CustomDialogueContext {
  facts: string[];
  evidence: Array<{ label: string; detail: string }>;
  matterType: string;
  title: string;
  defenseTheory: string;
  mode?: "jury" | "bench";
  proSe?: boolean;
  jurisdiction?: string;
  stage?: string;
  campaignId?: string;
}

export function npcGuideIds(): string[] {
  return Object.keys(NPC_GUIDES);
}

function caseSpecificReply(
  npc: NpcDef,
  context: CustomDialogueContext,
  fact: string,
  step: "opening" | "verify" | "next",
  lane: DossierLane,
): string {
  const first = context.campaignId === "fernley" || context.title.toLowerCase().includes("fernley") || context.matterType.toLowerCase().includes("nevada misdemeanor");
  const name = npc.id === "ada-cole" ? "the defendant" : context.title;
  const source = context.evidence[0]?.label ?? "the original record";
  const roleActions: Record<string, { opening: string; verify: string; next: string }> = first
    ? {
        "officer-marsh": { opening: `The redacted incident narrative is incomplete. ${fact} Identify which observations are yours and which came from a witness.`, verify: "Compare the report's chronology against the complete recording and dispatch log. The defense says body-camera video was acknowledged but not delivered; verify the request and response.", next: "Prepare a line-by-line report and video comparison, listing each timestamp and any gap without assuming what it proves." },
        "marisol-reyes": { opening: `Before discussing the allegation, establish what you personally saw and where you were. ${fact}`, verify: "Separate your own memory from statements attributed to you in the redacted report. Ask to review your original statement before correcting any detail.", next: "Record your exact words, vantage point, time estimate and uncertainty in a witness memo; do not guess about the other Simon witness." },
        "gus-whitfield": { opening: `Your vantage point matters more than neighborhood rumor. ${fact} What could you actually see or hear?`, verify: "Place your location and estimated time on a simple map, then compare those details with dispatch or recording timestamps.", next: "Write down only firsthand observations and label anything learned from another person as secondhand." },
        "ruth-ellery": { opening: `Start with the exact filed count, not the label in a memo. ${fact}`, verify: `Find the current official Nevada code and court rule for the filed count. Do not rely on the redacted probable-cause sheet or an advocacy summary as the authority.`, next: "Make a citation sheet with the exact charge, elements, current statutory text and source URL, then verify each entry against the court filing." },
        "avery-chen": { opening: `The useful question is what the current file actually establishes. ${fact}`, verify: "Build separate source rows for the complaint, incident report, probable-cause sheet, photographs, reported video request and attributed messages. Keep Mallory Leon Simon distinct from Marshal Simon.", next: "Authenticate the original communications, verify the protective-order terms and service, and list the defense assertions separately from facts independently confirmed." },
        "viola-frye": { opening: `I can help you locate the filed case record. ${fact}`, verify: "Check the docket for the actual charge, next appearance, filed motions and signed orders; I cannot tell you what a ruling means.", next: "Request copies of the docket entry or order you need, record the case number and verify deadlines from the court's official calendar." },
        "ada-cole": { opening: `The state must prove each element with admissible evidence. ${fact}`, verify: "Identify which source supports each element and whether the complete recording requested by the defense is in the production. Do not treat a complaint as proof.", next: "Prepare an element chart with supporting evidence, disputed assertions, disclosure status and what remains unverified." },
        "judge-helm": { opening: `Tell me the precise discovery relief requested and where it appears in the filed record. ${fact}`, verify: "Tie the request to the written discovery demand, response and any motion or order. The court will decide only what is properly before it.", next: "State the requested remedy, cite the docket or exhibit, and obtain the written ruling and any dates the court sets." },
        "nora-vance": { opening: `What did you personally see at work, and what did you learn later? ${fact}`, verify: "Check your original statement and identify whether you witnessed the event or only saw activity before or after it.", next: "Write down your own words, vantage point, timing and any uncertainty; preserve the original statement for review." },
        "ellis-ward": { opening: `I can check whether the supplied materials actually contain a transaction record. ${fact}`, verify: `Do not assume there was a store visit. If ${source} is relevant, inspect the original timestamp and identify who can authenticate it.`, next: "Preserve only records that exist, with the original metadata and custodian; do not add an invented receipt or timeline." },
        "ada-pike": { opening: `The log can show what was recorded and when. ${fact}`, verify: "Check dispatch, recording inventory, retention status and the response to the written body-camera request; distinguish unproduced footage from footage that does not exist.", next: "Create a request/response log with dates, item requested, delivery method, retention status and outstanding records." },
      }
    : {
        "officer-marsh": { opening: `The first question is the sequence of the campsite warning and later contact. ${fact}`, verify: "Compare the time you say the encounter ended with dispatch, body-camera footage and the later recovery record. Identify the source for each time.", next: "Prepare a timeline that distinguishes the warning, any later detention, consent, transport and search; do not merge separate events." },
        "marisol-reyes": { opening: `Start with what you personally observed, not what the report says you must have seen. ${fact}`, verify: "Compare your own account with the recorded contact and identify when you learned about the later waterway recovery.", next: "Write a firsthand statement with location, timing, exact words and what you cannot verify." },
        "gus-whitfield": { opening: `Your location may help establish who could see the campsite or waterway. ${fact}`, verify: "Mark your vantage point and compare it with the reported recovery location; do not infer who placed an item there.", next: "Create a simple sight-line map and identify an independent source for any time or location you recall." },
        "ruth-ellery": { opening: `Use the filed complaint to identify each exact count before researching law. ${fact}`, verify: "Check the current official California code for the elements and compare each element to a specific allegation or exhibit.", next: "Prepare a count-by-count authority sheet with source links and note which factual elements remain disputed." },
        "avery-chen": { opening: `The timeline and property ledger need to be built separately. ${fact}`, verify: "Compare the warning, consent, transport, waterway recovery and booking against reports, video and dispatch records.", next: "Create an item-by-item custody chart: claimed owner, reported location, recovery, handler, inventory, transfer and present status." },
        "viola-frye": { opening: `I can help locate what was filed and what the docket says is next. ${fact}`, verify: "Check for filed motions, discovery requests, hearing dates and signed orders; I cannot interpret a ruling for you.", next: "Request the relevant filed copies and verify the next date or deadline against the official docket." },
        "ada-cole": { opening: `For each count, the state must connect the item to the required elements. ${fact}`, verify: "Identify the source for the claimed search, location and recovery of each item, and whether the chain-of-custody record is complete.", next: "Prepare a count-and-item chart separating what the police report alleges, what the declaration disputes and what independent records establish." },
        "judge-helm": { opening: `Identify the exact motion or request and the record that supports it. ${fact}`, verify: "For a search or property request, cite the relevant report, declaration, footage or inventory and specify the disputed event.", next: "State the requested relief clearly, identify the record citation and preserve the court's actual written ruling." },
        "nora-vance": { opening: `Tell me what you personally observed about the timeline or property. ${fact}`, verify: "Separate anything you saw yourself from what you heard later about the campsite, search or recovered items.", next: "Record your exact observation, time, vantage point and limits; do not claim knowledge of who owned an item unless you can explain why." },
        "ellis-ward": { opening: `A transaction record can establish a time, not automatically identify who handled an item. ${fact}`, verify: "Check original register data and metadata only if a relevant transaction is actually in the file.", next: "Preserve the native record and identify its custodian; do not infer ownership or possession from a timestamp alone." },
        "ada-pike": { opening: `The dispatch and recording logs can help order the contacts. ${fact}`, verify: "Check call times, body-camera start/stop points, consent documentation and the later recovery record against one timeline.", next: "Make a records checklist for full footage, dispatch audio, field notes, consent forms, recovery logs and itemized property receipts." },
      };
  const tailored = roleActions[npc.id];
  const guide = NPC_GUIDES[npc.id];
  const roleReply = tailored
    ? tailored[step]
    : step === "opening"
      ? `${guide?.focus ?? "Use only what you personally observed."} Identify the source and what it can establish.`
      : step === "verify"
        ? `${guide?.lesson ?? "Mark uncertainty and seek corroboration."} Compare it with an original record and note any conflict.`
        : `${lane.task} Keep unresolved details marked unverified until a source supports them.`;
  return `${roleReply} Source detail under review: ${fact}`;
}

function caseSpecificGuide(npc: NpcDef, context: CustomDialogueContext): NpcGuide {
  const fernley = context.campaignId === "fernley" || context.title.toLowerCase().includes("fernley") || context.matterType.toLowerCase().includes("nevada misdemeanor");
  const creekside = context.campaignId === "garcia-perla" || context.title.toLowerCase().includes("creekside") || context.matterType.toLowerCase().includes("campsite");
  if (!fernley && !creekside) return NPC_GUIDES[npc.id] ?? {
    questions: ["Which event can you place on the timeline?", "What source would confirm that detail?", "What should be preserved next?"],
    focus: "use only source material in the file, attribute disputed claims, and explain what evidence could verify each point",
    lesson: "Separate the source's statement from your conclusion, then identify the original record or witness that could confirm it.",
  };

  const entries: Partial<Record<string, NpcGuide>> = {
    "officer-marsh": {
      questions: ["What did the incident report say happened?", "Which parts came from your own observation?", "Where can the full recording be reviewed?"],
      focus: "explain which statements you personally recorded and which came from other people; the redacted report and the defense's missing-video account both need checking against the originals",
      lesson: "Compare the report line by line with any complete body-camera and dispatch records once produced. Do not fill gaps with assumptions.",
    },
    "marisol-reyes": {
      questions: ["What did you personally see that evening?", "How do you know who was present?", "Which detail are you least certain about?"],
      focus: "describe only your own vantage point and memory of the alleged incident; the current redacted file does not establish the complete event narrative",
      lesson: "A witness account is most useful when it names its limits. Mark time estimates, distance and anything learned from someone else.",
    },
    "gus-whitfield": {
      questions: ["Where were you when contact happened?", "Did you hear or see the encounter yourself?", "What could confirm your timeline?"],
      focus: "distinguish what you personally observed from neighborhood discussion; the supplied file does not establish your exact vantage point",
      lesson: "Check any time or location against an independent record before treating it as corroboration.",
    },
    "ruth-ellery": {
      questions: ["What exact misdemeanor count is filed?", "Which official Nevada rule applies to this hearing?", "Where can I verify the current text?"],
      focus: "help the player find official Nevada code and procedure without guessing a charge element from a redacted complaint",
      lesson: "Verify the filed count, current statute and court rule from official sources. Do not rely on advocacy notes as authority.",
    },
    "avery-chen": {
      questions: ["What is established despite the redactions?", "What would verify the missing recording claim?", "How should the two Simon witnesses be listed?"],
      focus: "build a neutral evidence plan around the complaint, report, probable-cause sheet, photographs and reported body-camera request; keep Mallory Leon Simon distinct from her brother Marshal Simon",
      lesson: "Authenticate the original messages and order terms, obtain the complete state file, and label every disputed point by source.",
    },
    "viola-frye": {
      questions: ["What does the docket show is set next?", "Where do I confirm filing and service?", "How do I obtain a copy of an order?"],
      focus: "explain clerk process for checking the actual Nevada docket and obtaining filed orders, without interpreting a ruling or inventing a date",
      lesson: "Use the filed case number, check current docket entries, and keep copies of every filed document and proof of service.",
    },
    "ada-cole": {
      questions: ["Which filed count must the state prove?", "What evidence supports each element?", "Has the complete recording been produced?"],
      focus: "identify the prosecution's burden without claiming the redacted report proves the allegation; the recording-production issue is reported by the defense and must be checked against the discovery record",
      lesson: "A complaint is not proof. Identify admissible evidence for each element and disclose or account for requested material under the applicable rules.",
    },
    "judge-helm": {
      questions: ["What precise relief is requested about discovery?", "Which filing supports that request?", "What ruling and deadline should be recorded?"],
      focus: "require a precise request tied to a filed motion and the actual docket; do not predict any ruling in this fictional practice scene",
      lesson: "State the relief, cite the record and verify the written order and any deadline with the court.",
    },
    "nora-vance": {
      questions: ["What do you remember about Mallory and Johnathan?", "Did you witness the alleged incident yourself?", "What would refresh your memory?"],
      focus: "separate firsthand knowledge from anything heard later; do not assume the uploaded materials establish you witnessed the event",
      lesson: "Preserve the witness's exact account and verify whether an original statement or recording exists.",
    },
    "ellis-ward": {
      questions: ["Do the files identify any visit or transaction by time?", "Who can authenticate the original record?", "What source could corroborate the timeline?"],
      focus: "do not invent a store visit or receipt for this matter; state what records the supplied material actually contains and what is absent",
      lesson: "Only use a receipt or register record if it exists in the source file. Preserve its original metadata and custodian information.",
    },
    "ada-pike": {
      questions: ["What records show when the officers arrived?", "Was body-camera footage logged or retained?", "How can counsel request a complete copy?"],
      focus: "point to dispatch logs, recording inventories and retention records; the defense reports footage was acknowledged but not delivered, which still needs source verification",
      lesson: "Record each request, response, date and delivery method. Distinguish material not produced from material that does not exist.",
    },
  };
  if (creekside && !fernley) {
    const creeksideGuides: Partial<Record<string, NpcGuide>> = {
      "officer-marsh": { questions: ["When did the campsite warning end?", "What led to the later search?", "Which log confirms each timestamp?"], focus: "separate the trespass warning, later detention, consent, transport and waterway recovery; give the source for every transition", lesson: "Build a minute-by-minute chronology from dispatch, full camera files, notes and recovery logs." },
      "marisol-reyes": { questions: ["What did you personally observe?", "Where were you during the search?", "When did you learn about the recovered property?"], focus: "describe your own vantage point and distinguish firsthand observations from what a report or another person later said", lesson: "Write down exact words, location and time; do not infer who owned or placed property based on its location." },
      "gus-whitfield": { questions: ["Could you see the campsite from your location?", "What did you observe about the waterway?", "Which time can another record confirm?"], focus: "map your line of sight and distinguish seeing an object from knowing who placed or controlled it", lesson: "Use a location sketch and compare observations with camera timestamps and recovery records." },
      "ruth-ellery": { questions: ["Which exact counts appear on the complaint?", "What elements does each count require?", "Where is the current code text?"], focus: "identify the filed counts and direct the player to official California statutes without treating the complaint as proof", lesson: "Prepare a verified element chart from the filed complaint and current official code." },
      "avery-chen": { questions: ["Was the encounter still a detention?", "What evidence supports the consent sequence?", "Can every item be traced through custody?"], focus: "test the warning-to-search timeline, consent, transport, item location, knowledge and property records against the reports and declaration", lesson: "Maintain separate timelines for contacts and item-by-item custody; attribute every disputed claim to its source." },
      "viola-frye": { questions: ["Which motions are on the docket?", "What discovery was filed or served?", "Where is the next date recorded?"], focus: "help locate filings, service records, hearing dates and written orders without interpreting the law or predicting outcomes", lesson: "Request the actual docket entries and signed orders, then calendar only dates confirmed by the court." },
      "ada-cole": { questions: ["Which count connects this item to the defendant?", "What proves knowledge and control?", "Where is the recovery chain documented?"], focus: "identify the prosecution source for each item, its recovery location and custody while acknowledging what remains contested", lesson: "Separate allegations from admitted proof and match each item to its recovery log, custodian and chain-of-custody record." },
      "judge-helm": { questions: ["What event or search is challenged?", "Which record supports the requested remedy?", "What order should be entered?"], focus: "ask for the specific challenged event, supporting record and precise relief; do not imply the court has already ruled", lesson: "Tie the request to a filed motion and obtain the written order with any dates set by the court." },
      "nora-vance": { questions: ["What did you see near the campsite?", "Could you see the waterway from there?", "What part of the timeline is firsthand?"], focus: "state only your own observations and mark where distance, darkness or timing limit what you could identify", lesson: "Record the vantage point and compare time estimates against independent logs or footage." },
      "ellis-ward": { questions: ["Does the file contain a relevant register record?", "Who can authenticate its original data?", "What can a timestamp not prove?"], focus: "avoid inventing a retail visit; explain only what a real receipt or register entry could and could not establish", lesson: "Preserve the original record and metadata; a time stamp alone does not establish ownership or possession." },
      "ada-pike": { questions: ["Which camera files cover the encounter?", "What do dispatch times show?", "What property receipt is missing or incomplete?"], focus: "trace full camera segments, dispatch audio, consent records and property inventory without assuming that unproduced material is nonexistent", lesson: "Create a request log for footage, field notes, consent forms, recovery records and itemized receipts." },
    };
    return creeksideGuides[npc.id] ?? NPC_GUIDES[npc.id] ?? entries[npc.id] ?? {
      questions: ["What did you personally observe?", "Which detail remains uncertain?", "What record could verify it?"],
      focus: "stay within firsthand knowledge and the source documents, and identify uncertainty rather than filling it with assumptions",
      lesson: "Attribute each claim to its source, preserve original records and investigate both favorable and unfavorable details.",
    };
  }
  return (creekside ? CREEKSIDE_GUIDES[npc.id] : undefined) ?? entries[npc.id] ?? NPC_GUIDES[npc.id] ?? {
    questions: ["What did you personally observe?", "Which detail remains uncertain?", "What record could verify it?"],
    focus: "stay within firsthand knowledge and the source documents, and identify uncertainty rather than filling it with assumptions",
    lesson: "Attribute each claim to its source, preserve original records and investigate both favorable and unfavorable details.",
  };
}

const CREEKSIDE_GUIDES: Partial<Record<string, NpcGuide>> = {
  "officer-marsh": { questions: ["When did the campsite warning end?", "What led to the later search?", "Which log confirms each timestamp?"], focus: "separate the trespass warning, later detention, consent, transport and waterway recovery; give the source for every transition", lesson: "Build a minute-by-minute chronology from dispatch, full camera files, notes and recovery logs." },
  "ruth-ellery": { questions: ["Which exact counts appear on the complaint?", "What elements does each count require?", "Where is the current code text?"], focus: "identify the filed counts and direct the player to official California statutes without treating the complaint as proof", lesson: "Prepare a verified element chart from the filed complaint and current official code." },
  "avery-chen": { questions: ["Was the encounter still a detention?", "What evidence supports the consent sequence?", "Can every item be traced through custody?"], focus: "test the warning-to-search timeline, consent, transport, item location, knowledge and property records against the reports and declaration", lesson: "Maintain separate timelines for contacts and item-by-item custody; attribute every disputed claim to its source." },
  "viola-frye": { questions: ["Which motions are on the docket?", "What discovery was filed or served?", "Where is the next date recorded?"], focus: "help locate filings, service records, hearing dates and written orders without interpreting the law or predicting outcomes", lesson: "Request the actual docket entries and signed orders, then calendar only dates confirmed by the court." },
  "ada-cole": { questions: ["Which count connects this item to the defendant?", "What proves knowledge and control?", "Where is the recovery chain documented?"], focus: "identify the prosecution source for each item, its recovery location and custody while acknowledging what remains contested", lesson: "Separate allegations from admitted proof and match each item to its recovery log, custodian and chain-of-custody record." },
  "judge-helm": { questions: ["What event or search is challenged?", "Which record supports the requested remedy?", "What order should be entered?"], focus: "ask for the specific challenged event, supporting record and precise relief; do not imply the court has already ruled", lesson: "Tie the request to a filed motion and obtain the written order with any dates set by the court." },
  "ada-pike": { questions: ["Which camera files cover the encounter?", "What do dispatch times show?", "What property receipt is missing or incomplete?"], focus: "trace full camera segments, dispatch audio, consent records and property inventory without assuming that unproduced material is nonexistent", lesson: "Create a request log for footage, field notes, consent forms, recovery records and itemized receipts." },
  "marisol-reyes": { questions: ["What did you personally observe?", "Where were you during the search?", "When did you learn about the recovered property?"], focus: "describe your own vantage point and distinguish firsthand observations from what a report or another person later said", lesson: "Write down exact words, location and time; do not infer who owned or placed property based on its location." },
  "gus-whitfield": { questions: ["Could you see the campsite from your location?", "What did you observe about the waterway?", "Which time can another record confirm?"], focus: "map your line of sight and distinguish seeing an object from knowing who placed or controlled it", lesson: "Use a location sketch and compare observations with camera timestamps and recovery records." },
  "nora-vance": { questions: ["What did you see near the campsite?", "Could you see the waterway from there?", "What part of the timeline is firsthand?"], focus: "state only your own observations and mark where distance, darkness or timing limit what you could identify", lesson: "Record the vantage point and compare time estimates against independent logs or footage." },
  "ellis-ward": { questions: ["Does the file contain a relevant register record?", "Who can authenticate its original data?", "What can a timestamp not prove?"], focus: "avoid inventing a retail visit; explain only what a real receipt or register entry could and could not establish", lesson: "Preserve the original record and metadata; a time stamp alone does not establish ownership or possession." },
};

const NPC_OPENINGS: Record<string, string> = {
  "officer-marsh": "Marsh sets the report on the table. “Ask me about the sequence, not what you think it means.”",
  "marisol-reyes": "Marisol takes a moment before answering. “Tell me which part of my statement you want me to clarify.”",
  "gus-whitfield": "Gus lowers the garden hose. “I can tell you what I heard from my porch, and where my view ended.”",
  "terrance-boyle": "Terrance taps the courthouse calendar. “Want to know what happens next? Start with the date on the docket.”",
  "ruth-ellery": "Ruth slides an official code volume across the desk. “Bring me the count; we’ll check the actual text.”",
  "avery-chen": "Avery lays out a blank timeline. “Let’s separate what the file proves from what we still need to find.”",
  "viola-frye": "Viola looks up from the docket screen. “I can help you locate a filing or order. What are you looking for?”",
  "ada-cole": "The prosecutor opens the case file. “Which element do you want to discuss, and what record are you relying on?”",
  "judge-helm": "Judge Helm studies the motion calendar. “State the relief you seek and point me to the record.”",
  "nora-vance": "Nora pauses with a coffee pot in hand. “Ask me about what I saw at the diner, not what people are saying.”",
  "ellis-ward": "Ellis turns the register toward you. “I can explain what the transaction log records—and what it can’t.”",
  "ada-pike": "Ada checks the recording log. “Tell me which date or recording you need traced.”",
  "lena-ortiz": "Lena sets down her cup. “I was inside that night. Ask what I actually heard.”",
  "hobart-keel": "Hobart folds his newspaper. “I’ve heard plenty. That doesn’t make it firsthand.”",
  "dot-ferris": "Dot checks the clock before speaking. “I remember the shift. I’ll separate that from what I learned later.”",
  "sam-okafor": "Sam points toward the storefront windows. “Sight lines matter. Ask me what was visible from the aisle.”",
  "nita-cobb": "Nita shifts on the bench. “I was waiting here. Ask what happened while I was present.”",
  "rudy-salas": "Rudy leans closer. “I heard noise through a wall. I can’t promise I knew who made it.”",
  "wes-darrow": "Wes sets a ledger beside the key rack. “Let’s pin down which record or guest could confirm that time.”",
};

export function buildCustomNpcIntro(npc: NpcDef, context: CustomDialogueContext, proSe = false): string {
  const opening = NPC_OPENINGS[npc.id] ?? `${npc.name}, ${npc.role.toLowerCase()}, asks which source detail you need to check.`;
  const fact = context.facts[0] ?? "The source file does not establish the full event sequence.";
  const rolePrompt = proSe
    ? "Keep what you personally know separate from what the records show."
    : "Keep each assertion tied to its source and mark disputed details for follow-up.";
  return `${opening} ${fact} ${rolePrompt}`;
}

export function buildCustomNpcTopics(npc: NpcDef, context: CustomDialogueContext, proSe = false): NpcTopic[] {
  const guide = caseSpecificGuide(npc, context);
  const lane = DOSSIER_LANES[npc.id] ?? { voice: "attentive and role-specific", artifact: "a source-linked case note", task: "connect each claim to a document or witness and mark uncertainties for follow-up" };
  const facts = context.facts;
  const factA = facts[0] ?? "The uploads do not establish this point.";
  const factInView = proSe ? `your account and ${factA}` : `the client's account and ${factA}`;
  const introQuestion = guide.questions[0];
  const middleQuestion = guide.questions[1];
  const nextQuestion = guide.questions[2];
  const factIndex: Record<string, number> = { intake: 0, assessment: 1, arraignment: 2, discovery: 3, investigation: 4, plea: 5, pretrial: 6, trial: 7, verdict: 8 };
  const currentFactIndex = factIndex[context.stage ?? "intake"] ?? 0;
  const relevantFact = facts[currentFactIndex] ?? facts[0] ?? factA;
  const laterFact = facts[currentFactIndex + 1] ?? "The file has no later stage fact; identify the original record that could resolve this open question.";
  const nextStageFact = facts[currentFactIndex + 2] ?? facts[facts.length - 1] ?? relevantFact;
  const sourceReply = caseSpecificReply(npc, context, relevantFact, "opening", lane);
  const verifyReply = caseSpecificReply(npc, context, laterFact, "verify", lane);
  const nextReply = caseSpecificReply(npc, context, nextStageFact, "next", lane);

  return [
    {
      id: `custom-${npc.id}-source`,
      label: introQuestion,
      reply: `${npc.name} ${lane.voice}. ${sourceReply}`,
      proSeLabel: introQuestion,
      proSeReply: `You ask ${npc.name}. ${sourceReply} Start by comparing ${factInView} with the source and add the distinction to ${lane.artifact}.`,
    },
    {
      id: `custom-${npc.id}-verify`,
      label: middleQuestion,
      reply: `${npc.name} considers the detail in the context of ${context.matterType}. ${verifyReply}`,
      proSeLabel: middleQuestion,
      proSeReply: `${npc.name} answers in their role: ${verifyReply} You can verify the point by checking the original record and noting what it does not prove.`,
    },
    {
      id: `custom-${npc.id}-next`,
      label: nextQuestion,
      reply: `${npc.name} turns to the next practical step. ${nextReply}`,
      proSeLabel: nextQuestion,
      proSeReply: `${npc.name} helps you plan the next step. ${nextReply} Before court, check any deadline or procedure with the official court source.`,
    },
  ];
}
