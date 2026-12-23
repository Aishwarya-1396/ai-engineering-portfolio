import { ArrowUpRight, Brain, Code2, Database, Network, Terminal } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: string;
  status: "Concept" | "In Development" | "Live";
};

const icons = [Brain, Code2, Database, Terminal, Network];

export function ProjectCard({ project }: { project: Project }) {
  const Icon = icons[Number(project.icon) - 1] ?? Brain;

  return (
    <article className="project-card">
      <div className="project-visual">
        <div className="project-grid" />
        <span className="project-index">{project.icon}</span>
        <div className="project-icon"><Icon size={34} strokeWidth={1.2} /></div>
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span className={`project-status status-${project.status.toLowerCase().replace(" ", "-")}`}>
            {project.status}
          </span>
          <div className="project-tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a href="#contact" aria-label={`Explore ${project.title}`}>
          View concept <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}
