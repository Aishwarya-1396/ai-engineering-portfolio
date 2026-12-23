export type ProjectCategory = "AI Platforms" | "Developer Tools" | "Knowledge Systems" | "Enterprise Systems";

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
};

export const projects: Project[] = [
  {
    slug: "ai-enterprise-integration-intelligence-platform",
    title: "AI Enterprise Integration Intelligence Platform",
    description: "An intelligent control layer for understanding, mapping and accelerating enterprise integrations.",
    category: "AI Platforms",
    technologies: ["Python", "LLMs", "Go", "Enterprise APIs"],
    status: "Concept",
    engineeringFocus: "AI-assisted integration discovery and architecture mapping",
    overview:
      "A concept for a governed intelligence platform that helps teams discover integration flows, understand dependencies and identify modernization opportunities across complex enterprise environments.",
    challenges: [
      "Unifying fragmented integration metadata",
      "Grounding AI analysis in authoritative enterprise context",
      "Preserving trust through traceable recommendations",
    ],
    outcomes: [
      "A structured map of applications, APIs and message flows",
      "AI-assisted analysis of integration patterns and risks",
      "Faster architecture reviews with explicit evidence",
    ],
  },
  {
    slug: "ai-go-code-review-assistant",
    title: "AI Go Code Review Assistant",
    description: "Context-aware code analysis that helps engineering teams improve quality and consistency.",
    category: "Developer Tools",
    technologies: ["Go", "LLMs", "Static Analysis", "Git"],
    status: "Concept",
    engineeringFocus: "Reliable AI-assisted code review for Go engineering",
    overview:
      "A concept for a code review assistant tuned for Go repositories, combining static analysis and repository context to produce focused, explainable review guidance.",
    challenges: [
      "Reducing noisy or generic suggestions",
      "Understanding package boundaries and concurrency patterns",
      "Keeping review guidance consistent across repositories",
    ],
    outcomes: [
      "Contextual review comments tied to relevant code",
      "Clear separation of verified findings and suggestions",
      "Reusable engineering-quality conventions",
    ],
  },
  {
    slug: "ai-documentation-knowledge-assistant",
    title: "AI Documentation & Knowledge Assistant",
    description: "Retrieval-grounded discovery across technical documentation and organizational context.",
    category: "Knowledge Systems",
    technologies: ["RAG", "Vector Search", "LLMs", "Python"],
    status: "Concept",
    engineeringFocus: "Grounded retrieval and knowledge quality",
    overview:
      "A concept for a documentation assistant that retrieves evidence from approved technical sources and provides concise answers with clear provenance.",
    challenges: [
      "Preventing unsupported or stale answers",
      "Retrieving across heterogeneous documentation",
      "Citing evidence without exposing sensitive context",
    ],
    outcomes: [
      "Source-cited answers for technical knowledge",
      "A measurable retrieval and answer quality workflow",
      "Safer onboarding and operational discovery",
    ],
  },
  {
    slug: "go-enterprise-messaging-framework",
    title: "Go Enterprise Messaging Framework",
    description: "A reusable foundation for reliable, observable and scalable enterprise message processing.",
    category: "Enterprise Systems",
    technologies: ["Golang", "Messaging", "Observability", "IBM MQ"],
    status: "Concept",
    engineeringFocus: "Resilient concurrency and enterprise messaging patterns",
    overview:
      "A concept for a Go framework that standardizes enterprise message consumption, error handling, retries and operational visibility for production integrations.",
    challenges: [
      "Balancing throughput with controlled concurrency",
      "Providing consistent retry and dead-letter behavior",
      "Making broker interactions observable by design",
    ],
    outcomes: [
      "Reusable adapters and processing contracts",
      "Built-in metrics, tracing and structured logs",
      "Predictable failure handling across services",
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

