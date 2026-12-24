import {
  ArrowUpRight,
  Blocks,
  Brain,
  ChevronDown,
  Code2,
  Cpu,
  Mail,
  Network,
  Search,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { EngineeringSkillsDashboard } from "@/components/engineering-skills-dashboard";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { projects as conceptProjects } from "@/lib/projects";
import { Footer } from "@/components/footer";
import { GoEngineeringIllustration } from "@/components/go-engineering-illustration";

const expertise = [
  {
    icon: Brain,
    number: "01",
    title: "AI & LLM Engineering",
    copy: "Grounded retrieval, model orchestration and AI-assisted workflows built around practical engineering outcomes.",
    tags: ["LLMs", "RAG", "Agents"],
  },
  {
    icon: Terminal,
    number: "02",
    title: "Go Backend Engineering",
    copy: "Concurrent services, clear APIs and maintainable backend components engineered for production.",
    tags: ["Golang", "APIs", "Microservices"],
  },
  {
    icon: Network,
    number: "03",
    title: "Distributed Systems",
    copy: "Message-driven workflows, bounded concurrency and resilient behavior across distributed boundaries.",
    tags: ["Messaging", "Concurrency", "Transactions"],
  },
  {
    icon: Blocks,
    number: "04",
    title: "Enterprise Integration",
    copy: "Connecting applications and transaction flows through IBM MQ, Solace, APIs and database-backed processes.",
    tags: ["IBM MQ", "Solace", "Oracle"],
  },
  {
    icon: Zap,
    number: "05",
    title: "Production Reliability & Engineering Automation",
    copy: "Practical testing, delivery automation and operational patterns that keep systems predictable.",
    tags: ["CI/CD", "Docker", "Observability"],
  },
  {
    icon: Code2,
    number: "06",
    title: "Full Stack Development & Developer Tooling",
    copy: "Responsive engineering interfaces and focused developer tools for investigation, review and knowledge workflows.",
    tags: ["React", "Next.js", "TypeScript"],
  },
];

export default function Home() {
  return (
    <div className="site-shell">
      <Header />

      <main id="main-content">
        <section id="home" className="hero-section">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="container-shell hero-layout">
            <div className="hero-copy">
              <div className="availability-pill">
                <span className="status-dot" />
                AI Engineer · Go Backend Engineer · Solution Architect
              </div>
              <h1>
                I build <span>AI-powered</span> products that work in production.
              </h1>
              <p className="hero-intro">
                Go backend systems, grounded AI and enterprise integration designed for scale,
                traceability and operational reality.
              </p>
              <div className="hero-tech-row" aria-label="Core technologies">
                <span>Go</span>
                <span>LLMs &amp; RAG</span>
                <span>Distributed Systems</span>
                <span>Enterprise Integration</span>
              </div>
              <div className="hero-actions">
                <a href="#projects" className="primary-button">
                  Explore Projects <ArrowUpRight size={17} />
                </a>
                <a href="#contact" className="secondary-button">
                  Contact Me
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Engineering systems overview">
              <GoEngineeringIllustration />
            </div>
          </div>
          <div className="container-shell key-strengths-bar" aria-label="Key strengths">
            <strong>Key Strengths</strong>
            <span><Code2 size={22} /><b>Go &amp; Modern Engineering</b></span>
            <span><Brain size={22} /><b>Generative AI &amp; AI Agents</b></span>
            <span><Blocks size={22} /><b>Enterprise Integration</b></span>
            <span><ShieldCheck size={22} /><b>Reliable &amp; Scalable Systems</b></span>
          </div>
        </section>

        <section id="about" className="section-block about-section">
          <div className="container-shell">
            <SectionHeading eyebrow="01 / About" title="Systems first. Intelligence applied with purpose." />
            <div className="about-layout">
              <p className="about-lead">
                I combine <strong>AI engineering</strong> with <strong>production-grade Go</strong>
                so intelligent features sit on systems that remain observable, resilient and maintainable.
              </p>
              <div className="journey-grid">
                <article>
                  <span>01</span>
                  <h3>Design the system</h3>
                  <p>Start with clear boundaries, transaction behavior and maintainable backend contracts.</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>Engineer the integration</h3>
                  <p>Connect messaging, APIs and enterprise systems with concurrency and failure handling.</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>Add grounded intelligence</h3>
                  <p>Use retrieval and LLM workflows where evidence, traceability and operator control matter.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="section-block section-bordered">
          <div className="container-shell">
            <SectionHeading eyebrow="02 / Capabilities" title="Practical capability across AI and backend engineering." />
            <div className="expertise-grid">
              {expertise.map((item) => (
                <article className="expertise-card" key={item.title}>
                  <div className="card-topline">
                    <item.icon size={22} strokeWidth={1.6} />
                    <span>{item.number}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <div className="tag-row">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <details className="expertise-details">
                    <summary>
                      View capabilities <ChevronDown size={14} />
                    </summary>
                    <p>
                      Focused on practical architecture, maintainability and measurable
                      production outcomes across this engineering domain.
                    </p>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-block section-bordered">
          <div className="container-shell">
            <SectionHeading
              eyebrow="03 / Selected work"
              title="Systems with purpose."
              action={<Link href="/projects">View all projects <ArrowUpRight size={15} /></Link>}
            />
            <div className="projects-grid">
              {conceptProjects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={`0${index + 1}`}
                  key={project.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="ai-lab" className="section-block">
          <div className="container-shell">
            <SectionHeading eyebrow="04 / AI Lab" title="Applied intelligence, not experiments." />
            <div className="lab-layout">
              <div className="lab-console">
                <div className="console-header">
                  <span><i /><i /><i /></span>
                  <p>AI_WORKFLOW / 01</p>
                </div>
                <div className="console-body">
                  <div className="console-row"><span>01</span><b>Context</b><p>Retrieve grounded enterprise knowledge</p></div>
                  <div className="console-row"><span>02</span><b>Reason</b><p>Orchestrate models and tools securely</p></div>
                  <div className="console-row"><span>03</span><b>Execute</b><p>Turn insights into reliable actions</p></div>
                  <div className="console-row"><span>04</span><b>Observe</b><p>Measure quality, latency and outcomes</p></div>
                </div>
              </div>
              <div className="lab-copy">
                <p className="large-copy">
                  I explore how AI can become a dependable part of real software systems:
                  grounded, observable and designed around human workflows.
                </p>
                <div className="lab-points">
                  <div><Search size={18} /><span>Retrieval & knowledge systems</span></div>
                  <div><Cpu size={18} /><span>LLM orchestration & agents</span></div>
                  <div><Zap size={18} /><span>AI-assisted developer workflows</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="engineering-skills" className="section-block section-bordered">
          <div className="container-shell">
            <SectionHeading eyebrow="05 / Engineering" title="Technology choices grounded in reality." />
            <div className="engineering-layout">
              <div className="stack-panel">
                <div className="panel-label">Technical skills</div>
                <EngineeringSkillsDashboard />
              </div>
              <div className="architecture-panel">
                <div className="panel-label">Architecture principles</div>
                <ol>
                  <li><span>01</span><div><b>Explicit boundaries</b><p>Clear contracts between teams, services and domains.</p></div></li>
                  <li><span>02</span><div><b>Operational visibility</b><p>Metrics, traces and logs designed from the start.</p></div></li>
                  <li><span>03</span><div><b>Failure as a feature</b><p>Resilience through timeouts, retries and graceful degradation.</p></div></li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="insights" className="section-block">
          <div className="container-shell">
            <SectionHeading eyebrow="06 / Engineering principles" title="What guides the implementation." />
            <div className="insights-grid">
              {[
                ["Architecture", "Separate boundaries, then make system behavior observable"],
                ["Go", "Control concurrency and failure instead of assuming happy paths"],
                ["AI Systems", "Ground every answer and expose evidence behind every result"],
              ].map(([category, title], index) => (
                <article className="insight-card" key={title}>
                  <div><span>{category}</span><time>0{index + 1}</time></div>
                  <h3>{title}</h3>
                  <span className="insight-card-topic">Engineering principle</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container-shell contact-layout">
            <div>
              <span className="contact-kicker">07 / Contact</span>
              <h2>Let&apos;s build.</h2>
              <p>Start a conversation about your next system.</p>
            </div>
            <div className="contact-links">
              {siteConfig.contactEmail && (
                <a href={`mailto:${siteConfig.contactEmail}`}><Mail size={17} /> Email <ArrowUpRight size={16} /></a>
              )}
              {siteConfig.githubUrl && (
                <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={16} /></a>
              )}
              {siteConfig.linkedinUrl && (
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer"><Network size={17} /> LinkedIn <ArrowUpRight size={16} /></a>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
