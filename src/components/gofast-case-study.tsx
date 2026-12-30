"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Braces,
  FileCheck2,
  GitBranch,
  Layers3,
  Play,
  Search,
  Sparkles,
  TestTube2,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Project } from "@/lib/projects";

const workflow = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    short: "Read legacy integration assets",
    detail: "Extract packages, mappings, services, adapters and configuration into a structured engineering view.",
    icon: Search,
  },
  {
    id: "understand",
    number: "02",
    title: "Understand",
    short: "Explain business and technical behavior",
    detail: "Use reusable AI agent skills to identify transaction behavior, transformations and failure handling.",
    icon: Bot,
  },
  {
    id: "document",
    number: "03",
    title: "Document",
    short: "Generate source-grounded documentation",
    detail: "Create business and technical views that help engineers understand the legacy system faster.",
    icon: FileCheck2,
  },
  {
    id: "transform",
    number: "04",
    title: "Transform",
    short: "Guide Go implementation",
    detail: "Translate reviewed integration context into Go-focused implementation and transformation guidance.",
    icon: Braces,
  },
  {
    id: "validate",
    number: "05",
    title: "Validate",
    short: "Support testing and review",
    detail: "Assist unit, transformation and performance testing while keeping engineers in control.",
    icon: TestTube2,
  },
];

const architecture = [
  {
    id: "assets",
    title: "Integration assets",
    short: "Source behavior",
    detail: "webMethods packages, mappings, services, adapters and configuration.",
    icon: Layers3,
  },
  {
    id: "reverse",
    title: "Reverse engineering",
    short: "Extract context",
    detail: "Convert scattered integration artifacts into structured engineering context.",
    icon: GitBranch,
  },
  {
    id: "agents",
    title: "AI agent skills",
    short: "Reusable workflows",
    detail: "Repeatable skills for analysis, transformation, documentation and testing.",
    icon: Sparkles,
  },
  {
    id: "docs",
    title: "Documentation",
    short: "Business + technical",
    detail: "Generate understandable views of behavior, mappings and system intent.",
    icon: FileCheck2,
  },
  {
    id: "go",
    title: "Go guidance",
    short: "Target implementation",
    detail: "Guide Go-focused implementation without treating AI output as unquestioned truth.",
    icon: Braces,
  },
  {
    id: "test",
    title: "Testing",
    short: "Validate behavior",
    detail: "Support unit, transformation and performance validation.",
    icon: TestTube2,
  },
];

export function GoFastCaseStudy({ project }: { project: Project }) {
  const [workflowId, setWorkflowId] = useState(workflow[0].id);
  const [architectureId, setArchitectureId] = useState(architecture[0].id);
  const [showNotes, setShowNotes] = useState(false);
  const activeWorkflow = workflow.find((item) => item.id === workflowId) ?? workflow[0];
  const activeArchitecture = architecture.find((item) => item.id === architectureId) ?? architecture[0];

  return (
    <div className="site-shell gofast-page">
      <Header />
      <main id="main-content">
        <section className="gofast-hero">
          <div className="gofast-grid" aria-hidden="true" />
          <div className="gofast-hero-glow" aria-hidden="true" />
          <div className="container-shell gofast-hero-layout">
            <div className="gofast-hero-copy">
              <Link href="/projects" className="gofast-back">
                <ArrowLeft size={15} /> All projects
              </Link>
              <div className="gofast-status">
                <span><i /> {project.status}</span>
                <b>{project.category}</b>
              </div>
              <h1>
                GoFAST <span>turned legacy integration knowledge into Go momentum.</span>
              </h1>
              <p>
                A reusable accelerator that helped engineers understand webMethods integrations,
                generate documentation and guide Go modernization with AI-assisted workflows.
              </p>
              <div className="gofast-actions">
                <a href="#gofast-workflow" className="gofast-primary">
                  <Play size={16} /> Explore workflow
                </a>
                <a href="#gofast-architecture" className="gofast-secondary">
                  View architecture <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="gofast-hero-console" aria-label="GoFAST project proof">
              <div className="gofast-console-top">
                <span>GOFAST / WORKFLOW</span>
                <b><i /> ACTIVE</b>
              </div>
              <div className="gofast-proof">
                <div>
                  <strong>6 → 2</strong>
                  <span>months average development effort</span>
                </div>
                <div>
                  <strong>AI</strong>
                  <span>agent skills + reverse engineering</span>
                </div>
                <div>
                  <strong>Go</strong>
                  <span>target modernization language</span>
                </div>
              </div>
              <div className="gofast-console-flow" aria-hidden="true">
                <span>LEGACY</span><i /><b>UNDERSTAND</b><i /><span>GO</span>
              </div>
            </div>
          </div>
        </section>

        <section className="gofast-proof-strip" aria-label="Project highlights">
          <div className="container-shell gofast-proof-strip-layout">
            <div><b>Reusable</b><span>AI agent skills</span></div>
            <div><b>Grounded</b><span>source evidence review</span></div>
            <div><b>Faster</b><span>6 months to 2 months</span></div>
            <div><b>Go-focused</b><span>modernization guidance</span></div>
          </div>
        </section>

        <section id="gofast-workflow" className="gofast-section gofast-workflow-section">
          <div className="container-shell">
            <div className="gofast-section-heading">
              <span>01 / Interactive workflow</span>
              <h2>One flow. Five decisions.</h2>
              <p>Select a stage to see what GoFAST did and why it mattered.</p>
            </div>
            <div className="gofast-workflow-layout">
              <div className="gofast-workflow-tabs" role="tablist" aria-label="GoFAST workflow stages">
                {workflow.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={workflowId === item.id}
                      className={workflowId === item.id ? "gofast-workflow-active" : ""}
                      onClick={() => setWorkflowId(item.id)}
                      key={item.id}
                    >
                      <span>{item.number}</span>
                      <Icon size={18} />
                      <b>{item.title}</b>
                      <small>{item.short}</small>
                    </button>
                  );
                })}
              </div>
              <div className="gofast-workflow-detail" role="tabpanel" aria-live="polite">
                <span>{activeWorkflow.number} / {activeWorkflow.title}</span>
                <h3>{activeWorkflow.short}</h3>
                <p>{activeWorkflow.detail}</p>
                <div className="gofast-workflow-connector" aria-hidden="true">
                  <i /><i /><i /><i />
                </div>
                <div className="gofast-workflow-output">
                  <Zap size={16} />
                  <span>Visible output</span>
                  <b>
                    {workflowId === "discover" && "Structured integration context"}
                    {workflowId === "understand" && "Business + technical behavior"}
                    {workflowId === "document" && "Source-grounded documentation"}
                    {workflowId === "transform" && "Go implementation guidance"}
                    {workflowId === "validate" && "Test and review support"}
                  </b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gofast-architecture" className="gofast-section gofast-architecture-section">
          <div className="container-shell">
            <div className="gofast-section-heading gofast-section-heading-light">
              <span>02 / System map</span>
              <h2>Tap a node. See the system.</h2>
              <p>Select a component to reveal its role in the modernization flow.</p>
            </div>
            <div className="gofast-architecture-layout">
              <div className="gofast-architecture-map" aria-label="GoFAST architecture map">
                {architecture.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      className={architectureId === item.id ? "gofast-node-active" : ""}
                      onClick={() => setArchitectureId(item.id)}
                      key={item.id}
                    >
                      <span>0{index + 1}</span>
                      <Icon size={20} />
                      <b>{item.title}</b>
                      <small>{item.short}</small>
                    </button>
                  );
                })}
              </div>
              <aside className="gofast-node-detail" aria-live="polite">
                <span>Selected component</span>
                <h3>{activeArchitecture.title}</h3>
                <p>{activeArchitecture.detail}</p>
                <div>
                  <b>{activeArchitecture.short}</b>
                  <i />
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="gofast-section gofast-impact-section">
          <div className="container-shell">
            <div className="gofast-section-heading">
              <span>03 / Impact</span>
              <h2>Proof, without the long paragraph.</h2>
              <p>The strongest outcomes from the GoFAST work.</p>
            </div>
            <div className="gofast-impact-grid">
              <article className="gofast-impact-featured">
                <span>Development effort</span>
                <strong>6 → 2</strong>
                <b>months average</b>
                <p>Faster modernization effort through reusable AI-assisted workflows.</p>
              </article>
              <article>
                <Sparkles size={22} />
                <b>Reusable AI skills</b>
                <p>Reverse engineering, transformation and documentation workflows.</p>
              </article>
              <article>
                <FileCheck2 size={22} />
                <b>Source-grounded docs</b>
                <p>Business and technical views generated from integration assets.</p>
              </article>
              <article>
                <Braces size={22} />
                <b>Go target</b>
                <p>Implementation guidance for Go-based modernization.</p>
              </article>
              <article>
                <TestTube2 size={22} />
                <b>Test support</b>
                <p>Unit, transformation and performance testing assistance.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="gofast-section gofast-notes-section">
          <div className="container-shell gofast-notes-layout">
            <div>
              <span>04 / Engineering notes</span>
              <h2>AI accelerated the workflow. Engineers kept control.</h2>
            </div>
            <div>
              <p>
                GoFAST was designed to reduce repetitive understanding and documentation work,
                not remove engineering accountability.
              </p>
              <button type="button" onClick={() => setShowNotes((value) => !value)}>
                {showNotes ? "Hide engineering notes" : "Read engineering notes"}
                <ArrowRight size={16} />
              </button>
              {showNotes && (
                <div className="gofast-notes-expanded" aria-live="polite">
                  <p>AI output was reviewed against source integration behavior.</p>
                  <p>Reusable skills were kept explicit, testable and easy to improve.</p>
                  <p>Modernization preserved transaction behavior, mappings and failure handling.</p>
                  <p>Sensitive integration artifacts required appropriate access controls.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="gofast-contact">
          <div className="container-shell gofast-contact-layout">
            <div>
              <span>Want to discuss modernization?</span>
              <h2>Turn legacy integration knowledge into a clear path forward.</h2>
            </div>
            <div>
              <Link href="/#contact" className="gofast-primary">
                Start a conversation <ArrowUpRight size={16} />
              </Link>
              <Link href="/projects" className="gofast-secondary">
                Explore all projects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
