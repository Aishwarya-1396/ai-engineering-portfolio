"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, type Project, type ProjectCategory } from "@/lib/projects";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <>
      <div className="project-filter" aria-label="Filter projects by category">
        {projectCategories.map((item) => (
          <button
            type="button"
            className={category === item ? "project-filter-active" : ""}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="projects-grid project-page-grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            project={project}
            index={`0${projects.indexOf(project) + 1}`}
            key={project.slug}
          />
        ))}
      </div>
    </>
  );
}
