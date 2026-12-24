import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";
import { ProjectFilter } from "@/components/project-filter";
import { projects } from "@/lib/projects";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Concept projects in AI engineering, Go systems, knowledge platforms and enterprise integration.",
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
        <section className="projects-hero">
          <div className="project-page-grid-bg" aria-hidden="true" />
          <div className="container-shell project-page-hero-layout">
            <Link href="/" className="project-back-link">
              <ArrowLeft size={15} /> Back to portfolio
            </Link>
            <div>
              <span className="project-page-kicker">03 / Project archive</span>
              <h1>Engineering concepts<br />built for real problems.</h1>
            </div>
            <p>
              An evolving collection of AI and Go systems concepts focused on
              enterprise integration, developer experience and reliable
              architecture.
            </p>
          </div>
        </section>

        <section className="section-block section-bordered project-page-section">
          <div className="container-shell">
            <div className="project-page-heading">
              <div>
                <span>Selected concepts</span>
                <h2>Project showcase</h2>
              </div>
              <p>{projects.length} concepts / Concept status</p>
            </div>
            <ProjectFilter projects={projects} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
