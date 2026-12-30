import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { ProjectFilter } from "@/components/project-filter";
import { projectCategories, projects } from "@/lib/projects";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Professional Work & Concepts",
  description:
    "Professional work and concept projects in AI engineering, Go systems, knowledge platforms and enterprise integration.",
  keywords: [
    "AI engineering projects",
    "Go backend projects",
    "enterprise integration",
    "LLM platforms",
    "developer tools",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "AI & Go Engineering Projects | Aishwarya",
    description:
      "Explore concept projects across AI engineering, Go systems, knowledge platforms and enterprise integration.",
    type: "website",
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "AI & Go Engineering Projects | Aishwarya",
    description:
      "Explore concept projects across AI engineering, Go systems and enterprise integration.",
  },
};

export default function ProjectsPage() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content">
        <section className="projects-hero gofast-hero">
          <div className="gofast-grid" aria-hidden="true" />
          <div className="gofast-hero-glow" aria-hidden="true" />
          <div className="container-shell gofast-hero-layout">
            <div className="gofast-hero-copy">
              <Link href="/" className="gofast-back">
                <ArrowLeft size={15} /> Back to portfolio
              </Link>
              <div className="gofast-status">
                <span><i /> Project archive</span>
                <b>Professional work + concepts</b>
              </div>
              <h1>
                Engineering work <span>for real problems.</span>
              </h1>
              <p>
                Professional work and evolving concept projects focused on
                enterprise integration, AI-assisted modernization and reliable architecture.
              </p>
              <div className="gofast-actions">
                <a href="#project-archive" className="gofast-primary">
                  Explore projects <ArrowRight size={16} />
                </a>
                <Link href="/#contact" className="gofast-secondary">
                  Start a conversation <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="gofast-hero-console" aria-label="Project archive proof">
              <div className="gofast-console-top">
                <span>PROJECT / ARCHIVE</span>
                <b><i /> ACTIVE</b>
              </div>
              <div className="gofast-proof">
                <div>
                  <strong>{projects.filter((project) => project.status === "Professional Work").length}</strong>
                  <span>professional work</span>
                </div>
                <div>
                  <strong>{projects.filter((project) => project.status === "Concept").length}</strong>
                  <span>concept projects</span>
                </div>
                <div>
                  <strong>{projectCategories.length - 1}</strong>
                  <span>engineering categories</span>
                </div>
              </div>
              <div className="gofast-console-flow" aria-hidden="true">
                <span>PROBLEM</span><i /><b>ENGINEER</b><i /><span>OUTCOME</span>
              </div>
            </div>
          </div>
        </section>

        <section id="project-archive" className="section-block section-bordered project-page-section">
          <div className="container-shell">
            <div className="project-page-heading">
              <div>
                <span>Professional work & concepts</span>
                <h2>Project archive</h2>
              </div>
              <p>
                {projects.filter((project) => project.status === "Professional Work").length} professional work /
                {" "}{projects.filter((project) => project.status === "Concept").length} concepts
              </p>
            </div>
            <ProjectFilter projects={projects} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
