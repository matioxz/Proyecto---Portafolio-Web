export type Language = "es" | "en";

export type ProjectKind = "web" | "api";

export type Severity = "critical" | "high" | "medium" | "low";

export interface CaseMetric {
  testCasesTotal: number;
  testCasesPassed: number;
  testCasesFailed: number;
  bugsTotal: number;
  bugsBySeverity: Record<Severity, number>;
  endpointsTested?: number;
  modulesCovered?: number;
  evidenceCount: number;
}

export interface DeliverableLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  type: ProjectKind;
  impactLine: string;
  coverImage: string;
  liveUrl: string;
  repoUrl: string;
  summary: string;
  objective: string;
  scope: string[];
  strategy: string[];
  keyFindings: string[];
  whatItShows: string;
  tools: string[];
  metrics: CaseMetric;
  deliverables: DeliverableLink[];
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface LocaleContent {
  locale: Language;
  metaTitle: string;
  nav: {
    home: string;
    about: string;
    approach: string;
    services: string;
    projects: string;
    ai: string;
    skills: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    name: string;
    role: string;
    headline: string;
    subheadline: string;
    supportText: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    body: string;
  };
  approach: {
    title: string;
    bullets: string[];
  };
  services: {
    title: string;
    intro: string;
    items: ServiceItem[];
  };
  projects: {
    title: string;
    intro: string;
    viewCase: string;
  };
  caseSectionTitle: string;
  caseLabels: {
    objective: string;
    whatItShows: string;
    scope: string;
    strategy: string;
    findings: string;
  };
  ai: {
    title: string;
    body: string;
    statement: string;
  };
  skills: {
    title: string;
    groups: SkillGroup[];
  };
  roadmap: {
    title: string;
    text: string;
  };
  feedback: {
    title: string;
    text: string;
  };
  contact: {
    title: string;
    text: string;
    ctas: string[];
  };
  metrics: {
    title: string;
    labels: {
      totalCases: string;
      tested: string;
      failed: string;
      notRun: string;
      passRate: string;
      bugs: string;
      evidence: string;
      modules: string;
      endpoints: string;
    };
  };
  common: {
    viewDeliverables: string;
    viewEvidence: string;
    placeholders: {
      linkedin: string;
      github: string;
      email: string;
      whatsapp: string;
      cv: string;
    };
  };
  caseStudies: CaseStudy[];
}
