"use client";

import { useState } from "react";
import {
  BrainCircuit,
  CloudCog,
  PlugZap,
  Network,
  PanelsTopLeft,
  Terminal,
  type LucideIcon,
} from "lucide-react";

type SkillCategory = {
  id: "backend" | "ai" | "distributed" | "integration" | "reliability" | "fullstack";
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  capabilities: string[];
  technologies: string[];
};

const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    shortTitle: "Go",
    title: "Go Backend Engineering",
    icon: Terminal,
    capabilities: [
      "REST API development",
      "Goroutines and concurrency",
      "Performance optimization",
      "Testing and profiling",
    ],
    technologies: ["Go", "REST APIs", "Goroutines", "Testing", "Profiling"],
  },
  {
    id: "ai",
    shortTitle: "AI",
    title: "AI & LLM Engineering",
    icon: BrainCircuit,
    capabilities: [
      "LLM integration",
      "Prompt engineering",
      "RAG architectures",
      "AI agents",
      "AI-assisted development",
      "AI code review and automation",
    ],
    technologies: ["LLM", "Prompts", "RAG", "Agents", "Automation"],
  },
  {
    id: "distributed",
    shortTitle: "Systems",
    title: "Distributed Systems",
    icon: Network,
    capabilities: [
      "Message-driven architecture",
      "Idempotency",
      "Transaction management",
      "Fault tolerance",
    ],
    technologies: ["IBM MQ", "Solace", "Oracle", "Messaging", "Transactions"],
  },
  {
    id: "integration",
    shortTitle: "Integration",
    title: "Enterprise Integration",
    icon: PlugZap,
    capabilities: [
      "API integration",
      "Messaging workflows",
      "Transaction correlation",
      "Database-backed processes",
    ],
    technologies: ["IBM MQ", "Solace", "Oracle", "REST APIs", "PostgreSQL"],
  },
  {
    id: "reliability",
    shortTitle: "Reliability",
    title: "Production Reliability & Engineering Automation",
    icon: CloudCog,
    capabilities: [
      "Testing and profiling",
      "CI/CD pipelines",
      "Containerized delivery",
      "Operational automation",
    ],
    technologies: ["Azure DevOps", "CI/CD", "Docker", "Linux", "Testing"],
  },
  {
    id: "fullstack",
    shortTitle: "Tooling",
    title: "Full Stack Development & Developer Tooling",
    icon: PanelsTopLeft,
    capabilities: [
      "Responsive web interfaces",
      "Developer workflow tools",
      "Investigation dashboards",
      "AI-assisted review interfaces",
    ],
    technologies: ["React", "Next.js", "TypeScript", "REST APIs", "AI Tools"],
  },
];

export function EngineeringSkillsDashboard() {
  const [selectedId, setSelectedId] = useState<SkillCategory["id"]>("backend");
  const selected =
    skillCategories.find((category) => category.id === selectedId) ??
    skillCategories[0];

  return (
    <div className="skills-dashboard">
      <div className="skills-category-grid" role="group" aria-label="Engineering skill categories">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          const isSelected = selectedId === category.id;

          return (
            <button
              type="button"
              className={`skills-category-card ${isSelected ? "skills-category-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(category.id)}
              key={category.id}
            >
              <span className="skills-category-number">0{index + 1}</span>
              <span className="skills-category-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <span>
                <b>{category.shortTitle}</b>
                <small>{category.title}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="skills-detail" aria-live="polite">
        <div className="skills-detail-head">
          <span>Selected discipline</span>
          <h3>{selected.title}</h3>
        </div>
        <div className="skills-detail-grid">
          <div>
            <span className="skills-detail-label">Engineering capabilities</span>
            <ul>
              {selected.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="skills-detail-label">Tools and technologies</span>
            <div className="skills-tech-row">
              {selected.technologies.map((technology) => (
                <b key={technology}>{technology}</b>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
