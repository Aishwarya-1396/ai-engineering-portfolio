import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Brain, Code2, Database, Network } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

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
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const icons = {
    "ai-enterprise-integration-intelligence-platform": Brain,
    "ai-go-code-review-assistant": Code2,
    "ai-documentation-knowledge-assistant": Database,
    "go-enterprise-messaging-framework": Network,
  };
  const Icon = icons[project.slug as keyof typeof icons] ?? Brain;

  return (
    <div className="site-shell">
      <Header />
      <main>
        <section className="project-detail-hero">
          <div className="project-page-grid-bg" aria-hidden="true" />
          <div className="container-shell project-detail-layout">
            <div className="project-detail-copy">
              <Link href="/projects" className="project-back-link">
                <ArrowLeft size={15} /> All projects
              </Link>
              <div className="project-detail-meta">
                <span className="project-status status-concept">{project.status}</span>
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
              <p>This is a concept project and has not been represented as completed or deployed.</p>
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
          <div className="container-shell project-detail-cta">
            <p>Interested in the engineering approach?</p>
            <Link href="/#contact">
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
