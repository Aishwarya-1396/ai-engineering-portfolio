import { ArrowUpRight, Brain, Code2, Database, Network } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index = "01",
  className = "",
}: {
  project: Project;
  index?: string;
  className?: string;
}) {
  const icons = {
    "gofast-ai-assisted-webmethods-to-go-modernization": Code2,
    "ai-enterprise-integration-intelligence-platform": Brain,
    "ai-go-code-review-assistant": Code2,
    "ai-documentation-knowledge-assistant": Database,
    "go-enterprise-messaging-framework": Network,
  };
  const Icon = icons[project.slug as keyof typeof icons] ?? Brain;
  const statusClass = project.status === "Concept" ? "status-concept" : "status-professional";

  return (
    <article className={`project-card ${index === "01" ? "project-featured" : ""} ${className}`}>
      <div className="project-visual">
        <div className="project-grid" />
        <span className="project-index">{index}</span>
        <div className="project-icon"><Icon size={34} strokeWidth={1.2} /></div>
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className={`project-status ${statusClass}`}>{project.status}</span>
          <div className="project-tags">
            {project.technologies.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-focus">
          <span>Engineering focus</span>
          <p>{project.engineeringFocus}</p>
        </div>
        <Link href={`/projects/${project.slug}`} aria-label={`View details for ${project.title}`}>
          View Details <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
