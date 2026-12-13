import type { LocationId } from "./buildings";

export interface StoryState {
  discoveryReached: boolean;
  investigationReached: boolean;
  discoveries: number;
  discoveryIds?: string[];
  hasSourceMaterial: boolean;
}

export type InvestigationBranch = "timeline" | "identity" | "procedure";

export interface BranchLead {
  id: InvestigationBranch;
  title: string;
  text: string;
  artifact: string;
}

export function investigationBranches(state: StoryState): BranchLead[] {
  const ids = new Set(state.discoveryIds ?? []);
  const branches: BranchLead[] = [];
  if (ids.has("market-receipt") || ids.has("diner-timeline")) {
    branches.push({ id: "timeline", title: "Reconstruct the timeline", text: "Compare timestamps from the receipt, register, and report. Record what each source can and cannot establish.", artifact: "Timeline comparison sheet" });
  }
  if (ids.has("booking-log") || ids.has("market-video") || ids.has("motel-log")) {
    branches.push({ id: "identity", title: "Verify identity and observation", text: "Compare the recording or business record with firsthand witness descriptions. Note visibility limits and preserve the original files.", artifact: "Identity and observation chart" });
  }
  if (ids.has("bodycam-request") || ids.has("warrant-mixup")) {
    branches.push({ id: "procedure", title: "Check procedure and preservation", text: "Document the exact request, recipient, date, response, and controlling rule. Verify any rights claim against official sources.", artifact: "Request and procedure log" });
  }
  if (branches.length === 0 && state.investigationReached) {
    branches.push({ id: "timeline", title: "Build a source-verified timeline", text: "Select one uploaded fact and list the original source that could confirm or contradict it.", artifact: "Timeline comparison sheet" });
  }
  return branches;
}

export function isStoryLocationUnlocked(location: LocationId, state: StoryState): boolean {
  if (location === "police") return state.discoveryReached || state.discoveries > 0;
  if (location === "motel") return state.investigationReached || state.discoveries >= 2;
  return true;
}

export function caseThreadText(state: StoryState): string {
  if (!state.hasSourceMaterial) {
    return "The file is quiet. Find records that can establish a timeline before deciding what happened.";
  }
  if (!state.discoveryReached) {
    return "A detail in the uploaded material does not settle the whole story. Build a source list, then request the records that can confirm or contradict it.";
  }
  if (!state.investigationReached) {
    return "The discovery trail is open. Compare each account with its original source; a discrepancy is a lead to verify, not proof of misconduct by itself.";
  }
  return "The case file is taking shape. Preserve originals, label what each proves and does not prove, and carry only source-backed claims into court.";
}
