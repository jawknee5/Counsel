// Plain-language guide for people who represent themselves in court.
// General information only. Court rules differ by state and by judge.

export interface SelfHelpSection {
  id: string;
  title: string;
  intro: string;
  steps: string[];
}

export interface StateCourtLinks {
  id: string;
  name: string;
  abbr: string;
  selfHelpUrl: string;
  formsUrl: string;
}

/** Official court self-help and forms pages for the states in the simulation. */
export const STATE_COURT_LINKS: Record<string, StateCourtLinks> = {
  ca: {
    id: "ca",
    name: "California",
    abbr: "CA",
    selfHelpUrl: "https://selfhelp.courts.ca.gov/",
    formsUrl: "https://selfhelp.courts.ca.gov/find-forms",
  },
  ny: {
    id: "ny",
    name: "New York",
    abbr: "NY",
    selfHelpUrl: "https://nycourts.gov/help/courthelp",
    formsUrl: "https://nycourts.gov/statewide-forms",
  },
  tx: {
    id: "tx",
    name: "Texas",
    abbr: "TX",
    selfHelpUrl: "https://txcourts.gov/programs-services/self-help/self-represented-litigants",
    formsUrl: "https://txcourts.gov/forms/",
  },
  fl: {
    id: "fl",
    name: "Florida",
    abbr: "FL",
    selfHelpUrl: "https://help.flcourts.gov/",
    formsUrl: "https://flcourts.gov/forms",
  },
  il: {
    id: "il",
    name: "Illinois",
    abbr: "IL",
    selfHelpUrl: "https://illinoiscourts.gov/self-help",
    formsUrl: "https://illinoiscourts.gov/documents-and-forms/approved-forms/",
  },
  wa: {
    id: "wa",
    name: "Washington",
    abbr: "WA",
    selfHelpUrl: "https://courts.wa.gov/self-help",
    formsUrl: "https://courts.wa.gov/forms/",
  },
  nv: {
    id: "nv",
    name: "Nevada",
    abbr: "NV",
    selfHelpUrl: "https://selfhelp.nvcourts.gov/",
    formsUrl: "https://selfhelp.nvcourts.gov/forms",
  },
};

export const SELF_HELP_SECTIONS: SelfHelpSection[] = [
  {
    id: "start",
    title: "Start here",
    intro:
      "You can represent yourself. The court will treat you like any other party. You must follow the same rules, meet the same deadlines, and show the same respect.",
    steps: [
      "You have the right to hire a lawyer. You may also qualify for a public defender or free legal aid. Ask the clerk or the court's self-help center.",
      "A self-help center can explain forms and deadlines. It cannot give you legal advice or go to court for you.",
      "Write down the charge, the court, the case number, and the next date. Keep this paper with you at every court visit.",
      "Read the local court rules and the judge's standing order. They control how you file and what you must bring.",
      "Never guess a deadline. Call the clerk and ask. Write down the name of the person you spoke to.",
    ],
  },
  {
    id: "state",
    title: "Your state's court",
    intro:
      "Court rules and forms are local. Choose the state where your case is filed. The links open the official court website.",
    steps: [],
  },
  {
    id: "first",
    title: "Your first court date",
    intro:
      "Your first visit is for check-in and paperwork. Tell the court you represent yourself, and leave with the next date in writing.",
    steps: [
      "Arrive early. Find the courtroom and check in with the clerk or bailiff.",
      "Tell the judge and the clerk that you represent yourself. Ask for an explanation of each step.",
      "Ask the clerk for the forms you need and the date of your next hearing.",
      "Write down every date and the name of each person you speak to before you leave.",
    ],
  },
  {
    id: "case",
    title: "Check the charge",
    intro:
      "Before you argue anything, learn exactly what the state says you did and what it must prove.",
    steps: [
      "Get the charging document: the complaint, information, or indictment. It lists the charge and the facts.",
      "Find the elements of the charge. The state must prove every element beyond a reasonable doubt.",
      "Write your own timeline of events, in order, with dates and times. Mark what you saw and what you only heard.",
      "List the people who saw or know something. Get names, phone numbers, and addresses.",
      "Check what penalties are possible: jail, fines, license, immigration, and employment effects.",
    ],
  },
  {
    id: "plea-hearing",
    title: "Enter your plea",
    intro:
      "At this hearing, the judge reads the charge and asks how you plead. The judge also sets bail and conditions.",
    steps: [
      "You may plead not guilty, guilty, or no contest. If you are not ready, ask the judge for time.",
      "A not guilty plea keeps your options open and gives you time to read the evidence.",
      "Ask the judge to explain any condition you do not understand, such as no contact or a curfew.",
      "Ask for the police report and the video, or ask how to request them.",
      "Write down every date the judge gives you before you leave the room.",
    ],
  },
  {
    id: "evidence",
    title: "Get the evidence",
    intro:
      "The state has the police file. You are entitled to see the evidence against you. Ask in writing and keep proof that you sent the request.",
    steps: [
      "Send a short written request to the prosecutor. Ask for reports, videos, recordings, photos, and lab results.",
      "Keep a copy of the request and proof of the date you sent it.",
      "Gather your own evidence: photos, texts, receipts, medical records, and work records.",
      "Ask witnesses to write down what they saw while they still remember it.",
      "Do not delete messages or posts. Save them. Deleting evidence can hurt your case.",
    ],
  },
  {
    id: "motions",
    title: "Gather proof and file motions",
    intro:
      "A motion is a written request to the judge. You can ask the judge to keep evidence out, drop a charge, or move a hearing to a later date.",
    steps: [
      "Ask the clerk which form to use. Many courts post forms online.",
      "File before the deadline in the rules or the judge's order. Late filings are often denied.",
      "Give a copy to the prosecutor the same day. Keep proof that you did.",
      "Keep the original, one copy for the judge, and one copy for the prosecutor.",
      "Ask the clerk how to make a witness come to court if they will not come on their own.",
    ],
  },
  {
    id: "plea",
    title: "Answer the plea offer",
    intro:
      "The prosecutor may offer a deal. You can say yes, no, or ask for time to think. A plea is final, so understand it fully.",
    steps: [
      "Ask what evidence the state has and what it must prove at trial.",
      "Ask what the plea does to your record, your license, your job, and your immigration status.",
      "The judge must approve the deal. Ask what happens if the judge says no.",
      "Get the offer and its conditions in writing before you sign anything.",
      "You may ask for a short delay to talk to a lawyer or a legal aid office.",
    ],
  },
  {
    id: "pretrial",
    title: "Get ready for trial",
    intro:
      "Before trial, tell the court what evidence and witnesses you will use. Bring copies for everyone.",
    steps: [
      "File your witness list and exhibit list before the deadline.",
      "Bring extra copies of every exhibit for the judge, the prosecutor, and the witness.",
      "Write your questions in advance, one fact per question.",
      "Prepare a short opening statement that tells the judge or jury what the evidence will show.",
      "Ask the court early for an interpreter or a disability accommodation. It is free.",
    ],
  },
  {
    id: "trial",
    title: "Tell your side",
    intro:
      "At trial, the state presents its case first. You can question its witnesses, present your own evidence, and make a closing argument.",
    steps: [
      "Ask one fact per question. Do not argue with the witness.",
      "Say \"Objection\" only when you know the rule. The judge decides the law; the jury decides the facts.",
      "Present your own evidence and witnesses after the state finishes.",
      "Make a short closing argument about the facts and the gaps in the state's proof.",
      "Ask for a short recess when you need to check your notes.",
    ],
  },
  {
    id: "after",
    title: "Hear the verdict",
    intro:
      "The judge or jury gives the verdict. If you are convicted or you plead guilty, the judge sets a sentence. You can still speak.",
    steps: [
      "Bring proof of work, treatment, family duties, and any progress since the arrest.",
      "Ask about fines, fees, programs, and how to pay or complete them.",
      "Ask the judge to explain the appeal deadline and how to file an appeal.",
      "Get a copy of the judgment and sentence. Keep it with your case papers.",
      "Follow every condition. A violation can add a new charge.",
    ],
  },
  {
    id: "courtroom",
    title: "In the courtroom",
    intro:
      "Judges care about preparation and courtesy. These habits help you and your case.",
    steps: [
      "Arrive 30 minutes early. Turn off your phone.",
      "Dress neatly. Stand when the judge enters and when you speak.",
      "Call the judge \"Your Honor.\" Call the other side \"the state\" or \"the prosecutor.\"",
      "Bring a folder with your papers, a pen, and a notepad.",
      "Do not argue with the judge or the other side. Make your point once, calmly.",
    ],
  },
  {
    id: "help",
    title: "When to get help",
    intro:
      "You do not have to do this alone. Free and low-cost help exists. Ask early, before a deadline passes.",
    steps: [
      "Ask the court clerk about the public defender and the self-help center.",
      "Call your local legal aid office. Many help with criminal record, housing, and family issues.",
      "Check for a law school clinic in your area. Students work under a supervising lawyer.",
      "Call your state or local bar association for a lawyer referral service.",
      "If you hire a lawyer later, give them every paper and every date as soon as possible.",
    ],
  },
  {
    id: "checklist",
    title: "Your checklist",
    intro:
      "Gather these papers before your next court date. Keep one folder for the court and one for the prosecutor.",
    steps: [],
  },
];

export interface SelfHelpCheckItem {
  id: string;
  label: string;
}

export const SELF_HELP_CHECKLIST: SelfHelpCheckItem[] = [
  { id: "charging", label: "Charging document (complaint, information, or indictment)" },
  { id: "case-number", label: "Case number, court name, and courtroom" },
  { id: "dates", label: "Next court date and a list of every deadline" },
  { id: "report", label: "Police report" },
  { id: "video", label: "Body camera or other video" },
  { id: "witnesses", label: "Witness names and phone numbers" },
  { id: "evidence", label: "Photos, texts, receipts, and records" },
  { id: "discovery", label: "Copy of your written discovery request" },
  { id: "timeline", label: "Your written timeline of events" },
  { id: "exhibits", label: "Exhibit list with copies" },
  { id: "service", label: "Proof that you served the prosecutor" },
  { id: "notebook", label: "Trial notebook with your questions and notes" },
];
