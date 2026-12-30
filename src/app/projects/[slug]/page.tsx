import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Brain, Code2, Database, Network } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { LogIntelligenceDemo } from "@/components/log-intelligence-demo";
import { projects } from "@/lib/projects";
import { Footer } from "@/components/footer";
import { GoFastCaseStudy } from "@/components/gofast-case-study";
import { GenericProjectCaseStudy } from "@/components/generic-project-case-study";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
    keywords: [
      project.category,
      ...project.technologies,
      "AI engineering",
      "Go backend engineering",
    ],
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} | Aishwarya`,
      description: project.description,
      type: "article",
      url: `/projects/${slug}`,
    },
    twitter: {
      card: "summary",
      title: `${project.title} | Aishwarya`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug) ?? notFound();

  const icons = {
    "gofast-ai-assisted-webmethods-to-go-modernization": Code2,
    "ai-enterprise-integration-intelligence-platform": Brain,
    "ai-go-code-review-assistant": Code2,
    "ai-documentation-knowledge-assistant": Database,
    "go-enterprise-messaging-framework": Network,
  };
  const Icon = icons[project.slug as keyof typeof icons] ?? Brain;
  const statusClass = project.status === "Concept" ? "status-concept" : "status-professional";
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  if (project.slug === "gofast-ai-assisted-webmethods-to-go-modernization") {
    return <GoFastCaseStudy project={project} />;
  }

  return <GenericProjectCaseStudy project={project} />;

  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <section className="project-detail-hero">
          <div className="project-page-grid-bg" aria-hidden="true" />
          <div className="container-shell project-detail-layout">
            <div className="project-detail-copy">
              <Link href="/projects" className="project-back-link">
                <ArrowLeft size={15} /> All projects
              </Link>
              <div className="project-detail-meta">
                <span className={`project-status ${statusClass}`}>{project.status}</span>
                <span>{project.category}</span>
              </div>
              <h1>{project.title}</h1>
              <p>{project.description}</p>
              <div className="project-tags project-detail-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
            <div className="project-detail-visual" aria-hidden="true">
              <div className="project-grid" />
              <span className="project-detail-orbit project-detail-orbit-one" />
              <span className="project-detail-orbit project-detail-orbit-two" />
              <span className="project-detail-signal project-detail-signal-one" />
              <span className="project-detail-signal project-detail-signal-two" />
              <div className="project-icon"><Icon size={42} strokeWidth={1.2} /></div>
            </div>
          </div>
        </section>

        <section className="section-block section-bordered">
          <div className="container-shell project-detail-grid">
            <div className="project-detail-overview">
              <span className="project-detail-label">01 / Overview</span>
              <h2>{project.engineeringFocus}</h2>
              <p>{project.overview}</p>
            </div>
            <aside className="project-detail-sidebar">
              <span className="project-detail-label">Project status</span>
              <strong>{project.status}</strong>
              <p>
                {project.status === "Concept"
                  ? "This is a concept project and has not been represented as completed or deployed."
                  : "This is professional work from my resume. Confidential client details are omitted."}
              </p>
            </aside>
          </div>
        </section>

        <section className="section-block">
          <div className="container-shell project-detail-panels">
            <article>
              <span className="project-detail-label">02 / Engineering challenges</span>
              <ul>
                {project.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
              </ul>
            </article>
            <article>
              <span className="project-detail-label">03 / Intended outcomes</span>
              <ul>
                {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </article>
          </div>
          {project.detail && (
            <div className="container-shell project-deep-dive">
              <section className="project-deep-section">
                <span className="project-detail-label">04 / Problem statement</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "Investigating failures across distributed integration systems"
                    : "Modernizing legacy integration at scale"}
                </h2>
                <div className="project-prose-grid">
                  {project.detail!.problemStatement.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="project-deep-section">
                <span className="project-detail-label">05 / Proposed solution</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "AI assistance grounded in integration evidence"
                    : "An AI-assisted Go modernization workflow"}
                </h2>
                <div className="project-prose-grid">
                  {project.detail!.proposedSolution.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="project-deep-section">
                <span className="project-detail-label">06 / Key capabilities</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "Focused support for incident investigation"
                    : "A reusable modernization workflow"}
                </h2>
                <div className="project-capability-grid">
                  {project.detail!.keyCapabilities.map((capability, index) => (
                    <article key={capability}>
                      <span>0{index + 1}</span>
                      <h3>{capability}</h3>
                    </article>
                  ))}
                </div>
              </section>

              <section id="architecture" className="project-deep-section">
                <span className="project-detail-label">07 / High-level architecture</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "Illustrative concept architecture"
                    : "Professional work architecture"}
                </h2>
                {project.slug === "ai-enterprise-integration-intelligence-platform" ? (
                  <ArchitectureDiagram />
                ) : (
                  <div className="project-architecture" aria-label="Illustrative project architecture">
                    {project.detail!.architecture.map((component, index) => (
                      <div className="project-architecture-node" key={component.name}>
                        <span>0{index + 1}</span>
                        <b>{component.name}</b>
                        <p>{component.role}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {project.slug === "ai-enterprise-integration-intelligence-platform" && (
                <section id="ai-log-demo" className="project-deep-section">
                  <span className="project-detail-label">08 / Interactive log intelligence demo</span>
                  <h2>Investigate a sample enterprise integration incident</h2>
                  <LogIntelligenceDemo />
                </section>
              )}

              <section className="project-deep-section">
                <span className="project-detail-label">09 / Technology stack</span>
                <h2>Purpose-led technology choices</h2>
                <div className="project-stack-grid">
                  {project.detail!.technologyStack.map((technology) => (
                    <article key={technology.name}>
                      <h3>{technology.name}</h3>
                      <p>{technology.role}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="project-deep-section">
                <span className="project-detail-label">10 / Engineering considerations</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "Designing for trust, resilience and control"
                    : "Engineering decisions and constraints"}
                </h2>
                <div className="project-consideration-grid">
                  {project.detail!.engineeringConsiderations.map((consideration) => (
                    <p key={consideration}>{consideration}</p>
                  ))}
                </div>
              </section>

              <section className="project-deep-section">
                <span className="project-detail-label">11 / Development roadmap</span>
                <h2>
                  {project.slug === "ai-enterprise-integration-intelligence-platform"
                    ? "A phased concept roadmap"
                    : "Delivery phases"}
                </h2>
                <div className="project-roadmap">
                  {project.detail!.roadmap.map((item, index) => (
                    <article key={item.phase}>
                      <span>{item.phase}</span>
                      <b>0{index + 1}</b>
                      <h3>{item.title}</h3>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}
          {!project.detail && (
            <div className="container-shell project-deep-dive">
              <section className="project-deep-section">
                <span className="project-detail-label">04 / Technology stack</span>
                <h2>Purpose-led technology choices</h2>
                <div className="project-generic-stack">
                  {project.technologies.map((technology, index) => (
                    <article key={technology}>
                      <span>0{index + 1}</span>
                      <h3>{technology}</h3>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}
          <nav className="container-shell project-pagination" aria-label="Project navigation">
            <Link href={`/projects/${previousProject.slug}`} className="project-pagination-link">
              <ArrowLeft size={16} />
              <span><small>Previous project</small>{previousProject.title}</span>
            </Link>
            <Link href={`/projects/${nextProject.slug}`} className="project-pagination-link project-pagination-next">
              <span><small>Next project</small>{nextProject.title}</span>
              <ArrowRight size={16} />
            </Link>
          </nav>
          <div className="container-shell project-detail-cta">
            <p>Interested in the engineering approach?</p>
            <Link href="/#contact">
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
