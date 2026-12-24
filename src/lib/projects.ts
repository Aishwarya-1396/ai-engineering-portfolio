export type ProjectCategory = "AI Platforms" | "Developer Tools" | "Knowledge Systems" | "Enterprise Systems";

export type ProjectDetail = {
  problemStatement: string[];
  proposedSolution: string[];
  keyCapabilities: string[];
  architecture: Array<{ name: string; role: string }>;
  technologyStack: Array<{ name: string; role: string }>;
  engineeringConsiderations: string[];
  roadmap: Array<{ phase: string; title: string }>;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  status: "Concept";
  engineeringFocus: string;
  overview: string;
  challenges: string[];
  outcomes: string[];
  detail?: ProjectDetail;
};

export const projects: Project[] = [
  {
    slug: "ai-enterprise-integration-intelligence-platform",
    title: "AI Enterprise Integration Intelligence Platform",
    description: "An AI-powered platform for analyzing enterprise integration logs, identifying errors, correlating transactions and assisting incident investigation.",
    category: "AI Platforms",
    technologies: ["Go", "AI/LLMs", "PostgreSQL", "React"],
    status: "Concept",
    engineeringFocus: "AI-assisted log analysis and transaction investigation",
    overview:
      "A concept for an intelligence platform that helps engineers explore enterprise integration logs, identify errors and correlate transactions during incident investigation.",
    challenges: [
      "Normalizing logs from heterogeneous integration systems",
      "Grounding AI analysis in relevant transaction context",
      "Preserving traceability for investigation findings",
    ],
    outcomes: [
      "A focused view of errors across related integration activity",
      "AI-assisted correlation of transactions and investigation evidence",
      "A clearer starting point for incident analysis",
    ],
    detail: {
      problemStatement: [
        "Enterprise integration failures are often spread across application logs, messaging systems, APIs and database activity, making incident investigation slow and highly dependent on specialist knowledge.",
        "Transaction identifiers may be inconsistent or missing across systems, so engineers must manually reconcile timestamps and log formats to understand what happened.",
        "Distributed troubleshooting requires correlating unrelated events across environments while separating a primary failure from downstream symptoms.",
        "Large volumes of operational logs make it difficult to identify meaningful patterns, repeated error signatures and the first point of failure.",
      ],
      proposedSolution: [
        "A concept for an AI-assisted investigation workspace that could ingest and normalize integration logs from relevant systems.",
        "The platform could correlate records using transaction identifiers, timing patterns and configurable routing context, then classify likely error categories.",
        "LLM analysis could be limited to grounded evidence from processed logs and produce concise incident summaries with source references.",
        "Troubleshooting recommendations would remain advisory and require human review before operational action.",
      ],
      keyCapabilities: [
        "Intelligent log analysis",
        "Error classification",
        "Transaction correlation",
        "MQ and messaging failure analysis",
        "AI-generated incident summaries",
        "Evidence-backed troubleshooting recommendations",
      ],
      architecture: [
        { name: "Log ingestion", role: "Receive application and integration events" },
        { name: "Go backend", role: "Orchestrate processing and API workflows" },
        { name: "Processing & correlation", role: "Parse, normalize and link transaction records" },
        { name: "PostgreSQL", role: "Store structured evidence and investigation context" },
        { name: "AI analysis", role: "Classify findings and summarize grounded evidence" },
        { name: "Web dashboard", role: "Present timelines, findings and recommendations" },
        { name: "Observability", role: "Capture platform health, traces and operational signals" },
      ],
      technologyStack: [
        { name: "Go", role: "Backend services, ingestion pipelines and concurrent processing" },
        { name: "LLMs", role: "Grounded error interpretation and incident summary generation" },
        { name: "PostgreSQL", role: "Structured storage for processed logs and correlation results" },
        { name: "React", role: "Responsive investigation dashboards and evidence views" },
        { name: "Observability tools", role: "Metrics, distributed tracing and structured operational logging" },
      ],
      engineeringConsiderations: [
        "Sensitive log data should be minimized, classified and protected through access controls and encryption.",
        "The ingestion and processing design should support bounded concurrency and preserve event ordering where correlation depends on it.",
        "The platform should isolate processing failures, retain traceability and avoid blocking the systems it observes.",
        "AI outputs must be grounded in retrieved evidence, include source references and clearly distinguish inference from observed facts.",
        "Recommendations should remain advisory and require human approval, especially for remediation or operational change.",
        "Scale should be addressed through partitionable ingestion, asynchronous processing and retention policies rather than unbounded log storage.",
      ],
      roadmap: [
        { phase: "Phase 1", title: "Log ingestion and parsing" },
        { phase: "Phase 2", title: "Transaction correlation" },
        { phase: "Phase 3", title: "AI-based error classification" },
        { phase: "Phase 4", title: "Incident summarization" },
        { phase: "Phase 5", title: "Dashboard and observability" },
      ],
    },
  },
  {
    slug: "ai-go-code-review-assistant",
    title: "AI Go Code Review Assistant",
    description: "An AI-powered assistant that reviews Go code for concurrency issues, error handling, resource management, code quality and testing opportunities.",
    category: "Developer Tools",
    technologies: ["Go", "LLMs", "Static Analysis"],
    status: "Concept",
    engineeringFocus: "Reliable AI-assisted code review for Go engineering",
    overview:
      "A concept for a code review assistant tuned for Go repositories, combining static analysis and AI-assisted reasoning to identify maintainability and correctness concerns.",
    challenges: [
      "Reducing noisy or low-confidence suggestions",
      "Understanding package boundaries and concurrency patterns",
      "Distinguishing verified findings from suggested improvements",
    ],
    outcomes: [
      "Contextual review comments tied to relevant code",
      "Clearer review coverage for Go-specific concerns",
      "Reusable engineering guidance for common patterns",
    ],
  },
  {
    slug: "ai-documentation-knowledge-assistant",
    title: "AI Documentation & Knowledge Assistant",
    description: "An intelligent knowledge assistant that searches technical documents and provides contextual answers with source references.",
    category: "Knowledge Systems",
    technologies: ["Go", "RAG", "LLMs", "PostgreSQL"],
    status: "Concept",
    engineeringFocus: "Grounded retrieval and knowledge quality",
    overview:
      "A concept for a technical knowledge assistant that retrieves relevant documents and provides contextual answers with source references.",
    challenges: [
      "Preventing unsupported or stale answers",
      "Retrieving across heterogeneous technical documents",
      "Presenting source evidence without exposing sensitive context",
    ],
    outcomes: [
      "Source-cited answers for technical knowledge",
      "A more structured workflow for document discovery",
      "Clear attribution for retrieved information",
    ],
  },
  {
    slug: "go-enterprise-messaging-framework",
    title: "Go Enterprise Messaging Framework",
    description: "A reusable Go messaging framework demonstrating worker pools, bounded concurrency, connection lifecycle management, retries, idempotency and graceful shutdown.",
    category: "Enterprise Systems",
    technologies: ["Go", "IBM MQ concepts", "Solace concepts", "Oracle"],
    status: "Concept",
    engineeringFocus: "Resilient concurrency and enterprise messaging patterns",
    overview:
      "A concept for a reusable Go framework that explores resilient enterprise message consumption, controlled concurrency and consistent lifecycle management.",
    challenges: [
      "Balancing throughput with controlled concurrency",
      "Applying consistent retry and idempotency behavior",
      "Managing connection lifecycles and graceful shutdown",
    ],
    outcomes: [
      "Reusable messaging adapters and processing contracts",
      "A clear worker-pool and concurrency model",
      "Predictable lifecycle and failure handling patterns",
    ],
  },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI Platforms",
  "Developer Tools",
  "Knowledge Systems",
  "Enterprise Systems",
];

