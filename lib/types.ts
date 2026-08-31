export type Category = "Macro" | "AI" | "Markets" | "India";

export type Probabilities = {
  bull: number;
  base: number;
  bear: number;
};

export type ThesisStatus = "active" | "invalidated";

export type CommentCategory =
  | "Challenge the Thesis"
  | "Add Evidence"
  | "Ask a Question"
  | "Alternative View";

export type ThesisUpdate = {
  date: string;
  previous: Probabilities;
  next: Probabilities;
  reason: string;
};

export type Source = {
  label: string;
  href?: string;
};

export type ResearchNote = {
  id: string;
  slug: string;
  title: string;
  thesisLine: string;
  category: Category;
  image: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featured?: boolean;
  currentlyResearching?: boolean;
  relatedThesisId?: string;
  sections: {
    question: string;
    view: string;
    evidence: string[];
    counterargument: string;
    whatCouldChange: string[];
    marketImplications: string;
    historicalContext: string;
    latestUpdate: string;
    bottomLine: string;
  };
  sources: Source[];
  chartIds: string[];
};

export type Thesis = {
  id: string;
  slug: string;
  title: string;
  question: string;
  hypothesis: string;
  currentView: string;
  status: ThesisStatus;
  category: Category;
  image: string;
  timeHorizon: string;
  probabilities: Probabilities;
  evidence: string[];
  counterEvidence: string[];
  alternatives: string[];
  historicalAnalogues: string[];
  secondOrderEffects: string[];
  feedbackLoops: string[];
  catalysts: string[];
  invalidation: string;
  marketImplications: string;
  updates: ThesisUpdate[];
  lesson?: string;
  relatedResearch: string[];
  communitySeed: Probabilities;
};

export type SeedComment = {
  id: string;
  researchId: string;
  author: string;
  isAuthor?: boolean;
  category: CommentCategory;
  body: string;
  parentId?: string;
  likes: number;
  createdAt: string;
};

export type ChartSeries = {
  label: string;
  points: number[];
};

export type QuestionChart = {
  id: string;
  category: Category;
  question: string;
  caption: string;
  unit: string;
  labels: string[];
  series: ChartSeries[];
  sourceNote: string;
};
