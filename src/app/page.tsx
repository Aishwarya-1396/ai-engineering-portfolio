import {
  ArrowUpRight,
  Blocks,
  Brain,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Mail,
  Network,
  Search,
  Terminal,
  Zap,
} from "lucide-react";
import { Header } from "@/components/header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site-config";

const expertise = [
  {
    icon: Brain,
    number: "01",
    title: "AI Engineering",
    copy: "Designing production-ready intelligence with retrieval, agents and model orchestration.",
    tags: ["LLMs", "RAG", "Agents"],
  },
  {
    icon: Terminal,
    number: "02",
    title: "Go Backend Engineering",
    copy: "Building concurrent, maintainable services engineered for speed and operational clarity.",
    tags: ["Golang", "APIs", "Microservices"],
  },
  {
    icon: Network,
    number: "03",
    title: "Distributed Systems",
    copy: "Architecting resilient workflows, event-driven platforms and observable infrastructure.",
    tags: ["Events", "Concurrency", "Cloud"],
  },
  {
    icon: Blocks,
    number: "04",
    title: "Enterprise Integration",
    copy: "Connecting complex systems through secure, scalable and well-governed interfaces.",
    tags: ["APIs", "Messaging", "Architecture"],
  },
];

const projects = [
  {
    title: "AI Enterprise Integration Intelligence Platform",
    description: "An intelligent control layer for understanding, mapping and accelerating enterprise integrations.",
    tags: ["AI", "Go", "Enterprise"],
    icon: "01",
    status: "Concept" as const,
  },
  {
    title: "AI Go Code Review Assistant",
    description: "Context-aware code analysis that helps engineering teams improve quality and consistency.",
    tags: ["Go", "LLM", "Developer Tools"],
    icon: "02",
    status: "Concept" as const,
  },
  {
    title: "AI Knowledge Assistant",
    description: "Retrieval-grounded knowledge discovery across technical documentation and organizational context.",
    tags: ["RAG", "Vector Search", "AI"],
    icon: "03",
    status: "Concept" as const,
  },
  {
    title: "AI Developer Productivity Platform",
    description: "An integrated engineering workspace for accelerating analysis, implementation and delivery.",
    tags: ["Agents", "Automation", "DevEx"],
    icon: "04",
    status: "Concept" as const,
  },
  {
    title: "Go Enterprise Messaging Framework",
    description: "A reusable foundation for reliable, observable and scalable enterprise message processing.",
    tags: ["Golang", "Messaging", "Systems"],
    icon: "05",
    status: "Concept" as const,
  },
];

const stackGroups = [
  {
    label: "Backend & Systems",
    items: ["Golang", "Python", "Distributed systems", "APIs"],
  },
  {
    label: "AI Engineering",
    items: ["Claude", "LLM integration", "RAG", "Agent workflows"],
  },
  {
    label: "Enterprise Integration",
    items: ["IBM MQ", "Solace", "Oracle", "API architecture"],
  },
  {
    label: "Data & Platforms",
    items: ["Oracle", "PostgreSQL", "Kafka", "Docker"],
  },
  {
    label: "Frontend & Delivery",
    items: ["TypeScript", "React", "Next.js", "Developer automation"],
  },
];

export default function Home() {
  return (
    <div className="site-shell">
      <Header />

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="container-shell hero-layout">
            <div className="hero-copy">
              <div className="availability-pill">
                <span className="status-dot" />
                AI Engineering · Go Systems · Enterprise
              </div>
              <h1>
                Engineering
                <br />
                <span>Intelligence.</span>
                <br />
                Building Impact.
              </h1>
              <p className="hero-intro">
                I build intelligent, scalable software at the intersection of
                artificial intelligence and enterprise engineering.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="primary-button">
                  Explore my work <ArrowUpRight size={17} />
                </a>
                <a href="#contact" className="secondary-button">
                  Start a conversation
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Engineering systems overview">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="core-node">
                <Brain size={38} strokeWidth={1.4} />
              </div>
              <div className="system-node node-ai">
                <Brain size={16} />
                <span>AI</span>
              </div>
              <div className="system-node node-go">
                <Terminal size={16} />
                <span>GO</span>
              </div>
              <div className="system-node node-data">
                <Database size={16} />
                <span>DATA</span>
              </div>
              <div className="system-node node-api">
                <Network size={16} />
                <span>API</span>
              </div>
              <div className="visual-readout readout-one">
                <span>SYS.STATUS</span>
                <strong>OPERATIONAL</strong>
              </div>
              <div className="visual-readout readout-two">
                <span>MODE</span>
                <strong>BUILD</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-block about-section">
          <div className="container-shell">
            <SectionHeading eyebrow="01 / About" title="Engineering from systems to intelligence." />
            <div className="about-layout">
              <p className="about-lead">
                I work across backend engineering and enterprise architecture, with a focus on
                building software that is dependable in production and useful to the people who operate it.
              </p>
              <div className="journey-grid">
                <article>
                  <span>01</span>
                  <h3>Build the foundation</h3>
                  <p>Develop maintainable Go services, clear APIs and distributed workflows with reliability in mind.</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>Connect the enterprise</h3>
                  <p>Bridge applications and data through messaging, integration patterns and observable architecture.</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>Add responsible intelligence</h3>
                  <p>Apply LLMs, retrieval and AI-assisted workflows where they improve real engineering outcomes.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="section-block section-bordered">
          <div className="container-shell">
            <SectionHeading eyebrow="02 / Expertise" title="Built for intelligence. Designed for scale." />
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
              action={<a href="#contact">Discuss a project <ArrowUpRight size={15} /></a>}
            />
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard project={project} key={project.title} />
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

        <section id="engineering" className="section-block section-bordered">
          <div className="container-shell">
            <SectionHeading eyebrow="05 / Engineering" title="Technology choices grounded in reality." />
            <div className="engineering-layout">
              <div className="stack-panel">
                <div className="panel-label">Technical skills</div>
                <div className="skill-categories">
                  {stackGroups.map((group) => (
                    <section className="skill-category" key={group.label}>
                      <h3>{group.label}</h3>
                      <div className="skill-list">
                        {group.items.map((item) => <span key={item}>{item}</span>)}
                      </div>
                    </section>
                  ))}
                </div>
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
            <SectionHeading eyebrow="06 / Insights" title="Notes from the engineering frontier." />
            <div className="insights-grid">
              {[
                ["Architecture", "Building agent workflows that stay observable"],
                ["Go", "Practical concurrency patterns for backend services"],
                ["AI Systems", "From retrieval demos to dependable knowledge products"],
              ].map(([category, title], index) => (
                <article className="insight-card" key={title}>
                  <div><span>{category}</span><time>0{index + 1}</time></div>
                  <h3>{title}</h3>
                  <a href="#contact" aria-label={`Read insight: ${title}`}>
                    Read note <ChevronRight size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container-shell contact-layout">
            <div>
              <span className="contact-kicker">07 / Contact</span>
              <h2>Let&apos;s build something<br />that matters.</h2>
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

      <footer>
        <div className="container-shell footer-layout">
          <a href="#home" className="footer-brand"><span>A</span> AI ENGINEERING</a>
          <p>AI Engineer · Go Backend Engineer · Enterprise Solution Builder</p>
          <p>© 2026 Portfolio</p>
        </div>
      </footer>
    </div>
  );
}
