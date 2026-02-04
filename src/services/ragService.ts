import { RetrievalQuery, RetrievalResult } from "../types/dto";

export const runRetrieval = async (query: RetrievalQuery): Promise<RetrievalResult> => {
  return {
    query,
    documents: [
      {
        title: "Competitor scan",
        excerpt: "Key UX flows include chat-first goal intake, file explorer, and live preview.",
        source: "internal-memory"
      }
    ]
  };
};
