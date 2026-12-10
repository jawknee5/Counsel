import type { ChargeCategory, StageMeta, StateProfile } from "./types";

export interface LawCard {
  label: string;
  citation?: string;
  body: string;
  bullets?: string[];
}

/**
 * The law the student needs at this point in the case.
 * Each stage surfaces the state's own statutes and procedure, not a generic model.
 */
export function lawForStage(
  state: StateProfile,
  category: ChargeCategory,
  stageId: string,
): LawCard[] {
  const statutes = state.statutes[category] ?? [];
  const primary = statutes[0];
  const secondary = statutes[1];

  switch (stageId) {
    case "intake":
      return [
        ...(primary
          ? [
              {
                label: "Charge to defend",
                citation: primary.citation,
                body: primary.summary,
              },
            ]
          : []),
        {
          label: "Exposure",
          body: primary
            ? `${primary.title}. ${primary.penalty}`
            : "Sentencing exposure depends on the final charge and the client's record.",
        },
      ];
    case "assessment":
      return [
        ...(primary
          ? [
              {
                label: "Elements the state must prove",
                citation: primary.citation,
                body: primary.title,
                bullets: primary.elements,
              },
            ]
          : []),
        ...(secondary
          ? [
              {
                label: "Related count",
                citation: secondary.citation,
                body: secondary.title,
              },
            ]
          : []),
      ];
    case "arraignment":
      return [
        { label: "Arraignment", body: state.arraignment },
        { label: "Bail", body: state.bail },
      ];
    case "discovery":
      return [
        {
          label: "Discovery duty",
          citation: state.discovery.citation,
          body: state.discovery.summary,
        },
        { label: "Speedy trial", body: state.speedyTrial },
      ];
    case "investigation":
      return [
        ...(primary
          ? [
              {
                label: "Elements still in play",
                citation: primary.citation,
                body: primary.title,
                bullets: primary.elements,
              },
            ]
          : []),
        {
          label: "Conduct",
          citation: state.ethics.citation,
          body: state.ethics.summary,
        },
      ];
    case "plea":
      return [
        {
          label: "Penalty on the table",
          citation: primary?.citation,
          body: primary ? primary.penalty : "Ask the prosecutor for the sentencing range.",
        },
        {
          label: "Advice to the client",
          citation: state.ethics.citation,
          body: "Explain the offer, its collateral consequences, and the right to trial in terms the client can actually use. The decision belongs to the client.",
        },
      ];
    case "pretrial":
      return [
        { label: "Speedy trial", body: state.speedyTrial },
        { label: "Preliminary stage", body: state.preliminaryHearing },
      ];
    case "trial":
      return [
        ...(primary
          ? [
              {
                label: "Burden in this case",
                citation: primary.citation,
                body: "The state must prove each element beyond a reasonable doubt. Your job is to attack the weakest link, not every link.",
                bullets: primary.elements,
              },
            ]
          : []),
        {
          label: "Candor to the tribunal",
          citation: state.ethics.citation,
          body: state.ethics.summary,
        },
      ];
    case "verdict":
      return [
        {
          label: "If convicted",
          citation: primary?.citation,
          body: primary?.penalty ?? "Sentencing follows the conviction and the client's record.",
        },
        {
          label: "Record and advice",
          citation: state.ethics.citation,
          body: state.ethics.summary,
        },
      ];
    default:
      return [];
  }
}

export function stageMeta(stages: StageMeta[], id: string): StageMeta | undefined {
  return stages.find((stage) => stage.id === id);
}
