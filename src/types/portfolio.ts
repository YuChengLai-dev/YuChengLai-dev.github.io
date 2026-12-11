export type Locale = 'zh' | 'en';

export type TrackMode = 'all' | 'ai' | 'quant';

export type ProjectCategory =
  | 'all'
  | 'ai-agent'
  | 'quant-finance'
  | 'network-data';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  io?: LocalizedText;
  guardrail?: LocalizedText;
}

export interface DeepDiveItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface BenchmarkMetric {
  id: string;
  label: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  beforePct: number;
  afterPct: number;
  highlight: LocalizedText;
  note: LocalizedText;
}

export interface ProjectVisual {
  id: string;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryTag: string;
  tracks: Exclude<TrackMode, 'all'>[];
  period: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  metaPills: string[];
  featuredMetrics: Array<{
    label: LocalizedText;
    value: LocalizedText;
    delta?: LocalizedText;
  }>;
  tags: string[];
  repoUrl?: string;
  overview: {
    challenge: LocalizedText;
    solution: LocalizedText;
    impactBullets: LocalizedText[];
  };
  architecture: ArchitectureNode[];
  deepDive: DeepDiveItem[];
  benchmarks: BenchmarkMetric[];
  visuals?: ProjectVisual[];
}

export interface SkillGroup {
  id: string;
  code: string;
  track: TrackMode;
  title: LocalizedText;
  stackSummary: string;
  applicationCase: LocalizedText;
  skills: Array<{
    name: string;
    detail: LocalizedText;
  }>;
  relatedProjectIds: string[];
}

export interface TimelineItem {
  id: string;
  code: string;
  dateLabel: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  summary: LocalizedText;
  disclosureLabel: LocalizedText;
  details: LocalizedText[];
}

export interface ResumeFileItem {
  id: string;
  track: Exclude<TrackMode, 'all'>;
  label: LocalizedText;
  fileName: string;
  href: string;
}

export interface AboutAngle {
  id: 'identity' | 'approach' | 'beyond';
  code: string;
  tabLabel: LocalizedText;
  quote: LocalizedText;
  paragraphs: LocalizedText[];
  proofCta: {
    label: LocalizedText;
    projectId?: string;
    href?: string;
  };
}

export interface AboutTrait {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  story: LocalizedText;
}

export interface AboutData {
  statusPill: LocalizedText;
  roleLine: LocalizedText;
  angles: AboutAngle[];
  traits: AboutTrait[];
  quickFacts: Array<{
    label: LocalizedText;
    value: LocalizedText;
  }>;
}

export type CertificationFormat = 'certificate' | 'badge';

export type CertificationIssuerKey = 'claude' | 'openai';

export interface CertificationItem {
  id: string;
  code: string;
  issuer: LocalizedText;
  issuerKey: CertificationIssuerKey;
  title: LocalizedText;
  summary: LocalizedText;
  format: CertificationFormat;
  track: TrackMode;
  recipient?: string;
  issuedDate?: LocalizedText;
  issuedDateFull?: LocalizedText;
  verifyUrl?: string;
  pdfSrc?: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: LocalizedText;
  relatedProjectIds: string[];
  keywords: string[];
}

