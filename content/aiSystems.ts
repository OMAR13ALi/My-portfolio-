import type { AiSystemStory } from "@/types/content";

export const minsatRagStory = {
  label: "MINSAT local RAG assistant",
  context:
    "Within MINSAT, a local retrieval-augmented generation system helped the charging team identify claims and operational workflows from internal material.",
  summary:
    "Documents are divided into chunks, converted into embeddings, and stored for retrieval. A relevant query retrieves context for a local language model, which produces a grounded response.",
  conceptual: true,
  stages: [
    {
      id: "documents",
      label: "Documents",
      description: "Internal source material",
    },
    {
      id: "chunks",
      label: "Chunks",
      description: "Focused text segments",
    },
    {
      id: "embeddings",
      label: "Embeddings",
      description: "Semantic representations",
    },
    {
      id: "vector-store",
      label: "Vector Store",
      description: "Searchable context index",
    },
    {
      id: "retrieval",
      label: "Retrieval",
      description: "Relevant context selection",
    },
    {
      id: "local-llm",
      label: "Local LLM",
      description: "Local response generation",
    },
    {
      id: "response",
      label: "Response",
      description: "Grounded team output",
    },
  ],
} as const satisfies AiSystemStory;
