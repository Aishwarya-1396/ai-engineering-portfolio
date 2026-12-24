export type ArchitectureComponent = {
  id: "sources" | "processing" | "ai" | "data" | "presentation";
  name: string;
  purpose: string;
  responsibilities: string[];
  technologies: string[];
  dataFlow: string;
  tone: "blue" | "violet" | "teal";
};

export const architectureComponents: ArchitectureComponent[] = [
  {
    id: "sources",
    name: "Enterprise Log Sources",
    purpose: "Capture operational evidence from enterprise messaging and application systems.",
    responsibilities: [
      "Emit Go application logs",
      "Publish Solace messaging events",
      "Publish IBM MQ integration events",
    ],
    technologies: ["Go", "Solace", "IBM MQ", "Structured Logs"],
    dataFlow: "Log events flow from enterprise sources into the Go processing layer.",
    tone: "blue",
  },
  {
    id: "processing",
    name: "Go Processing Layer",
    purpose: "Ingest, normalize and correlate enterprise log activity into transaction context.",
    responsibilities: [
      "Log ingestion",
      "Parsing and validation",
      "Transaction correlation",
      "Error pattern detection",
    ],
    technologies: ["Go", "Streaming", "Schema Validation", "Correlation Rules"],
    dataFlow: "Processed events and transaction context move to AI analysis and the data layer.",
    tone: "blue",
  },
  {
    id: "ai",
    name: "AI Intelligence Layer",
    purpose: "Generate evidence-grounded analysis and troubleshooting guidance.",
    responsibilities: [
      "LLM integration",
      "RAG retrieval",
      "Error classification",
      "Root cause analysis",
      "AI recommendations",
    ],
    technologies: ["LLMs", "RAG", "Vector Search", "Prompt Controls"],
    dataFlow: "The AI layer reads transaction evidence and returns insights to storage and presentation.",
    tone: "violet",
  },
  {
    id: "data",
    name: "Data Layer",
    purpose: "Provide durable storage for transaction evidence, history and analysis results.",
    responsibilities: [
      "PostgreSQL",
      "Transaction metadata",
      "Historical logs",
      "Analysis results",
    ],
    technologies: ["PostgreSQL", "Structured Storage", "Retention Policies"],
    dataFlow: "The supporting data layer is shared by processing, AI analysis and dashboard views.",
    tone: "teal",
  },
  {
    id: "presentation",
    name: "Presentation Layer",
    purpose: "Present incidents and AI-supported insights through an investigation workspace.",
    responsibilities: [
      "Interactive dashboard",
      "Incident monitoring",
      "Transaction insights",
      "AI recommendations",
    ],
    technologies: ["React", "TypeScript", "Data Visualization"],
    dataFlow: "Stored evidence and AI insights are visualized for incident investigation.",
    tone: "blue",
  },
];
