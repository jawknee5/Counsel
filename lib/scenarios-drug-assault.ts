import type { ScenarioPack } from "./types";

// Case pack: drug possession at a traffic stop.
const CONSOLE_STOP: ScenarioPack = {
  id: "drug-console-stop",
  category: "drug",
  title: "The Console Stop",
  tagline:
    "A taillight stop, a claimed odor of marijuana, and a jacket that is not yours.",
  keywords: [
    "possession",
    "drugs",
    "fentanyl",
    "traffic stop",
    "search",
    "fourth amendment",
    "constructive possession",
  ],
  client: {
    name: "Marcus Ellery",
    age: 27,
    occupation: "Warehouse shift lead",
    background:
      "No felony record. One marijuana citation at 19. Supports a younger sister and has held the same job for four years.",
    goal: "Keep the felony off his record and keep his job.",
  },
  arrestSummary:
    "At 11:42 p.m. an officer stopped Marcus for a broken taillight, said he smelled burnt marijuana, searched the car, and found 2.3 grams of suspected fentanyl in a jacket on the center console. Marcus says the jacket belongs to a coworker. He was booked on felony possession and released on a citation at 6:10 a.m.",
  facts: [
    "The dashcam frame at the moment of the stop shows both taillights lit.",
    "The officer began recording body camera video only after the search started.",
    "The jacket is a size large work coat with a warehouse logo. Marcus wears a medium.",
    "Text messages between Marcus and a coworker named Dana refer to a coat left in his car.",
    "The field test was positive, but no laboratory confirmation is in the file yet.",
  ],
  proSeFacts: [
    "The dashcam frame at the moment of the stop shows both taillights lit.",
    "The officer began recording body camera video only after the search started.",
    "The jacket is a size large work coat with a warehouse logo. You wear a medium.",
    "Text messages between you and a coworker named Dana refer to a coat left in your car.",
    "The field test was positive, but no laboratory confirmation is in the file yet.",
  ],
  proSeBackground:
    "You have no felony record. You got one marijuana citation at 19. You support a younger sister and have held the same job for four years.",
  evidence: [
    {
      id: "cs-dashcam",
      label: "Dashcam still frames",
      detail:
        "Two frames from the cruiser camera show the right taillight lit before the stop.",
      side: "defense",
    },
    {
      id: "cs-bodycam",
      label: "Body camera activation log",
      detail:
        "Recording begins four minutes after the stop and six minutes after the officer says he smelled marijuana.",
      side: "defense",
    },
    {
      id: "cs-jacket",
      label: "Work jacket and texts",
      detail:
        "A size large coat with a warehouse logo, plus messages from Dana about a coat left in the car.",
      side: "defense",
    },
    {
      id: "cs-fieldtest",
      label: "Field test and lab request",
      detail:
        "Presumptive positive for fentanyl. The laboratory report has not returned.",
      side: "prosecution",
    },
    {
      id: "cs-report",
      label: "Officer Renner's report",
      detail:
        "States that the taillight was out and that the odor of burnt marijuana was present at the window.",
      side: "prosecution",
    },
    {
      id: "cs-registration",
      label: "Registration and insurance",
      detail:
        "The car is registered to Marcus. No other person is listed on the policy.",
      proSeDetail:
        "The car is registered to you. No other person is listed on the policy.",
      side: "neutral",
    },
  ],
  prosecutor: "ADA Priya Raman, narcotics unit",
  prosecutionOffer:
    "Plead to misdemeanor possession, 12 months of informal probation, a drug evaluation, and a $500 fine. The felony is dismissed at sentencing.",
  issue: "whether the search of your car was lawful",
  proSe: {
    arrestSummary:
      "At 11:42 p.m. an officer stopped you for a broken taillight, said he smelled burnt marijuana, searched the car, and found 2.3 grams of suspected fentanyl in a jacket on the center console. You say the jacket belongs to a coworker. You were booked on felony possession and released on a citation at 6:10 a.m.",
    exposure:
      "Felony possession carries up to 3 years and a $10,000 fine. A first offense often resolves through diversion, but the felony charge alone can cost you your job.",
    goal: "Keep the felony off your record and keep your job.",
    theory:
      "The stop was not supported, the odor claim is uncorroborated and contradicted by the video gap, and the state cannot prove the jacket and its contents were yours.",
  },
  defenseTheory:
    "The stop was not supported, the odor claim is uncorroborated and contradicted by the video gap, and the state cannot prove the jacket and its contents were in Marcus's control.",
  exposure:
    "Felony possession carries up to 3 years and a $10,000 fine. A first offense often resolves through diversion, but the felony charge alone can cost Marcus his job.",
  beats: [
    {
      id: "cs-intake",
      stage: "intake",
      scene:
        "The holding cell smells of bleach. Marcus has not slept. He keeps folding and unfolding the citation, and the first thing he says is that the coat is not his. His supervisor has already called twice about the shift he missed. You have twenty minutes before the jail moves him to a courtroom holding area.",
      question: "How do you open the first client meeting?",
      choices: [
        {
          id: "cs-intake-a",
          label: "Explain confidentiality, then let him talk",
          detail: "Careful and client-centered. Slow, but builds the file.",
          outcome:
            "Marcus relaxes and gives you the full night: the stop, the search, and Dana's coat. He also admits he smoked marijuana three days earlier, which he did not tell the officer. You now have the truth before the state does.",
          lesson:
            "Attorney-client confidentiality protects what the client tells you, so the client should hear it before he speaks. You cannot un-know a fact, but you should never build a defense on a surprise.",
          effects: { clientTrust: 9, caseStrength: 3, ethics: 2 },
          flag: "Client disclosed prior marijuana use",
        },
        {
          id: "cs-intake-b",
          label: "Walk him through the stop minute by minute",
          detail: "Investigative. Best facts, but cools the relationship.",
          outcome:
            "You get a precise sequence: signal, stop, flashlight, question about the smell, search. Marcus recalls that the officer never asked him to step out before reaching into the car. The account is useful, but he feels interrogated.",
          lesson:
            "In a suppression case the sequence of the stop is the evidence. Small details about who reached where, and when, decide whether a search was lawful.",
          effects: { clientTrust: -3, caseStrength: 9 },
          flag: "Detailed stop timeline captured",
        },
        {
          id: "cs-intake-c",
          label: "Tell him the offer is already generous",
          detail: "Pragmatic. Moves toward a plea before the file exists.",
          outcome:
            "Marcus goes quiet, then asks whether you are his lawyer or the prosecutor's. He signs the fee agreement but stops volunteering details. The misdemeanor offer stays on the table and the clock is already running.",
          lesson:
            "An attorney may advise a plea, but only after investigation and after explaining the consequences. Pushing a plea at intake can forfeit defenses the client never knew he had.",
          effects: { clientTrust: -9, caseStrength: 2, ethics: -4 },
          flag: "Client pressured toward a plea at intake",
        },
      ],
    },
    {
      id: "cs-assessment",
      stage: "assessment",
      scene:
        "Back at the office, the charging document is on your desk. Possession requires knowledge and control of the substance. The state has a jacket, a car registered to Marcus, and an officer who says he smelled marijuana. On your whiteboard, the elements sit in three columns and the evidence does not line up cleanly under any of them.",
      question: "How do you test the state's case?",
      choices: [
        {
          id: "cs-assessment-a",
          label: "Map every element to specific evidence",
          detail: "Methodical. Shows exactly where the state is thin.",
          outcome:
            "You build an element chart. Knowledge rests entirely on the coat being within reach. Control rests on the car's registration. The chart also shows the state has no lab result, so the substance itself is unproven.",
          lesson:
            "Charge analysis starts with the elements. For possession the state must prove the defendant knew of the substance and had dominion or control over it, not merely that it was nearby.",
          effects: { caseStrength: 8, ethics: 2 },
          flag: "Element chart built",
        },
        {
          id: "cs-assessment-b",
          label: "Treat the odor claim as settled probable cause",
          detail: "Conservative. Saves time, gives up the search issue.",
          outcome:
            "You decide not to fight the stop and focus on ownership of the coat. The strategy is coherent, but the prosecutor notices the concession at the next appearance and stops offering anything below the misdemeanor.",
          lesson:
            "Conceding probable cause early is a strategic choice, not a neutral one. If the search was unlawful, everything it produced can be excluded under the exclusionary rule.",
          effects: { caseStrength: -7, jury: -2 },
          flag: "Probable cause conceded",
        },
        {
          id: "cs-assessment-c",
          label: "Order an independent lab test now",
          detail: "Technical. Costs time and may confirm the state's case.",
          outcome:
            "The lab confirms fentanyl, which closes the weakest door in the state's proof. It also gives you the exact weight, 2.3 grams, which matters for the charging level. You now know precisely what you are fighting.",
          lesson:
            "Defense investigation cuts both ways. Knowing the substance and weight is necessary to evaluate exposure, even when the answer helps the prosecution.",
          effects: { caseStrength: 4, ethics: 3 },
          flag: "Independent lab test completed",
        },
      ],
    },
    {
      id: "cs-arraignment",
      stage: "arraignment",
      scene:
        "Courtroom 4 is cold and loud. Marcus stands beside you in the same clothes he was arrested in. The clerk reads a felony possession count. ADA Raman asks for $50,000 bail and calls him a flight risk because he has no passport and no ties to the county on paper. The commissioner looks at you.",
      question: "What is your bail argument?",
      choices: [
        {
          id: "cs-arraignment-a",
          label: "Argue release with a job letter and sister's care",
          detail: "Client-centered. Uses community ties, not legal argument.",
          outcome:
            "You hand up the supervisor's letter and explain that Marcus supports his sister. The commissioner sets release on his own recognizance with a pretrial check-in. Marcus can keep working while the case moves.",
          lesson:
            "Bail decisions turn on risk of flight and danger to the community. Employment, family ties, and a stable address are evidence the client can present even when the legal case is weak.",
          effects: { clientTrust: 7, caseStrength: 4 },
          flag: "Released on own recognizance",
        },
        {
          id: "cs-arraignment-b",
          label: "Accept the bail figure and focus on the case",
          detail: "Passive. Avoids a fight you might lose.",
          outcome:
            "Bail is set at $15,000, which Marcus cannot post. He spends nine days in custody and loses the warehouse job. His mother calls you to ask why the family had to find the money.",
          lesson:
            "A bail hearing is the first real opportunity to protect the client's life outside the case. Losing a job in custody often makes the defense harder and the pressure to plead stronger.",
          effects: { clientTrust: -8, caseStrength: -3 },
          flag: "Client held in custody nine days",
        },
        {
          id: "cs-arraignment-c",
          label: "Attack the weak lab in open court",
          detail: "Aggressive. Scores a point, irritates the bench.",
          outcome:
            "You tell the commissioner the substance has not been confirmed. The ADA objects and the commissioner says bail is not a trial. Bail is still reduced to $5,000, and Raman now knows you plan to fight.",
          lesson:
            "Advocacy at arraignment should target the bail factors. Merits arguments made early can be useful, but a judge may treat them as premature and hold it against counsel later.",
          effects: { caseStrength: 3, jury: 2, ethics: -2 },
          flag: "Lab weakness raised at arraignment",
        },
      ],
    },
    {
      id: "cs-discovery",
      stage: "discovery",
      scene:
        "The police file lands on your desk: 212 pages, most of it boilerplate. At page 148 you find the body camera log. Recording began four minutes after the stop, not at the stop. The dashcam footage, though, started on time and shows the right taillight glowing as the car passes the cruiser.",
      question: "What do you do with the video record?",
      choices: [
        {
          id: "cs-discovery-a",
          label: "Build a second-by-second stop timeline",
          detail: "Detailed. Turns a gap into a usable exhibit.",
          outcome:
            "You map the dashcam clock, the radio call, and the body camera start time. The gap is six minutes and fourteen seconds, and the search begins inside it. You now have a photograph of the problem for the judge.",
          lesson:
            "Body camera activation rules are policy, not always constitutional, but a gap in the record can undermine an officer's credibility and support suppression of what was found during it.",
          effects: { caseStrength: 9 },
          flag: "Body-camera gap documented",
        },
        {
          id: "cs-discovery-b",
          label: "Serve a written demand for all video",
          detail: "Procedural. Protects the record and forces disclosure.",
          outcome:
            "Your demand cites the state's discovery rule and the duty to disclose exculpatory material. The ADA forwards the request to the officer's supervisor. Two days later a supplemental clip arrives, showing the taillight lit.",
          lesson:
            "Discovery is mandatory, not voluntary. Written demands create a record for later claims that the state withheld evidence favorable to the defense.",
          effects: { caseStrength: 6, ethics: 4 },
          flag: "Written discovery demand served",
        },
        {
          id: "cs-discovery-c",
          label: "Skip the file and call the prosecutor",
          detail: "Fast. Negotiates before the evidence is read.",
          outcome:
            "Raman offers the misdemeanor again and mentions that the laboratory is backed up. You have nothing specific to trade. Marcus asks whether you read the file before speaking for him.",
          lesson:
            "Negotiation leverage comes from the record. Entering talks before reviewing discovery usually means accepting the prosecutor's framing of the case.",
          effects: { clientTrust: -5, caseStrength: -6 },
          flag: "Pleaded early without discovery",
        },
      ],
    },
    {
      id: "cs-investigation",
      stage: "investigation",
      scene:
        "The suppression motion is due in nine days. Dana, the coworker whose coat it is, has not returned two calls. Marcus gives you her number and says she is scared of getting in trouble at work. Meanwhile Raman leaves a voicemail asking whether you have considered the offer.",
      question: "Where do you put your time?",
      choices: [
        {
          id: "cs-investigation-a",
          label: "File the motion on the stop and search",
          detail: "Aggressive. Preserves the best legal issue.",
          outcome:
            "You file a motion arguing the stop was unsupported and the search exceeded its scope. The court sets a hearing date. The motion also freezes plea talks, because Raman will not improve an offer while a suppression hearing is pending.",
          lesson:
            "A suppression motion must be filed before trial under most state rules. If the stop or search violated the Fourth Amendment, the evidence found can be excluded and the case may collapse.",
          effects: { caseStrength: 10, ethics: 2 },
          flag: "Suppression motion filed",
        },
        {
          id: "cs-investigation-b",
          label: "Subpoena Dana's texts and time cards",
          detail: "Patient. Corroborates ownership without her testimony.",
          outcome:
            "The phone records show messages about the coat and a shift that ended at 11:30 p.m. Dana still will not talk, but you can prove the jacket was likely hers without putting her on the stand.",
          lesson:
            "Corroboration beats a reluctant witness. Business records and messages can establish a fact that a frightened witness will not confirm in open court.",
          effects: { caseStrength: 7, clientTrust: 2 },
          flag: "Jacket ownership corroborated by records",
        },
        {
          id: "cs-investigation-c",
          label: "Tell Marcus the motion will likely fail",
          detail: "Cautious. Pushes him toward the safer plea.",
          outcome:
            "You explain the odds honestly, but Marcus hears that you do not believe in the case. He asks whether he should hire someone else. The offer remains open, and the motion deadline passes.",
          lesson:
            "Candor about risk is required, but a lawyer who predicts failure before investigating can push a client into a plea that the record did not require.",
          effects: { clientTrust: -9, caseStrength: -4, ethics: -3 },
          flag: "Suppression motion abandoned",
        },
      ],
    },
    {
      id: "cs-plea",
      stage: "plea",
      scene:
        "The conference room has a window onto the parking lot. Raman puts the offer in writing: misdemeanor possession, 12 months probation, a drug evaluation, a $500 fine. Marcus reads it twice. Then he says the warehouse runs a background check every January, and he asks what happens to the job if he pleads.",
      question: "What advice do you give?",
      choices: [
        {
          id: "cs-plea-a",
          label: "Wait for the suppression ruling first",
          detail: "Client-centered. Risks the offer being withdrawn.",
          outcome:
            "You advise him to hold the offer open until the hearing. Raman agrees, reluctantly, for ten days. Marcus keeps his options and understands that the felony is the real risk, not the misdemeanor.",
          lesson:
            "A plea offer is a snapshot, not a promise. Advising on a plea requires comparing the offer with the likely outcome after motions, and the client must make the final decision.",
          effects: { clientTrust: 7, caseStrength: 4, ethics: 3 },
          flag: "Plea deferred pending suppression ruling",
        },
        {
          id: "cs-plea-b",
          label: "Take the misdemeanor today",
          detail: "Safe. Ends the felony but accepts a conviction.",
          outcome:
            "Marcus pleads to a misdemeanor and receives 12 months of probation. The felony is dismissed, but the conviction follows him into the January background check. He thanks you, then asks whether the video would have helped.",
          lesson:
            "A plea waives trial and most appellate issues. Counsel must explain collateral consequences, including employment checks, before the client signs.",
          effects: { clientTrust: -2, caseStrength: -8 },
          flag: "Client accepted misdemeanor plea",
        },
        {
          id: "cs-plea-c",
          label: "Counter with diversion and no conviction",
          detail: "Creative. Seeks a better outcome than the offer.",
          outcome:
            "Raman rejects diversion for fentanyl but offers a deferred sentence with dismissal after 18 months of supervision. It is more time than the misdemeanor, and it ends clean if Marcus completes it.",
          lesson:
            "Diversion and deferred adjudication can avoid a conviction, but they usually require a plea or admission and a longer period of compliance. Read the fine print before recommending one.",
          effects: { caseStrength: 3, clientTrust: 3, ethics: 2 },
          flag: "Deferred sentence negotiated",
        },
      ],
    },
    {
      id: "cs-pretrial",
      stage: "pretrial",
      scene:
        "The suppression hearing is tomorrow. Officer Renner's report now says he saw the taillight flicker before the stop, a detail that was not in his first report. Your dashcam frames show a steady light. The prosecutor offers to stipulate that the stop happened and let the judge decide the rest.",
      question: "How do you prepare the hearing?",
      choices: [
        {
          id: "cs-pretrial-a",
          label: "Cross him with the frames and prior report",
          detail: "Aggressive. Puts the officer's credibility at issue.",
          outcome:
            "You confront Renner with the still frames and the missing sentence in his first report. He says he wrote the report quickly. The judge takes notes and asks the officer why the camera started late. The room turns.",
          lesson:
            "Impeachment uses the witness's own words and the record. A new detail that appears after the evidence is challenged is exactly the kind of inconsistency a court weighs on credibility.",
          effects: { caseStrength: 9, jury: 3 },
          flag: "Officer impeached on taillight detail",
        },
        {
          id: "cs-pretrial-b",
          label: "Call the mechanic who serviced the light",
          detail: "Investigative. Facts over accusation.",
          outcome:
            "The mechanic produces a work order from two weeks earlier for a new right taillight assembly. His testimony is dry and credible. Renner's flicker detail is left without support, and the judge asks the state to address it.",
          lesson:
            "Neutral witnesses are often more persuasive than a lawyer's argument. A receipt or work order can prove a fact no one at the scene disputed.",
          effects: { caseStrength: 7, ethics: 2 },
          flag: "Mechanic testimony secured",
        },
        {
          id: "cs-pretrial-c",
          label: "Accept the stipulation to stay in the judge's favor",
          detail: "Cautious. Trades the stop issue for goodwill.",
          outcome:
            "You stipulate to the stop and argue only the search. The judge never sees the video. She finds the odor claim credible and denies the motion, and the case now turns on the jacket alone.",
          lesson:
            "Stipulations bind the defense. Agreeing to a fact to keep the judge happy can forfeit the strongest issue in the case.",
          effects: { caseStrength: -9, jury: -2 },
          flag: "Stop stipulated to avoid confrontation",
        },
      ],
    },
    {
      id: "cs-trial",
      stage: "trial",
      scene:
        "Courtroom 4 again, but the gallery is empty. Marcus wears a borrowed suit. The state calls Renner, who testifies to the odor, the search, and the jacket. The prosecutor's closing theme is simple: it was his car, within his reach, in his console. The judge turns to you for the defense case.",
      question: "What is the heart of your defense?",
      choices: [
        {
          id: "cs-trial-a",
          label: "Attack control: the coat was Dana's",
          detail: "Focused. Keeps the state on its burden.",
          outcome:
            "You show the size large label, the warehouse logo, and the texts about the coat. You argue that proximity is not control and that the state never proved Marcus knew what was in the pocket. The judge asks the state whether anyone tested the coat.",
          lesson:
            "Constructive possession requires more than location. The state must show knowledge and the ability and intent to exercise control over the item.",
          effects: { caseStrength: 7, jury: 3 },
          flag: "Control theory argued at trial",
        },
        {
          id: "cs-trial-b",
          label: "Concede the drugs, fight knowledge",
          detail: "Honest. Limits the fight to one element.",
          outcome:
            "You concede the substance was in the car and argue Marcus did not know it was there. The concession costs credibility with the judge, who notes that the defense cannot have it both ways on the search.",
          lesson:
            "Narrowing the issues can be effective, but a concession that conflicts with the motion record undermines the defense's coherence.",
          effects: { caseStrength: 3, jury: -3 },
          flag: "Knowledge-only defense at trial",
        },
        {
          id: "cs-trial-c",
          label: "Put Marcus on the stand to deny all",
          detail: "Risky. Invites cross-examination.",
          outcome:
            "Marcus testifies that he never saw the coat. On cross, Raman asks about the marijuana he smoked three days earlier. He hesitates. The judge leans forward, and the earlier hearing starts to look smaller.",
          lesson:
            "A defendant who testifies is subject to impeachment, including on prior conduct. The decision belongs to the client, but counsel must explain the risk in advance.",
          effects: { caseStrength: -5, jury: -5, clientTrust: -4 },
          flag: "Client testified and was impeached",
        },
      ],
    },
    {
      id: "cs-verdict",
      stage: "verdict",
      scene:
        "The judge reads for six minutes. She finds the stop lawful on the officer's testimony, then pauses on the search. She finds the state did not prove Marcus knew what was in the jacket. The count is dismissed. Marcus exhales, then asks the only question that matters to him: what does he tell his supervisor?",
      question: "How do you close the file?",
      choices: [
        {
          id: "cs-verdict-a",
          label: "Explain the dismissal and preserve the record",
          detail: "Professional. Prepares for any appeal.",
          outcome:
            "You explain the ruling and note that the state has 30 days to appeal. You file a written request for return of the car and the jacket. Marcus leaves with a copy of the dismissal order for his employer.",
          lesson:
            "Even a win has follow-up: return of property, sealing, and the deadline for the state to appeal. The client needs a clean record in hand, not just a good day in court.",
          effects: { ethics: 5, clientTrust: 5, caseStrength: 2 },
          flag: "Dismissal documented and record protected",
        },
        {
          id: "cs-verdict-b",
          label: "Ask for the file to be sealed",
          detail: "Client-centered. Removes the arrest from view.",
          outcome:
            "You move to seal the arrest and dismiss the case with prejudice. The court grants the sealing and orders the jail to purge the booking photo. Marcus's January background check will not show it.",
          lesson:
            "Expungement and sealing rules vary by state and often depend on the outcome. A dismissal is not automatically erased, so the client must ask.",
          effects: { clientTrust: 8, ethics: 4 },
          flag: "Arrest sealed after dismissal",
        },
        {
          id: "cs-verdict-c",
          label: "Celebrate the win and move to the next file",
          detail: "Efficient. Skips the cleanup.",
          outcome:
            "You shake his hand and move on. Six months later Marcus calls: the arrest still shows on his record, and the jacket was never returned. The dismissal did not clean itself up.",
          lesson:
            "The duty of competence includes the consequences of a case, not just its verdict. Property, records, and collateral consequences are part of the representation.",
          effects: { clientTrust: -5, ethics: -4 },
          flag: "Case closed without follow-up",
        },
      ],
    },
  ],
};

// Case pack: drug possession found during a search of a shared apartment.
const WARRANT_APARTMENT: ScenarioPack = {
  id: "drug-warrant-apartment",
  category: "drug",
  title: "The Named Roommate",
  tagline:
    "The warrant names one person. The pills were found in the other bedroom.",
  keywords: [
    "possession",
    "oxycodone",
    "warrant",
    "search",
    "roommate",
    "consent",
    "standing",
  ],
  client: {
    name: "Nia Whitfield",
    age: 31,
    occupation: "Pediatric nurse",
    background:
      "Ten years at the same hospital. No criminal record. Holds a compact nursing license and a clean record with the state board.",
    goal: "Avoid a conviction that could end her nursing license.",
  },
  arrestSummary:
    "Police executed a warrant for her roommate Trevor Boyd and the north bedroom he rents. Officers searched every room, including Nia's south bedroom, and found 40 oxycodone pills in her nightstand. She says they belong to her mother, who is recovering from surgery. Trevor signed a consent form after the search began.",
  facts: [
    "The warrant authorizes a search of Trevor Boyd's person and the north bedroom, not the whole apartment.",
    "Nia's bedroom door was closed and marked with a paper name tag she made as a joke.",
    "The pills are in a bottle prescribed to her mother, with a pharmacy label three years old.",
    "Trevor signed a consent-to-search form 22 minutes after officers entered.",
    "Text messages show Nia telling her mother she would keep the pills safe after surgery.",
  ],
  proSeFacts: [
    "The warrant authorizes a search of Trevor Boyd's person and the north bedroom, not the whole apartment.",
    "Your bedroom door was closed and marked with a paper name tag you made as a joke.",
    "The pills are in a bottle prescribed to your mother, with a pharmacy label three years old.",
    "Trevor signed a consent-to-search form 22 minutes after officers entered.",
    "Text messages show you telling your mother you would keep the pills safe after surgery.",
  ],
  proSeBackground:
    "You have worked at the same hospital for ten years. You have no criminal record. You hold a compact nursing license and a clean record with the state board.",
  evidence: [
    {
      id: "wa-warrant",
      label: "Warrant and affidavit",
      detail:
        "Authorizes the person of Trevor Boyd, the north bedroom, and common areas. Nia's name does not appear anywhere.",
      proSeDetail:
        "Authorizes the person of Trevor Boyd, the north bedroom, and common areas. Your name does not appear anywhere.",
      side: "defense",
    },
    {
      id: "wa-consent",
      label: "Consent form timestamps",
      detail:
        "Trevor's signature is stamped 22 minutes after the entry time in the officers' log.",
      side: "defense",
    },
    {
      id: "wa-lease",
      label: "Lease and bedroom assignment",
      detail:
        "Both names are on the lease. The lease lists the south bedroom as Nia's private space.",
      proSeDetail:
        "Both names are on the lease. The lease lists the south bedroom as your private space.",
      side: "defense",
    },
    {
      id: "wa-pills",
      label: "Pill bottle and pharmacy records",
      detail:
        "Oxycodone prescribed to Rosalind Whitfield, 40 tablets, filled after outpatient surgery.",
      side: "neutral",
    },
    {
      id: "wa-texts",
      label: "Mother-daughter texts",
      detail:
        "Nia tells her mother she will pick up the prescription and keep it away from her brother.",
      proSeDetail:
        "You tell your mother you will pick up the prescription and keep it away from your brother.",
      side: "defense",
    },
    {
      id: "wa-trevor",
      label: "Trevor's recorded statement",
      detail:
        "He says the officers told him they would search anyway and that he signed to 'keep Nia out of it'.",
      proSeDetail:
        "He says the officers told him they would search anyway and that he signed to 'keep you out of it'.",
      side: "neutral",
    },
  ],
  prosecutor: "ADA Hollis Grange, special prosecutions",
  prosecutionOffer:
    "Plead to misdemeanor possession, 12 months of probation, a $750 fine, and a nursing-board diversion referral. No jail time.",
  issue: "whether the warrant covered your bedroom",
  proSe: {
    arrestSummary:
      "Police executed a warrant for your roommate Trevor Boyd and the north bedroom he rents. Officers searched every room, including your south bedroom, and found 40 oxycodone pills in your nightstand. You say they belong to your mother, who is recovering from surgery. Trevor signed a consent form after the search began.",
    goal: "Avoid a conviction that could end your nursing license.",
    theory:
      "The warrant did not authorize entry into your bedroom, and Trevor had neither actual nor apparent authority to consent to a search of your closed room. Everything found inside must be suppressed.",
  },
  defenseTheory:
    "The warrant did not authorize entry into Nia's bedroom, and Trevor had neither actual nor apparent authority to consent to a search of her closed room. Everything found inside must be suppressed.",
  exposure:
    "Felony possession carries up to 2 years and a $5,000 fine. A conviction must also be reported to the state nursing board, which can suspend or revoke a license.",
  beats: [
    {
      id: "wa-intake",
      stage: "intake",
      scene:
        "Nia arrives with the warrant folded into a square in her coat pocket and a copy of her board's reporting rules in her bag. She has not told her supervisor. She asks, before sitting down, whether the police were allowed to open her bedroom door.",
      question: "How do you begin?",
      choices: [
        {
          id: "wa-intake-a",
          label: "Read the warrant aloud with her",
          detail: "Methodical. Starts the case from the document.",
          outcome:
            "You read the description together. She points to the words 'north bedroom' and then to her own door down the hall. She starts to cry, then gives you the pharmacy receipts and her mother's surgery date.",
          lesson:
            "Suppression begins with the four corners of the warrant. What the warrant authorizes, and where it stops, is the first question in any search case.",
          effects: { clientTrust: 8, caseStrength: 5 },
          flag: "Warrant scope reviewed with client",
        },
        {
          id: "wa-intake-b",
          label: "Promise the case will be dismissed",
          detail: "Reassuring. Commits to an outcome she cannot control.",
          outcome:
            "Nia visibly relaxes and tells you everything. Then she repeats your promise to her mother. You realize the promise will be hard to keep if the judge finds the search lawful.",
          lesson:
            "A lawyer may express confidence, but should not guarantee a result. The client's decisions and the court's rulings are outside counsel's control.",
          effects: { clientTrust: 4, ethics: -6 },
          flag: "Outcome promised at intake",
        },
        {
          id: "wa-intake-c",
          label: "Tell her to move out before discovery",
          detail: "Practical. Changes her home, not the evidence.",
          outcome:
            "Nia looks at you as if you suggested she set the building on fire. She has lived there four years and cannot afford a new lease. The meeting turns into a conversation about rent.",
          lesson:
            "Practical advice should follow the legal problem, not replace it. Advising a client to flee a shared home can create new problems and does not change the evidence.",
          effects: { clientTrust: -7, ethics: -3 },
          flag: "Client advised to relocate",
        },
      ],
    },
    {
      id: "wa-assessment",
      stage: "assessment",
      scene:
        "You spread the warrant, the lease, and the consent form across the table. Possession requires knowledge and control, but before that you must decide whether Nia has standing to challenge the search and whether the warrant's description reaches her room.",
      question: "Which theory carries the motion?",
      choices: [
        {
          id: "wa-assessment-a",
          label: "Argue the warrant exceeded its scope",
          detail: "Technical. Puts the warrant itself on trial.",
          outcome:
            "You chart the warrant's description line by line. The affidavit never mentions Nia, her room, or shared access to it. The scope argument is narrow, strong, and does not depend on Trevor's credibility.",
          lesson:
            "A warrant must describe with particularity the place to be searched. A search of a closed room assigned to another tenant goes beyond a warrant limited to a roommate's room.",
          effects: { caseStrength: 9, ethics: 2 },
          flag: "Warrant scope challenge prepared",
        },
        {
          id: "wa-assessment-b",
          label: "Assume the shared lease kills standing",
          detail: "Pessimistic. Gives up the strongest argument.",
          outcome:
            "You decide Nia has no privacy interest because both names are on the lease. The motion focuses only on Trevor's consent, which is harder to prove. Nia asks why the lease matters when she pays half the rent.",
          lesson:
            "Standing asks whether the person had a reasonable expectation of privacy in the place searched. Sharing an apartment does not remove that expectation from a private bedroom.",
          effects: { caseStrength: -8 },
          flag: "Standing conceded due to shared lease",
        },
        {
          id: "wa-assessment-c",
          label: "Lead with the prescription defense",
          detail: "Fact-based. Explains the pills, not the search.",
          outcome:
            "The prescription is real, but it is not Nia's. The state can still argue she possessed drugs without a valid prescription for herself. The medical story helps the jury and does little for the motion.",
          lesson:
            "A valid prescription for another person does not automatically make possession lawful. The elements still apply, and a search challenge may be the stronger path.",
          effects: { caseStrength: 2, jury: 4 },
          flag: "Prescription defense foregrounded",
        },
      ],
    },
    {
      id: "wa-arraignment",
      stage: "arraignment",
      scene:
        "Nia stands in a courtroom hallway still wearing scrubs. The charging document lists one felony count. The ADA asks for $25,000 bail and says she could face a board investigation. Nia's hands are shaking, and she whispers that she cannot lose her badge.",
      question: "What do you tell the court?",
      choices: [
        {
          id: "wa-arraignment-a",
          label: "Argue release and address the license",
          detail: "Client-centered. Makes the real stake visible.",
          outcome:
            "You present ten years of employment and a letter from her supervisor. You explain that she is not a flight risk and that the case, not her character, is the issue. Release is granted with pretrial supervision.",
          lesson:
            "The court can consider the client's whole situation. Counsel should name the collateral consequences, such as licensing, because they affect both risk and the client's ability to assist in the defense.",
          effects: { clientTrust: 8, caseStrength: 3 },
          flag: "Released on pretrial supervision",
        },
        {
          id: "wa-arraignment-b",
          label: "Waive the reading and accept bail",
          detail: "Quick. Avoids attention but costs freedom.",
          outcome:
            "You waive the formal reading. Bail is set at $25,000, and Nia's brother posts a bond three days later. She misses two shifts and tells you she may lose her second job.",
          lesson:
            "Waiving formalities is not free. Arraignment is where bail and release conditions are set, and it may be the best chance to keep the client working.",
          effects: { clientTrust: -6, caseStrength: -2 },
          flag: "Bail accepted without argument",
        },
        {
          id: "wa-arraignment-c",
          label: "Ask for a board-reporting delay",
          detail: "Creative. Seeks time before collateral damage.",
          outcome:
            "The judge says he cannot order the licensing board to do anything and advises Nia to consult an administrative lawyer. The request was premature and costs you credibility, but the referral proves useful.",
          lesson:
            "Criminal courts do not control licensing boards. Collateral consequences are addressed by separate counsel, though criminal counsel should flag them early.",
          effects: { jury: -2, ethics: 2 },
          flag: "Administrative counsel referral made",
        },
      ],
    },
    {
      id: "wa-discovery",
      stage: "discovery",
      scene:
        "Discovery arrives in a banker's box. The search log shows entry at 8:04 p.m. Trevor's consent form is stamped 8:26 p.m. His recorded statement says the officers had already opened Nia's door when he signed. The warrant itself never mentions her room.",
      question: "How do you use the consent form?",
      choices: [
        {
          id: "wa-discovery-a",
          label: "Build a consent timeline with the log",
          detail: "Meticulous. Turns a signature into a problem.",
          outcome:
            "You lay the documents side by side. The consent came after the search began, which undercuts any claim that Trevor's permission justified the entry. The timeline becomes exhibit one.",
          lesson:
            "Third-party consent must be voluntary and must precede the search. Consent obtained after officers have already begun searching cannot cure the earlier intrusion.",
          effects: { caseStrength: 8, ethics: 2 },
          flag: "Consent-timing exhibit built",
        },
        {
          id: "wa-discovery-b",
          label: "Have Trevor sign an affidavit",
          detail: "Direct. Depends on a nervous roommate.",
          outcome:
            "Trevor agrees to sign a short affidavit: he told officers the south room was Nia's, and he signed the form because he was frightened. His statement is helpful, but he is already hinting he may move before trial.",
          lesson:
            "A witness affidavit is not testimony. If the witness leaves or recants, counsel may need to subpoena him and prepare for an unfavorable appearance.",
          effects: { caseStrength: 6, clientTrust: 2 },
          flag: "Roommate affidavit secured",
        },
        {
          id: "wa-discovery-c",
          label: "Focus on the pharmacy and ignore the log",
          detail: "Narrow. Explains the pills but not the entry.",
          outcome:
            "You collect the prescription records and a letter from the surgeon. They explain the pills but do nothing about the search. The ADA reads your filing and offers the same misdemeanor again.",
          lesson:
            "Explaining the client's conduct is not the same as challenging the state's evidence. In a suppression case, the manner of the search is the case.",
          effects: { caseStrength: -5, jury: 2 },
          flag: "Search issue left undeveloped",
        },
      ],
    },
    {
      id: "wa-investigation",
      stage: "investigation",
      scene:
        "Your motion is due in a week. Trevor stops answering calls and Nia learns he is looking at a new lease. The prosecutor sends a one-line email: she considers Trevor's consent sufficient. Your paralegal asks whether you want to subpoena Trevor or file without him.",
      question: "How do you build the record?",
      choices: [
        {
          id: "wa-investigation-a",
          label: "File on the warrant's plain text",
          detail: "Aggressive. Does not need Trevor in court.",
          outcome:
            "You file the motion arguing the warrant never authorized Nia's bedroom. The hearing is set. Because the argument rests on the document, Trevor's disappearance does not sink it.",
          lesson:
            "The strongest suppression arguments often rest on the four corners of the warrant and the search log, not on the testimony of a cooperating witness.",
          effects: { caseStrength: 9, ethics: 2 },
          flag: "Scope motion filed without roommate",
        },
        {
          id: "wa-investigation-b",
          label: "Subpoena Trevor for the hearing",
          detail: "Thorough. Locks in his account, risks a no-show.",
          outcome:
            "Trevor is served at his new address. He calls you, angry, and says he will say whatever he has to say. On the stand he is nervous, but he confirms the officers were already in Nia's room when he signed.",
          lesson:
            "Subpoena power is how counsel secures a reluctant witness. A hostile witness can still be examined, but counsel should prepare for contradictions.",
          effects: { caseStrength: 6, clientTrust: 3 },
          flag: "Roommate subpoenaed",
        },
        {
          id: "wa-investigation-c",
          label: "Accept the state's consent position",
          detail: "Cautious. Avoids a hearing you might lose.",
          outcome:
            "You decide the consent argument is too strong to beat. The motion is withdrawn. Nia asks what her bedroom door was for if any roommate could open it for the police.",
          lesson:
            "Giving up on a suppression motion ends the best chance to exclude the evidence. A hearing costs time, but it also creates an appellate record.",
          effects: { caseStrength: -10, clientTrust: -5 },
          flag: "Suppression motion withdrawn",
        },
      ],
    },
    {
      id: "wa-plea",
      stage: "plea",
      scene:
        "The ADA calls with a new offer: misdemeanor possession, 12 months of probation, a $750 fine, no jail. She adds, almost kindly, that the nursing board will see the conviction whether it is a felony or a misdemeanor. Nia asks, through tears, whether a dismissal is even possible.",
      question: "What do you advise?",
      choices: [
        {
          id: "wa-plea-a",
          label: "Hold the offer until the motion is heard",
          detail: "Strategic. Bets on the suppression ruling.",
          outcome:
            "You advise Nia to keep the offer open. She agrees, and the ADA extends it for two weeks. Nia uses the time to tell her supervisor about the case before the board does.",
          lesson:
            "The client must decide whether to plead, but counsel should present the plea against the realistic outcome of pending motions, including the collateral effects of any conviction.",
          effects: { clientTrust: 6, caseStrength: 5, ethics: 3 },
          flag: "Plea held for suppression ruling",
        },
        {
          id: "wa-plea-b",
          label: "Take the misdemeanor to protect her license",
          detail: "Pragmatic. Trades a fight for certainty.",
          outcome:
            "Nia pleads to a misdemeanor and receives probation plus a board diversion referral. The felony is dismissed. Her license survives for now, though the board opens a file and asks for the plea paperwork.",
          lesson:
            "Collateral consequences can drive the plea decision. A misdemeanor may be the better professional outcome even when the legal defense is strong.",
          effects: { clientTrust: 2, caseStrength: -7 },
          flag: "Misdemeanor plea to protect license",
        },
        {
          id: "wa-plea-c",
          label: "Demand dismissal of the felony now",
          detail: "Aggressive. Overplays a pending motion.",
          outcome:
            "The ADA laughs and says she will see you at the hearing. She pulls the misdemeanor offer and restores the felony. Nia hears the call and asks why the price went up.",
          lesson:
            "Leverage depends on the record, not confidence. Threatening a motion you have not won can cost the client a favorable offer.",
          effects: { caseStrength: -4, clientTrust: -4, jury: -2 },
          flag: "Offer withdrawn after demand",
        },
      ],
    },
    {
      id: "wa-pretrial",
      stage: "pretrial",
      scene:
        "The suppression hearing is in forty minutes. Trevor is in the hallway, twisting a wedding ring he does not wear. The ADA tells the judge that a roommate can consent to a search of shared space, and that in any event the pills were in plain view on the nightstand.",
      question: "How do you answer?",
      choices: [
        {
          id: "wa-pretrial-a",
          label: "Show the warrant named only the north room",
          detail: "Focused. Keeps the judge inside the document.",
          outcome:
            "You read the warrant description into the record and point out that Nia's name appears nowhere. The judge asks the ADA to identify any language that reaches the south bedroom. She cannot.",
          lesson:
            "Particularity is a constitutional requirement. When the warrant names one room, the government must show authority to search another.",
          effects: { caseStrength: 9, ethics: 2 },
          flag: "Warrant particularity argued",
        },
        {
          id: "wa-pretrial-b",
          label: "Put Trevor on to explain the consent",
          detail: "Direct. Humanizes the timeline.",
          outcome:
            "Trevor testifies that the officers were already in Nia's room when he signed. He stumbles on cross but holds the core fact. The ADA's consent theory loses its foundation.",
          lesson:
            "Witness testimony can establish when consent was given. Corroborate it with the search log so the client is not dependent on memory alone.",
          effects: { caseStrength: 7, jury: 3 },
          flag: "Roommate testified about consent timing",
        },
        {
          id: "wa-pretrial-c",
          label: "Concede plain view and argue medicine",
          detail: "Weak. Gives up the exclusion argument.",
          outcome:
            "The judge finds the pills were in plain view from the doorway and denies the motion. The case moves to trial with the bottle and the pharmacy records as the state's exhibits. Nia's face goes white.",
          lesson:
            "Plain view requires lawful access to the place from which the item is seen. Conceding it without a fight can hand the state its entire case.",
          effects: { caseStrength: -10, jury: -3 },
          flag: "Plain view conceded",
        },
      ],
    },
    {
      id: "wa-trial",
      stage: "trial",
      scene:
        "The bench trial is short. The state calls the officer who found the bottle and the pharmacy technician who filled the prescription. The ADA's theme is simple: forty pills in the nightstand of a nurse who knows exactly what oxycodone does. The judge turns to you.",
      question: "What is your closing theory?",
      choices: [
        {
          id: "wa-trial-a",
          label: "The pills were her mother's, not hers",
          detail: "Fact-driven. Explains possession as caregiving.",
          outcome:
            "You put the surgeon's letter and the texts in front of the judge. Nia kept the bottle because her mother could not manage it after surgery. The state has no evidence she took a pill or offered one to anyone.",
          lesson:
            "Possession requires control and knowledge, but a caregiver holding medication for a family member may lack the intent the statute requires. Courts look at the purpose and length of the holding.",
          effects: { caseStrength: 6, jury: 4 },
          flag: "Caregiver theory argued",
        },
        {
          id: "wa-trial-b",
          label: "Stipulate to the pills and argue the search",
          detail: "Legal. Keeps the issue clean for appeal.",
          outcome:
            "You stipulate that the bottle was in the room and rest on the search issue. The judge, who already denied the motion, finds possession. Your record on the warrant is preserved for review.",
          lesson:
            "Sometimes the best trial strategy is to preserve a legal issue. Stipulating to undisputed facts can keep the record narrow and the appeal clean.",
          effects: { caseStrength: 3, ethics: 2 },
          flag: "Search issue preserved for appeal",
        },
        {
          id: "wa-trial-c",
          label: "Put Nia on to deny knowing the pills",
          detail: "Risky. Her texts say otherwise.",
          outcome:
            "Nia testifies she never looked in the bottle. On cross, the ADA reads her text about keeping the prescription safe. The judge's pen stops moving. The denial costs her credibility on the only contested fact.",
          lesson:
            "The client's testimony must be consistent with the documentary record. Counsel cannot knowingly present false testimony and must correct it if it happens.",
          effects: { caseStrength: -7, jury: -6, ethics: -4 },
          flag: "Client testimony contradicted by texts",
        },
      ],
    },
    {
      id: "wa-verdict",
      stage: "verdict",
      scene:
        "The judge reads for four minutes. He finds the warrant did not authorize Nia's bedroom, but that Trevor's consent was voluntary and covered the room. The motion is denied. On the count, he finds her guilty of misdemeanor possession and sets sentencing in six weeks.",
      question: "What do you do now?",
      choices: [
        {
          id: "wa-verdict-a",
          label: "Prepare the licensing defense before sentencing",
          detail: "Client-centered. Protects the career.",
          outcome:
            "You gather treatment records, a supervisor's letter, and proof that no patient was involved. At sentencing you ask for a conditional discharge with board monitoring. Nia keeps her job and a path to her license.",
          lesson:
            "Sentencing is the last chance to shape collateral consequences. Courts can consider employment, licensing, and rehabilitation when choosing among lawful sentences.",
          effects: { clientTrust: 7, ethics: 4, jury: 2 },
          flag: "Licensing mitigation presented",
        },
        {
          id: "wa-verdict-b",
          label: "Note the appeal issue on the record",
          detail: "Technical. Preserves the consent ruling.",
          outcome:
            "You object to the consent finding and ask the court to state its reasoning. The judge does, giving you a clean issue. Nia is not sure an appeal helps, but the record is now complete.",
          lesson:
            "An appeal needs an objection and a ruling on the record. Silence at trial usually waives the issue, even when the legal error is clear.",
          effects: { ethics: 5, caseStrength: 2 },
          flag: "Consent ruling preserved for appeal",
        },
        {
          id: "wa-verdict-c",
          label: "Tell her the board will understand",
          detail: "Reassuring. Skips the actual reporting rules.",
          outcome:
            "Nia thanks you and reports the conviction herself. The board opens a formal investigation and suspends her pending review. She calls you from the parking lot, asking what the reporting deadline had been.",
          lesson:
            "Licensing boards have their own reporting rules and deadlines. Reassurance is not advice, and a criminal lawyer should refer the client to administrative counsel promptly.",
          effects: { clientTrust: -8, ethics: -5 },
          flag: "Board reporting mishandled",
        },
      ],
    },
  ],
};

// Case pack: assault charge arising from a bar fight and a claim of self-defense.
const BAR_FIGHT: ScenarioPack = {
  id: "assault-bar-fight",
  category: "assault",
  title: "One Punch at the Copper Kettle",
  tagline:
    "A shove, a single strike, and a man in the ICU. The video does not cover the bar.",
  keywords: [
    "assault",
    "battery",
    "bar fight",
    "self defense",
    "great bodily injury",
    "fight",
    "punch",
  ],
  client: {
    name: "Elena Ramos",
    age: 24,
    occupation: "Line cook",
    background:
      "Works six nights a week at the Copper Kettle. No record. Lives with her mother and younger brother and sends money home every month.",
    goal: "Stay out of jail and out of a civil judgment she cannot pay.",
  },
  arrestSummary:
    "At 1:10 a.m. Elena struck patron Dale Pruitt once during an argument at the Copper Kettle. Pruitt fell backward, hit his head on a brass foot rail, and spent three days in the ICU with a subdural hematoma. Elena says Pruitt shoved her first. She was arrested on felony battery causing great bodily injury.",
  facts: [
    "The bartender says Pruitt shoved Elena after she told him to leave her coworker alone.",
    "Pruitt's friend says Elena swung first and that Pruitt never touched her.",
    "Pruitt's blood alcohol was 0.19 at the hospital.",
    "The bar's camera covers the front door and the register, not the corner where the fight happened.",
    "Elena had no visible injuries, but she says she hit her hip on the bar when she was shoved.",
    "Dale Pruitt's lawyer has sent a civil demand for $250,000.",
  ],
  proSeFacts: [
    "The bartender says Pruitt shoved you after you told him to leave your coworker alone.",
    "Pruitt's friend says you swung first and that Pruitt never touched you.",
    "Pruitt's blood alcohol was 0.19 at the hospital.",
    "The bar's camera covers the front door and the register, not the corner where the fight happened.",
    "You had no visible injuries, but you say you hit your hip on the bar when you were shoved.",
    "Dale Pruitt's lawyer has sent a civil demand for $250,000.",
  ],
  proSeBackground:
    "You work six nights a week at the Copper Kettle. You have no record. You live with your mother and younger brother and send money home every month.",
  evidence: [
    {
      id: "bf-bartender",
      label: "Maya Okafor's statement",
      detail:
        "The bartender says Pruitt shoved Elena first and that she saw Elena strike him once with an open hand.",
      proSeDetail:
        "The bartender says Pruitt shoved you first and that she saw you strike him once with an open hand.",
      side: "defense",
    },
    {
      id: "bf-medical",
      label: "Pruitt's medical records",
      detail:
        "Subdural hematoma, three days in the ICU, no fracture. Blood alcohol 0.19 on admission.",
      side: "neutral",
    },
    {
      id: "bf-camera",
      label: "Bar camera coverage",
      detail:
        "Two cameras cover the door and register. The fight happened in a blind corner near the pool tables.",
      side: "neutral",
    },
    {
      id: "bf-civil",
      label: "Civil demand letter",
      detail:
        "Pruitt's attorney demands $250,000 and asks Elena to speak with an investigator before any criminal proceedings.",
      proSeDetail:
        "Pruitt's attorney demands $250,000 and asks you to speak with an investigator before any criminal proceedings.",
      side: "prosecution",
    },
    {
      id: "bf-curtis",
      label: "Curtis Hale's statement",
      detail:
        "Pruitt's friend says Elena swung first, and that Pruitt 'barely touched her'.",
      proSeDetail:
        "Pruitt's friend says you swung first, and that Pruitt 'barely touched you'.",
      side: "prosecution",
    },
    {
      id: "bf-photos",
      label: "Client injury photos",
      proSeLabel: "Your injury photos",
      detail:
        "A bruise on Elena's right hip, photographed by her mother two days later.",
      proSeDetail:
        "A bruise on your right hip, photographed by your mother two days later.",
      side: "defense",
    },
  ],
  prosecutor: "ADA Marcus Feld, major crimes",
  prosecutionOffer:
    "Plead to misdemeanor assault, 12 months of probation, a 52-week anger management program, and $4,800 restitution to the victim's insurer. No jail.",
  issue: "whether you acted in self-defense",
  proSe: {
    arrestSummary:
      "At 1:10 a.m. you struck patron Dale Pruitt once during an argument at the Copper Kettle. Pruitt fell backward, hit his head on a brass foot rail, and spent three days in the ICU with a subdural hematoma. You say Pruitt shoved you first. You were arrested on felony battery causing great bodily injury.",
    exposure:
      "Felony battery causing great bodily injury carries up to 4 years. A civil judgment could follow regardless of the criminal outcome, and the demand alone exceeds a year of your wages.",
    goal: "Stay out of jail and out of a civil judgment you cannot pay.",
    theory:
      "Pruitt shoved you first and was still moving toward you when you struck him once. The force was proportionate, you had no duty to retreat in your own workplace, and the injury came from the fall, not the strike.",
  },
  defenseTheory:
    "Pruitt shoved Elena first and was still moving toward her when she struck him once. The force was proportionate, she had no duty to retreat in her own workplace, and the injury came from the fall, not the strike.",
  exposure:
    "Felony battery causing great bodily injury carries up to 4 years. A civil judgment could follow regardless of the criminal outcome, and the demand alone exceeds a year of her wages.",
  beats: [
    {
      id: "bf-intake",
      stage: "intake",
      scene:
        "Elena arrives with her mother, who does most of the talking. Elena has a dish towel in her hands and keeps folding it. She says the manager told her not to come back until the case is over. On your desk is the civil demand letter, already opened.",
      question: "Where do you start?",
      choices: [
        {
          id: "bf-intake-a",
          label: "Hear her account, then explain self-defense",
          detail: "Client-centered. Sets the legal frame early.",
          outcome:
            "Elena describes the shove, the step back, and the single strike. You explain that self-defense turns on reasonable belief and proportionate force, and that the civil case is separate. She asks better questions after that.",
          lesson:
            "Self-defense requires a reasonable belief in imminent harm and force proportionate to the threat. The client's own account is the starting point, not the proof.",
          effects: { clientTrust: 9, caseStrength: 3, ethics: 2 },
          flag: "Self-defense explained at intake",
        },
        {
          id: "bf-intake-b",
          label: "Press her on the single punch",
          detail: "Investigative. Tests the story before the state does.",
          outcome:
            "You ask how many times she struck him and where. She is sure it was once, with an open hand. Then she admits she was also screaming at him before the shove, which the bartender's statement may confirm.",
          lesson:
            "Counsel must test the client's version before trial. The state will find the weak detail, and the defense cannot be surprised by its own client.",
          effects: { caseStrength: 7, clientTrust: -2 },
          flag: "Client's account stress-tested",
        },
        {
          id: "bf-intake-c",
          label: "Tell her to apologize to Pruitt",
          detail: "Human. Creates a statement against interest.",
          outcome:
            "Elena writes a short apology note and asks you to send it. You do. The prosecutor learns of it and now has an admission that she struck him, which undercuts self-defense before the case even starts.",
          lesson:
            "An apology can be an admission. Counsel should never send a client communication to a victim or their lawyer without considering how it will be used in the criminal case.",
          effects: { caseStrength: -9, ethics: -4, clientTrust: 2 },
          flag: "Apology sent to victim",
        },
      ],
    },
    {
      id: "bf-assessment",
      stage: "assessment",
      scene:
        "The charging document is on the table beside the medical records. Great bodily injury turns a simple battery into a felony. Self-defense is an affirmative defense, which means the defense carries the burden of production. The medical record says the hematoma came from a fall.",
      question: "How do you build the defense?",
      choices: [
        {
          id: "bf-assessment-a",
          label: "Interview the bartender before the state does",
          detail: "Urgent. Witnesses move and memories fade.",
          outcome:
            "Maya Okafor meets you after her shift. She is clear: Pruitt shoved Elena, then stepped toward her. She also says Pruitt had been bothering a server all night. You get a signed statement and her phone number.",
          lesson:
            "Early witness interviews preserve detail and lock in accounts. A signed statement also protects against later pressure or second thoughts.",
          effects: { caseStrength: 9, ethics: 2 },
          flag: "Bartender statement secured",
        },
        {
          id: "bf-assessment-b",
          label: "Rely on the police report for now",
          detail: "Economical. Waits for the state to show its hand.",
          outcome:
            "The report contains only the officer's summary and Curtis Hale's version. There is no mention of a shove. You decide to wait, and the bartender's shift changes to a different location.",
          lesson:
            "The police report is the state's story, not a neutral record. Witnesses who are not interviewed early become harder to find and easier to impeach.",
          effects: { caseStrength: -7 },
          flag: "Investigation deferred",
        },
        {
          id: "bf-assessment-c",
          label: "Have a medical expert review the injury",
          detail: "Technical. Attacks causation, not intent.",
          outcome:
            "A forensic pathologist reviews the scans and writes that a single blow is unlikely to cause the hematoma without the fall. Your theory shifts: the injury came from the brass rail, not the punch.",
          lesson:
            "Causation is an element the state must prove. Medical evidence can separate the defendant's act from the serious injury that raises the charge.",
          effects: { caseStrength: 8, jury: 2 },
          flag: "Medical causation reviewed",
        },
      ],
    },
    {
      id: "bf-arraignment",
      stage: "arraignment",
      scene:
        "The courtroom is crowded with a morning docket. Pruitt's family sits in the second row. The ADA reads felony battery causing great bodily injury and asks for $75,000 bail, calling Elena a danger to the public. Elena's mother covers her mouth.",
      question: "How do you answer the bail request?",
      choices: [
        {
          id: "bf-arraignment-a",
          label: "Present her job, family, and clean record",
          detail: "Client-centered. Shows she is not a risk.",
          outcome:
            "The manager's letter is gone, but her mother speaks and the court sees a 24-year-old with no record and a steady address. Bail is set at $10,000, and she is released the same night on a bond.",
          lesson:
            "Danger and flight are the bail questions. A first offense, stable housing, and family support are the strongest facts a defense can offer at arraignment.",
          effects: { clientTrust: 7, caseStrength: 3 },
          flag: "Released on bond",
        },
        {
          id: "bf-arraignment-b",
          label: "Argue the injury came from the fall",
          detail: "Aggressive. Fights the charge at the bail stage.",
          outcome:
            "The judge says that is a trial issue and keeps bail at $75,000. Elena's family cannot raise it. She spends two weeks in custody before a bond reduction hearing.",
          lesson:
            "Arguing the merits at bail rarely lowers the amount. The hearing is about risk, and the defense should not spend its credibility there.",
          effects: { caseStrength: 2, clientTrust: -8 },
          flag: "Bail argued on the merits, client held",
        },
        {
          id: "bf-arraignment-c",
          label: "Ask for a mental health diversion review",
          detail: "Creative. Opens a door with no evidence behind it.",
          outcome:
            "The judge orders an evaluation, which delays the case by six weeks. The report finds no basis for diversion. Elena is frustrated and the delay pushes the trial into the summer.",
          lesson:
            "Diversion is a legitimate path, but it requires a factual basis and the client's informed consent. An unsupported request can delay the case without helping it.",
          effects: { caseStrength: -3, clientTrust: -3 },
          flag: "Diversion evaluation ordered",
        },
      ],
    },
    {
      id: "bf-discovery",
      stage: "discovery",
      scene:
        "The discovery packet includes the 911 call, both witness statements, and the hospital records. On the 911 audio, a woman's voice says: 'He shoved her and she hit him once, and then he went down.' The caller is not identified. Curtis Hale's statement says the opposite.",
      question: "What do you do with the 911 call?",
      choices: [
        {
          id: "bf-discovery-a",
          label: "Identify the caller and subpoena her",
          detail: "Investigative. A neutral voice beats a friend.",
          outcome:
            "The number traces to a customer who left before the police arrived. She agrees to testify and identifies herself on the recording. Her account matches the bartender's on the shove.",
          lesson:
            "Recorded calls can carry the excited-utterance exception to the hearsay rule, but a live witness is stronger. Identifying the caller turns anonymous audio into testimony.",
          effects: { caseStrength: 8, jury: 3 },
          flag: "911 caller identified",
        },
        {
          id: "bf-discovery-b",
          label: "Serve a discovery demand for the full file",
          detail: "Procedural. Finds what the packet leaves out.",
          outcome:
            "The supplemental response includes Pruitt's three prior bar complaints and a use-of-force report from a 2019 incident. The prior acts are not admissible as character evidence, but they are useful for cross on motive.",
          lesson:
            "Discovery must include material the state may not use at trial. Even inadmissible information can shape cross-examination and negotiation.",
          effects: { caseStrength: 6, ethics: 3 },
          flag: "Supplemental discovery obtained",
        },
        {
          id: "bf-discovery-c",
          label: "Play the call for Elena and ask her to explain",
          detail: "Client-centered. Checks the story against the record.",
          outcome:
            "Elena hears her own voice in the background and starts to shake. She admits she said 'get off me' before the strike. The detail helps the defense and shows her the state's evidence early.",
          lesson:
            "Clients should hear the evidence against them before trial. Surprise at trial damages trust and the client's ability to help counsel prepare.",
          effects: { clientTrust: 5, caseStrength: 4 },
          flag: "Client reviewed the 911 audio",
        },
      ],
    },
    {
      id: "bf-investigation",
      stage: "investigation",
      scene:
        "The bar's camera system overwrites footage every fourteen days. The fight was twenty-one days ago. Pruitt's civil lawyer calls your office and offers to 'resolve everything' if Elena gives a recorded statement. Your investigator has two leads: the bar manager and a regular who films the pool table.",
      question: "Where do you spend the week?",
      choices: [
        {
          id: "bf-investigation-a",
          label: "Chase the regular's phone video",
          detail: "Urgent. The only likely image of the fight.",
          outcome:
            "The regular still has the clip: twenty-eight seconds of Pruitt stepping into Elena's space before she strikes. It is grainy and silent, but it shows the shove and the step forward clearly.",
          lesson:
            "Preserve evidence early and get a written description before viewing it. Video can be the difference between self-defense and a felony plea.",
          effects: { caseStrength: 10, jury: 2 },
          flag: "Bystander video recovered",
        },
        {
          id: "bf-investigation-b",
          label: "Decline the civil interview in writing",
          detail: "Ethical. Protects her from a civil admission.",
          outcome:
            "You send a short letter declining the interview while the criminal case is open. Pruitt's lawyer responds that the offer 'will not stay on the table'. Elena is relieved she did not have to decide alone.",
          lesson:
            "A client's statements to a civil adversary can be used against her in the criminal case. Counsel should control communications and explain the risk before any interview.",
          effects: { ethics: 6, clientTrust: 5 },
          flag: "Civil interview declined",
        },
        {
          id: "bf-investigation-c",
          label: "Let her explain the fight to the civil lawyer",
          detail: "Risky. Looks cooperative, costs protection.",
          outcome:
            "Elena gives a recorded interview without you. She says she 'lost her temper' before the shove. The recording reaches the prosecutor, who now argues the strike was anger, not fear.",
          lesson:
            "Unrepresented statements are evidence. Allowing a client to speak with an adverse lawyer can hand the state its theory of intent.",
          effects: { caseStrength: -9, ethics: -5, clientTrust: -6 },
          flag: "Client gave unrepresented civil interview",
        },
      ],
    },
    {
      id: "bf-plea",
      stage: "plea",
      scene:
        "Feld offers a misdemeanor with probation, anger management, and restitution, no jail. He also says the felony stays on the table if she goes to trial and loses. Elena asks what a felony would mean for her. Her mother is outside in the hall with the civil demand letter.",
      question: "What is your recommendation?",
      choices: [
        {
          id: "bf-plea-a",
          label: "Reject the felony threat and prepare trial",
          detail: "Aggressive. Bets on self-defense and the video.",
          outcome:
            "You tell Feld the offer is a misdemeanor or nothing, and that you have video of the shove. He does not withdraw it. Elena leaves the meeting committed to trial, and the anger management condition comes off the table.",
          lesson:
            "A credible trial threat changes leverage, but only when the evidence supports it. Counsel should never threaten a defense the record cannot deliver.",
          effects: { caseStrength: 5, clientTrust: 5, ethics: 2 },
          flag: "Plea rejected, trial set",
        },
        {
          id: "bf-plea-b",
          label: "Take the misdemeanor and end the felony risk",
          detail: "Safe. Avoids a trial and a possible 4 years.",
          outcome:
            "Elena pleads to misdemeanor assault and receives 12 months of probation, anger management, and restitution. The felony is dismissed. She keeps her job at a different restaurant and starts the program in January.",
          lesson:
            "The client weighs risk, not just innocence. A plea to a lesser charge can be the rational choice when the state's injury evidence is strong.",
          effects: { clientTrust: 4, caseStrength: -6 },
          flag: "Misdemeanor plea accepted",
        },
        {
          id: "bf-plea-c",
          label: "Ask for a deferred judgment with no conviction",
          detail: "Creative. Seeks a clean record but needs consent.",
          outcome:
            "Feld refuses a deferred judgment because of the ICU stay. He offers to reduce the restitution if she pleads this week. Elena is disappointed and asks why you promised something the prosecutor would not give.",
          lesson:
            "Know the jurisdiction's eligibility rules before proposing diversion. A proposal the prosecutor cannot accept delays the case and weakens the client's confidence.",
          effects: { caseStrength: -2, clientTrust: -3 },
          flag: "Deferred judgment request refused",
        },
      ],
    },
    {
      id: "bf-pretrial",
      stage: "pretrial",
      scene:
        "Trial is in eleven days. The judge hears motions in chambers. Feld wants to exclude the bystander video as late-disclosed and to admit Pruitt's medical records without the doctor. You also need a self-defense instruction that fits the shove, not just the punch.",
      question: "What do you fight for?",
      choices: [
        {
          id: "bf-pretrial-a",
          label: "Fight to admit the bystander video",
          detail: "Urgent. The video is the defense's case.",
          outcome:
            "You show the judge that the clip was disclosed the day you found it and that the state has had it for three weeks. She admits it with a limiting instruction. Feld's case now has a timeline problem.",
          lesson:
            "Late disclosure is a discovery issue, not automatic exclusion. Courts weigh prejudice and the ability to cure, and the defense must show the state had time to respond.",
          effects: { caseStrength: 9, jury: 2 },
          flag: "Bystander video admitted",
        },
        {
          id: "bf-pretrial-b",
          label: "Pin down the self-defense instruction",
          detail: "Technical. Makes the law match the facts.",
          outcome:
            "You propose an instruction that covers a person who reasonably believes force is necessary to defend against an imminent shove. The judge accepts the core language but refuses the no-duty-to-retreat sentence as unnecessary.",
          lesson:
            "Jury instructions are the law the jury applies. Counsel must request instructions that fit the facts and object on the record when they are refused.",
          effects: { caseStrength: 6, ethics: 3 },
          flag: "Self-defense instruction secured",
        },
        {
          id: "bf-pretrial-c",
          label: "Agree to the medical records without the doctor",
          detail: "Efficient. Saves a witness and concedes causation.",
          outcome:
            "You stipulate to the records. Without a live doctor, Feld reads the injury description in closing with no one to question it. Your medical expert's report is left in the file, unused.",
          lesson:
            "Stipulating to records can save time, but complex medical causation usually needs a witness the jury can hear and the defense can cross-examine.",
          effects: { caseStrength: -7, jury: -3 },
          flag: "Medical records stipulated without expert",
        },
      ],
    },
    {
      id: "bf-trial",
      stage: "trial",
      scene:
        "Day two of trial. Curtis Hale is on the stand, repeating that Elena swung first. Maya Okafor already testified to the shove. The video is grainy but clear enough. Feld's last witness is the emergency physician, who says the fall caused the bleed. It is your turn.",
      question: "What do you do with your case?",
      choices: [
        {
          id: "bf-trial-a",
          label: "Cross Curtis with the 911 and the video",
          detail: "Aggressive. Attacks the only eyewitness against her.",
          outcome:
            "You play the 911 call and pause the video at the moment Pruitt steps forward. Curtis admits he was facing the bar and did not see the shove. His account collapses on the central fact.",
          lesson:
            "A witness's opportunity to observe is always fair game. Impeaching with the record, rather than argument, is what makes the contradiction stick.",
          effects: { caseStrength: 8, jury: 4 },
          flag: "Prosecution witness impeached",
        },
        {
          id: "bf-trial-b",
          label: "Call the medical expert on causation",
          detail: "Technical. Separates the punch from the injury.",
          outcome:
            "Your pathologist explains that the bleed is consistent with a fall onto a hard edge, not a single open-hand strike. On cross, Feld gets her to admit the strike contributed. The point lands, but it is not clean.",
          lesson:
            "Expert testimony can narrow causation but rarely eliminates it. The defense must decide whether a partial win is worth the time and the risk on cross.",
          effects: { caseStrength: 5, jury: 2 },
          flag: "Medical expert testified",
        },
        {
          id: "bf-trial-c",
          label: "Put Elena on the stand to tell her story",
          detail: "Risky. Her credibility is the whole case.",
          outcome:
            "Elena testifies clearly about the shove and the fear. On cross she admits she was shouting and that she had been drinking. The jury watches her closely. The judge gives the self-defense instruction over the state's objection.",
          lesson:
            "The defendant's testimony can humanize self-defense, but it exposes her to impeachment. The client decides whether to testify after full advice from counsel.",
          effects: { caseStrength: 4, jury: 3, clientTrust: 4 },
          flag: "Client testified in her own defense",
        },
      ],
    },
    {
      id: "bf-verdict",
      stage: "verdict",
      scene:
        "The jury is out for two days. Elena sits in the hallway with her mother, rewriting the same sentence on a legal pad. The verdict comes back: not guilty on the felony, guilty on a lesser included misdemeanor. Pruitt's family leaves without a word.",
      question: "How do you handle the aftermath?",
      choices: [
        {
          id: "bf-verdict-a",
          label: "Prepare her for the civil case",
          detail: "Client-centered. The judgment is still coming.",
          outcome:
            "You explain that the criminal verdict does not end the civil demand, but the acquittal on the felony and the video will matter. You refer her to a civil attorney and send the file with her consent.",
          lesson:
            "A criminal outcome does not decide civil liability, and the burden of proof is lower in civil court. Clients need advice about both tracks.",
          effects: { clientTrust: 7, ethics: 4 },
          flag: "Civil referral made",
        },
        {
          id: "bf-verdict-b",
          label: "Note the lesser-included issue for appeal",
          detail: "Technical. Preserves a contested ruling.",
          outcome:
            "You object to the lesser-included instruction and preserve the record. The judge thanks you for a clean trial. Elena is not sure she wants an appeal, and you explain the deadline.",
          lesson:
            "A lesser included offense lets the jury compromise. Whether to object is a strategy call, and the client should understand the option before the jury charges.",
          effects: { ethics: 4, caseStrength: 2 },
          flag: "Lesser-included objection preserved",
        },
        {
          id: "bf-verdict-c",
          label: "Ask the court to reduce the fine at sentencing",
          detail: "Practical. Focuses on what she can pay.",
          outcome:
            "The court imposes 12 months of probation and a $300 fine instead of $1,000. Elena starts anger management in the spring and keeps her new job. She sends you a thank-you card in the fall.",
          lesson:
            "Sentencing advocacy should address the client's real ability to comply. A sentence the client can complete is better than a symbolic maximum.",
          effects: { clientTrust: 6, jury: 2, ethics: 2 },
          flag: "Fine reduced at sentencing",
        },
      ],
    },
  ],
};

export const DRUG_ASSAULT_PACKS: ScenarioPack[] = [
  CONSOLE_STOP,
  WARRANT_APARTMENT,
  BAR_FIGHT,
];
