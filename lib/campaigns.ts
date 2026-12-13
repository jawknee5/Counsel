import type { Choice, ScenarioPack, StateProfile } from "./types";
import { CATEGORY_META } from "./types";
import { getState } from "./states";
import { buildCustomPack, type ExtractedFile } from "./custom";

export type CampaignId = "fernley" | "garcia-perla";
type CampaignStage = "intake" | "assessment" | "arraignment" | "discovery" | "investigation" | "plea" | "pretrial" | "trial" | "verdict";

interface CampaignFact { stage: CampaignStage; title: string; fact: string; question: string; lesson: string; next: string; }
export interface CampaignSource {
  id: CampaignId; title: string; subtitle: string; introduction: string; clientName: string;
  matterType: string; category: "assault" | "drug"; stateId: string; notes: string;
  sources: Array<{ name: string; text: string }>;
  facts: CampaignFact[];
}

const FERNLEY: CampaignSource = {
  id: "fernley",
  title: "The Fernley File",
  subtitle: "A Nevada misdemeanor case · redacted discovery · disputed communications",
  introduction: "Fernley, Nevada. A misdemeanor domestic-violence complaint is set against a redacted incident file and a defense-reported missing body-worn-camera production. The player must separate the complainant, Mallory Leon Simon, from her brother, Marshal Simon, and distinguish each side's assertions from authenticated evidence.",
  clientName: "Johnathan Raias Rodriquez",
  matterType: "Nevada misdemeanor domestic-violence allegation · discovery and witness credibility",
  category: "assault",
  stateId: "nv",
  notes: "Campaign brief: verify the filed complaint and exact charge; compare the redacted incident report and probable-cause sheet; confirm the written body-camera request and counsel response; authenticate the defense exhibit packet's attributed communications; verify the exact protective-order terms and service. Mallory Leon Simon is the complainant; Marshal Simon is her brother. Do not treat any advocacy assertion as a court finding.",
  sources: [
    { name: "Fernley Ironlad defense.txt", text: "Defense position: the defendant says a written request sought complete discovery including body-worn-camera footage; counsel reportedly replied that footage exists but was too large to email. Defense materials describe a December 17, 2025 email attributed to Mallory Leon Simon and later alleged contact/protective-order issues. These are defense assertions to authenticate, not findings." },
    { name: "DefenseExhibitsABC25CR4303F.pdf", text: "Defense-exhibit summary attributes Exhibit A to a December 17, 2025 email from Mallory Leon Simon; Exhibit B to a March 10, 2026 communication and screenshot sent to investigator Josh Barnes; and Exhibit C to a May 1, 2026 email. Verify authorship, full headers, context, admissibility, and applicable order terms." },
    { name: "Police Report case#_25LY04046 Report_Redacted.pdf", text: "A redacted Lyon County Sheriff's Office report identified as 25LY04046 is in the folder. Text extraction exposed only Bates marker LYDA00005; obtain and review the actual report and available recordings before asserting its contents." },
    { name: "AMENDED CRIMINAL COMPLAINT MISD FJC RODRIGUEZ_Redacted.pdf", text: "A redacted amended misdemeanor complaint is in the folder. The defense notes a possible surname-spelling discrepancy; verify the filed original and case caption with the court." },
    { name: "00008 - 00009 PC Sheet_Redacted.pdf", text: "A redacted probable-cause sheet is listed in the defense packet. Its contents were not text-readable; do not infer what it says." },
    { name: "Discovery photos.pdf", text: "Discovery photographs are listed. Their date, source, metadata, completeness, and evidentiary meaning must be independently established." },
  ],
  facts: [
    { stage: "intake", title: "The redacted file", fact: "A redacted complaint and incident file are present; the source folder does not expose the complete readable incident narrative.", question: "What must be verified before treating either party's account as established?", lesson: "Record the exact filed charge and identify which pages are missing or redacted. Redaction alone does not establish misconduct or innocence.", next: "Create a source index: filed complaint, report, probable-cause sheet, photos, emails, and video request." },
    { stage: "assessment", title: "Two people, two identities", fact: "The supplied instructions identify Mallory Leon Simon as complainant and Marshal Simon as her brother.", question: "How will you keep names, relationships, and alleged actions distinct in the record?", lesson: "Use a party-and-witness chart. Never merge people because surnames match; verify spelling against filed records.", next: "Prepare separate identity lines for defendant, complainant, brother, and each officer; leave unknown details marked unknown." },
    { stage: "arraignment", title: "The charge on the record", fact: "The folder describes a Nevada misdemeanor case and cites NRS 200.485 and NRS 33.018 in defense material; the filed charging language must be checked directly.", question: "What exact count, plea options, release conditions, and dates need confirmation?", lesson: "Ask the court to state the charge and conditions. Verify current statutes and deadlines from official Nevada sources; do not rely on a memo's paraphrase.", next: "Make a hearing checklist and request clarification of any term you cannot comply with." },
    { stage: "discovery", title: "The missing recording", fact: "Defense material reports that counsel acknowledged body-worn-camera footage existed but did not send it because the file was too large for email.", question: "What written request, response, preservation status, and court remedy can you document?", lesson: "Preserve the original correspondence and request a secure transfer or inspection. Confirm the actual recording exists, its scope, retention, and any court order before arguing prejudice.", next: "Create a discovery log with item, request date, response, delivery method, and what remains outstanding." },
    { stage: "investigation", title: "The December message", fact: "Defense Exhibit A is described as an email attributed to Mallory Leon Simon dated December 17, 2025; authenticate the original message and context.", question: "Which exact words are relevant to bias or timeline, and what context must be preserved?", lesson: "Authenticate full headers and the complete conversation. A selected quote is not proof of motive by itself; test it fairly against testimony and other records.", next: "Prepare a source-cited impeachment worksheet with exact quotation, author verification, context, and admissibility questions." },
    { stage: "plea", title: "The choice under pressure", fact: "The campaign file describes disputed discovery and communications; it does not include a verified written plea offer.", question: "What terms, consequences, missing discovery, and alternatives must be known before deciding?", lesson: "Do not invent an offer. Obtain actual written terms, verify collateral consequences with qualified counsel, and allow the client time to decide.", next: "Compare any real offer with source-supported proof, unresolved discovery, and the client's stated priorities." },
    { stage: "pretrial", title: "The exhibit table", fact: "The folder includes a defense exhibit packet and redacted state materials; authenticity and admissibility remain to be decided.", question: "Which exhibit supports each claim, and which claim still lacks foundation?", lesson: "Build an exhibit list with source, custodian, date, purpose, objection risk, and a page/image reference. Do not present an allegation as a finding.", next: "Organize an element chart, discovery log, witness list, exhibit index, and concise requested relief." },
    { stage: "trial", title: "One question at a time", fact: "The central trial task is to test testimony against admitted records, including any recording actually produced.", question: "What single, leading question tests the current witness against a specific page or timestamp?", lesson: "Establish one fact per question, lay foundation for exhibits, avoid argumentative accusations, and stop when the point is clear.", next: "Use a record reference for every factual assertion; ask for a sidebar or ruling respectfully when needed." },
    { stage: "verdict", title: "The record remains", fact: "A verdict or ruling must be read from the court's actual order; this campaign does not predetermine an outcome.", question: "What did the court decide, what remains unresolved, and what date or order must be obtained?", lesson: "Request the written judgment and confirm appeal/review deadlines from official sources or counsel. Preserve the record regardless of outcome.", next: "Update the final case file with the ruling, written order, deadlines to verify, and lessons learned." },
  ],
};

const GARCIA_PERLA: CampaignSource = {
  id: "garcia-perla",
  title: "The Creekside Property Trail",
  subtitle: "Santa Clara County · campsite contact · disputed search · missing property accounting",
  introduction: "Near Gilroy Hot Springs Road, an initial campsite trespass warning becomes a later criminal investigation after officers report finding property and suspected contraband in a waterway. The story follows the contested timeline, consent/search sequence, knowledge and control, and an incomplete property trail.",
  clientName: "Johnathan Raias Rodriquez",
  matterType: "California campsite search and property-chain case",
  category: "drug",
  stateId: "ca",
  notes: "Build a neutral timeline from the initial trespass warning to the later waterway recovery and booking. Compare the police report, defendant declaration, complaint, and defense motions. Test detention/free-to-leave, consent, transport, item location, knowledge/control, recovery, inventory, and chain of custody. Treat the police account and defense account as disputed; verify current California law and actual court orders.",
  sources: [
    { name: "Chronological timeline of events.pdf", text: "Timeline says communications received a trespass report at 10:45 AM June 6, 2026 near Gilroy Hot Springs Road and Canada Road. It describes deputies contacting Johnathan Rodriquez around 3–4 PM, locating a campsite and cut fence, and advising him to leave by 8 AM June 7. It describes later property discovery in a waterway; compare exact times against original reports." },
    { name: "police report.pdf", text: "Incident report 26-158-0081 names deputies Benjamin Bunal, Ignacio Gamboa, Alexander Martin, and Lee. The police synopsis alleges a consent search and possession of suspected methamphetamine, a firearm, and paraphernalia, and records body-worn-camera use. These are allegations; compare individual narratives, video, and recovery records." },
    { name: "Declaration of Defendant.pdf", text: "The defendant's declaration alleges selective property seizure, no complete receipt, unlogged contents left in a returned book safe, and undocumented electronics handling at a transfer station. Attribute these claims to the declarant and compare with original inventory and video." },
    { name: "complaint.pdf", text: "The complaint lists counts including HS 11370.1(a), PC 33600, PC 23920, PC 25850(a), and Fish and Game Code 5652(a), associated with June 7, 2026. Verify the filed charging document and current statutes; a complaint is not proof." },
    { name: "MASTER FILE Attorney handoff package & case file.pdf", text: "Defense handoff describes disputed accounts of whether the defendant was free to leave, how consent was obtained, transport to a transfer station, later waterway recovery, knowledge/control, and incomplete property accounting. It proposes legal motions; verify each factual basis and current law independently." },
    { name: "Motions to compel Discovery.pdf", text: "Defense motion outline requests property logs, dispatch records, transfer-station landline logs, complete body-camera footage, and an accounting of property seized, returned, or left unlogged. Track what was requested, produced, withheld, or ruled on." },
    { name: "Informal discovery demand Evidence preservation.pdf", text: "Defense preservation notice seeks itemized property accounting, electronic query/landline records, and unedited body-camera footage. Verify service, response, retention, and court rulings before representing the items as missing or withheld." },
  ],
  facts: [
    { stage: "intake", title: "The campsite warning", fact: "The defense timeline says deputies first advised Johnathan Rodriquez to leave the property by 8:00 AM the following morning.", question: "What did each person understand about whether the encounter was over and whether he could leave?", lesson: "Separate the initial trespass warning from later events. Build a timeline using dispatch logs, video, and each officer's own account.", next: "Start a timeline with source, author, timestamp, exact words, and disputed/verified status." },
    { stage: "assessment", title: "The creekside recovery", fact: "The defense chronology describes property later recovered from a waterway; the police report alleges a consent search and possession.", question: "Where was each item found, when, by whom, and what evidence links it to the defendant?", lesson: "Location and possession are distinct. Test knowledge, control, accessibility, recovery time, and who handled each item.", next: "Build an item-by-item matrix linking allegation, recovery location, custodian, report, photo/video, and chain-of-custody record." },
    { stage: "arraignment", title: "Counts and consequences", fact: "The complaint lists several California code sections, but the filed counts and current text must be verified.", question: "What exact counts, elements, release terms, and hearing dates did the court record?", lesson: "Confirm the filed complaint and current statutes using official California sources. Ask the clerk about process; seek qualified counsel for legal advice.", next: "Make a count-by-count element chart from the filed complaint and official code." },
    { stage: "discovery", title: "The consent sequence", fact: "The police report and defense handoff describe different positions about contact, consent, transport, and search.", question: "What do each officer's body-camera recording and contemporaneous notes show, in sequence?", lesson: "Compare exact language and timing. Do not call consent voluntary or coerced until the full context is reviewed and the law is checked.", next: "Request complete body-camera, dispatch audio, field notes, and any consent forms; log production status." },
    { stage: "investigation", title: "Where did the property go?", fact: "The defendant declaration alleges an incomplete property receipt and unlogged items in a returned container.", question: "Which inventory, transfer, serial-number query, and evidence-custody records account for each item?", lesson: "Attribute this account to the declaration. Reconcile it against original inventories, receipts, video, and property-room logs before alleging a gap.", next: "Create a property ledger: item, claimed owner, found location, seizure, handler, transfer, receipt, and present status." },
    { stage: "plea", title: "A decision with incomplete records", fact: "Defense materials request additional logs and footage; the available files do not establish the response or any final ruling.", question: "What discovery is still outstanding, and what actual written offer—if any—has been made?", lesson: "Do not invent plea terms. Compare a real written offer to verified evidence and unresolved discovery with advice from qualified counsel.", next: "Record actual offer terms, expiration, missing items, and questions to discuss before deciding." },
    { stage: "pretrial", title: "The chain-of-custody board", fact: "Police and defense materials provide competing descriptions of item recovery and logging.", question: "Can every physical item be traced from recovery through testing, storage, transfer, and court?", lesson: "A discrepancy is a question to investigate, not automatic proof of tampering. Identify the record and witness needed for each link.", next: "Finalize a chain-of-custody chart, motion issues with verified factual support, and exhibit objections to confirm." },
    { stage: "trial", title: "Reconstruct the sequence", fact: "The trial issues include the initial warning, later contact/search, reported recovery, and possession allegations.", question: "Which source supports this witness's account of timing, consent, location, or item handling?", lesson: "Use short, neutral questions. Separate what the witness saw from what they infer, and lay foundation before offering a document or image.", next: "Organize cross topics by timeline, consent, recovery location, knowledge/control, and item custody." },
    { stage: "verdict", title: "What the court actually decided", fact: "The uploaded materials do not establish a final verdict or ruling; the campaign leaves the outcome open.", question: "Which counts and motions did the court decide, and what written orders or review dates must be confirmed?", lesson: "Obtain the judgment and orders. Verify any post-trial deadlines from official rules or counsel; preserve the record regardless of result.", next: "Close with the court's actual decision, orders to obtain, deadlines to verify, and source-backed lessons." },
  ],
};

export const CAMPAIGNS = [FERNLEY, GARCIA_PERLA] as const;
export function getCampaign(id: CampaignId): CampaignSource { const campaign = CAMPAIGNS.find((item) => item.id === id); if (!campaign) throw new Error(`Unknown campaign: ${id}`); return campaign; }

function choice(id: string, label: string, detail: string, outcome: string, lesson: string): Choice { return { id, label, detail, outcome, lesson, effects: { caseStrength: 2, ethics: 1 } }; }

export function buildCampaignPack(id: CampaignId): ScenarioPack {
  const campaign = getCampaign(id);
  const state = getState(campaign.stateId);
  const files: ExtractedFile[] = campaign.sources.map((source) => ({ name: source.name, type: "text/plain", kind: "document", size: source.text.length, text: source.text }));
  const pack = buildCustomPack({ files, category: campaign.category, matterType: campaign.matterType, clientName: campaign.clientName, notes: campaign.notes, state, campaignId: campaign.id });
  const beats = campaign.facts.map((item, index) => ({
    id: `campaign-${campaign.id}-${item.stage}`,
    stage: item.stage,
    scene: `${campaign.title}: ${item.fact}`,
    question: item.question,
    choices: [
      choice(`campaign-${id}-${item.stage}-source`, "Build the source trail", "Document, authenticate, and compare", `${item.next} You note the source, what it establishes, and what it does not establish.`, item.lesson),
      choice(`campaign-${id}-${item.stage}-verify`, "Check the competing account", "Keep claims attributed and test both sides", `${item.fact} You identify who asserts it, what evidence would corroborate it, and what remains disputed.`, "A defense investigation tests favorable and unfavorable evidence; it does not assume either side is correct."),
      choice(`campaign-${id}-${item.stage}-process`, "Confirm the lawful next step", "Check current court procedure", `You list the exact document or official rule to verify before taking the next step: ${item.next}`, "Verify filing, discovery, and trial requirements with current court rules and qualified legal help where available."),
    ],
  }));
  return {
    ...pack,
    id: `campaign-${campaign.id}`,
    campaignId: campaign.id,
    title: campaign.id === "fernley" ? "State of Nevada v. Rodriquez · The Fernley File" : "People v. Rodriquez · The Creekside Property Trail",
    tagline: campaign.subtitle,
    matterType: campaign.matterType,
    category: campaign.category,
    client: { ...pack.client, name: campaign.clientName },
    sourceMaterial: `${campaign.introduction}\n\nSTAGE FACTS\n${campaign.facts.map((item) => `[${item.stage}] ${item.title}\n${item.fact}\nQuestion: ${item.question}\nNext: ${item.next}`).join("\n\n")}\n\nSOURCE-DERIVED NOTES\n${campaign.sources.map((source) => `--- ${source.name} ---\n${source.text}`).join("\n\n")}`,
    facts: campaign.facts.map((item) => item.fact),
    arrestSummary: campaign.introduction,
    beats,
    defenseTheory: campaign.notes,
  };
}
