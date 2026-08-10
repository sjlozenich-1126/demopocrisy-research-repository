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
  type: 'Master Report' | 'Compendium' | 'Network Analysis' | 'Legal Audit' | 'Court Filing' | 'Administrative Record' | 'Evidence Docket';
  title: string;
  code: string;
  date: string;
  scope: string;
  summary: string;
  content?: string;
  fileUrl?: string;
  status: 'published' | 'draft' | 'under_review';
  author?: string;
}

export interface AnalysisArticle {
  id: string;
  title: string;
  category: 'Procedural Due Process' | 'Institutional Systems' | 'Forensic Data' | 'Legal Commentary' | 'Case Deep Dive';
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  tags: string[];
  status: 'published' | 'draft' | 'under_review';
  associatedCaseIds?: string[];
  updatedAt?: string;
}
