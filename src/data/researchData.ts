export interface CaseStudy {
  id: string;
  caseNumber: string;
  title: string;
  cause: string;
  dates: string;
  jurisdiction: string;
  presidingJudge: string;
  outcome: string;
  summary: string;
  contextualOrigins: string;
  proceduralCollapse: string;
  constitutionalViolations: { amendment: string; description: string }[];
  keyVulnerabilities: string[];
  proposedReforms: string[];
}

export interface NetworkMetric {
  rank: number;
  node: string;
  category: 'Case' | 'Agency' | 'Failure Mode' | 'Reform';
  degree?: number;
  betweenness?: number;
  closeness?: number;
  reach?: string;
  interpretation: string;
}

export interface ReformItem {
  id: number;
  domain: string;
  priority: 'Critical' | 'High' | 'Moderate' | 'Gap';
  title: string;
  description: string;
  associatedCases: string[];
}

export interface DocumentRef {
  id: string;
  type: 'Master Report' | 'Compendium' | 'Network Analysis' | 'Legal Audit' | 'Court Filing';
  title: string;
  code: string;
  date: string;
  scope: string;
  summary: string;
}

export const RESEARCH_OVERVIEW = {
  projectTitle: "DEMOPOCRISY ARCHIVE",
  subtitle: "Procedural Justice & Institutional Systems Audit (2021–2026)",
  classification: "Academic & Legal Research Repository",
  jurisdiction: "King County & Seattle Municipal Courts, Washington State",
  leadResearcher: "Shane J. Lozenich / Demopocrisy Research Collective",
  metricsSummary: {
    casesAnalyzed: 8,
    yearsCovered: 5,
    constitutionalAmendments: 6,
    totalDetentionDaysEstimated: "365+",
    failureModesIdentified: 19,
    policyReformsProposed: 31
  },
  abstract: "The Demopocrisy archive presents an interdisciplinary forensic audit examining institutional friction, procedural due process failures, and administrative mechanisms across eight interconnected legal matters in King County, Washington. Utilizing Social Network Analysis (SNA) and legal case study methodologies, the project quantifies structural chokepoints and proposes 31 legislative reforms."
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "658931",
    caseNumber: "No. 658931",
    title: "City of Seattle vs. Shane Lozenich",
    cause: "Violation of Domestic Violence No-Contact Order",
    dates: "March 7–8, 2021",
    jurisdiction: "Seattle Municipal Court",
    presidingJudge: "Catherine McDowall",
    outcome: "Dismissed Without Prejudice — No Complaint Filed",
    summary: "A primary case study of institutional due process collapse during pandemic-era operations. An arrest and overnight detention were executed without the prosecution ever filing a formal criminal complaint within statutory windows.",
    contextualOrigins: "Originated during pandemic lockdown isolation following domestic rental strain and a major data breach at the Washington State Auditor's Office compromising personal records.",
    proceduralCollapse: "Arrest → In-custody Arraignment → Prosecution failed to file formal complaint → Immediate dismissal and release. Left an unconstitutional detention record in state databases.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Unreasonable seizure and custodial detention without an active, filed criminal charge." },
      { amendment: "Fourteenth Amendment", description: "Deprivation of liberty without due process of law." },
      { amendment: "Prosecutorial Duty", description: "Failure to file formal charges within statutory window post-arrest." }
    ],
    keyVulnerabilities: [
      "Lack of automated tracking linking police bookings directly to real-time prosecutorial filing queues.",
      "Pandemic-era protocols utilized to justify institutional non-responsiveness to reported safety concerns.",
      "Low evidentiary threshold for protective orders enabling weaponization."
    ],
    proposedReforms: [
      "Real-Time Booking Tracking linking jail bookings directly to prosecutor intake queues.",
      "Automatic Release Triggers if a formal complaint is not filed within a strict statutory timeframe.",
      "Mandatory investigation requirements during administrative crises."
    ]
  },
  {
    id: "658959",
    caseNumber: "No. 658959",
    title: "City of Seattle vs. Shane Lozenich",
    cause: "Violation of No-Contact Order, Theft",
    dates: "March 10–24, 2021 (Jail) + 22-Day Hospital Hold",
    jurisdiction: "Seattle Municipal Court",
    presidingJudge: "Catherine McDowall & Damon Shadid",
    outcome: "Dismissed Without Prejudice (Criminal) / Involuntary Transfer",
    summary: "Documents a shift from criminal-legal processing to medicalized coercion. Despite charge dismissal, an undocumented inter-agency medical transfer was executed without a written court order.",
    contextualOrigins: "Occurred during regional public health strains (syphilis/TB surge), overloading correctional and medical facilities and creating fragmented inter-agency handoffs.",
    proceduralCollapse: "Arrest irregularities → Competency invoked as procedural shortcut by stand-in defender → Criminal charges dismissed → Undocumented transfer to Harborview Medical Center.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Transfer and detention executed without documented judicial authorization or court order." },
      { amendment: "Sixth Amendment", description: "Deprivation of legal counsel during critical transport and clinical intervention phases." },
      { amendment: "Fourteenth Amendment", description: "Arbitrary deprivation of liberty extending past Apple Health's formal release recommendation." },
      { amendment: "Medical Rights", description: "Forced medical procedures and restraint without informed consent." }
    ],
    keyVulnerabilities: [
      "Unreviewable inter-agency transfer loophole allowing handoffs without continuous judicial review.",
      "Competency framing used to substitute for factual investigation of substantive defenses.",
      "Lack of cross-agency documentation systems between courts and public hospital networks."
    ],
    proposedReforms: [
      "Mandatory written, reviewable judicial signatures for all inter-agency medical transfers post-dismissal.",
      "Enforce strict legal thresholds and informed consent standards in psychiatric settings.",
      "Prevent competency declarations from halting necessary evidentiary discovery."
    ]
  },
  {
    id: "660121",
    caseNumber: "No. 660121",
    title: "City of Seattle vs. Shane Lozenich",
    cause: "Violation of No-Contact Order",
    dates: "May 15–17, 2021",
    jurisdiction: "Seattle Municipal Court",
    presidingJudge: "Faye Chess",
    outcome: "Dismissed — Unexecuted Dismiss & Refer to Mental Health Court",
    summary: "Illustrates how technical infrastructure failures produce unlawful detentions. An arrest was executed based on a database sync error that misclassified an expired order as active, ignoring text permission from the homeowner.",
    contextualOrigins: "Pandemic-era remote verification compression where data sync lag between municipal and county court databases produced false active warrant alerts.",
    proceduralCollapse: "Automated database flag → Tactical multi-vehicle containment arrest → Court default to competency evaluation over exculpatory text evidence → Unexecuted referral order creating administrative limbo.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Unlawful custodial action based entirely on a clerical database error." },
      { amendment: "Equal Protection", description: "Automatic psychiatric redirection of valid factual and exculpatory defenses." },
      { amendment: "Record Integrity", description: "False criminal trace persisted in public databases post-dismissal." }
    ],
    keyVulnerabilities: [
      "Over-reliance on automated data feeds without mandatory double-loop human verification.",
      "Data sync lag between municipal and county court repositories.",
      "Non-execution of 'Dismiss and Refer' orders creating permanent administrative residue."
    ],
    proposedReforms: [
      "Human-in-the-Loop Verification before executing arrests on automated protective order flags.",
      "Automatic cross-database purge synchronization upon case dismissal.",
      "Digital Rights Ombudsman to investigate data-linked misclassification errors."
    ]
  },
  {
    id: "21-1-04347-2",
    caseNumber: "No. 21-1-04347-2 SEA",
    title: "State of Washington vs. Shane Lozenich",
    cause: "Felony Harassment, Felony Cyberstalking, Felony Threats",
    dates: "July 20, 2021 – January 5, 2022 (Case Pending; Competency Restored Feb 2026)",
    jurisdiction: "King County Superior Court",
    presidingJudge: "Karen Donohue / Melinda Young",
    outcome: "Competency Formally Restored (Feb 2026 by Dr. Jamie Leavey)",
    summary: "Critical felony matter demonstrating clinical framing used as a substitute for legal process. Highlights a 45-day restoration order issued without a hearing, without defense counsel, and without a prior evaluation.",
    contextualOrigins: "Emerged during high national security instability and data breach exposure. Unidentified arresting agents operated in unmarked vehicles while officers sought anonymity in court.",
    proceduralCollapse: "Unidentified arrest → Warrantless device seizure → Restoration order signed pre-hearing without counsel → 4.5 year competency loop until formal restoration finding in Feb 2026.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Unlawful arrest by unidentified agents; warrantless digital device seizure." },
      { amendment: "Fifth Amendment", description: "Failure to administer Miranda rights during custodial interrogation." },
      { amendment: "Sixth Amendment", description: "Absence of counsel during restoration order issuance; severe delay of speedy trial." },
      { amendment: "Fourteenth Amendment", description: "Restoration order issued without open hearing or prior clinical evaluation." }
    ],
    keyVulnerabilities: [
      "Administrative substitution: competency proceedings used to suspend ordinary legal process.",
      "Diagnostic looping: archival research reinterpreted as 'grandiosity' until formal 2026 reversal.",
      "Anonymity privilege asymmetry shielding state actors while exposing defendants."
    ],
    proposedReforms: [
      "Independent oversight board for restoration orders issued without counsel or evaluation.",
      "Mandatory warrants for digital device seizures and chain-of-custody audits.",
      "Public disclosure requirements when unidentified agents conduct arrests."
    ]
  },
  {
    id: "22-1-04242-3",
    caseNumber: "No. 22-1-04242-3 SEA",
    title: "State of Washington vs. Shane Lozenich",
    cause: "Alleged Threatening Voicemail to State Official",
    dates: "August 10, 2022 – May 5, 2023 (10 Months Pretrial Detention; Pending)",
    jurisdiction: "King County Superior Court",
    presidingJudge: "Multiple Superior Court Judges",
    outcome: "Conditional Release / OCRP; Competency Restored Feb 2026",
    summary: "High-stakes felony prosecution based on an alleged voicemail whose recording or transcription has never been produced in discovery over four years of litigation.",
    contextualOrigins: "Political sensitivity surrounding state executive officials contrasted with selective non-enforcement during other public perimeter breaches.",
    proceduralCollapse: "Ambush arrest → 10 months pretrial detention → Repeated continuances without trial or plea → Failure of prosecution to produce core voicemail discovery.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Unlawful arrest without warrant executed by mixed police and military personnel." },
      { amendment: "Sixth Amendment", description: "Terminal denial of speedy trial; 10-month pretrial detention without trial, conviction, or plea." },
      { amendment: "Eighth Amendment", description: "Unsafe confinement conditions: contaminated jail water and physical cellmate assault." },
      { amendment: "Due Process", description: "Restoration order predating scheduled hearing date." }
    ],
    keyVulnerabilities: [
      "Administrative delay: continuances used to sustain detention without producing evidence.",
      "Revolving-door public defenders preventing continuity of advocacy.",
      "Selective enforcement in politically sensitive speech cases."
    ],
    proposedReforms: [
      "Hard statutory limits on pretrial competency delays; automatic dismissal if discovery is withheld past 90 days.",
      "Automatic production of audio and digital records within 30 days of filing.",
      "Special counsel review for cases involving state officials to prevent selective prosecution."
    ]
  },
  {
    id: "664676",
    caseNumber: "No. 664676",
    title: "City of Seattle vs. Shane Lozenich",
    cause: "Violation of Court Order",
    dates: "March 30–31, 2022 (Overnight)",
    jurisdiction: "Seattle Municipal Court",
    presidingJudge: "Damon Shadid",
    outcome: "No Complaint Filed; Case Dismissed",
    summary: "Illustrates a procedural vacuum where overnight detention occurred despite explicit consent from the protected roommate, followed by prosecutorial declination to file charges.",
    contextualOrigins: "Acute housing precarity post-jail release where protected party consented to temporary shelter, overridden mechanically by responding officers.",
    proceduralCollapse: "Arrest overriding consent → Cancelled/stricken arraignment → Mental Health Court referral entered and removed without review → No complaint filed.",
    constitutionalViolations: [
      { amendment: "Fourth Amendment", description: "Custodial detention overnight without a filed complaint or active judicial authorization." },
      { amendment: "Sixth Amendment", description: "Absence of appointed counsel during custody and arraignment proceedings." },
      { amendment: "Fourteenth Amendment", description: "Stricken arraignment and administrative referral without substantive review." }
    ],
    keyVulnerabilities: [
      "Due process vacuums: arrests executed without subsequent filing or judicial review.",
      "Mechanical enforcement of low-threshold protective orders overriding contextual consent.",
      "Economic incentivization: arrest occurred during police-union recruitment bonus negotiations."
    ],
    proposedReforms: [
      "Mandatory judicial review for any arrest where no complaint is filed within 24 hours.",
      "Contextual consent verification protocols before executing arrests on order violations.",
      "Transparency requirements for labor-data alignment during periods of increased detention."
    ]
  },
  {
    id: "SCIDpda-2026",
    caseNumber: "No. 25-2-17456-5 SEA",
    title: "SCIDpda Bush Hotel vs. Shane Lozenich",
    cause: "Unlawful Detainer / Eviction",
    dates: "July 2025 – January 2026",
    jurisdiction: "King County Superior Court (Housing Court)",
    presidingJudge: "Jennifer Petersen",
    outcome: "Full Satisfaction of Judgment Filed (Jan 7, 2026)",
    summary: "Tracks the operational use of summary eviction frameworks by a Public Development Authority following an incarceration gap, where third-party rent assistance was refused and eviction followed public safety commentary.",
    contextualOrigins: "SCIDpda-managed affordable housing unit subject to recorded Seattle-Bremerton Majorat Covenant parameters and Project Labor Agreements.",
    proceduralCollapse: "SCIDpda refused to issue invoice to Telecare Corp → Manufactured state of non-payment → Eviction served 8 days after KIRO News interview → Summary court process insulating landlord from counter-claims.",
    constitutionalViolations: [
      { amendment: "Retaliatory Eviction", description: "Violation of tenant protection statutes following protected public news commentary." },
      { amendment: "Fair Housing", description: "Breach of HUD and affordable housing administrative mandates by refusing third-party aid." },
      { amendment: "Covenant Rights", description: "Disregard of recorded real estate covenant instruments and title parameters." }
    ],
    keyVulnerabilities: [
      "Quasi-governmental Public Development Authorities using summary detainer processes without fact-finding hearings.",
      "Refusal of third-party rental relief funds to manufacture technical defaults.",
      "Insulation of housing courts from broader constitutional and land covenant counter-claims."
    ],
    proposedReforms: [
      "Bar Public Development Authorities from summary Unlawful Detainer processes without administrative fact-finding.",
      "Mandate acceptance of certified third-party agency assistance funds.",
      "Strengthen retaliatory eviction protections following media engagement or public speech."
    ]
  },
  {
    id: "26-2-01443-4",
    caseNumber: "No. 26-2-01443-4 SEA",
    title: "Shane Lozenich vs. The State of Washington",
    cause: "Quiet Title Action & Declaratory Judgment — Seattle-Bremerton Corridor",
    dates: "Filed January 8, 2026",
    jurisdiction: "King County Superior Court",
    presidingJudge: "Superior Court Assignment",
    outcome: "Pending Civil Action",
    summary: "A quiet title and declaratory judgment action seeking judicial clarification of ownership, jurisdiction, and administrative authority over the historically referenced Seattle-Bremerton Majorat corridor.",
    contextualOrigins: "Filed as a structural challenge to quasi-governmental immunity shields (4Culture, KCRHA, Port of Seattle) following a $13M KCRHA forensic audit and interlocal indemnity gaps.",
    proceduralCollapse: "Addresses the systemic theater where quasi-governmental entities operate under improper indemnity shields while civilian courts and military IG decline jurisdiction.",
    constitutionalViolations: [
      { amendment: "Jurisdictional Audit", description: "Challenge to quasi-governmental indemnity shields and unconstitutional immunity structures." },
      { amendment: "Title Supremacy", description: "Assertion that recorded majorat covenants and hereditary title parameters supersede interlocal agreements." }
    ],
    keyVulnerabilities: [
      "Quasi-governmental corporations operating shadow jurisdictions without direct operational liability.",
      "Lack of clear probate pathways for historical majorat title verification under state law."
    ],
    proposedReforms: [
      "Establish clear probate pathways in Superior Court to verify historical majorat titles under RCW 11.02.",
      "Refine covenant enforcement standards to ensure clear restrictive language is honored.",
      "Increase transparency and operational accountability for special-purpose municipal corporations."
    ]
  }
];

export const NETWORK_METRICS: NetworkMetric[] = [
  {
    rank: 1,
    node: "Seattle Police Department (SPD)",
    category: "Agency",
    degree: 9,
    betweenness: 0.0040,
    closeness: 0.057,
    interpretation: "Primary inter-system bridge in the network (betweenness 0.0040). SPD appears in 6 of 7 case tracks and holds 3 outgoing breakdown edges to prosecution and courts. Reforms at SPD intake create maximum system-wide leverage."
  },
  {
    rank: 2,
    node: "Case 21-1-04347-2 SEA (Felony Track)",
    category: "Case",
    degree: 15,
    betweenness: 0.0000,
    closeness: 0.311,
    reach: "35.2%",
    interpretation: "Most connected and central node in the entire network (degree 15, closeness 0.311, reach 35.2%). Touches 6 agencies, 5 failure modes, and 3 reform nodes, making it the most diagnostically comprehensive case."
  },
  {
    rank: 3,
    node: "Case 658959 (Medicalization Pipeline)",
    category: "Case",
    degree: 11,
    betweenness: 0.0000,
    closeness: 0.245,
    reach: "29.6%",
    interpretation: "Highest reach efficiency (0.025). Reaches 29.6% of the network via only 11 connections, confirming the involuntary medicalization pipeline as the most structurally efficient propagator of systemic harm."
  },
  {
    rank: 4,
    node: "Institutional Opacity (Failure Mode)",
    category: "Failure Mode",
    degree: 3,
    interpretation: "Highest indegree (3) among failure modes. Cross-cuts felony cyberstalking, political prosecution, and housing eviction tracks in a shared diagnosis of deliberate information concealment."
  },
  {
    rank: 5,
    node: "Competency Oversight Reform",
    category: "Reform",
    degree: 3,
    interpretation: "Most demanded reform node (indegree 3). Demanded across Cases 658959, 21-1-04347-2, and 22-1-04242-3 to halt the weaponization of competency proceedings."
  },
  {
    rank: 6,
    node: "King County Jail",
    category: "Agency",
    degree: 6,
    betweenness: 0.0007,
    closeness: 0.019,
    interpretation: "Secondary structural bridge (betweenness 0.0007). Acts as a pre-hearing holding chokepoint between arrest and judicial processing across 5 cases."
  },
  {
    rank: 7,
    node: "Case 664676 (Economic Incentivization)",
    category: "Case",
    degree: 12,
    closeness: 0.245,
    interpretation: "Only case in the database coded with a 'Root Cause Mechanism' connection to Economic Incentivization of Detention (labor-data alignment during police bonus negotiations)."
  }
];

export const CONSOLIDATED_REFORMS: ReformItem[] = [
  {
    id: 1,
    domain: "Law Enforcement & Arrest Protocols",
    priority: "Critical",
    title: "Real-Time Booking Tracking",
    description: "Mandate real-time digital tracking linking jail bookings directly to prosecutor intake queues, with automatic alerts for unfiled complaints.",
    associatedCases: ["Case 658931", "Case 664676"]
  },
  {
    id: 2,
    domain: "Law Enforcement & Arrest Protocols",
    priority: "Critical",
    title: "Automatic Release Triggers",
    description: "Establish automatic, immediate release triggers if a formal criminal complaint is not filed within a strict statutory timeframe post-arrest.",
    associatedCases: ["Case 658931", "Case 664676"]
  },
  {
    id: 3,
    domain: "Law Enforcement & Arrest Protocols",
    priority: "High",
    title: "Human-in-the-Loop Order Verification",
    description: "Require documented, verified human review before executing any custodial action triggered by automated protective order or database flags.",
    associatedCases: ["Case 660121"]
  },
  {
    id: 4,
    domain: "Law Enforcement & Arrest Protocols",
    priority: "High",
    title: "Visible Credential & Agency Disclosure",
    description: "Require all arresting agents to display visible credentials and public disclosure when unidentified or multi-agency agents conduct arrests.",
    associatedCases: ["Case 21-1-04347-2", "Case 22-1-04242-3"]
  },
  {
    id: 5,
    domain: "Competency & Psychiatric Proceedings",
    priority: "Critical",
    title: "Independent Restoration Review Boards",
    description: "Establish independent review boards for restoration orders issued without counsel or prior competency evaluation.",
    associatedCases: ["Case 658959", "Case 21-1-04347-2", "Case 22-1-04242-3"]
  },
  {
    id: 6,
    domain: "Competency & Psychiatric Proceedings",
    priority: "Critical",
    title: "Statutory Limits on Competency Substitution",
    description: "Enforce statutory limits preventing competency proceedings from replacing or indefinitely deferring evidentiary review and discovery.",
    associatedCases: ["Case 21-1-04347-2", "Case 22-1-04242-3"]
  },
  {
    id: 7,
    domain: "Competency & Psychiatric Proceedings",
    priority: "High",
    title: "Prohibition of Pre-Signed Judicial Orders",
    description: "Strictly prohibit the pre-signing or entry of judicial restoration orders prior to open, scheduled court hearings.",
    associatedCases: ["Case 21-1-04347-2", "Case 22-1-04242-3"]
  },
  {
    id: 8,
    domain: "Medical Transfers & Informed Consent",
    priority: "Critical",
    title: "Judicial Signature for Medical Transfers",
    description: "Require written, judicially reviewed court orders for all inter-agency medical transfers following criminal case dismissal.",
    associatedCases: ["Case 658959"]
  },
  {
    id: 9,
    domain: "Medical Transfers & Informed Consent",
    priority: "Critical",
    title: "Informed Consent & Chemical Restraint Limits",
    description: "Enforce strict legal thresholds for chemical and physical restraint; forced medication must meet explicit judicial review standards.",
    associatedCases: ["Case 658959"]
  },
  {
    id: 10,
    domain: "Digital Evidence & Data Integrity",
    priority: "High",
    title: "Mandatory Digital Warrants & Chain-of-Custody",
    description: "Mandatory warrants for all digital device seizures and chain-of-custody audits for personal documents introduced into evidence.",
    associatedCases: ["Case 21-1-04347-2"]
  },
  {
    id: 11,
    domain: "Digital Evidence & Data Integrity",
    priority: "High",
    title: "Cross-Database Purge Synchronization",
    description: "Enforce immediate, automated cross-database synchronization upon case dismissal to purge false active arrest flags and protective traces.",
    associatedCases: ["Case 658931", "Case 660121"]
  },
  {
    id: 12,
    domain: "Housing & Tenant Protections",
    priority: "Moderate",
    title: "Bar Summary Detainer for PDAs",
    description: "Prohibit Public Development Authorities (PDAs) from using summary Unlawful Detainer processes without a prior administrative fact-finding hearing.",
    associatedCases: ["Case SCIDpda-2026"]
  },
  {
    id: 13,
    domain: "Housing & Tenant Protections",
    priority: "Moderate",
    title: "Third-Party Rental Assistance Mandatory Acceptance",
    description: "Mandate landlord acceptance of certified third-party rental assistance funds with civil penalties for unjustified refusal or invoice withholding.",
    associatedCases: ["Case SCIDpda-2026"]
  },
  {
    id: 14,
    domain: "Transparency & Accountability",
    priority: "High",
    title: "Body-Cam & Dispatch Record Automatic Release",
    description: "Mandate automatic release of body-cam footage and dispatch logs for all dismissed cases without requiring lengthy PRA litigation.",
    associatedCases: ["Case 660121", "Case 664676"]
  },
  {
    id: 15,
    domain: "Structural & Economic Reform",
    priority: "Gap",
    title: "Economic Detention Root Cause Audit",
    description: "Address labor-data alignment and police-union recruitment bonus metrics that create economic incentives for short-term booking volume.",
    associatedCases: ["Case 664676"]
  }
];

export const DOCUMENT_REPOSITORY: DocumentRef[] = [
  {
    id: "doc-1",
    type: "Master Report",
    title: "Procedural & Institutional Analysis Master Report",
    code: "REP_2026_MASTER",
    date: "May 2026",
    scope: "8 Cases Analyzed (2021–2026)",
    summary: "Consolidates comprehensive procedural and institutional analysis of eight interconnected legal matters in King County and Seattle courts."
  },
  {
    id: "doc-2",
    type: "Network Analysis",
    title: "Procedural Justice & Systems Failure Kumu Social Network Analysis",
    code: "SNA_57_NODES",
    date: "May 2026",
    scope: "57 Nodes, 80 Connections, 8 Metrics",
    summary: "Computes betweenness, closeness, degree, indegree, outdegree, and reach efficiency across cases, agencies, failure modes, and reforms."
  },
  {
    id: "doc-3",
    type: "Compendium",
    title: "Master Case Study Compendium: Procedural Justice & Systems Failure",
    code: "COMP_SEVEN_CASES",
    date: "May 2026",
    scope: "Comprehensive Case-by-Case Breakdown",
    summary: "Detailed stratigraphic audit covering contextual origins, procedural collapse, constitutional breaches, and systemic variables for each case."
  },
  {
    id: "doc-4",
    type: "Legal Audit",
    title: "Forensic Medical Summary: Harborview Medical Center Record Audit",
    code: "MED_AUDIT_2021",
    date: "April 2021",
    scope: "Clinical Findings & CSF Diagnostic Basis",
    summary: "Forensic examination of laboratory findings, CSF cell counts, antibody panels, and the diagnostic transition during 22-day hold."
  },
  {
    id: "doc-5",
    type: "Court Filing",
    title: "Consolidated Civil Action & Procedural Audit Report (Case 22-1-04242-3 SEA)",
    code: "FILING_JUN_2026",
    date: "June 9, 2026",
    scope: "King County Superior Court E-Filing",
    summary: "Consolidated civil filing bringing forth due process, medical battery, and administrative infrastructure claims with prayer for declaratory relief."
  }
];
