import { ArrowUpRight, Brain, Code2, Database, Network, Terminal } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: string;
};

const icons = [Brain, Code2, Database, Terminal, Network];

export function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const Icon = icons[Number(project.icon) - 1] ?? Brain;

  return (
    <article className={featured ? "project-card project-featured" : "project-card"}>
      <div className="project-visual">
        <div className="project-grid" />
        <span className="project-index">{project.icon}</span>
        <div className="project-icon"><Icon size={featured ? 42 : 32} strokeWidth={1.2} /></div>
      </div>
      <div className="project-content">
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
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
