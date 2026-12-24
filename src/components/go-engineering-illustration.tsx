"use client";

import { useState } from "react";

type DiagramView = "topology" | "pipeline" | "stack";

type NodeSelection = {
  name: string;
  detail: string;
  status: string;
};

const nodeDetails: Record<string, NodeSelection> = {
  ai: { name: "AI & LLM", detail: "Grounded retrieval and agent workflows", status: "Adaptive" },
  api: { name: "API & Events", detail: "Synchronous APIs and asynchronous events", status: "Connected" },
  enterprise: { name: "Enterprise", detail: "MQ, Solace and transaction boundaries", status: "Connected" },
  runtime: { name: "Go Runtime", detail: "Services, APIs and orchestration", status: "Healthy" },
  database: { name: "Databases", detail: "PostgreSQL-backed state and evidence", status: "Available" },
  observability: { name: "Observability", detail: "Logs, metrics and distributed traces", status: "Streaming" },
};

function Box({
  x,
  y,
  width,
  title,
  subtitle,
  accent = false,
  active = false,
  nodeId,
  onSelect,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  subtitle: string;
  accent?: boolean;
  active?: boolean;
  nodeId?: string;
  onSelect?: (nodeId: string) => void;
}) {
  const selectNode = () => {
    if (nodeId) onSelect?.(nodeId);
  };

  return (
    <g
      className="architecture-node"
      role={nodeId ? "button" : undefined}
      tabIndex={nodeId ? 0 : undefined}
      aria-label={nodeId ? `${title}: ${subtitle}` : undefined}
      onMouseEnter={selectNode}
      onFocus={selectNode}
      onClick={selectNode}
      onKeyDown={(event) => {
        if (nodeId && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          selectNode();
        }
      }}
    >
      {active && (
        <rect
          x={x - 5}
          y={y - 5}
          width={width + 10}
          height="82"
          rx="14"
          fill="none"
          stroke="#93c5fd"
          strokeOpacity=".7"
          className="architecture-node-focus"
        />
      )}
      <rect
        x={x}
        y={y}
        width={width}
        height="72"
        rx="10"
        fill={active ? "#1b3f69" : accent ? "#173a66" : "#111b2b"}
        fillOpacity=".98"
        stroke={active ? "#93c5fd" : accent ? "#72a7ff" : "#55779f"}
        strokeWidth={active ? "2" : accent ? "1.5" : "1"}
      />
      {accent && <rect x={x} y={y} width="4" height="72" rx="2" fill="#72a7ff" />}
      <text x={x + 20} y={y + 31} fill="#f7faff" fontSize="15" fontWeight="700">{title}</text>
      <text x={x + 20} y={y + 53} fill="#9fb2cc" fontSize="11">{subtitle}</text>
    </g>
  );
}

function TopologyDiagram({
  activeNode,
  onSelect,
}: {
  activeNode: string;
  onSelect: (nodeId: string) => void;
}) {
  const active = nodeDetails[activeNode] ?? nodeDetails.runtime;

  return (
    <svg className="go-engineering-illustration" viewBox="0 0 700 470" role="img" aria-label="Interactive Go system topology">
      <defs>
        <marker id="topology-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#72a7ff" />
        </marker>
        <linearGradient id="topology-panel" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#111c2b" />
          <stop offset="1" stopColor="#0b121d" />
        </linearGradient>
        <radialGradient id="topology-glow">
          <stop stopColor="#3b82f6" stopOpacity=".28" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="350" cy="248" rx="260" ry="190" fill="url(#topology-glow)" className="topology-glow" />
      <rect x="22" y="14" width="656" height="442" rx="18" fill="url(#topology-panel)" fillOpacity=".96" stroke="#3b5878" />
      <path d="M22 78H678" stroke="#263b55" />
      <circle cx="44" cy="44" r="4" fill="#60a5fa" className="status-pulse" />
      <text x="56" y="48" fill="#91a8c7" fontSize="10" letterSpacing="2">SYSTEM TOPOLOGY</text>
      <rect x="531" y="31" width="125" height="30" rx="15" fill="#10243a" stroke="#3d658b" />
      <circle cx="548" cy="46" r="4" fill="#46d39a" className="status-pulse" />
      <text x="560" y="50" fill="#bbd6f4" fontSize="9" letterSpacing=".8">SYSTEM HEALTHY</text>

      <g fill="none" stroke="#72a7ff" strokeOpacity=".65" strokeWidth="2" markerEnd="url(#topology-arrow)">
        <path d="M174 132H246" className="data-line" />
        <path d="M174 220H246" className="data-line data-line-delay-one" />
        <path d="M174 308H246" className="data-line data-line-delay-two" />
        <path d="M454 176H526" className="data-line data-line-delay-two" />
        <path d="M454 264H526" className="data-line data-line-delay-one" />
      </g>

      <Box x={34} y={96} width={140} title="AI & LLM" subtitle="RAG · Agents" nodeId="ai" active={activeNode === "ai"} onSelect={onSelect} />
      <Box x={34} y={184} width={140} title="API & Events" subtitle="REST · Async" nodeId="api" active={activeNode === "api"} onSelect={onSelect} />
      <Box x={34} y={272} width={140} title="Enterprise" subtitle="MQ · Solace" nodeId="enterprise" active={activeNode === "enterprise"} onSelect={onSelect} />

      <g
        className="architecture-node runtime-node"
        role="button"
        tabIndex={0}
        aria-label="Go Runtime: services and orchestration"
        onMouseEnter={() => onSelect("runtime")}
        onFocus={() => onSelect("runtime")}
        onClick={() => onSelect("runtime")}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect("runtime");
          }
        }}
      >
        {activeNode === "runtime" && (
          <rect x="240" y="98" width="220" height="262" rx="22" fill="none" stroke="#93c5fd" strokeOpacity=".7" className="architecture-node-focus" />
        )}
        <rect x={246} y={104} width={208} height={250} rx="18" fill="#13243a" stroke={activeNode === "runtime" ? "#93c5fd" : "#72a7ff"} strokeWidth="2" />
        <rect x={270} y={128} width="160" height="82" rx="12" fill="#1d4ed8" className="runtime-core" />
        <circle cx="350" cy="169" r="50" fill="#60a5fa" fillOpacity=".08" className="runtime-ring" />
        <text x="350" y="158" fill="#dbeafe" fontSize="10" fontWeight="700" letterSpacing="1.4" textAnchor="middle">GO RUNTIME</text>
        <text x="350" y="181" fill="#ffffff" fontSize="18" fontWeight="800" textAnchor="middle">GO</text>
        <text x="350" y="238" fill="#eef5ff" fontSize="13" fontWeight="700" textAnchor="middle">Services &amp; APIs</text>
        <text x="350" y="266" fill="#9fb2cc" fontSize="11" textAnchor="middle">Concurrency · Lifecycle · Validation</text>
        <text x="350" y="296" fill="#9fb2cc" fontSize="11" textAnchor="middle">Retries · Idempotency · Tracing</text>
        <rect x="300" y="324" width="100" height="18" rx="9" fill="#10243a" stroke="#3d658b" />
        <text x="350" y="337" fill="#72a7ff" fontSize="8" letterSpacing="1" textAnchor="middle">PRODUCTION CORE</text>
      </g>

      <Box x={526} y={140} width={140} title="Databases" subtitle="PostgreSQL" accent nodeId="database" active={activeNode === "database"} onSelect={onSelect} />
      <Box x={526} y={228} width={140} title="Observability" subtitle="Logs · Traces" accent nodeId="observability" active={activeNode === "observability"} onSelect={onSelect} />

      <rect x="34" y="374" width="632" height="58" rx="12" fill="#0a111b" stroke="#263b55" />
      <circle cx="56" cy="403" r="5" fill="#46d39a" className="status-pulse" />
      <text x="72" y="398" fill="#91a8c7" fontSize="9" letterSpacing="1.2">SELECTED COMPONENT</text>
      <text x="72" y="418" fill="#f4f8ff" fontSize="12" fontWeight="700">{active.name}</text>
      <text x="248" y="410" fill="#9fb2cc" fontSize="10">{active.detail}</text>
      <rect x="558" y="389" width="86" height="28" rx="14" fill="#10243a" stroke="#3d658b" />
      <text x="601" y="407" fill="#93c5fd" fontSize="9" letterSpacing=".6" textAnchor="middle">{active.status.toUpperCase()}</text>
    </svg>
  );
}

function PipelineDiagram() {
  return (
    <svg className="go-engineering-illustration" viewBox="0 0 700 470" role="img" aria-label="Go request pipeline">
      <defs>
        <marker id="pipeline-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#72a7ff" />
        </marker>
      </defs>
      <rect x="22" y="14" width="656" height="442" rx="18" fill="#0c1420" fillOpacity=".72" stroke="#314763" />
      <text x="44" y="43" fill="#91a8c7" fontSize="10" letterSpacing="2">REQUEST FLOW</text>
      <text x="44" y="65" fill="#dce8f8" fontSize="13" fontWeight="700">One governed execution path</text>

      <g fill="none" stroke="#72a7ff" strokeWidth="2" markerEnd="url(#pipeline-arrow)">
        <path d="M150 230H194" className="data-line" />
        <path d="M308 230H352" className="data-line data-line-delay-one" />
        <path d="M466 230H510" className="data-line data-line-delay-two" />
      </g>

      <Box x={34} y={194} width={116} title="Clients" subtitle="Web · APIs" />
      <Box x={194} y={194} width={114} title="Go Gateway" subtitle="Validate" accent />
      <Box x={352} y={194} width={114} title="Workers" subtitle="Execute" />
      <Box x={510} y={194} width={156} title="Systems" subtitle="Data · AI · MQ" />

      <g>
        <rect x="34" y="318" width="632" height="84" rx="12" fill="#101a28" stroke="#314763" />
        <text x="58" y="348" fill="#91a8c7" fontSize="10" letterSpacing="1.5">CROSS-CUTTING CONTROLS</text>
        <rect x="58" y="362" width="126" height="26" rx="13" fill="#17283c" stroke="#455b77" />
        <text x="121" y="379" fill="#dce8f8" fontSize="11" textAnchor="middle">Authentication</text>
        <rect x="194" y="362" width="126" height="26" rx="13" fill="#17283c" stroke="#455b77" />
        <text x="257" y="379" fill="#dce8f8" fontSize="11" textAnchor="middle">Observability</text>
        <rect x="330" y="362" width="126" height="26" rx="13" fill="#17283c" stroke="#455b77" />
        <text x="393" y="379" fill="#dce8f8" fontSize="11" textAnchor="middle">Rate control</text>
        <rect x="466" y="362" width="176" height="26" rx="13" fill="#17283c" stroke="#455b77" />
        <text x="554" y="379" fill="#dce8f8" fontSize="11" textAnchor="middle">Retry &amp; failure policy</text>
      </g>
    </svg>
  );
}

function StackDiagram() {
  return (
    <svg className="go-engineering-illustration" viewBox="0 0 700 470" role="img" aria-label="Go platform architecture stack">
      <rect x="22" y="14" width="656" height="442" rx="18" fill="#0c1420" fillOpacity=".72" stroke="#314763" />
      <text x="44" y="43" fill="#91a8c7" fontSize="10" letterSpacing="2">PLATFORM STACK</text>
      <text x="44" y="65" fill="#dce8f8" fontSize="13" fontWeight="700">Clear responsibilities, explicit boundaries</text>
      <g className="stack-layer">
        <rect x="84" y="96" width="532" height="68" rx="12" fill="#17283c" stroke="#55779f" />
        <text x="350" y="125" fill="#dce8f8" fontSize="15" fontWeight="700" textAnchor="middle">Experience &amp; AI</text>
        <text x="350" y="147" fill="#9fb2cc" fontSize="11" textAnchor="middle">React · LLM workflows · Developer tooling</text>
      </g>
      <g className="stack-layer stack-layer-delay">
        <rect x="84" y="178" width="532" height="68" rx="12" fill="#173a66" stroke="#72a7ff" strokeWidth="2" />
        <text x="350" y="207" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle">Go application layer</text>
        <text x="350" y="229" fill="#bcd1ed" fontSize="11" textAnchor="middle">APIs · orchestration · concurrency · validation</text>
      </g>
      <g className="stack-layer stack-layer-delay-two">
        <rect x="84" y="260" width="532" height="68" rx="12" fill="#17283c" stroke="#55779f" />
        <text x="350" y="289" fill="#dce8f8" fontSize="15" fontWeight="700" textAnchor="middle">Integration &amp; delivery</text>
        <text x="350" y="311" fill="#9fb2cc" fontSize="11" textAnchor="middle">Messaging · HTTP · transactions · event processing</text>
      </g>
      <g className="stack-layer stack-layer-delay-three">
        <rect x="84" y="342" width="532" height="68" rx="12" fill="#101a28" stroke="#55779f" />
        <text x="350" y="371" fill="#dce8f8" fontSize="15" fontWeight="700" textAnchor="middle">State &amp; operations</text>
        <text x="350" y="393" fill="#9fb2cc" fontSize="11" textAnchor="middle">PostgreSQL · tracing · metrics · structured logs</text>
      </g>
    </svg>
  );
}

export function GoEngineeringIllustration() {
  const [view, setView] = useState<DiagramView>("topology");
  const [activeNode, setActiveNode] = useState("runtime");

  const changeView = (nextView: DiagramView) => {
    setView(nextView);
    setActiveNode(nextView === "topology" ? "runtime" : "api");
  };

  return (
    <div className="architecture-sample">
      <div className="diagram-switcher" role="tablist" aria-label="Architecture diagram style">
        {([
          ["topology", "Topology"],
          ["pipeline", "Pipeline"],
          ["stack", "Stack"],
        ] as const).map(([id, label]) => (
          <button
            type="button"
            role="tab"
            key={id}
            className={view === id ? "diagram-switcher-active" : undefined}
            aria-selected={view === id}
            onClick={() => changeView(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="diagram-canvas" role="tabpanel">
        {view === "topology" && <TopologyDiagram activeNode={activeNode} onSelect={setActiveNode} />}
        {view === "pipeline" && <PipelineDiagram />}
        {view === "stack" && <StackDiagram />}
      </div>
    </div>
  );
}
