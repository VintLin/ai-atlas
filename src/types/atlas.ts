export type PhaseId = "phase-1" | "phase-2" | "phase-3";

export type AccentTone = "blue" | "amber" | "emerald" | "rose" | "violet";

export type PriorityLevel = "P0" | "P1" | "P2";

export interface PhaseMeta {
  id: PhaseId;
  index: string;
  name: string;
  englishName: string;
  description: string;
  accent: AccentTone;
}

export interface AppCardItem {
  name: string;
  category: string;
  priority: PriorityLevel;
  icon?: string;
  monogram?: string;
  oneLiner: string;
  whyUse: string;
  installCmd?: string;
  url: string;
}

export interface FeaturedConcept {
  name: string;
  badge: string;
  priority: PriorityLevel;
  plainMeaning: string;
  whenToUse: string;
  exampleCode?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ConceptTier {
  level: string;
  title: string;
  priority: PriorityLevel;
  items: {
    term: string;
    summary: string;
  }[];
}

export interface PitfallItem {
  dimension: string;
  priority: PriorityLevel;
  pitfall: string;
  solution: string;
}

export interface PromptTemplate {
  title: string;
  scenario: string;
  prompt: string;
}

export interface ReferenceLink {
  title: string;
  url: string;
  note: string;
}

export interface AtlasModule {
  id: string;
  index: string;
  phaseId: PhaseId;
  accent: AccentTone;
  title: string;
  englishTitle: string;
  tagline: string;
  readTime: string;
  labTitle: string;
  labHint: string;
  analogy: {
    headline: string;
    detail: string;
  };
  appShowcase?: AppCardItem[];
  featuredConcepts?: FeaturedConcept[];
  comparisonTable?: ComparisonTable;
  conceptTiers: ConceptTier[];
  pitfalls: PitfallItem[];
  prompts: PromptTemplate[];
  references: ReferenceLink[];
  keywords: string[];
}
