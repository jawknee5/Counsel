// State law packs for the simulation.
//
// STUDY AID ONLY. These summaries are simplified for teaching. They are not
// legal advice. Verify every citation against the official code before you
// rely on it. Sentencing ranges change; penalties below are typical ranges.

import type { StateProfile } from "./types";

export const STATES: StateProfile[] = [
  {
    id: "ca",
    name: "California",
    abbr: "CA",
    trialCourt: "Superior Court",
    limitedCourt: "Superior Court, limited jurisdiction",
    prosecutor: "District Attorney",
    arraignment:
      "An in-custody defendant must be arraigned without unnecessary delay, and in any event within 48 hours of arrest, not counting Saturdays, Sundays, and holidays (Pen. Code § 825). The complaint is read, counsel is appointed or confirmed, and a plea is entered.",
    bail:
      "Bail is set under Pen. Code § 1275, usually from the county bail schedule. Before setting bail the defendant cannot afford, the court must consider ability to pay and alternatives to detention (In re Humphrey (2021) 11 Cal.5th 135). Risk-based detention remains available in some cases.",
    preliminaryHearing:
      "In felony cases a preliminary hearing must be held within 10 court days of the plea or the setting of the hearing, unless the defendant waives time (Pen. Code § 859b). The prosecution must show probable cause; the defense may cross-examine and call witnesses.",
    discovery: {
      citation: "Cal. Pen. Code § 1054.1",
      summary:
        "The prosecution must disclose witness statements, the defendant's statements, reports, and evidence favorable to the defense. Defense disclosures are governed by § 1054.3. Local practice often adds informal discovery beyond the statute.",
    },
    speedyTrial:
      "Felonies must be brought to trial within 60 days of arraignment, and misdemeanors within 30 days, unless the defendant waives time (Pen. Code § 1382).",
    ethics: {
      citation: "Cal. Rules of Prof. Conduct, rule 3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must correct a false statement of material fact or law previously made to the tribunal.",
    },
    statutes: {
      dui: [
        {
          citation: "Cal. Veh. Code § 23152",
          title: "Driving under the influence",
          summary:
            "It is unlawful to drive while under the influence of alcohol or drugs, or with a blood-alcohol content of 0.08% or more. The prosecution may prove impairment by driving, field tests, or chemical test results, and the two theories are often charged together.",
          elements: [
            "The defendant drove a vehicle",
            "The defendant was under the influence, or had a BAC of 0.08% or more",
            "The driving occurred on a highway or other public area",
          ],
          penalty:
            "First offense: misdemeanor, 96 hours to 6 months in county jail, fine of $390 to $1,000, license suspension, and a DUI program. Priors and injuries raise the charge.",
        },
        {
          citation: "Cal. Veh. Code § 13353",
          title: "Refusal to submit to chemical testing",
          summary:
            "A driver arrested for DUI is deemed to have consented to a blood or breath test. A refusal does not create a new crime, but it triggers an administrative suspension, and the refusal can be used against the driver at trial.",
          elements: [
            "Lawful arrest for DUI",
            "A request for a chemical test",
            "A refusal, express or by conduct",
          ],
          penalty:
            "Administrative license suspension of 1 year for a first refusal, 2 years with a prior DUI within 10 years, and longer with more priors.",
        },
      ],
      theft: [
        {
          citation: "Cal. Penal Code § 459",
          title: "Burglary",
          summary:
            "Burglary is entering a structure or vehicle with intent to commit theft or a felony, or remaining inside after that intent forms. First-degree burglary covers an inhabited dwelling at night or entry by a person who is armed. Second-degree burglary covers everything else.",
          elements: [
            "Entry into a building, room, or vehicle",
            "Entry was not consented to, or the defendant remained unlawfully",
            "Intent to commit theft or a felony at the time of entry",
            "For first degree: an inhabited dwelling, and night entry or arming",
          ],
          penalty:
            "First degree: felony, 2, 4, or 6 years. Second degree: wobbler, up to 1 year in county jail or 16 months, 2, or 3 years in state prison.",
        },
        {
          citation: "Cal. Penal Code § 484",
          title: "Theft",
          summary:
            "Theft is the unlawful taking of another person's property with intent to permanently deprive the owner. Since Proposition 47, theft of $950 or less is petty theft and theft above $950 is grand theft (Pen. Code §§ 486-490.2).",
          elements: [
            "The property belonged to another",
            "The defendant took or obtained the property",
            "The taking was without consent or by fraud",
            "Intent to permanently deprive",
          ],
          penalty:
            "Petty theft: misdemeanor, up to 6 months and $1,000. Grand theft: wobbler, up to 1 year in county jail or 16 months, 2, or 3 years.",
        },
      ],
      drug: [
        {
          citation: "Cal. Health & Safety Code § 11350",
          title: "Possession of a controlled substance",
          summary:
            "Simple possession requires knowledge of the substance, control, and a usable amount. Since Proposition 47 most simple possession counts are misdemeanors, but certain prior convictions can make the offense a felony.",
          elements: [
            "The defendant possessed a controlled substance",
            "The defendant knew of the substance's presence",
            "The substance was in a usable amount",
            "Possession was intentional",
          ],
          penalty:
            "Misdemeanor: up to 1 year in county jail. Felony exposure with qualifying priors or registration requirements.",
        },
        {
          citation: "Cal. Health & Safety Code § 11351",
          title: "Possession for sale of a controlled substance",
          summary:
            "Possession for sale adds an intent element. Prosecutors often prove intent through quantities, packaging, scales, cash, and expert testimony rather than a direct sale.",
          elements: [
            "Possession of a controlled substance",
            "A usable quantity, often large",
            "Circumstances showing intent to sell",
          ],
          penalty: "Felony: 2, 3, or 4 years.",
        },
      ],
      assault: [
        {
          citation: "Cal. Penal Code § 240",
          title: "Assault",
          summary:
            "Assault is an unlawful attempt, with present ability, to commit a violent injury. No contact and no injury are required. The threat must be immediate, so words alone rarely suffice.",
          elements: [
            "An act that would probably result in a violent injury",
            "Present ability to carry out the act",
            "Unlawful intent to commit the act",
          ],
          penalty: "Misdemeanor: up to 6 months and $1,000.",
        },
        {
          citation: "Cal. Penal Code § 242",
          title: "Battery",
          summary:
            "Battery is any willful and unlawful use of force or violence on another person. It can be a light touch if it is unlawful. Serious injury or a deadly weapon moves the case to more serious counts.",
          elements: [
            "Willful use of force or violence",
            "Against another person",
            "Without consent or lawful justification",
          ],
          penalty:
            "Misdemeanor: up to 6 months and $2,000. Injury or a weapon can elevate the charge under Pen. Code §§ 243, 245.",
        },
      ],
    },
    codeSource: {
      label: "California Legislative Information",
      url: "https://leginfo.legislature.ca.gov",
    },
  },
  {
    id: "ny",
    name: "New York",
    abbr: "NY",
    trialCourt:
      "County Court or Supreme Court for felonies; Criminal Court or Justice Court for misdemeanors",
    limitedCourt: "Criminal Court",
    prosecutor: "District Attorney",
    arraignment:
      "Arraignment must occur without unreasonable delay. An in-custody defendant must be released if the felony complaint is not ready for action within 144 hours (CPL § 180.80); misdemeanor complaints have a similar limit under CPL § 170.70. The accusatory instrument is read, counsel is assigned, and a plea is entered.",
    bail:
      "Release and bail are set under CPL §§ 510.10 and 530.20. The statute requires the least restrictive condition that reasonably assures the defendant's return to court and protects the public. Supervised release, non-monetary conditions, and bail are all options.",
    preliminaryHearing:
      "If the prosecution proceeds by felony complaint, a preliminary hearing must be held under CPL §§ 180.10-180.90. If the hearing is not held within the statutory time, the defendant must be released. In practice many felonies go straight to the grand jury.",
    discovery: {
      citation: "N.Y. Crim. Proc. Law § 245.20",
      summary:
        "Article 245 requires automatic discovery. The prosecution must disclose all material and information in its possession relevant to the case, including witness statements, grand jury testimony, and impeachment material, without a defense demand. Most disclosure is due within 20 days of arraignment.",
    },
    speedyTrial:
      "The prosecution must be ready for trial within six months of the commencement of the criminal action (CPL § 30.30). Certain periods, such as defense requests and adjournments, are excluded from the six months.",
    ethics: {
      citation: "N.Y. Rules of Prof. Conduct, rule 3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must correct a false statement of material fact or law previously made to the tribunal.",
    },
    statutes: {
      dui: [
        {
          citation: "N.Y. Veh. & Traf. Law § 1192",
          title: "Driving while intoxicated or impaired",
          summary:
            "The statute covers driving while impaired by alcohol or drugs and driving with a BAC of 0.08% or more. Higher subdivisions cover aggravated BAC of 0.18% or more and driving while ability is impaired by a combination of drugs and alcohol.",
          elements: [
            "Operation of a motor vehicle",
            "On a public highway or place",
            "While intoxicated, impaired, or with a BAC of 0.08% or more",
          ],
          penalty:
            "First offense: misdemeanor, up to 1 year in county jail and $500 to $1,000 in fines, with license revocation for at least 6 months.",
        },
        {
          citation: "N.Y. Veh. & Traf. Law § 1194",
          title: "Chemical test and refusal",
          summary:
            "A driver arrested for a DUI offense is deemed to have consented to a chemical test. Refusal leads to a hearing and revocation, and the refusal may be used as evidence in the criminal case.",
          elements: [
            "Arrest for a DUI offense",
            "A lawful request for a chemical test",
            "Refusal of the test",
          ],
          penalty:
            "Revocation of the driver's license for at least 1 year after a first refusal, with longer revocations for priors, plus civil penalties.",
        },
      ],
      theft: [
        {
          citation: "N.Y. Penal Law § 155.25",
          title: "Petit larceny",
          summary:
            "Larceny is the wrongful taking of property from its owner with intent to deprive. Petit larceny covers property worth $1,000 or less. Above $1,000 the charge becomes grand larceny in the fourth degree (Penal Law § 155.30).",
          elements: [
            "Taking or withholding property",
            "The property belonged to another",
            "Intent to deprive the owner permanently",
            "Value of $1,000 or less",
          ],
          penalty:
            "Class A misdemeanor: up to 1 year in jail. Grand larceny in the fourth degree is a class E felony with up to 4 years.",
        },
        {
          citation: "N.Y. Penal Law § 140.25",
          title: "Burglary in the second degree",
          summary:
            "A person commits burglary by knowingly entering or remaining unlawfully in a building with intent to commit a crime inside. Second-degree burglary applies when the building is a dwelling.",
          elements: [
            "Knowingly entering or remaining unlawfully",
            "In a building",
            "That is a dwelling",
            "With intent to commit a crime inside",
          ],
          penalty: "Class C felony: 3.5 to 15 years.",
        },
      ],
      drug: [
        {
          citation: "N.Y. Penal Law § 220.03",
          title: "Criminal possession of a controlled substance in the seventh degree",
          summary:
            "The lowest-level possession offense covers knowing and unlawful possession of a controlled substance. It is often charged after stops, searches, or overdoses, and diversion is a common outcome for first-time defendants.",
          elements: [
            "Possession of a controlled substance",
            "Knowing possession",
            "Unlawful possession",
          ],
          penalty: "Class A misdemeanor: up to 1 year in jail.",
        },
        {
          citation: "N.Y. Penal Law § 220.16",
          title: "Criminal possession of a controlled substance in the third degree",
          summary:
            "This offense covers possession with intent to sell, and possession of substantial quantities. Intent is usually proved by packaging, cash, scales, and the circumstances of the arrest.",
          elements: [
            "Possession of a controlled substance",
            "Intent to sell, or a quantity that presumes sale",
          ],
          penalty:
            "Class B felony: up to 25 years, with a minimum term set by the sentencing statutes.",
        },
      ],
      assault: [
        {
          citation: "N.Y. Penal Law § 120.00",
          title: "Assault in the third degree",
          summary:
            "Assault in the third degree requires physical injury caused intentionally, recklessly, or with criminal negligence using a weapon. Physical injury means impairment of a physical condition or substantial pain, not just a scratch.",
          elements: [
            "Intent, recklessness, or criminal negligence",
            "Causing physical injury",
            "To another person",
            "Without justification",
          ],
          penalty: "Class A misdemeanor: up to 1 year in jail.",
        },
        {
          citation: "N.Y. Penal Law § 120.05",
          title: "Assault in the second degree",
          summary:
            "Second-degree assault covers serious physical injury, injury with a deadly weapon, injury to a police officer or other protected person, and strangulation. Serious physical injury creates a risk of death or long-term impairment.",
          elements: [
            "Intent to cause serious physical injury",
            "Causing serious physical injury, or injury by a deadly weapon or dangerous instrument",
          ],
          penalty: "Class D felony: up to 7 years.",
        },
      ],
    },
    codeSource: {
      label: "New York State Senate — Laws",
      url: "https://www.nysenate.gov/legislation/laws",
    },
  },
  {
    id: "tx",
    name: "Texas",
    abbr: "TX",
    trialCourt: "District Court for felonies; County Court at Law or Justice Court for misdemeanors",
    limitedCourt: "County Court at Law or Justice Court",
    prosecutor: "District Attorney or County Attorney",
    arraignment:
      "After arrest, a magistrate must give the statutory warnings and set bail within 48 hours (Code Crim. Proc. art. 15.17). Arraignment in the trial court follows indictment, when the indictment is read and a plea is entered (art. 26.02).",
    bail:
      "Bail is set under Code Crim. Proc. art. 17.15 to reasonably assure appearance and protect the community. Personal bonds and pretrial services are available, and a defendant who cannot afford bail may ask for a hearing on ability to pay.",
    preliminaryHearing:
      "Texas does not hold a preliminary hearing for felonies. The prosecutor presents the case to a grand jury, which decides whether to indict (Tex. Const. art. I, § 10; Code Crim. Proc. ch. 20A).",
    discovery: {
      citation: "Tex. Code Crim. Proc. art. 39.14",
      summary:
        "The Michael Morton Act requires the state to produce, on request, offense reports, witness statements, and other items in its possession that are material to the defense. A court order is not needed in most cases, and the duty continues after trial.",
    },
    speedyTrial:
      "Texas has no fixed speedy-trial deadline; the old Speedy Trial Act was held unconstitutional. Delay is measured under the constitutional standards, and the defense should request a trial setting and object to delay to preserve the issue.",
    ethics: {
      citation: "Tex. Disciplinary Rules of Prof. Conduct, rule 3.03",
      summary:
        "A lawyer must not knowingly make a false statement of material fact or law to a tribunal and must not offer evidence the lawyer knows to be false.",
    },
    statutes: {
      dui: [
        {
          citation: "Tex. Penal Code § 49.04",
          title: "Driving while intoxicated",
          summary:
            "A person commits DWI by operating a motor vehicle in a public place while intoxicated. Intoxication means not having the normal use of mental or physical faculties, or a BAC of 0.08% or more.",
          elements: [
            "Operating a motor vehicle",
            "In a public place",
            "While intoxicated",
          ],
          penalty:
            "Class B misdemeanor for a first offense: 3 to 180 days in county jail and a fine up to $2,000. Higher BAC, priors, and children in the car raise the grade.",
        },
        {
          citation: "Tex. Transp. Code § 724.011",
          title: "Implied consent to a specimen",
          summary:
            "A driver arrested for DWI is deemed to have consented to provide a specimen. Refusal leads to an administrative license suspension, and the refusal can be used at trial.",
          elements: [
            "Arrest for an intoxication offense",
            "A request for a specimen",
            "Refusal to provide it",
          ],
          penalty:
            "Administrative suspension of 180 days for a first refusal, 2 years with a prior refusal or DWI conviction.",
        },
      ],
      theft: [
        {
          citation: "Tex. Penal Code § 31.03",
          title: "Theft",
          summary:
            "Theft is the unlawful appropriation of property without the owner's effective consent and with intent to deprive. Texas grades theft by the value of the property, from a Class C misdemeanor to a first-degree felony.",
          elements: [
            "Property belonged to another",
            "Appropriation without effective consent",
            "Intent to deprive the owner",
          ],
          penalty:
            "Grade depends on value: Class C under $100, Class B for $100 to $750, Class A for $750 to $2,500, and felonies above $2,500.",
        },
        {
          citation: "Tex. Penal Code § 30.02",
          title: "Burglary",
          summary:
            "Burglary requires entering a habitation or building without consent, or remaining concealed, with intent to commit a felony, theft, or assault. Burglary of a habitation carries heavier punishment than burglary of a building.",
          elements: [
            "Entry or remaining concealed",
            "A habitation or building not open to the defendant",
            "Intent to commit a felony, theft, or assault inside",
          ],
          penalty:
            "Habitation: first-degree felony, 5 to 99 years or life. Building: second-degree felony, 2 to 20 years; some cases are state jail felonies.",
        },
      ],
      drug: [
        {
          citation: "Tex. Health & Safety Code § 481.115",
          title: "Possession of a controlled substance",
          summary:
            "The offense covers knowing possession of a controlled substance in Penalty Group 1, which includes cocaine, methamphetamine, heroin, and many prescription opioids. Weight drives the punishment grade.",
          elements: [
            "Possession of a controlled substance",
            "Knowing possession",
            "A usable amount",
          ],
          penalty:
            "Under 1 gram: state jail felony, 180 days to 2 years. Larger amounts move up through third, second, and first-degree felony ranges.",
        },
        {
          citation: "Tex. Health & Safety Code § 481.121",
          title: "Possession of marihuana",
          summary:
            "Possession of marihuana is graded by weight. Texas has not legalized recreational marihuana, but local policies in some counties divert small possession cases.",
          elements: [
            "Possession of marihuana",
            "Knowing possession",
            "A usable amount",
          ],
          penalty:
            "2 ounces or less: Class B misdemeanor, up to 180 days and $2,000. 2 to 4 ounces: Class A. Larger amounts become felonies.",
        },
      ],
      assault: [
        {
          citation: "Tex. Penal Code § 22.01",
          title: "Assault",
          summary:
            "Assault covers intentionally, knowingly, or recklessly causing bodily injury, threatening imminent bodily injury, or offensive contact. Family violence and impeding breath raise the offense to a felony in some cases.",
          elements: [
            "Intentional, knowing, or reckless act",
            "Causing bodily injury, or threatening imminent injury, or offensive contact",
            "Against another person",
          ],
          penalty:
            "Bodily injury: Class A misdemeanor, up to 1 year and $4,000. Family violence with a prior or impeding breath: third-degree felony, 2 to 10 years.",
        },
        {
          citation: "Tex. Penal Code § 9.31",
          title: "Self-defense",
          summary:
            "Force is justified when the actor reasonably believes it is immediately necessary to protect against another person's use or attempted use of unlawful force. Deadly force has stricter rules under § 9.32.",
          elements: [
            "A reasonable belief of immediate necessity",
            "Protection against unlawful force",
            "The actor did not provoke the attack",
          ],
          penalty:
            "A valid self-defense claim defeats the assault charge; the defendant is acquitted.",
        },
      ],
    },
    codeSource: {
      label: "Texas Statutes",
      url: "https://statutes.capitol.texas.gov",
    },
  },
  {
    id: "fl",
    name: "Florida",
    abbr: "FL",
    trialCourt: "Circuit Court for felonies; County Court for misdemeanors",
    limitedCourt: "County Court",
    prosecutor: "State Attorney",
    arraignment:
      "First appearance must occur within 24 hours of arrest (Fla. R. Crim. P. 3.130). Formal arraignment follows the filing of an information or indictment, when the charges are read and a plea is entered (rule 3.160).",
    bail:
      "Pretrial release is set under Fla. R. Crim. P. 3.131 and Fla. Stat. § 903.046. The court considers risk of flight and danger to the community, and may impose monetary or non-monetary conditions.",
    preliminaryHearing:
      "Florida has no preliminary hearing. The state files an information or presents the case to a grand jury (Fla. Const. art. I, § 15). The filing decision is made by the State Attorney.",
    discovery: {
      citation: "Fla. R. Crim. P. 3.220",
      summary:
        "After the defense files a notice of discovery, the state must disclose witness statements, reports, and evidence, and both sides must list witnesses. The rule sets deadlines, reciprocal duties, and sanctions for late disclosure.",
    },
    speedyTrial:
      "The state must bring a felony to trial within 175 days of arrest and a misdemeanor within 90 days (Fla. R. Crim. P. 3.191). If the state misses the deadline, the defendant may seek discharge after the recapture period.",
    ethics: {
      citation: "Fla. Bar Rules of Prof. Conduct, rule 4-3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must not fail to disclose a material fact when disclosure is needed to avoid assisting a fraud on the court.",
    },
    statutes: {
      dui: [
        {
          citation: "Fla. Stat. § 316.193",
          title: "Driving under the influence",
          summary:
            "DUI requires driving or being in actual physical control of a vehicle while impaired by alcohol or drugs, or with a BAC of 0.08% or more. Refusal to take a test and a prior conviction increase the punishment.",
          elements: [
            "Driving or in actual physical control",
            "Of a vehicle",
            "While impaired or with a BAC of 0.08% or more",
          ],
          penalty:
            "First offense: misdemeanor, up to 6 months in county jail, $500 to $1,000 fine, and license revocation for 6 months.",
        },
        {
          citation: "Fla. Stat. § 316.1932",
          title: "Implied consent to testing",
          summary:
            "A driver lawfully arrested for DUI is deemed to have consented to a breath, blood, or urine test. Refusal results in an administrative suspension, and the refusal can be used at trial.",
          elements: [
            "Lawful arrest for DUI",
            "A request for a test",
            "Refusal",
          ],
          penalty:
            "License suspension of 1 year for a first refusal and 18 months if a prior refusal occurred, plus administrative penalties.",
        },
      ],
      theft: [
        {
          citation: "Fla. Stat. § 812.014",
          title: "Theft",
          summary:
            "Theft is knowingly obtaining or using another person's property with intent to deprive or appropriate it. Florida grades theft by value: petit theft under $750, then grand theft in three degrees.",
          elements: [
            "Obtaining or using property",
            "Property of another",
            "Intent to deprive the owner",
            "Knowledge that the taking was unauthorized",
          ],
          penalty:
            "Petit theft under $750: second-degree misdemeanor, up to 60 days and $500. Grand theft $750 to $5,000: third-degree felony, up to 5 years.",
        },
        {
          citation: "Fla. Stat. § 810.02",
          title: "Burglary",
          summary:
            "Burglary is entering or remaining in a structure or conveyance with intent to commit an offense inside. Burglary of a dwelling is punished more severely than burglary of an unoccupied structure.",
          elements: [
            "Entering or remaining in a structure or conveyance",
            "Without authorization",
            "With intent to commit an offense inside",
          ],
          penalty:
            "Dwelling: first-degree felony, up to life. Unoccupied structure: third-degree felony, up to 5 years.",
        },
      ],
      drug: [
        {
          citation: "Fla. Stat. § 893.13(6)",
          title: "Possession of a controlled substance",
          summary:
            "Florida prohibits knowing possession of controlled substances. Possession of most drugs is a third-degree felony; possession of 20 grams or less of cannabis is a misdemeanor.",
          elements: [
            "Possession of a controlled substance",
            "Knowledge of the substance",
            "Control over the place or item where it was found, for constructive possession",
          ],
          penalty:
            "Most drugs: third-degree felony, up to 5 years and $5,000. Cannabis 20 grams or less: first-degree misdemeanor, up to 1 year and $1,000.",
        },
        {
          citation: "Fla. Stat. § 893.147",
          title: "Use or possession of drug paraphernalia",
          summary:
            "The statute covers equipment used to produce, store, or consume controlled substances. Paraphernalia is often charged with possession and can carry separate penalties.",
          elements: [
            "Use or possession of paraphernalia",
            "Intent to use it with a controlled substance",
            "Knowledge of its nature",
          ],
          penalty:
            "First-degree misdemeanor: up to 1 year in county jail and $1,000.",
        },
      ],
      assault: [
        {
          citation: "Fla. Stat. § 784.011",
          title: "Assault",
          summary:
            "Assault is an intentional and unlawful threat by word or act to do violence, with an apparent ability to do so, creating a well-founded fear. There is no contact.",
          elements: [
            "Intentional, unlawful threat",
            "Apparent ability to carry it out",
            "A well-founded fear in the victim",
          ],
          penalty: "Second-degree misdemeanor: up to 60 days and $500.",
        },
        {
          citation: "Fla. Stat. § 784.03",
          title: "Battery",
          summary:
            "Battery is intentionally touching or striking another person against their will, or causing bodily harm. A prior battery conviction or serious injury can raise it to a felony.",
          elements: [
            "Intentional touching or striking",
            "Against the will of the other person, or causing bodily harm",
          ],
          penalty:
            "First-degree misdemeanor: up to 1 year and $1,000. Felony with priors or great bodily harm.",
        },
      ],
    },
    codeSource: {
      label: "Florida Statutes",
      url: "http://www.leg.state.fl.us/statutes",
    },
  },
  {
    id: "il",
    name: "Illinois",
    abbr: "IL",
    trialCourt: "Circuit Court",
    limitedCourt: "Circuit Court",
    prosecutor: "State's Attorney",
    arraignment:
      "An arrested person must be brought before a judge without unnecessary delay and no later than 48 hours after arrest (725 ILCS 5/109-1). At arraignment the charges are read, pretrial conditions are set, and a plea is entered.",
    bail:
      "Illinois abolished cash bail on September 18, 2023 under the SAFE-T Act. Pretrial release is governed by 725 ILCS 5/110-5: the court sets conditions and may order detention only for offenses that are eligible for detention after a hearing.",
    preliminaryHearing:
      "A defendant charged by information or complaint has a right to a preliminary hearing, which must be held within 30 days of the date the defendant was taken into custody (725 ILCS 5/109-3.1).",
    discovery: {
      citation: "Ill. S. Ct. R. 412",
      summary:
        "On motion, the state must disclose statements, reports, grand jury transcripts, and evidence favorable to the defense. Rule 412 and Brady require disclosure of material the defense needs to prepare, and the duty is continuing.",
    },
    speedyTrial:
      "A defendant in custody must be tried within 120 days of arrest, and a defendant on pretrial release within 160 days (725 ILCS 5/103-5). Delay caused by the defense does not count against the state.",
    ethics: {
      citation: "Ill. Rules of Prof. Conduct, rule 3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must take reasonable steps to correct a false statement of material fact or law made to the tribunal.",
    },
    statutes: {
      dui: [
        {
          citation: "625 ILCS 5/11-501",
          title: "Driving under the influence",
          summary:
            "DUI covers driving while impaired by alcohol, drugs, or a combination, and driving with a BAC of 0.08% or more. Illinois also prohibits driving with any amount of cannabis or a controlled substance in the blood.",
          elements: [
            "Driving or in actual physical control",
            "Of a vehicle",
            "While impaired or over the legal limit",
          ],
          penalty:
            "First offense: Class A misdemeanor, up to 1 year and $2,500, with a minimum fine and license suspension. High BAC and priors raise the class.",
        },
        {
          citation: "625 ILCS 5/11-501.1",
          title: "Implied consent and refusal",
          summary:
            "A driver arrested for DUI is deemed to have consented to testing. Refusal leads to a summary suspension and can be used as evidence in the criminal case.",
          elements: [
            "Arrest for DUI",
            "A request for testing",
            "Refusal",
          ],
          penalty:
            "Summary suspension of 12 months for a first refusal, 2 years if a prior refusal occurred.",
        },
      ],
      theft: [
        {
          citation: "720 ILCS 5/16-1",
          title: "Theft",
          summary:
            "Theft is knowingly obtaining or exerting unauthorized control over another person's property with intent to permanently deprive. Illinois grades theft by value and by the type of property.",
          elements: [
            "Unauthorized control over property",
            "Property of the owner",
            "Intent to permanently deprive",
          ],
          penalty:
            "Small values: Class A misdemeanor, up to 1 year and $2,500. Larger values: felony classes, with state prison ranges set by the class.",
        },
        {
          citation: "720 ILCS 5/19-1",
          title: "Burglary",
          summary:
            "Burglary is knowingly entering or remaining in a building, vehicle, watercraft, or aircraft with intent to commit a felony or theft inside. A residence raises the offense class.",
          elements: [
            "Knowing entry or remaining",
            "Without authority",
            "With intent to commit a felony or theft inside",
          ],
          penalty:
            "Class 2 felony: 3 to 7 years. Class 1 felony if the structure is a residence: 4 to 15 years.",
        },
      ],
      drug: [
        {
          citation: "720 ILCS 570/402",
          title: "Possession of a controlled substance",
          summary:
            "The statute prohibits knowing possession of controlled substances. The offense class depends on the substance and the amount; small amounts of many drugs are Class 4 felonies.",
          elements: [
            "Possession of a controlled substance",
            "Knowledge of the substance",
            "A usable amount",
          ],
          penalty:
            "Often a Class 4 felony: 1 to 3 years and a fine. Larger amounts and certain substances raise the class.",
        },
        {
          citation: "720 ILCS 570/401",
          title: "Manufacture or delivery, or possession with intent",
          summary:
            "This offense covers making or selling controlled substances and possessing them with intent to deliver. Intent is usually proved with packaging, quantity, cash, and expert testimony.",
          elements: [
            "Manufacture, delivery, or possession with intent",
            "Of a controlled substance",
            "Knowledge of the substance",
          ],
          penalty:
            "Felony, with the class and range set by the substance and weight; a Class 1 felony carries 4 to 15 years.",
        },
      ],
      assault: [
        {
          citation: "720 ILCS 5/12-1",
          title: "Assault",
          summary:
            "Assault is knowingly engaging in conduct that places another person in reasonable apprehension of an imminent battery. There must be an act, not just words, and no contact is needed.",
          elements: [
            "Conduct that creates reasonable apprehension",
            "Of an imminent battery",
            "Knowledge of the conduct",
          ],
          penalty: "Class C misdemeanor: up to 30 days and $1,500.",
        },
        {
          citation: "720 ILCS 5/12-3",
          title: "Battery",
          summary:
            "Battery is knowingly, and without legal justification, causing bodily harm or making physical contact of an insulting or provoking nature. Domestic battery has its own statute (720 ILCS 5/12-3.2).",
          elements: [
            "Knowing conduct",
            "Causing bodily harm, or insulting or provoking contact",
            "Without legal justification",
          ],
          penalty:
            "Class A misdemeanor: up to 1 year and $2,500. Aggravated battery is a felony.",
        },
      ],
    },
    codeSource: {
      label: "Illinois Compiled Statutes",
      url: "https://www.ilga.gov/legislation/ilcs",
    },
  },
  {
    id: "wa",
    name: "Washington",
    abbr: "WA",
    trialCourt: "Superior Court for felonies; District or Municipal Court for misdemeanors",
    limitedCourt: "District Court",
    prosecutor: "Prosecuting Attorney",
    arraignment:
      "After arrest, the defendant has a preliminary appearance within 48 hours (CrR 3.2.1), where probable cause and release conditions are decided. Arraignment follows formal charging, when the information is read and a plea is entered (CrR 4.1).",
    bail:
      "Release conditions are set at the preliminary appearance and arraignment under CrR 3.2. The court weighs appearance risk and public safety, and may impose supervision, conditions, or bail.",
    preliminaryHearing:
      "Washington does not use a traditional preliminary hearing. A judge reviews probable cause at the preliminary appearance (CrR 3.2.1), and felonies are charged by information in superior court.",
    discovery: {
      citation: "Wash. Super. Ct. Crim. R. 4.7",
      summary:
        "The state must disclose witness statements, reports, the defendant's own statements, and materials favorable to the defense. Disclosure is required at the earliest reasonable time, and the duty continues throughout the case.",
    },
    speedyTrial:
      "A defendant in custody must be tried within 60 days of arraignment, and a defendant not in custody within 90 days (CrR 3.3). Excludable periods and continuances extend the deadline.",
    ethics: {
      citation: "Wash. Rules of Prof. Conduct, rule 3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must correct a false statement of material fact or law previously made to the tribunal.",
    },
    statutes: {
      dui: [
        {
          citation: "RCW 46.61.502",
          title: "Driving under the influence",
          summary:
            "DUI requires driving with a BAC of 0.08% or more, or while under the influence of alcohol or drugs. Washington also punishes refusing a test and high-BAC cases more severely.",
          elements: [
            "Driving a vehicle",
            "With a BAC of 0.08% or more, or under the influence",
            "On a highway or public place",
          ],
          penalty:
            "Gross misdemeanor for a first offense: up to 364 days and $5,000, plus mandatory minimum penalties and license suspension. Priors and high BAC raise the range.",
        },
        {
          citation: "RCW 46.20.308",
          title: "Implied consent and refusal",
          summary:
            "A driver arrested for DUI is deemed to have consented to a breath or blood test. A refusal triggers a license revocation and can be used at trial.",
          elements: [
            "Arrest for DUI",
            "A request for a test",
            "Refusal",
          ],
          penalty:
            "License revocation of 1 year for a first refusal, 2 years with a prior refusal, plus a hearing and reinstatement requirements.",
        },
      ],
      theft: [
        {
          citation: "RCW 9A.56.040",
          title: "Theft in the second degree",
          summary:
            "Theft is wrongfully obtaining or exerting unauthorized control over another person's property with intent to deprive. Second-degree theft covers property valued above $750 up to $5,000; smaller amounts are theft in the third degree (RCW 9A.56.050).",
          elements: [
            "Unauthorized control over property",
            "Property of another",
            "Intent to deprive",
            "Value above $750 and up to $5,000",
          ],
          penalty:
            "Class C felony: up to 5 years and $10,000. Third-degree theft is a gross misdemeanor, up to 364 days and $5,000.",
        },
        {
          citation: "RCW 9A.52.030",
          title: "Burglary in the second degree",
          summary:
            "A person commits burglary by entering or remaining unlawfully in a building with intent to commit a crime inside. Second-degree burglary covers a building other than a dwelling; first-degree burglary covers a dwelling or an assault inside.",
          elements: [
            "Unlawful entry or remaining",
            "In a building",
            "With intent to commit a crime inside",
          ],
          penalty:
            "Class B felony: up to 10 years and $20,000. First-degree burglary is a Class A felony with a higher range.",
        },
      ],
      drug: [
        {
          citation: "RCW 69.50.4013",
          title: "Possession of a controlled substance",
          summary:
            "After State v. Blake (2021), the legislature reenacted a knowing-possession offense in 2023. Simple possession is now a gross misdemeanor, and first offenses are often referred to diversion or treatment.",
          elements: [
            "Possession of a controlled substance",
            "Knowing possession",
            "A usable amount",
          ],
          penalty:
            "Gross misdemeanor: up to 364 days and $5,000. Courts may order assessment and treatment for early offenses.",
        },
        {
          citation: "RCW 69.50.401",
          title: "Manufacture, delivery, or possession with intent",
          summary:
            "This felony covers making, delivering, or possessing a controlled substance with intent to deliver. Quantity, packaging, cash, and expert testimony are the usual proof of intent.",
          elements: [
            "Manufacture, delivery, or possession with intent",
            "Of a controlled substance",
            "Knowledge of the substance",
          ],
          penalty:
            "Class C felony: up to 5 years and $10,000. Certain drugs and quantities raise the class.",
        },
      ],
      assault: [
        {
          citation: "RCW 9A.36.041",
          title: "Assault in the fourth degree",
          summary:
            "Fourth-degree assault is an assault that does not rise to assault in the first, second, or third degree. It is the misdemeanor charge used for many fights and shoving matches.",
          elements: [
            "An intentional act",
            "That causes bodily harm or creates reasonable fear of harm",
          ],
          penalty:
            "Gross misdemeanor: up to 364 days in jail and $5,000.",
        },
        {
          citation: "RCW 9A.36.021",
          title: "Assault in the second degree",
          summary:
            "Second-degree assault covers intentional assault with a deadly weapon, strangulation or suffocation, or an assault that recklessly inflicts substantial bodily harm.",
          elements: [
            "Intentional assault",
            "With a deadly weapon or by strangulation",
            "Or reckless assault causing substantial bodily harm",
          ],
          penalty: "Class B felony: up to 10 years and $20,000.",
        },
      ],
    },
    codeSource: {
      label: "Washington State Legislature — RCW",
      url: "https://app.leg.wa.gov/RCW",
    },
  },
  {
    id: "nv",
    name: "Nevada",
    abbr: "NV",
    trialCourt: "District Court",
    limitedCourt: "Justice Court",
    prosecutor: "District Attorney",
    arraignment:
      "An arrested person must be brought before a magistrate without unnecessary delay for the initial appearance. The charge is read, counsel is appointed or confirmed, and bail is set (NRS 171.178).",
    bail:
      "Bail is set under NRS 178.484 and the county bail schedule. The court must consider the defendant's financial ability and may release on recognizance or with conditions. Preventive detention requires a hearing.",
    preliminaryHearing:
      "In a felony case, a preliminary examination must be held within 15 days of the initial appearance if the defendant is in custody, or within 30 days if the defendant is not, unless the defendant waives time (NRS 171.196).",
    discovery: {
      citation: "NRS 174.235",
      summary:
        "The prosecution must disclose statements, reports, and evidence favorable to the defense, and the defendant must provide reciprocal discovery. Request the complete file in writing and calendar the deadline.",
    },
    speedyTrial:
      "A felony must be brought to trial within 60 days of arraignment unless the defendant waives time or the court finds good cause (NRS 178.556).",
    ethics: {
      citation: "Nev. Rules of Prof. Conduct 3.3",
      summary:
        "A lawyer must not knowingly make a false statement of fact or law to a tribunal and must correct a false statement of material fact or law previously made to the tribunal.",
    },
    statutes: {
      dui: [
        {
          citation: "Nev. Rev. Stat. § 484C.110",
          title: "Driving under the influence",
          summary:
            "It is unlawful to drive with a blood-alcohol concentration of 0.08 or more, or while under the influence of alcohol or a controlled substance. The state may prove the case by impairment, by the chemical test, or both.",
          elements: [
            "The defendant drove or was in actual physical control of the vehicle",
            "On a highway or premises open to the public",
            "With a BAC of 0.08 or more, or while under the influence",
          ],
          penalty:
            "First offense: misdemeanor with up to 6 months in jail, a fine, license suspension, and a DUI program. Priors and injuries raise the charge.",
        },
        {
          citation: "Nev. Rev. Stat. § 484C.160",
          title: "Implied consent to chemical testing",
          summary:
            "A driver arrested for DUI is deemed to have consented to an evidentiary blood or breath test. A refusal triggers an administrative revocation and may be used against the driver at trial.",
          elements: [
            "A lawful arrest for DUI",
            "A request for an evidentiary test",
            "A refusal, express or by conduct",
          ],
          penalty:
            "Administrative license revocation, longer with prior refusals or prior DUI convictions.",
        },
      ],
      theft: [
        {
          citation: "Nev. Rev. Stat. § 205.0832",
          title: "Theft",
          summary:
            "A person commits theft by taking or controlling property of another with the intent to deprive the owner of it. The value of the property sets the grade of the offense.",
          elements: [
            "The property belonged to another",
            "The defendant took or controlled it",
            "With intent to deprive the owner permanently",
          ],
          penalty:
            "Graded by value: a misdemeanor below $1,200, with felony grades above that and higher grades for greater value.",
        },
        {
          citation: "Nev. Rev. Stat. § 205.060",
          title: "Burglary",
          summary:
            "Burglary is entering a building, vehicle, or other structure with the intent to commit a felony or larceny inside. Intent at the moment of entry is the central issue.",
          elements: [
            "Entry into a structure",
            "Without consent, or in a manner not open to the public",
            "With intent to commit a felony or larceny inside",
          ],
          penalty:
            "Category B felony, 1 to 10 years, with additional penalties for weapons or an occupied structure.",
        },
      ],
      drug: [
        {
          citation: "Nev. Rev. Stat. § 453.336",
          title: "Possession of a controlled substance",
          summary:
            "It is unlawful to possess a controlled substance without a valid prescription or authority. Possession may be actual or constructive, and the state must prove knowledge.",
          elements: [
            "The defendant possessed the substance",
            "The defendant knew of its presence",
            "The substance was controlled",
            "The amount was usable",
          ],
          penalty:
            "A first offense is often a category E felony with a possible deferral; later offenses are treated more severely.",
        },
        {
          citation: "Nev. Rev. Stat. § 453.337",
          title: "Possession for sale",
          summary:
            "Possession with intent to sell requires proof of intent beyond simple possession. Quantity, packaging, scales, cash, and text messages are the usual proof.",
          elements: [
            "Possession of a controlled substance",
            "Intent to sell",
            "Knowledge of the substance",
          ],
          penalty:
            "Category D felony, 1 to 4 years and a fine, with higher categories for larger amounts or priors.",
        },
      ],
      assault: [
        {
          citation: "Nev. Rev. Stat. § 200.471",
          title: "Assault",
          summary:
            "Assault is an unlawful attempt, with present ability, to commit a violent injury, or an act that places another in reasonable fear of immediate bodily harm. Contact is not required.",
          elements: [
            "An unlawful attempt or offer of violence",
            "Present ability",
            "Or a threat creating reasonable fear of immediate harm",
          ],
          penalty:
            "Misdemeanor for simple assault; a gross misdemeanor or felony with a deadly weapon or on a protected person.",
        },
        {
          citation: "Nev. Rev. Stat. § 200.481",
          title: "Battery",
          summary:
            "Battery is any willful and unlawful use of force or violence on another person. The degree depends on the injury, the use of a weapon, and the status of the victim.",
          elements: [
            "Willful use of force or violence",
            "On another person",
            "Without lawful justification",
          ],
          penalty:
            "Simple battery is a misdemeanor; substantial bodily harm or a weapon raises the offense to a felony.",
        },
      ],
    },
    codeSource: {
      label: "Nevada Revised Statutes",
      url: "https://www.leg.state.nv.us/nrs/",
    },
  },
];

export function getState(id: string): StateProfile {
  return STATES.find((state) => state.id === id) ?? STATES[0];
}
