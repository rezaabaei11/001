export type GoalIntent = {
  goal: string;
  constraints: string[];
};

export type ResearchResult = {
  intent: GoalIntent;
  summary: string;
  sources: string[];
};

export type RetrievalQuery = {
  query: string;
  tags?: string[];
};

export type RetrievalResult = {
  query: RetrievalQuery;
  documents: Array<{
    title: string;
    excerpt: string;
    source: string;
  }>;
};
