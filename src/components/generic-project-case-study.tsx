"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  FileCheck2,
  GitBranch,
  Layers3,
  Play,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Project } from "@/lib/projects";

export function GenericProjectCaseStudy({ project }: { project: Project }) {
  const [workflowId, setWorkflowId] = useState("understand");
  const [architectureId, setArchitectureId] = useState("0");
  const [showNotes, setShowNotes] = useState(false);

  const workflow = [
    {
      id: "understand",
      number: "01",
      title: "Understand",
      short: project.engineeringFocus,
      detail: project.overview,
      icon: Search,
    },
    {
      id: "challenge",
      number: "02",
      title: "Challenge",
      short: project.challenges[0] ?? "Engineering constraint",
      detail: project.challenges[0] ?? "A key engineering constraint for this project.",
      icon: Zap,
    },
    {
      id: "approach",
      number: "03",
      title: "Approach",
      short: project.detail?.proposedSolution[0]?.split(".")[0] ?? "Purpose-led engineering",
      detail: project.detail?.proposedSolution[0] ?? project.overview,
      icon: Sparkles,
    },
    {
      id: "architecture",
      number: "04",
      title: "Architecture",
      short: project.detail?.architecture[0]?.name ?? project.technologies[0],
      detail: project.detail?.architecture[0]?.role ?? `A core technology choice: ${project.technologies[0]}.`,
      icon: GitBranch,
    },
    {
      id: "outcome",
      number: "05",
      title: "Outcome",
      short: project.outcomes[0] ?? "Expected engineering outcome",
      detail: project.outcomes[0] ?? "The intended outcome for this project.",
      icon: FileCheck2,
    },
  ];

  const architecture = project.detail?.architecture.length
    ? project.detail.architecture.map((item, index) => ({
        id: String(index),
        title: item.name,
        short: item.role.split(".")[0],
        detail: item.role,
        icon: index % 2 === 0 ? Layers3 : Braces,
      }))
    : project.technologies.map((technology, index) => ({
        id: String(index),
        title: technology,
        short: "Core technology",
        detail: `${technology} is a core technology choice for this project.`,
        icon: index % 2 === 0 ? Braces : Layers3,
      }));

  const activeWorkflow = workflow.find((item) => item.id === workflowId) ?? workflow[0];
  const activeArchitecture = architecture.find((item) => item.id === architectureId) ?? architecture[0];
  const notes = project.detail?.engineeringConsiderations ?? project.challenges;
  const impact = project.outcomes.slice(0, 5);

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
                {project.title} <span>{project.engineeringFocus}</span>
              </h1>
              <p>{project.description}</p>
              <div className="gofast-actions">
                <a href="#project-workflow" className="gofast-primary">
                  <Play size={16} /> Explore workflow
                </a>
                <a href="#project-architecture" className="gofast-secondary">
                  View architecture <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="gofast-hero-console" aria-label={`${project.title} project proof`}>
              <div className="gofast-console-top">
                <span>PROJECT / WORKFLOW</span>
                <b><i /> {project.status === "Concept" ? "CONCEPT" : "PROFESSIONAL"}</b>
              </div>
              <div className="gofast-proof">
                <div>
                  <strong>{project.status === "Concept" ? "Concept" : "Work"}</strong>
                  <span>{project.status === "Concept" ? "Proposed engineering system" : "Professional project"}</span>
                </div>
                <div>
                  <strong>{project.category}</strong>
                  <span>Project category</span>
                </div>
                <div>
                  <strong>{project.technologies.length}</strong>
                  <span>core technologies</span>
                </div>
              </div>
              <div className="gofast-console-flow" aria-hidden="true">
                <span>PROBLEM</span><i /><b>ENGINEER</b><i /><span>OUTCOME</span>
              </div>
            </div>
          </div>
        </section>

        <section className="gofast-proof-strip" aria-label="Project highlights">
          <div className="container-shell gofast-proof-strip-layout">
            {project.technologies.slice(0, 4).map((technology) => (
              <div key={technology}><b>{technology}</b><span>Core technology</span></div>
            ))}
          </div>
        </section>

        <section id="project-workflow" className="gofast-section gofast-workflow-section">
          <div className="container-shell">
            <div className="gofast-section-heading">
              <span>01 / Interactive workflow</span>
              <h2>One flow. Five decisions.</h2>
              <p>Select a stage to see the project’s engineering logic.</p>
            </div>
            <div className="gofast-workflow-layout">
              <div className="gofast-workflow-tabs" role="tablist" aria-label={`${project.title} workflow stages`}>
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
                  <b>{activeWorkflow.title} stage</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="project-architecture" className="gofast-section gofast-architecture-section">
          <div className="container-shell">
            <div className="gofast-section-heading gofast-section-heading-light">
              <span>02 / System map</span>
              <h2>Tap a node. See the system.</h2>
              <p>Select a component to reveal its role.</p>
            </div>
            <div className="gofast-architecture-layout">
              <div className="gofast-architecture-map" aria-label={`${project.title} architecture map`}>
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
                <div><b>{activeArchitecture.short}</b><i /></div>
              </aside>
            </div>
          </div>
        </section>

        <section className="gofast-section gofast-impact-section">
          <div className="container-shell">
            <div className="gofast-section-heading">
              <span>03 / Impact</span>
              <h2>Proof, without the long paragraph.</h2>
              <p>The strongest intended outcomes for this project.</p>
            </div>
            <div className="gofast-impact-grid">
              {impact.map((item, index) => (
                <article className={index === 0 ? "gofast-impact-featured" : ""} key={item}>
                  {index === 0 ? (
                    <>
                      <span>Primary outcome</span>
                      <strong>{index + 1}</strong>
                      <b>{item}</b>
                      <p>{project.status === "Concept" ? "Expected outcome" : "Professional outcome"}</p>
                    </>
                  ) : (
                    <>
                      <Sparkles size={22} />
                      <b>{item}</b>
                      <p>{project.status === "Concept" ? "Expected outcome" : "Professional outcome"}</p>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gofast-section gofast-notes-section">
          <div className="container-shell gofast-notes-layout">
            <div>
              <span>04 / Engineering notes</span>
              <h2>Engineering decisions, kept visible.</h2>
            </div>
            <div>
              <p>{project.status === "Concept" ? "This project is a proposed concept." : "This project is professional work with confidential details omitted."}</p>
              <button type="button" onClick={() => setShowNotes((value) => !value)}>
                {showNotes ? "Hide engineering notes" : "Read engineering notes"}
                <ArrowRight size={16} />
              </button>
              {showNotes && (
                <div className="gofast-notes-expanded" aria-live="polite">
                  {notes.slice(0, 5).map((note) => <p key={note}>{note}</p>)}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="gofast-contact">
          <div className="container-shell gofast-contact-layout">
            <div>
              <span>Want to discuss this approach?</span>
              <h2>Turn the engineering approach into a clear conversation.</h2>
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
