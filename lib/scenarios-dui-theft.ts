import type { ScenarioPack } from "./types";

const DUI_PACK: ScenarioPack = {
  id: "dui-late-shift",
  category: "dui",
  title: "The Late Shift",
  tagline: "Two beers, one breath test, and a license that pays the rent.",
  keywords: ["dui", "dwi", "drunk driving", "impaired driving", "breath test", "intoxilyzer", "23152", "license"],
  client: {
    name: "Renata Alcott",
    age: 27,
    occupation: "Overnight pharmacy technician",
    background:
      "Works eleven-hour shifts at a 24-hour pharmacy and drives forty minutes each way. She is the only driver in her family and takes her mother to dialysis on Tuesdays. No criminal record and a clean driving record.",
    goal:
      "Keep her license and her job, and avoid a conviction that follows her into a nursing program application.",
  },
  arrestSummary:
    "At 1:48 a.m. on Route 9, Officer Dale Ferris stopped Renata's Corolla for drifting over the fog line. She admitted to two beers after her shift. After three field sobriety tests and a breath sample, the Intoxilyzer reported 0.09 and 0.09. She was booked and released on her own recognizance at 6:20 a.m.",
  facts: [
    "The dashcam shows the car tracking straight for 1.2 miles. The cited drift happens four seconds after the car passes a pothole.",
    "Her right brake light was out. She had a repair appointment for the next morning.",
    "She told the officer she had two beers around midnight and had eaten nothing since 7 p.m.",
    "The breath test began fourteen minutes into the twenty-minute observation period, and the officer looked away twice.",
    "No blood draw was requested. The breath machine was calibrated eleven months earlier.",
  ],
  proSeFacts: [
    "The dashcam shows the car tracking straight for 1.2 miles. The cited drift happens four seconds after the car passes a pothole.",
    "Your right brake light was out. You had a repair appointment for the next morning.",
    "You told the officer you had two beers around midnight and had eaten nothing since 7 p.m.",
    "The breath test began fourteen minutes into the twenty-minute observation period, and the officer looked away twice.",
    "No blood draw was requested. The breath machine was calibrated eleven months earlier.",
  ],
  proSeBackground:
    "You work eleven-hour shifts at a 24-hour pharmacy and drive forty minutes each way. You are the only driver in your family, and you take your mother to dialysis on Tuesdays. You have no criminal record and a clean driving record.",
  evidence: [
    {
      id: "dui-dashcam",
      label: "Patrol dashcam",
      detail:
        "1.2 miles of straight tracking, then a four-second drift at the pothole. Audio captures the officer's first question.",
      side: "defense",
    },
    {
      id: "dui-bodycam",
      label: "Body camera",
      detail:
        "Shows the field tests and the officer stepping back to his cruiser for about two minutes before the breath test.",
      side: "neutral",
    },
    {
      id: "dui-breath",
      label: "Intoxilyzer printout",
      detail: "Two samples at 0.09, fourteen minutes into the observation period.",
      side: "prosecution",
    },
    {
      id: "dui-fst",
      label: "Field sobriety test video",
      detail: "Nine steps, one missed heel-to-toe, and a raised foot on the one-leg stand.",
      side: "prosecution",
    },
    {
      id: "dui-repair",
      label: "Brake light repair estimate",
      detail: "Dated the next day, with a note that the bulb had failed and the housing was cracked.",
      side: "defense",
    },
    {
      id: "dui-shift",
      label: "Pharmacy shift log",
      detail: "Clock-in at 2:02 p.m., clock-out at 1:31 a.m. Eleven and a half hours on her feet.",
      proSeDetail:
        "Clock-in at 2:02 p.m., clock-out at 1:31 a.m. Eleven and a half hours on your feet.",
      side: "neutral",
    },
  ],
  prosecutor:
    "Deputy District Attorney Priya Raman, meticulous and fair-minded, with forty DUI trials behind her.",
  prosecutionOffer:
    "Plead to careless driving: twelve months informal probation, a $900 fine, no jail, and no license suspension. The offer expires in ten days.",
  issue: "whether the stop was lawful",
  proSe: {
    arrestSummary:
      "At 1:48 a.m. on Route 9, Officer Dale Ferris stopped your Corolla for drifting over the fog line. You admitted to two beers after your shift. After three field sobriety tests and a breath sample, the Intoxilyzer reported 0.09 and 0.09. You were booked and released on your own recognizance at 6:20 a.m.",
    goal:
      "Keep your license and your job, and avoid a conviction that follows you into a nursing program application.",
    theory:
      "The stop is the whole case. Without a lawful stop, the breath result and your admissions disappear. If the stop survives, attack the test's foundation and the 0.09 margin.",
  },
  defenseTheory:
    "The stop is the whole case. Without a lawful stop, the breath result and the admissions disappear. If the stop survives, attack the test's foundation and the 0.09 margin.",
  exposure:
    "A first-offense DUI carries up to six months in jail, a fine, and a license suspension, though most first cases resolve with probation and treatment.",
  beats: [
    {
      id: "dui-intake",
      stage: "intake",
      scene:
        "The county jail interview room smells of floor wax and cold coffee. Renata sits in hospital scrubs with her badge still clipped to the pocket, twisting it until the lanyard frays. She has been awake for twenty-two hours. Before you sit down she asks whether she should just plead guilty, keep her license, and go home.",
      question: "Renata asks whether she should plead guilty to keep her job. What do you tell her?",
      choices: [
        {
          id: "dui-intake-a",
          label: "Explain the process and the stakes",
          detail: "Client-centered, slow, no promises",
          outcome:
            "You walk her through arraignment, discovery, and what a license suspension would do to her mother's dialysis schedule. Her shoulders drop. She admits she had three beers, not two, and had skipped dinner. She agrees to sign the release for her breath records.",
          lesson:
            "The first interview sets the tone for the whole case. A client who trusts you will tell you the fact that hurts, and that fact is usually the one the prosecutor already knows.",
          effects: { clientTrust: 10, ethics: 6, caseStrength: 4 },
          flag: "Client disclosed three beers",
        },
        {
          id: "dui-intake-b",
          label: "Promise her the case will be dismissed",
          detail: "Calming, but you cannot deliver it",
          outcome:
            "She relaxes and repeats your promise to her sister in the parking lot. When the prosecutor offers careless driving, Renata feels betrayed and starts returning your calls a day late. She also stops mentioning the beers.",
          lesson:
            "Never promise an outcome you do not control. Overpromising is a fast route to a bar complaint and a client who hides facts from you when they matter most.",
          effects: { clientTrust: -10, ethics: -8 },
          flag: "Dismissal promise made to client",
        },
        {
          id: "dui-intake-c",
          label: "Take the timeline, defer all advice",
          detail: "Efficient, but distant",
          outcome:
            "You get the route, the drinks, and the diner, but she leaves unsure whether you believe her. The file has no medical history and no work schedule. You will spend a week reconstructing what one honest conversation would have given you.",
          lesson:
            "Efficiency is not the same as preparation. The medical and work facts you skip at intake are the facts you need at sentencing and at the prosecutor's table.",
          effects: { clientTrust: -4, caseStrength: 2 },
        },
      ],
    },
    {
      id: "dui-assessment",
      stage: "assessment",
      scene:
        "At 8 p.m. your office is dark except for a desk lamp and three stacks of paper. The charging document lists one count. You draw the stop on a legal pad: a straight road, a worn fog line, a pothole. The breath result sits in the margin like a second defendant. Your investigator has eighteen hours this week.",
      question: "Where do you spend the office's limited investigation hours?",
      choices: [
        {
          id: "dui-assess-a",
          label: "Subpoena the breath machine records",
          detail: "Patient, document-driven, slow payoff",
          outcome:
            "The maintenance file arrives with a gap: the twenty-minute observation log is unsigned, and the machine's last calibration was eleven months old. You add both findings to the draft motion to suppress. Raman has not seen them yet.",
          lesson:
            "Breath evidence has a foundation: a working machine, a proper observation period, and a qualified operator. Challenge the foundation piece by piece, and the number stops looking automatic.",
          effects: { caseStrength: 10, ethics: 4 },
          flag: "Breath machine records subpoenaed",
        },
        {
          id: "dui-assess-b",
          label: "Interview Officer Ferris first",
          detail: "Aggressive, costly, early confrontation",
          outcome:
            "Ferris is polite and immovable. He insists the drift was real and that he watched Renata continuously, though his bodycam shows him at his cruiser for two minutes. You have a contradiction, but no records to back it up.",
          lesson:
            "An early interview can freeze a witness into a story, which helps at trial, but it also teaches the state your theory. Do it when the contradiction is already documented.",
          effects: { caseStrength: 6, clientTrust: -2, jury: 2 },
        },
        {
          id: "dui-assess-c",
          label: "Build a mitigation packet for sentencing",
          detail: "Safe, human, gives up the fight",
          outcome:
            "You assemble a clean record, eleven-hour shifts, and the dialysis schedule into a binder. Raman will read it and soften. The stop, the machine, and the 0.09 go untested until the eve of trial.",
          lesson:
            "Mitigation wins sentences, not acquittals. It is worth building, but it cannot replace the legal attack on the state's proof.",
          effects: { jury: 6, caseStrength: -4, clientTrust: 4 },
        },
      ],
    },
    {
      id: "dui-arraignment",
      stage: "arraignment",
      scene:
        "Department 4 is packed with sixty people, two deputies, and a court reporter who types without looking up. Renata stands at the podium in a borrowed blazer. Raman sits at the table with the file open to the breath printout. The judge asks how the defendant pleads before you have finished reading the complaint.",
      question: "The prosecutor offers the careless-driving deal today. How do you plead?",
      choices: [
        {
          id: "dui-arraign-a",
          label: "Plead not guilty and request discovery",
          detail: "Preserves every option and the record",
          outcome:
            "The judge enters not guilty, releases Renata on her own recognizance, and orders discovery within fourteen days. Raman notes the clean record and repeats the offer in writing, which gives you time to test it.",
          lesson:
            "At arraignment you usually know almost nothing. A not-guilty plea preserves the suppression issue, the trial right, and your ability to negotiate from an informed position.",
          effects: { caseStrength: 6, ethics: 4 },
          flag: "Not-guilty plea entered",
        },
        {
          id: "dui-arraign-b",
          label: "Plead guilty to the reduced charge",
          detail: "Fast relief, permanent record",
          outcome:
            "The judge takes the plea after a short colloquy. Renata keeps her license, but the factual basis includes driving with alcohol in her system. She reads the form twice that night and calls you crying. A later motion to withdraw the plea fails.",
          lesson:
            "A plea is a conviction. Before a client says the word guilty, she must understand the factual basis, the collateral consequences, and what she gives up.",
          effects: { ethics: -6, clientTrust: -8, caseStrength: -10 },
          flag: "Guilty plea on the record",
        },
        {
          id: "dui-arraign-c",
          label: "Request a two-week continuance",
          detail: "Buys time, costs client peace of mind",
          outcome:
            "The judge grants the continuance over Raman's objection. Renata spends two weeks unable to sleep, but the police file arrives before you have to answer. The offer stays open.",
          lesson:
            "A short continuance is often the cheapest form of good lawyering, but it has a human cost. Explain the delay and what it buys.",
          effects: { clientTrust: -3, caseStrength: 4, ethics: 2 },
        },
      ],
    },
    {
      id: "dui-discovery",
      stage: "discovery",
      scene:
        "It is 3 a.m. and the discovery packet covers your desk. The dashcam, the bodycam, the breath ticket, and the arrest report are here. The observation log is not. Under the report you find a one-line note: the machine was serviced eight days after the arrest. Nobody has explained why.",
      question: "The packet has a gap. What do you do with it?",
      choices: [
        {
          id: "dui-disc-a",
          label: "Serve a specific written discovery demand",
          detail: "Procedurally clean and hard to dodge",
          outcome:
            "You list the calibration certificate, the observation log, and the dashcam audio. Raman supplements the file two days later with the certificate and a service memo. She does not explain the timing, and the omission goes on the record.",
          lesson:
            "Discovery is a duty, not a favor. Ask for records by name, in writing, and put every gap on the record so the judge can see what the state failed to produce.",
          effects: { caseStrength: 9, ethics: 5 },
          flag: "Supplemental discovery demanded",
        },
        {
          id: "dui-disc-b",
          label: "Hold the gap for trial",
          detail: "Trial surprise, no time to verify",
          outcome:
            "You keep the missing log as a surprise. The judge allows you to raise it, but without an expert you cannot show what the gap means. The officer calls it a clerical oversight and the jury accepts him.",
          lesson:
            "A gap only helps if you can explain it. Surprises at trial are usually worth less than a tested expert opinion built months earlier.",
          effects: { caseStrength: 4, ethics: -4, jury: 2 },
        },
        {
          id: "dui-disc-c",
          label: "Call the prosecutor informally",
          detail: "Fast, cooperative, slightly exposed",
          outcome:
            "Raman sends the log the same afternoon and mentions, almost in passing, that a sergeant reviewed the stop and found it within policy. You learn the shape of the state's defense without spending a motion.",
          lesson:
            "Most discovery disputes are solved by a phone call. Courtesy costs nothing and often reveals how the other side plans to win.",
          effects: { caseStrength: 6, ethics: 4 },
        },
      ],
    },
    {
      id: "dui-investigation",
      stage: "investigation",
      scene:
        "Rain hammers the diner awning where Renata ate after her shift. The pothole is still there, wide as a dinner plate, ringed with loose asphalt. Your investigator has a camera, a measuring wheel, and one night to work before the motion deadline. Across the street, the fog line fades into a pale smear.",
      question: "You have one investigator for the week. Where do you send her?",
      choices: [
        {
          id: "dui-invest-a",
          label: "Measure the fog line and pothole",
          detail: "Concrete, repeatable, easy for a judge",
          outcome:
            "At the same hour, the fog line is worn away where the pothole sits. The tire track runs straight through it. You photograph, measure, and diagram the scene. The motion now has a physical explanation for the drift.",
          lesson:
            "Reasonable suspicion needs specific facts, not a hunch. A measured scene turns your argument from a story into evidence the judge can evaluate.",
          effects: { caseStrength: 10, jury: 4 },
          flag: "Road condition evidence collected",
        },
        {
          id: "dui-invest-b",
          label: "Interview the diner staff",
          detail: "Humanizes the timeline, less legal bite",
          outcome:
            "The bartender remembers two beers and a plate of fries she barely touched, and he remembers her leaving at 1:20. He will testify, nervously, that she was steady on her feet. It supports the timeline but not the stop.",
          lesson:
            "Lay witnesses can establish sobriety and timeline, but they cannot replace physical evidence of an unlawful stop.",
          effects: { caseStrength: 5, clientTrust: 4 },
        },
        {
          id: "dui-invest-c",
          label: "File the suppression motion now",
          detail: "Bold, premature, risks the whole theory",
          outcome:
            "You file on the dashcam alone. At the hearing the judge finds a four-second drift is enough for reasonable suspicion and denies the motion. The breath result stays in, and your best issue is now a ruling against you.",
          lesson:
            "A suppression motion is often a one-shot hearing. Do not spend it before you have the facts, or you lose the issue and the leverage at once.",
          effects: { caseStrength: -8, ethics: -2 },
          flag: "Suppression motion denied",
        },
      ],
    },
    {
      id: "dui-plea",
      stage: "plea",
      scene:
        "Raman's conference room has a window with a view of the parking garage. She slides the offer across the table, then adds a condition: a treatment assessment before sentencing. Renata sits beside you with her hands folded, watching your face for a signal. Trial is six weeks out.",
      question: "Raman adds a treatment assessment. Do you counter or set the case for trial?",
      choices: [
        {
          id: "dui-plea-a",
          label: "Counter for dismissal after six months",
          detail: "Patient negotiation, keeps leverage",
          outcome:
            "Raman refuses dismissal but offers a non-alcohol offense if Renata completes the assessment. The deal improves on paper, though it locks in the story that she was impaired that night. You put the counter in writing.",
          lesson:
            "Negotiate toward the consequence your client can live with, not just the label. Read every condition and think about what it admits.",
          effects: { caseStrength: 2, clientTrust: 6, ethics: 4 },
          flag: "Counteroffer delivered",
        },
        {
          id: "dui-plea-b",
          label: "Advise her to take the plea",
          detail: "Protects the job, ends the case",
          outcome:
            "You lay out conviction, insurance, and the nursing application. Renata cries, then signs. She keeps her license and her job, and the case ends without a trial. She shakes your hand at the elevator and does not look back.",
          lesson:
            "A good plea can be the best outcome. Your job is to make sure the client chooses it with open eyes, not because she is frightened of the process.",
          effects: { clientTrust: 2, caseStrength: -6, ethics: 6 },
        },
        {
          id: "dui-plea-c",
          label: "Reject the offer and demand trial",
          detail: "High risk, high leverage",
          outcome:
            "Raman withdraws the offer and files a trial memo that quotes the admission twice. The judge sets trial in six weeks. Renata asks whether you are sure, and you hear the question she is not asking: is this about her or about you?",
          lesson:
            "Trial is a client decision made on advice. If the offer protects her license and the stop is your only defense, say so before you gamble with her livelihood.",
          effects: { caseStrength: -2, jury: 4, clientTrust: -4 },
          flag: "Trial demanded",
        },
      ],
    },
    {
      id: "dui-pretrial",
      stage: "pretrial",
      scene:
        "The courtroom is empty at 7:45 a.m. except for a bailiff and the court reporter, who is eating a bagel. Your motion to suppress is the third matter on the calendar. Ferris waits in the hall in his dress uniform, and Raman is reading your brief with a pen in her hand.",
      question: "The suppression hearing starts in fifteen minutes. What is your opening move?",
      choices: [
        {
          id: "dui-pre-a",
          label: "Lead with the dashcam and fog line",
          detail: "Evidence first, no theatrics",
          outcome:
            "You play the ninety-second clip twice and hand up the road diagram. The judge leans forward and asks Ferris why the drift appears only at the pothole. Ferris says he cannot recall the road markings. The room goes still.",
          lesson:
            "Show the judge what happened before you argue what it means. A single concrete fact usually beats ten minutes of indignation.",
          effects: { caseStrength: 10, jury: 6 },
          flag: "Suppression argument made",
        },
        {
          id: "dui-pre-b",
          label: "Attack the officer's credibility broadly",
          detail: "Aggressive, unfocused",
          outcome:
            "You call the stop a fishing expedition. The judge cuts you off twice and reminds you that policy compliance is not the legal question. Ferris leaves the stand looking like the reasonable one, and the bailiff looks at the ceiling.",
          lesson:
            "Credibility attacks land only when they are tied to a specific contradiction. A broad attack invites the judge to side with the officer.",
          effects: { caseStrength: -6, jury: -6 },
        },
        {
          id: "dui-pre-c",
          label: "Concede the stop and save it for trial",
          detail: "Builds goodwill, gives up the motion",
          outcome:
            "You tell the judge the stop is not worth the court's time. Bias in your favor rises, and the breath result stays in without argument. Your cross of Ferris will be cleaner, but the 0.09 now has a free path to the jury.",
          lesson:
            "Concessions are powerful when they buy credibility for a fight that matters more. They are dangerous when they hand the state its proof.",
          effects: { ethics: 6, caseStrength: -4 },
        },
      ],
    },
    {
      id: "dui-trial",
      stage: "trial",
      scene:
        "At 9:10 a.m. the jury of six files in. Renata sits with her hands flat on the table. Ferris takes the stand, opens his notebook, and describes the drift in the same calm voice he used on the video. The breath printout is on the prosecutor's table, face up, marked as exhibit four.",
      question: "On cross, where do you land the blow?",
      choices: [
        {
          id: "dui-trial-a",
          label: "Lock him to the observation period",
          detail: "Precise, documents on screen",
          outcome:
            "Ferris insists he watched continuously. You play the bodycam showing him at his cruiser for two minutes. He cannot explain the unsigned log. The jury follows your pen as it moves down the printout, and one juror stops taking notes.",
          lesson:
            "Cross should build one clear contradiction, then stop. Jurors remember what they saw, not the number of questions you asked.",
          effects: { caseStrength: 10, jury: 6 },
          flag: "Observation period contradiction shown",
        },
        {
          id: "dui-trial-b",
          label: "Ask about the machine's calibration",
          detail: "Technical, needs an expert",
          outcome:
            "Ferris says the machine is certified. Your follow-up about the eleven-month-old calibration draws an objection, which the judge sustains. The jury hears the word certified and nothing else.",
          lesson:
            "Technical foundations need an expert witness. Without one, your best questions are the ones the officer must answer from his own report.",
          effects: { caseStrength: 2, jury: -2 },
        },
        {
          id: "dui-trial-c",
          label: "Keep the cross short and human",
          detail: "Warm, but concedes the stop",
          outcome:
            "You ask three questions, then sit down. The jury is left with a polite officer and a defendant in scrubs who said nothing. Renata whispers that she wanted you to fight, and you tell her closing will carry the weight.",
          lesson:
            "Brevity is powerful when it leaves the jury with your best fact. It is a gift when it leaves them with the state's.",
          effects: { caseStrength: -4, jury: 2 },
        },
      ],
    },
    {
      id: "dui-verdict",
      stage: "verdict",
      scene:
        "At 4:40 p.m. the jury sends a note. They ask whether they may consider the breath test if they find the stop was unlawful. The judge calls both counsel to the bench, holds the note by one corner, and asks how each side wants the jury answered.",
      question: "How do you argue the jury should be instructed on the note?",
      choices: [
        {
          id: "dui-verdict-a",
          label: "Ask for a full re-instruction",
          detail: "Defense-favorable, no overreach",
          outcome:
            "You ask the judge to re-read the reasonable-doubt instruction and the rebuttable presumption. The judge does, slowly, and the jury goes back out. At 6:15 p.m. they ask to see the bodycam again.",
          lesson:
            "Jury questions are a window into the deliberation. Answer them with the law you want applied, and never guess at the vote.",
          effects: { caseStrength: 8, jury: 4 },
          flag: "Defense-requested instruction given",
        },
        {
          id: "dui-verdict-b",
          label: "Move for a mistrial over the note",
          detail: "Risky, may look like panic",
          outcome:
            "The judge denies the motion and sends back a clipped instruction to follow the law as given. Two jurors look irritated when they return. The foreman asks for the exhibits again and the room settles into a long silence.",
          lesson:
            "A mistrial motion is not a do-over. Without a legal defect, it just tells the jury the defense is worried.",
          effects: { caseStrength: -4, jury: -4, ethics: 2 },
        },
        {
          id: "dui-verdict-c",
          label: "Agree to a neutral answer",
          detail: "Collegial, no advantage",
          outcome:
            "You and Raman agree the judge should simply tell the jury to apply the instructions. It is civil and correct, and it leaves the law exactly where the prosecutor wanted it. Renata watches the exchange from the table.",
          lesson:
            "Civility is not neutrality. Agree with your opponent only when the answer still helps your client.",
          effects: { ethics: 4, clientTrust: 2 },
        },
      ],
    },
    // ANCHOR_DUI
  ],
};

const EMPLOYEE_PACK: ScenarioPack = {
  id: "theft-short-drawer",
  category: "theft",
  title: "The Short Drawer",
  tagline: "Six weeks, one till, and no camera angle that shows a hand.",
  keywords: ["theft", "stealing", "embezzlement", "employee theft", "retail theft", "shoplifting", "cash register", "shortage"],
  client: {
    name: "Devin Okafor",
    age: 34,
    occupation: "Assistant floor manager, Halberd Hardware",
    background:
      "Eleven years at the store, two children, and a wife who works nights. He coaches a youth basketball team on Saturdays. No criminal record. He was offered a maintenance job with the school district that requires a clean background check.",
    goal:
      "Keep a clean record so the school district offer survives, and keep the job that pays his rent.",
  },
  arrestSummary:
    "After a six-week audit, Halberd Hardware reported $1,840 missing from register two. Store cameras show Devin alone at the till with the drawer open on nine occasions. He was arrested on a warrant at home in front of his children and released the same night on a $2,500 bond.",
  facts: [
    "Every cashier uses the same register code. The shared login is HAL2.",
    "Devin admits he took $60 once in a hurry and left an IOU in the drawer.",
    "Manager Jocelyn Pruitt found the IOU the week after Devin reported her for blocking a fire exit.",
    "Three of the flagged shortage days were counted by Pruitt alone.",
    "No transaction records link the missing cash to Devin's specific shifts.",
  ],
  proSeFacts: [
    "Every cashier uses the same register code. The shared login is HAL2.",
    "You admit you took $60 once in a hurry and left an IOU in the drawer.",
    "Manager Jocelyn Pruitt found the IOU the week after you reported her for blocking a fire exit.",
    "Three of the flagged shortage days were counted by Pruitt alone.",
    "No transaction records link the missing cash to your specific shifts.",
  ],
  proSeBackground:
    "You have worked at the store for eleven years, have two children, and a wife who works nights. You coach a youth basketball team on Saturdays. You have no criminal record. The school district offered you a maintenance job that needs a clean background check.",
  evidence: [
    {
      id: "emp-camera",
      label: "Nine camera clips",
      detail:
        "Forty seconds each. Devin stands at the register with the drawer open, but both hands fall below the frame.",
      proSeDetail:
        "Forty seconds each. You stand at the register with the drawer open, but both hands fall below the frame.",
      side: "prosecution",
    },
    {
      id: "emp-counts",
      label: "Six weeks of cash count sheets",
      detail:
        "Handwritten totals with initials. Three days were counted by one person only.",
      side: "neutral",
    },
    {
      id: "emp-iou",
      label: "The $60 IOU",
      detail:
        "A folded receipt with Devin's initials, 'borrowed, pay Friday' written in blue ink.",
      proSeDetail:
        "A folded receipt with your initials, 'borrowed, pay Friday' written in blue ink.",
      side: "defense",
    },
    {
      id: "emp-texts",
      label: "Text thread with Marisol",
      detail:
        "Devin tells his coworker about the $60 loan and that he will repay it on payday.",
      proSeDetail:
        "You tell your coworker about the $60 loan and that you will repay it on payday.",
      side: "defense",
    },
    {
      id: "emp-complaint",
      label: "Fire-exit complaint email",
      detail:
        "Sent by Devin to the district safety line eleven days before the audit began.",
      proSeDetail:
        "Sent by you to the district safety line eleven days before the audit began.",
      side: "defense",
    },
    {
      id: "emp-login",
      label: "Register login record",
      detail:
        "Six employees used the same HAL2 code during the audit period, including Pruitt.",
      side: "neutral",
    },
  ],
  prosecutor:
    "Assistant District Attorney Warren Kessler, a former insurance defense lawyer who reads spreadsheets for pleasure.",
  prosecutionOffer:
    "Plead to misdemeanor theft: $1,840 restitution, eighteen months probation, and dismissal after twelve months, with the charge expunged on completion.",
  issue: "whether the shared login ties you to the missing cash",
  proSe: {
    arrestSummary:
      "After a six-week audit, Halberd Hardware reported $1,840 missing from register two. Store cameras show you alone at the till with the drawer open on nine occasions. You were arrested on a warrant at home in front of your children and released the same night on a $2,500 bond.",
    goal:
      "Keep a clean record so the school district offer survives, and keep the job that pays your rent.",
    theory:
      "No one can prove which dollars left which drawer on whose shift. The state's case rests on a clip with no hands in frame and a count sheet kept by the one person with a grudge.",
  },
  defenseTheory:
    "No one can prove which dollars left which drawer on whose shift. The state's case rests on a clip with no hands in frame and a count sheet kept by the one person with a grudge.",
  exposure:
    "Theft above the state's felony threshold can carry years in prison; below it, a misdemeanor with probation and restitution. The dollar figure decides the charge, so the accounting is the case.",
  beats: [
    {
      id: "emp-intake",
      stage: "intake",
      scene:
        "Devin arrives at your office at 7:30 p.m. with a folder of pay stubs and a receipt he keeps unfolding and refolding. He has come straight from a warehouse shift and still smells of cardboard. His first question is whether he can simply pay the $1,840 back and make the whole thing disappear.",
      question: "Devin asks whether paying the money back will end the case. How do you answer?",
      choices: [
        {
          id: "emp-intake-a",
          label: "Explain that repayment does not erase a charge",
          detail: "Honest, builds the defense early",
          outcome:
            "He nods slowly, then admits the $60 loan and hands you a photo of the IOU. He also tells you about the fire-exit complaint. You now have an honest client, a motive theory, and a document the state has not seen.",
          lesson:
            "Restitution can help at sentencing, but it is also an admission of loss. Explain the difference before the client writes a check.",
          effects: { clientTrust: 10, ethics: 6, caseStrength: 5 },
          flag: "Client admits $60; IOU preserved",
        },
        {
          id: "emp-intake-b",
          label: "Tell him to pay the store quietly",
          detail: "Fast relief, creates evidence",
          outcome:
            "The store cashes the check and forwards a copy to the prosecutor with a cover note calling it restitution for the full shortage. Kessler adds it to the file as an admission. Devin thinks he has fixed the problem.",
          lesson:
            "A payment made without an agreement can be used as proof of the loss. Never let a client pay before you control the paperwork.",
          effects: { ethics: -8, caseStrength: -8, clientTrust: -4 },
          flag: "Restitution paid before any plea",
        },
        {
          id: "emp-intake-c",
          label: "Warn him not to talk to coworkers",
          detail: "Protective, but cuts off witnesses",
          outcome:
            "He stops speaking to Marisol, the closing cashier who knew about the loan. She hears from the store that he lawyered up and stops answering his calls. Your best witness is now a stranger with a grudge of her own.",
          lesson:
            "A no-discussion instruction protects the client from the state, but apply it carefully. It can silence the people who would help him.",
          effects: { clientTrust: 4, caseStrength: -5 },
        },
      ],
    },
    {
      id: "emp-assessment",
      stage: "assessment",
      scene:
        "Your whiteboard has two columns: money in, money out. Six weeks of count sheets are taped across the wall like a bad quilt. The totals do not add to $1,840 no matter how you run them. On the corner of one sheet, someone has written a question mark in red ink.",
      question: "Where does the defense go first?",
      choices: [
        {
          id: "emp-assess-a",
          label: "Rebuild the cash counts day by day",
          detail: "Unglamorous, devastating if right",
          outcome:
            "Two flagged days show overages on the next shift, and three were counted only by Pruitt. Your own spreadsheet produces a shortage closer to $420, most of it unexplained. The state's figure is now a rounding error away from collapse.",
          lesson:
            "In a theft case, the accounting is the charge. If the state cannot prove the amount, it cannot prove the grade of the offense.",
          effects: { caseStrength: 10, ethics: 4 },
          flag: "Count sheets re-analyzed",
        },
        {
          id: "emp-assess-b",
          label: "Subpoena the full camera footage",
          detail: "Tests the state's best exhibit",
          outcome:
            "The store produces forty-second clips and says the rest was overwritten after thirty days. You send a letter documenting the gap and preserve the issue. The clips now prove less than the state hoped.",
          lesson:
            "Evidence that no longer exists can still matter. Document the preservation failure in writing while the state still has a duty to explain it.",
          effects: { caseStrength: 7, ethics: 6 },
          flag: "Footage spoliation documented",
        },
        {
          id: "emp-assess-c",
          label: "Interview Pruitt yourself",
          detail: "Direct, informative, shows your hand",
          outcome:
            "Pruitt meets you in the parking lot and repeats her story with a pleasant smile. Before you mention the fire exit, she brings it up. You have a motive, and she now knows exactly what you plan to do with it.",
          lesson:
            "You may interview an adverse witness, but everything you say teaches her how to prepare. Take an investigator and a witness of your own.",
          effects: { caseStrength: 3, jury: 2, clientTrust: 2 },
        },
      ],
    },
    {
      id: "emp-arraignment",
      stage: "arraignment",
      scene:
        "Department 9 smells of disinfectant. Forty people wait in the gallery, most of them in work clothes. Devin stands at the podium in a pressed shirt, and his wife watches from the second row. Kessler asks for a no-contact order covering the whole store and $2,500 bail.",
      question: "The state asks for a store-wide no-contact order and $2,500 bail. What do you say?",
      choices: [
        {
          id: "emp-arraign-a",
          label: "Argue for release and a narrow order",
          detail: "Targeted, protects his livelihood",
          outcome:
            "The judge releases Devin on his own recognizance and limits the order to the Halberd storefront, not its employees. He can keep his warehouse job and talk to Marisol. His wife exhales in the second row.",
          lesson:
            "Always narrow a no-contact order to what the case actually needs. A broad order can cost a client his job and his witnesses before trial.",
          effects: { clientTrust: 8, jury: 4, caseStrength: 2 },
        },
        {
          id: "emp-arraign-b",
          label: "Accept the order without argument",
          detail: "Quiet, but gives away access",
          outcome:
            "The order bars Devin from every Halberd property and from contacting any employee, including Marisol. She will not testify now without a subpoena, and she resents being dragged into it when she is.",
          lesson:
            "Silence at arraignment is a decision. Conditions you do not contest can shape the evidence you are able to gather for the rest of the case.",
          effects: { caseStrength: -8, clientTrust: -4 },
        },
        {
          id: "emp-arraign-c",
          label: "Request a bail hearing on the proof",
          detail: "Aggressive, educates the court early",
          outcome:
            "The judge sets a hearing and lets you describe the count sheets. Bail drops to $500, and Kessler hears your accounting theory weeks before he expected it. He starts calling the shortages 'approximate' in his notes.",
          lesson:
            "A bail hearing is a free look at the state's evidence. Use it to test the proof, but remember that everything you say is now on the record.",
          effects: { caseStrength: 4, ethics: 4, clientTrust: 4 },
          flag: "Bail hearing requested",
        },
      ],
    },
    {
      id: "emp-discovery",
      stage: "discovery",
      scene:
        "The discovery box lands on your desk at 11:40 p.m. Inside are nine clips, the count sheets, and a witness list with one name: Jocelyn Pruitt. The loss-prevention report is missing. At the bottom of the box is a receipt for the copies, billed to the store.",
      question: "What do you do with the packet?",
      choices: [
        {
          id: "emp-disc-a",
          label: "Demand the loss-prevention report",
          detail: "Follows the paper trail",
          outcome:
            "The report surfaces three days later. It concludes the discrepancy 'cannot be attributed to a single employee.' Kessler calls it context, not exculpatory, and produces it anyway. Your motion to dismiss is now built on the store's own words.",
          lesson:
            "Brady material includes evidence that undercuts the state's case, not just proof of innocence. Ask for the internal investigation by name.",
          effects: { caseStrength: 10, ethics: 4 },
          flag: "Loss-prevention report produced",
        },
        {
          id: "emp-disc-b",
          label: "Notice Marisol is missing from the list",
          detail: "Investigative, races the state",
          outcome:
            "You send an investigator to find Marisol before Kessler does. She agrees to testify that the whole closing crew knew about the $60 loan, and that she saw Pruitt tear the IOU off the corkboard. She asks not to be named unless she has to be.",
          lesson:
            "The witness list tells you what the state thinks the case is. The missing names tell you where the case is weak.",
          effects: { caseStrength: 6, clientTrust: 4 },
        },
        {
          id: "emp-disc-c",
          label: "Move to dismiss for lack of evidence",
          detail: "Premature, but tests the court",
          outcome:
            "The judge denies the motion without prejudice, but the ruling is useful: the court thinks a jury should decide. Kessler reads the denial as confidence and refuses to lower the restitution figure.",
          lesson:
            "A motion you expect to lose can still produce information. Just be sure the information is worth the time and the signal it sends.",
          effects: { caseStrength: -2, ethics: 4 },
        },
      ],
    },
    {
      id: "emp-investigation",
      stage: "investigation",
      scene:
        "The warehouse parking lot is cold and half empty. Marisol sits in her car with the engine running and the window down two inches. She still works the closing shift at Halberd and has three children at home. In her lap is a photocopy of the corkboard where the IOU used to hang.",
      question: "You can pay for one more interview. Who do you choose?",
      choices: [
        {
          id: "emp-invest-a",
          label: "Marisol, who saw the IOU",
          detail: "Best fact, frightened witness",
          outcome:
            "Marisol confirms that Devin told the closing crew about the $60 loan and that Pruitt tore the IOU off the corkboard after the complaint. She agrees to testify, then asks if her name will be in the newspaper. You record the interview.",
          lesson:
            "A witness with a job to lose needs protection and a subpoena, not just a promise. Record the interview and plan for her fear.",
          effects: { caseStrength: 9, jury: 4 },
          flag: "Marisol interview recorded",
        },
        {
          id: "emp-invest-b",
          label: "Pruitt's former assistant manager",
          detail: "Digging for a pattern",
          outcome:
            "The former assistant says Pruitt often counted alone and once blamed a cashier for a $200 shortage that turned up in a deposit bag two days later. She left the store on bad terms. The pattern is now evidence.",
          lesson:
            "Pattern evidence about the state's key witness can be more valuable than another fact about your client. Follow the person who had the power to create the numbers.",
          effects: { caseStrength: 8, jury: 2 },
        },
        {
          id: "emp-invest-c",
          label: "Hire a forensic accountant",
          detail: "Expensive, authoritative",
          outcome:
            "The accountant reconstructs six weeks of deposits in four days. The shortages cluster on the days Pruitt closed alone. It is the strongest evidence money can buy, and it empties the office's expert budget before trial.",
          lesson:
            "Experts cost money, but they turn a defense argument into proof. Spend on the issue that decides the charge.",
          effects: { caseStrength: 11, clientTrust: -2 },
          flag: "Forensic accounting opinion secured",
        },
      ],
    },
    {
      id: "emp-plea",
      stage: "plea",
      scene:
        "Kessler meets you in the hallway outside Department 9 with a folder under one arm. The offer is already on paper: misdemeanor theft, full restitution, eighteen months of probation, dismissal after twelve. Devin stands ten feet away, pretending to read a bulletin board about a lost dog.",
      question: "Kessler offers a misdemeanor with probation. Do you counter or advise the client to take it?",
      choices: [
        {
          id: "emp-plea-a",
          label: "Counter for diversion without a plea",
          detail: "Ambitious, protects the record",
          outcome:
            "Kessler agrees to a nine-month diversion program: no plea, $600 restitution for the admitted $60, and a dismissal on completion. Devin can truthfully say he was never convicted. The school district calls him for a second interview.",
          lesson:
            "Diversion protects the thing the client actually needs, which is often a clean record rather than a lower fine. Ask for it explicitly and get the terms in writing.",
          effects: { clientTrust: 10, caseStrength: 4, ethics: 4 },
          flag: "Diversion negotiated without a plea",
        },
        {
          id: "emp-plea-b",
          label: "Advise him to take the misdemeanor now",
          detail: "Certain, but ends the job",
          outcome:
            "Devin signs the plea after a long silence. The school district withdraws the offer two weeks later when the background check clears, and he keeps the warehouse job. He tells his son that sometimes you take the deal.",
          lesson:
            "Clients decide, and fear is a legitimate factor. Your advice must name the collateral consequences, not just the sentence on the form.",
          effects: { clientTrust: 2, caseStrength: -6, ethics: 6 },
        },
        {
          id: "emp-plea-c",
          label: "Reject everything and demand trial",
          detail: "Confident, hard on the family",
          outcome:
            "Kessler shrugs and sets the case for trial. In the parking lot Devin's wife asks whether he is gambling with their house. Devin says nothing and looks at the ground until she starts the car.",
          lesson:
            "Trial is not a test of courage. If a misdemeanor with probation is a good outcome, say so before the family pays for a principle.",
          effects: { caseStrength: -2, jury: 2, clientTrust: -6 },
          flag: "Trial demanded",
        },
      ],
    },
    {
      id: "emp-pretrial",
      stage: "pretrial",
      scene:
        "At 8:15 a.m. the courtroom is cold and the microphones squeal. Kessler moves to exclude the fire-exit complaint and the IOU, calling them collateral and prejudicial. Pruitt sits in the hall with her coat folded over her arm, ready to testify before the trial even begins.",
      question: "Kessler moves to exclude the complaint and the IOU. What argument do you make?",
      choices: [
        {
          id: "emp-pre-a",
          label: "Argue bias and the $60 admission",
          detail: "Both facts help, risk of overreach",
          outcome:
            "The judge admits the IOU as an admission against interest and lets the complaint in only on bias, with a limiting instruction. Pruitt's motive is now part of the trial, and the state's $1,840 figure has a visible seam.",
          lesson:
            "Evidence of a witness's motive is not collateral. Tie it to the witness's credibility and ask for a limiting instruction to keep it focused.",
          effects: { caseStrength: 9, jury: 4 },
          flag: "Bias evidence admitted",
        },
        {
          id: "emp-pre-b",
          label: "Stipulate that he took $60",
          detail: "Narrow, honest, gives away ground",
          outcome:
            "The judge accepts the stipulation and excludes the IOU argument as cumulative. The jury never hears about the loan, but they do hear that Devin took $60. Kessler uses the stipulation in his opening.",
          lesson:
            "A stipulation controls the damage but cannot undo it. Weigh whether the fact you concede is the fact the jury will remember.",
          effects: { caseStrength: -5, ethics: 4 },
        },
        {
          id: "emp-pre-c",
          label: "Withdraw the motion and wait",
          detail: "Passive, hands control to the state",
          outcome:
            "You say nothing and let Kessler's motion sit. The judge grants it in part, excluding the fire-exit complaint entirely. Pruitt walks into the courtroom looking neutral, and your motive theory is gone.",
          lesson:
            "If you do not argue for your evidence, the other side will define it. Silence is a ruling waiting to happen.",
          effects: { caseStrength: -8, jury: -2 },
        },
      ],
    },
    {
      id: "emp-trial",
      stage: "trial",
      scene:
        "At 2:20 p.m. Pruitt takes the stand in a gray cardigan and reads the store's shortage figure without notes. Devin sits very still. The jury has already heard Kessler describe the case as 'a simple matter of trust.' On your table, the count sheets are tabbed in three colors.",
      question: "On cross, what do you press?",
      choices: [
        {
          id: "emp-trial-a",
          label: "Her solo counts and deposit bag",
          detail: "Documents first, no theatrics",
          outcome:
            "Pruitt admits she counted alone on the three largest shortage days and cannot explain the $200 bag that turned up later. She says the bag was 'a mistake.' The jury's eyes move from her to Devin and stay there.",
          lesson:
            "Cross the state's math, not its personality. A witness who kept the numbers can explain them or cannot, and either answer helps you.",
          effects: { caseStrength: 10, jury: 6 },
          flag: "Pruitt impeached on the counts",
        },
        {
          id: "emp-trial-b",
          label: "Her grudge about the complaint",
          detail: "Aggressive, opens the door",
          outcome:
            "She denies any anger and produces a written warning she gave Devin months earlier, which you have never seen. The judge admits it. Your motive theory survives, but the jury now has a reason to dislike your client.",
          lesson:
            "Never ask a question if you cannot survive the answer. Adverse witnesses keep documents you have not seen.",
          effects: { caseStrength: -6, jury: -2 },
        },
        {
          id: "emp-trial-c",
          label: "Keep it brief and let the math speak",
          detail: "Disciplined, low risk",
          outcome:
            "Three questions, then you sit. The jury hears an assistant manager who admits the $60 loan and nothing more. In closing, Kessler calls the defense 'a theory about paperwork.' You have one hour to answer.",
          lesson:
            "Short crosses are safe, but safety is not a strategy when the state's case depends on a witness you declined to test.",
          effects: { caseStrength: 2, jury: 2 },
        },
      ],
    },
    {
      id: "emp-verdict",
      stage: "verdict",
      scene:
        "The jury sends out a note at 4:55 p.m.: 'Can we convict if we think money was taken but we are not sure who took it?' The judge reads it aloud, then asks counsel to approach. Kessler wants a simple answer. The court reporter waits with her fingers on the keys.",
      question: "How do you ask the judge to answer the jury's note?",
      choices: [
        {
          id: "emp-verdict-a",
          label: "Request an identity instruction",
          detail: "Precise, defense-favorable",
          outcome:
            "The judge re-reads the instruction on identity and reasonable doubt and tells the jury it must find Devin took the money, not merely that money is missing. The jury asks to see the count sheets again.",
          lesson:
            "Identity is an element the state must prove. When a jury doubts who acted, give them the instruction that names the doubt.",
          effects: { caseStrength: 8, jury: 4 },
          flag: "Identity instruction given",
        },
        {
          id: "emp-verdict-b",
          label: "Move for a mistrial",
          detail: "Panic dressed as advocacy",
          outcome:
            "The judge denies the motion and answers with a bare instruction to follow the law. Two jurors look frustrated. The note comes back asking whether Pruitt's count sheets are evidence or just records.",
          lesson:
            "A jury question is not a verdict and not an error. Treat it as information, not as an emergency.",
          effects: { caseStrength: -4, jury: -4, ethics: 2 },
        },
        {
          id: "emp-verdict-c",
          label: "Agree on a neutral answer",
          detail: "Collegial, no advantage",
          outcome:
            "You and Kessler agree the judge should tell the jury to apply the instructions as given. The answer is correct and unhelpful. Deliberation stretches past six o'clock, and the courthouse lights click off in the hallway.",
          lesson:
            "Civility has a place, but the jury's question is your last chance to shape the law they apply. Do not give it away for good manners.",
          effects: { ethics: 4, clientTrust: 2 },
        },
      ],
    },
    // ANCHOR_EMP
  ],
};

const GARAGE_PACK: ScenarioPack = {
  id: "theft-garage-linden",
  category: "theft",
  title: "The Garage on Linden",
  tagline: "A broken window, a bag of tools, and permission that lives in a text message.",
  keywords: ["burglary", "breaking and entering", "garage", "trespass", "residential burglary", "tools", "felony", "entry"],
  client: {
    name: "Elias Vance",
    age: 23,
    occupation: "Landscaper",
    background:
      "Works six days a week for a small landscaping crew and lives with his mother. He has no record apart from a curfew ticket as a teenager. He has been accepted into an electricians' apprenticeship that begins in the spring.",
    goal:
      "Avoid a felony conviction that would end his apprenticeship before it starts.",
  },
  arrestSummary:
    "At 2:10 a.m. on a Tuesday, a neighbor called 911 about a man at the broken garage window of 412 Linden Avenue. Officers found Elias beside his car with a duffel bag of power tools, a screwdriver in his pocket, and an explanation they did not believe. He was arrested for residential burglary and held on $10,000 bail.",
  facts: [
    "Elias had mowed and cleared gutters at 412 Linden for eight weeks for the owner's son, Kyle Reyes, who paid him in cash.",
    "Kyle texted him three days earlier: 'sure, get your stuff from the garage this week.'",
    "The garage window was already cracked. A work invoice from June lists a replacement pane.",
    "The tools in the bag belong to his roommate Nate Sobel, who is also charged and has been offered a deal.",
    "Owner Alma Reyes, 71, says she never gave permission and never met Elias.",
  ],
  proSeFacts: [
    "You had mowed and cleared gutters at 412 Linden for eight weeks for the owner's son, Kyle Reyes, who paid you in cash.",
    "Kyle texted you three days earlier: 'sure, get your stuff from the garage this week.'",
    "The garage window was already cracked. A work invoice from June lists a replacement pane.",
    "The tools in the bag belong to your roommate Nate Sobel, who is also charged and has been offered a deal.",
    "Owner Alma Reyes, 71, says she never gave permission and never met you.",
  ],
  proSeBackground:
    "You work six days a week for a small landscaping crew and live with your mother. You have no record apart from a curfew ticket as a teenager. An electricians' apprenticeship accepted you, and it starts in the spring.",
  evidence: [
    {
      id: "gar-texts",
      label: "Text thread with Kyle Reyes",
      detail:
        "Three days of messages about the yard work, ending with 'sure, get your stuff from the garage this week.'",
      side: "defense",
    },
    {
      id: "gar-video",
      label: "Doorbell footage",
      detail:
        "Ninety seconds of Elias at the window, then at his car. No entry, no glass breaking on camera.",
      proSeDetail:
        "Ninety seconds of you at the window, then at your car. No entry, no glass breaking on camera.",
      side: "neutral",
    },
    {
      id: "gar-receipt",
      label: "Nate's tool receipt",
      detail:
        "Serial numbers match the impact driver and saw in the duffel bag. Purchased fourteen months ago.",
      side: "prosecution",
    },
    {
      id: "gar-photos",
      label: "Yard work photos",
      detail:
        "Eleven dated photos of Elias at 412 Linden, including one with Kyle in the driveway.",
      proSeDetail:
        "Eleven dated photos of you at 412 Linden, including one with Kyle in the driveway.",
      side: "defense",
    },
    {
      id: "gar-statement",
      label: "Nate Sobel's recorded statement",
      detail:
        "Nate told police Elias 'broke in and took my tools.' He is charged in the same case and has a cooperation deal.",
      proSeDetail:
        "Nate told police that you 'broke in and took my tools.' He is charged in the same case and has a cooperation deal.",
      side: "prosecution",
    },
    {
      id: "gar-glass",
      label: "Glass analysis note",
      detail:
        "The pane fractured outward, consistent with pressure from inside the garage, not a break-in from the yard.",
      side: "defense",
    },
  ],
  prosecutor:
    "Assistant District Attorney Simone Whitlock, precise and unhurried, who tries cases without notes.",
  prosecutionOffer:
    "Plead to misdemeanor trespass with a $500 fine and the burglary dismissed. The offer is open for seven days.",
  issue: "whether Kyle gave you permission to enter",
  proSe: {
    arrestSummary:
      "At 2:10 a.m. on a Tuesday, a neighbor called 911 about a man at the broken garage window of 412 Linden Avenue. Officers found you beside your car with a duffel bag of power tools, a screwdriver in your pocket, and an explanation they did not believe. You were arrested for residential burglary and held on $10,000 bail.",
    theory:
      "No entry, no intent to steal inside. The window was broken before Tuesday, the glass fell outward, and the tools are work equipment you had permission to collect.",
  },
  defenseTheory:
    "No entry, no intent to steal inside. The window was broken before Tuesday, the glass fell outward, and the tools are work equipment Elias had permission to collect.",
  exposure:
    "Residential burglary is a felony with a potential prison term and restitution. A misdemeanor trespass is a fine and a short probation term, but it still creates a record.",
  beats: [
    {
      id: "gar-intake",
      stage: "intake",
      scene:
        "The county jail visiting room is bright and loud. Elias wears a jumpsuit two sizes too big and keeps his hands under the table. He says the tools were his ride-along gear and that Kyle gave permission. His mother waited in the lobby for four hours to see him for ten minutes.",
      question: "Elias insists the tools were his working gear and that Kyle gave permission. What do you do first?",
      choices: [
        {
          id: "gar-intake-a",
          label: "Get the texts and work photos",
          detail: "Evidence first, and it is still on his phone",
          outcome:
            "He logs into his phone from the visiting room and shows you the thread with Kyle and eleven dated photos of the yard. He also admits he never went past the window. You photograph both screens before the battery dies.",
          lesson:
            "Permission is a defense only if you can prove it. Preserve the messages, the dates, and the photos before the phone is lost or wiped.",
          effects: { clientTrust: 10, caseStrength: 8 },
          flag: "Kyle texts and work photos secured",
        },
        {
          id: "gar-intake-b",
          label: "Ask him to release his phone records",
          detail: "Formal, complete, slower",
          outcome:
            "He hesitates, then signs the release. The carrier records confirm the texts, but they also show a 1:55 a.m. message from Nate: 'don't touch my stuff.' You now know the state has a motive argument to make.",
          lesson:
            "A formal records release is more reliable than a screenshot, but it can also produce facts you did not ask for. Read the whole record before trial.",
          effects: { clientTrust: 6, caseStrength: 4 },
          flag: "Phone records released",
        },
        {
          id: "gar-intake-c",
          label: "Tell him to stop discussing Nate",
          detail: "Protective, loses the explanation",
          outcome:
            "He clams up and says only that Nate is 'a friend.' You learn the reason Nate's tools were in the bag two weeks later, from the prosecutor. By then Nate has already given a recorded statement.",
          lesson:
            "You cannot advise around a fact you do not know. Ask for the whole story before you narrow what the client may tell you.",
          effects: { clientTrust: -6, caseStrength: -6 },
        },
      ],
    },
    {
      id: "gar-assessment",
      stage: "assessment",
      scene:
        "At 10 p.m. your office wall holds a map of Linden Avenue, a photo of the garage, and the charging document. The elements of residential burglary are written in the center of the whiteboard. Entry is underlined twice. Intent sits beside it, unanswered.",
      question: "What is the strongest defense theory?",
      choices: [
        {
          id: "gar-assess-a",
          label: "No entry, so no burglary",
          detail: "Element-driven, clean, factual",
          outcome:
            "You draft a memo: the doorbell clip shows ninety seconds at the window and no entry, and the pane broke outward. Without entry, the felony fails on its own terms. The argument fits on one page.",
          lesson:
            "Attack the elements one at a time. If the state cannot prove entry, the rest of the case does not matter.",
          effects: { caseStrength: 9, ethics: 4 },
          flag: "No-entry theory adopted",
        },
        {
          id: "gar-assess-b",
          label: "Permission from Kyle, the apparent agent",
          detail: "Strong, but depends on one family",
          outcome:
            "You build the permission defense around Kyle's texts and the work photos. It is a good theory, but everything depends on a young man who still lives with the owner and still calls her mother.",
          lesson:
            "Apparent authority is a fact question. Build it with texts and conduct, and prepare for the day your witness changes his mind.",
          effects: { caseStrength: 7, jury: 4 },
        },
        {
          id: "gar-assess-c",
          label: "Argue the tools were not stolen",
          detail: "Narrow, and the receipts hurt",
          outcome:
            "You pursue the idea that the tools were Elias's own. The serial numbers come back to Nate's receipt, and the theory collapses in the conference room. You have spent three days on the one fact you cannot win.",
          lesson:
            "Test your theory against the state's documents before you build a defense on it. A theory that dies at the first receipt is not a theory.",
          effects: { caseStrength: -7, clientTrust: -4 },
        },
      ],
    },
    {
      id: "gar-arraignment",
      stage: "arraignment",
      scene:
        "Department 12 is nearly empty at 2:30 p.m. Elias's mother sits in the back row with her purse on her lap. Whitlock reads the charge in a level voice: residential burglary, a felony. She asks for $10,000 bail and a no-contact order covering the entire Reyes family.",
      question: "Whitlock asks for $10,000 bail and a no-contact order. What do you argue?",
      choices: [
        {
          id: "gar-arraign-a",
          label: "Ask for release with a curfew",
          detail: "Practical, keeps his job",
          outcome:
            "The judge releases Elias on his own recognizance with a 10 p.m. curfew and no contact with the Reyes family. His mother signs the form. He keeps his landscaping crew and can still make the apprenticeship interview.",
          lesson:
            "Bail is about risk, not punishment. Offer the court a concrete plan that answers the flight and safety concerns.",
          effects: { clientTrust: 8, caseStrength: 2 },
        },
        {
          id: "gar-arraign-b",
          label: "Argue the charge should be reduced",
          detail: "Early, on the record, educates the court",
          outcome:
            "The judge declines to decide the charge at arraignment but notes the thin entry evidence on the record. Whitlock hears it too, and her offer improves by the next court date. The felony count stays for now.",
          lesson:
            "Arraignment is not the place to win the case, but it is a place to mark the record. A judge's note can shape later negotiations.",
          effects: { caseStrength: 5, ethics: 4 },
          flag: "Entry evidence noted on the record",
        },
        {
          id: "gar-arraign-c",
          label: "Accept bail and say nothing",
          detail: "Passive, costly to the client",
          outcome:
            "Bail is set at $10,000. His mother cannot post it, and Elias spends nine days in custody before a bondsman takes the job. He loses two weeks of work and misses the apprenticeship orientation.",
          lesson:
            "Do not treat bail as a formality. A bad bail argument can cost a client his job before the case even starts.",
          effects: { clientTrust: -10, jury: 2 },
        },
      ],
    },
    {
      id: "gar-discovery",
      stage: "discovery",
      scene:
        "At 1 a.m. the discovery packet is spread across your kitchen table. Nine hundred pages, most of it irrelevant. Near the bottom is the glass analysis note and Nate Sobel's recorded statement. Somewhere in the middle is a repair invoice for the garage window.",
      question: "Nate's recorded statement is in the packet. What do you do with it?",
      choices: [
        {
          id: "gar-disc-a",
          label: "Compare Nate's statement to his texts",
          detail: "Methodical, builds the impeachment",
          outcome:
            "Nate told police that Elias 'broke in and took my tools.' His 1:55 a.m. text says only 'don't touch my stuff.' The two accounts cannot both be true. You build your cross around the gap.",
          lesson:
            "Impeachment lives in the details. A witness's own words, preserved in a text, are stronger than any argument you can make about motive.",
          effects: { caseStrength: 10, ethics: 4 },
          flag: "Nate contradiction identified",
        },
        {
          id: "gar-disc-b",
          label: "Demand Nate's plea agreement",
          detail: "Procedurally sharp, shows cooperation",
          outcome:
            "Whitlock discloses that Nate's deal requires 'truthful testimony' and a reduced charge. The agreement gives him a reason to shade the story. You attach it to your cross outline and to a motion in limine.",
          lesson:
            "A cooperating witness's agreement is impeachment material, and in many states it must be disclosed. Ask for it in writing.",
          effects: { caseStrength: 8, ethics: 6 },
          flag: "Nate's cooperation agreement disclosed",
        },
        {
          id: "gar-disc-c",
          label: "Read the whole file, page by page",
          detail: "Slow, but finds the buried fact",
          outcome:
            "On page 290 you find the glass analysis: the pane broke outward. On page 604 is the June invoice for the same window. The state's own file proves the window was already damaged.",
          lesson:
            "Discovery is not a search for what you expect. The fact that wins the case is often in a document nobody thought to highlight.",
          effects: { caseStrength: 8, clientTrust: 2 },
          flag: "Glass analysis found",
        },
      ],
    },
    {
      id: "gar-investigation",
      stage: "investigation",
      scene:
        "The sidewalk outside 412 Linden is wet from a morning shower. The garage window is boarded now, but the old pane is still in a bucket by the fence. Kyle's car is in the driveway. His mother watches from the porch with a phone in her hand, already dialing.",
      question: "Kyle Reyes is home. What is your approach?",
      choices: [
        {
          id: "gar-invest-a",
          label: "Interview Kyle with a recorder",
          detail: "Direct, honest, risky with family",
          outcome:
            "Kyle confirms he told Elias to get his gear 'this week,' but he refuses to sign an affidavit. His mother calls him inside before you finish. The recording captures him saying 'I didn't think he'd come at night' twice.",
          lesson:
            "Record every interview with a witness who might vanish. A refusal to sign is not a refusal to talk, and the recording is still evidence of what he said.",
          effects: { caseStrength: 8, jury: 4 },
          flag: "Kyle interview recorded",
        },
        {
          id: "gar-invest-b",
          label: "Serve Kyle a trial subpoena",
          detail: "Coercive, may backfire",
          outcome:
            "Kyle appears with a lawyer, pleads the Fifth at his deposition, and the judge quashes the subpoena for trial. His mother's lawyer calls your office to complain. You are left with the text messages and nothing more.",
          lesson:
            "A subpoena compels attendance, not testimony. If the witness has counsel and a reason to stay silent, plan around him.",
          effects: { caseStrength: -4, ethics: 4 },
        },
        {
          id: "gar-invest-c",
          label: "Photograph the garage and yard",
          detail: "Quiet, physical, useful at trial",
          outcome:
            "Your investigator photographs the new pane, the bucket of old glass, and the empty garage shelves. The photos show the pane broke outward and that nothing of value sits inside. It supports no intent, but not permission.",
          lesson:
            "A scene changes fast. Photograph it before the owner repairs, repaints, or clears it out.",
          effects: { caseStrength: 5, clientTrust: 2 },
        },
      ],
    },
    {
      id: "gar-plea",
      stage: "plea",
      scene:
        "Whitlock waits outside Department 12 with a one-page offer and no notes. Misdemeanor trespass, a $500 fine, and the burglary dismissed. Elias reads it twice. He says a trespass is still a conviction, and that the apprenticeship form asks about convictions in the last five years.",
      question: "She offers misdemeanor trespass. What do you advise?",
      choices: [
        {
          id: "gar-plea-a",
          label: "Advise him to take the trespass plea",
          detail: "Certain, felony-free, still a record",
          outcome:
            "He signs the plea form and pays the fine in installments. The felony is gone, and the union lets him start in the spring. At the elevator he says thank you and does not meet your eyes.",
          lesson:
            "A misdemeanor is often the right result when the felony proof is uncertain. Tell the client what the conviction will and will not do to his future.",
          effects: { clientTrust: 6, caseStrength: -4, ethics: 8 },
        },
        {
          id: "gar-plea-b",
          label: "Counter for dismissal after service",
          detail: "Ambitious, protects the record",
          outcome:
            "Whitlock refuses outright dismissal but offers diversion: forty hours of community service, no plea, and dismissal in six months. Elias's mother cries on the courthouse steps. Whitlock says the offer is because of the entry footage, not because of mercy.",
          lesson:
            "Diversion is usually cheaper for the state than trial. Offer a concrete program and a date, and put it in writing.",
          effects: { clientTrust: 10, jury: 4, ethics: 4 },
          flag: "Diversion negotiated",
        },
        {
          id: "gar-plea-c",
          label: "Reject the offer and set trial",
          detail: "High risk, felony exposure",
          outcome:
            "Whitlock withdraws the offer and adds a count of possession of burglary tools. The felony exposure doubles overnight, and Elias stops sleeping. His mother calls your office twice before the week ends.",
          lesson:
            "Adding charges after a refusal is common and lawful. Weigh that risk openly with the client before you say the word trial.",
          effects: { caseStrength: -6, clientTrust: -4, jury: 2 },
          flag: "Trial demanded",
        },
      ],
    },
    {
      id: "gar-pretrial",
      stage: "pretrial",
      scene:
        "At 8 a.m. the courtroom is still locked. Whitlock arrives first, sets down a single folder, and asks whether you are ready. Your motion to exclude Nate's out-of-court statement is first on the list. Elias sits in the hall reading the same apprenticeship form for the fifth time.",
      question: "You move to exclude Nate's statement as a co-defendant's hearsay. How do you argue it?",
      choices: [
        {
          id: "gar-pre-a",
          label: "Argue confrontation and Nate's deal",
          detail: "Constitutional, targeted",
          outcome:
            "The judge excludes Nate's recorded statement but allows him to testify live. He must face your cross in front of the jury. The ruling gives you the confrontation you wanted and one fewer document to fight.",
          lesson:
            "The confrontation clause restricts out-of-court statements, not live testimony. Excluding the statement can be better than excluding the witness.",
          effects: { caseStrength: 9, ethics: 4 },
          flag: "Statement excluded; Nate to testify",
        },
        {
          id: "gar-pre-b",
          label: "Move to sever Nate's case",
          detail: "Technically bold, confusing to a jury",
          outcome:
            "The judge denies severance because Nate is not your co-defendant at trial, then warns you not to blame him in closing. You lose a clean theory and gain a judicial instruction that hangs over your argument.",
          lesson:
            "Know the posture of the case before you move. A request that does not fit the procedural posture costs credibility.",
          effects: { caseStrength: -6, jury: -2 },
        },
        {
          id: "gar-pre-c",
          label: "Offer a stipulation on the tools",
          detail: "Honest, narrows the fight",
          outcome:
            "You stipulate that the impact driver and saw are registered to Nate, which is true. Whitlock drops the theft-of-tools theory and the case narrows to entry and intent. The jury will hear what the fight is actually about.",
          lesson:
            "Stipulate to facts you cannot win and litigate the ones you can. It makes the trial about your theory, not the state's.",
          effects: { caseStrength: 6, ethics: 4 },
          flag: "Tool ownership stipulated",
        },
      ],
    },
    {
      id: "gar-trial",
      stage: "trial",
      scene:
        "At 3:45 p.m. Nate Sobel walks to the witness stand in a borrowed tie and a shirt that does not fit. The jury has already heard the 911 call and seen the doorbell video. Whitlock asks Nate one question: what did Elias do at the window? Nate wets his lips.",
      question: "Nate says Elias 'jimmied the window.' How do you cross him?",
      choices: [
        {
          id: "gar-trial-a",
          label: "Lock him to his 1:55 a.m. text",
          detail: "One contradiction, then stop",
          outcome:
            "Nate admits he texted 'don't touch my stuff' that night and said nothing about a break-in. He also admits he never saw Elias touch the window. The jury watches the story change on the stand.",
          lesson:
            "Impeach with the witness's own words, not with your outrage. One documented contradiction is worth twenty accusations.",
          effects: { caseStrength: 10, jury: 6 },
          flag: "Nate impeached on the text",
        },
        {
          id: "gar-trial-b",
          label: "Ask about his plea deal",
          detail: "Fair game, but he can play the victim",
          outcome:
            "Nate says the deal only requires the truth and that he is 'just trying to get home to his kid.' The jury looks at him with sympathy. Whitlock nods slowly, as if she expected exactly this.",
          lesson:
            "Bias cross can humanize the witness. Introduce the deal through the agreement, not through a question that invites a speech.",
          effects: { caseStrength: -4, jury: -4 },
        },
        {
          id: "gar-trial-c",
          label: "Ask what he actually saw",
          detail: "Narrow, physical, safe",
          outcome:
            "Nate admits he never saw Elias break anything. He only heard glass, and he was in the car. Your photo of the outward-broken pane goes up on the screen, and the jury studies it while he talks.",
          lesson:
            "Ask the witness what he saw, not what he concluded. Perception limits are the most believable impeachment there is.",
          effects: { caseStrength: 8, jury: 4 },
        },
      ],
    },
    {
      id: "gar-verdict",
      stage: "verdict",
      scene:
        "At 5:20 p.m. the jury sends a note asking to see the doorbell video again. The judge reads it aloud. Whitlock wants the replay without comment. Elias looks at the table. His mother is in the hall because she could not sit still.",
      question: "What do you ask the court to do with the replay?",
      choices: [
        {
          id: "gar-verdict-a",
          label: "Ask for a limiting instruction",
          detail: "Frames what the video proves",
          outcome:
            "The judge replays the clip and instructs the jury to consider only what it shows: a man at a window, no entry. The foreman writes something down. The jury goes back out with the timeline in hand.",
          lesson:
            "When a jury reviews evidence, tell them what it does and does not establish. A limiting instruction is a closing argument in miniature.",
          effects: { caseStrength: 8, jury: 4 },
          flag: "Limiting instruction on the video",
        },
        {
          id: "gar-verdict-b",
          label: "Object to the replay",
          detail: "Protective, looks evasive",
          outcome:
            "The judge overrules you and plays the clip twice. Ninety seconds of Elias at a boarded window feels much longer the second time. Two jurors stop watching and look at the defense table instead.",
          lesson:
            "Object only when the objection helps. Blocking a replay the jury asked for makes you look like you have something to hide.",
          effects: { caseStrength: -4, jury: -4 },
        },
        {
          id: "gar-verdict-c",
          label: "Agree, and ask the court to note no entry",
          detail: "Reasonable, needs a cooperative judge",
          outcome:
            "Whitlock refuses to stipulate, but the judge notes on the record that the video shows no entry. The jury hears the judge say it, which carries more weight than anything you could say in closing.",
          lesson:
            "A judge's neutral observation can be stronger than an advocate's argument. Ask for factual findings when the evidence supports them.",
          effects: { caseStrength: 4, ethics: 4 },
        },
      ],
    },
    // ANCHOR_GAR
  ],
};

// ANCHOR_PACKS

export const DUI_THEFT_PACKS: ScenarioPack[] = [
  DUI_PACK,
  EMPLOYEE_PACK,
  GARAGE_PACK,
];
