"use client";

import { useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  Database,
  LayoutDashboard,
  RotateCcw,
  ServerCog,
  Workflow,
} from "lucide-react";
import type { ComponentType } from "react";
import { architectureComponents } from "@/lib/architecture";
import type { ArchitectureComponent } from "@/lib/architecture";

const layerIcons: Record<ArchitectureComponent["id"], ComponentType<{ size?: number; strokeWidth?: number }>> = {
  sources: ServerCog,
  processing: Workflow,
  ai: BrainCircuit,
  data: Database,
  presentation: LayoutDashboard,
};

export function ArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = architectureComponents.find((component) => component.id === selectedId);

  return (
    <div className="enterprise-architecture">
      <div className="enterprise-architecture-header">
        <div>
          <span className="enterprise-architecture-kicker">Proposed concept</span>
          <p>
            A directional concept for transforming distributed enterprise logs into correlated,
            evidence-backed incident insights.
          </p>
        </div>
        <button
          type="button"
          className="enterprise-architecture-reset"
          onClick={() => setSelectedId(null)}
          disabled={!selectedId}
        >
          <RotateCcw size={14} />
          Reset selection
        </button>
      </div>

      <div className="enterprise-architecture-layout">
        <div className="enterprise-architecture-canvas" aria-label="AI Enterprise Integration Intelligence Platform architecture">
          <div className="enterprise-architecture-primary" role="list" aria-label="Primary architecture layers">
            {architectureComponents.filter((component) => component.id !== "data").map((component, index) => {
              const Icon = layerIcons[component.id];
              return (
                <div className="enterprise-layer-column" role="listitem" key={component.id}>
                  <span className="enterprise-layer-number">0{index + 1}</span>
                  <button
                    type="button"
                    className={`enterprise-layer-card enterprise-layer-${component.tone} ${selectedId === component.id ? "enterprise-layer-selected" : ""}`}
                    aria-pressed={selectedId === component.id}
                    onClick={() => setSelectedId(component.id)}
                  >
                    <span className="enterprise-layer-icon"><Icon size={20} strokeWidth={1.7} /></span>
                    <strong>{component.name}</strong>
                    <span className="enterprise-layer-summary">
                      {component.responsibilities.slice(0, 3).join(" · ")}
                    </span>
                  </button>
                  {component.id !== "presentation" && (
                    <span className="enterprise-flow-arrow" aria-hidden="true">
                      <span className="enterprise-flow-pulse" />
                      <ArrowRight size={14} strokeWidth={1.8} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {architectureComponents.filter((component) => component.id === "data").map((component) => {
            const Icon = layerIcons.data;
            return (
              <div className="enterprise-data-zone" role="list" aria-label="Supporting data layer" key={component.id}>
                <span className="enterprise-support-label">Supporting layer</span>
                <button
                  type="button"
                  className={`enterprise-data-card enterprise-layer-teal ${selectedId === component.id ? "enterprise-layer-selected" : ""}`}
                  aria-pressed={selectedId === component.id}
                  onClick={() => setSelectedId(component.id)}
                >
                  <span className="enterprise-layer-icon"><Icon size={20} strokeWidth={1.7} /></span>
                  <div>
                    <strong>{component.name}</strong>
                    <span className="enterprise-layer-summary">PostgreSQL · Transaction Metadata · Historical Logs · Analysis Results</span>
                  </div>
                </button>
                <span className="enterprise-data-connector enterprise-data-connector-left" aria-hidden="true">
                  <span className="enterprise-flow-pulse vertical" />
                </span>
                <span className="enterprise-data-connector enterprise-data-connector-right" aria-hidden="true">
                  <span className="enterprise-flow-pulse vertical" />
                </span>
              </div>
            );
          })}

          <div className="enterprise-architecture-legend" aria-label="Architecture legend">
            <span><i className="enterprise-legend-blue" /> Go processing</span>
            <span><i className="enterprise-legend-violet" /> AI intelligence</span>
            <span><i className="enterprise-legend-teal" /> Data & storage</span>
          </div>
        </div>

        <aside className={`enterprise-architecture-details ${selected ? "enterprise-architecture-details-active" : ""}`} aria-live="polite">
          {selected ? (
            <>
              <span className="enterprise-architecture-details-label">Selected component</span>
              <h3>{selected.name}</h3>
              <p className="enterprise-architecture-purpose">{selected.purpose}</p>
              <div className="enterprise-architecture-details-section">
                <span>Responsibilities</span>
                <ul>
                  {selected.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
              <div className="enterprise-architecture-details-section">
                <span>Technologies</span>
                <div className="enterprise-architecture-technologies">
                  {selected.technologies.map((technology) => (
                    <b key={technology}>{technology}</b>
                  ))}
                </div>
              </div>
              <div className="enterprise-architecture-details-section">
                <span>Data flow</span>
                <p>{selected.dataFlow}</p>
              </div>
            </>
          ) : (
            <div className="enterprise-architecture-details-empty">
              <span className="enterprise-architecture-details-label">Component details</span>
              <h3>Select a component</h3>
              <p>Choose a card in the diagram to inspect its purpose, responsibilities and technologies.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
