"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  CircleGauge,
  LoaderCircle,
  Radio,
  Route,
  SquareTerminal,
  Waypoints,
} from "lucide-react";

type Scenario = {
  id: "mq-backout" | "solace-retry" | "go-panic";
  name: string;
  description: string;
  transactionId: string;
  severity: "Critical" | "High" | "Medium";
  classification: string;
  rootCause: string;
  recommendations: string[];
  events: Array<{
    source: "Go" | "IBM MQ" | "Solace";
    time: string;
    label: string;
    status: "error" | "warning" | "success";
  }>;
  logs: Array<{ source: "Go" | "IBM MQ" | "Solace"; line: string }>;
};

const scenarios: Scenario[] = [
  {
    id: "mq-backout",
    name: "IBM MQ backout loop",
    description: "Payment transaction fails repeatedly after an MQ delivery error.",
    transactionId: "TXN-PAY-88421",
    severity: "Critical",
    classification: "Message backout / poison message",
    rootCause:
      "The application repeatedly receives the same MQ message, but the payment validation payload is rejected and no compensating action clears the backout queue.",
    recommendations: [
      "Inspect the DLQ/BACKOUT queue and capture the full MQMD reason codes.",
      "Validate required payment fields before resubmitting the original message.",
      "Add a bounded retry policy and move the exhausted message to a quarantine queue.",
    ],
    events: [
      { source: "Go", time: "10:42:01", label: "Request received", status: "success" },
      { source: "IBM MQ", time: "10:42:03", label: "PUT payment.queue", status: "success" },
      { source: "Go", time: "10:42:05", label: "Validation rejected", status: "error" },
      { source: "IBM MQ", time: "10:42:06", label: "Message backouted", status: "error" },
    ],
    logs: [
      { source: "Go", line: "10:42:05 tx_id=TXN-PAY-88421 level=ERROR payment validation failed: currency_code missing" },
      { source: "IBM MQ", line: "10:42:06 AMQ4036 reason=2053 queue=payment.queue action=BACKOUT" },
      { source: "IBM MQ", line: "10:42:08 AMQ8147 backout_threshold=3 backout_queue=payment.backout" },
    ],
  },
  {
    id: "solace-retry",
    name: "Solace delivery timeout",
    description: "An order event stalls while an asynchronous delivery is retried.",
    transactionId: "TXN-ORD-73105",
    severity: "High",
    classification: "Broker delivery timeout",
    rootCause:
      "The order event exceeded the broker acknowledgement window. The consumer remained healthy, indicating a downstream response or acknowledgement latency rather than a broker outage.",
    recommendations: [
      "Check consumer acknowledgement latency and message replay state.",
      "Correlate the Solace reply-to topic with the downstream service trace.",
      "Tune acknowledgement and retry windows without increasing duplicate delivery risk.",
    ],
    events: [
      { source: "Go", time: "14:18:11", label: "Order published", status: "success" },
      { source: "Solace", time: "14:18:12", label: "ACK required", status: "warning" },
      { source: "Go", time: "14:18:22", label: "ACK timeout", status: "error" },
      { source: "Solace", time: "14:18:23", label: "Retry delivery", status: "warning" },
    ],
    logs: [
      { source: "Go", line: "14:18:12 tx_id=TXN-ORD-73105 level=INFO publish topic=orders/created" },
      { source: "Solace", line: "14:18:22 DELIVERY_ACK_TIMEOUT tx_id=TXN-ORD-73105 elapsed_ms=10000" },
      { source: "Solace", line: "14:18:23 retry_count=1 endpoint=order-event-consumer" },
    ],
  },
  {
    id: "go-panic",
    name: "Go consumer panic",
    description: "A Go worker exits after a null pointer is found in an inbound record.",
    transactionId: "TXN-CUST-55218",
    severity: "High",
    classification: "Application panic / unsafe deserialization",
    rootCause:
      "The consumer attempts to read a nested customer object that is absent in a valid but incomplete payload. Defensive validation is missing before dereferencing the object.",
    recommendations: [
      "Add schema validation for optional and nested customer fields.",
      "Use structured recovery around the worker loop and record the transaction ID.",
      "Redrive or quarantine the malformed record only after capturing its evidence.",
    ],
    events: [
      { source: "Solace", time: "09:07:44", label: "Record delivered", status: "success" },
      { source: "Go", time: "09:07:44", label: "Payload decoded", status: "warning" },
      { source: "Go", time: "09:07:45", label: "Nil dereference", status: "error" },
      { source: "Solace", time: "09:07:46", label: "Redelivery pending", status: "warning" },
    ],
    logs: [
      { source: "Solace", line: "09:07:44 INBOUND topic=customers/upsert tx_id=TXN-CUST-55218" },
      { source: "Go", line: "09:07:45 tx_id=TXN-CUST-55218 level=ERROR payload decoded with missing customer.address" },
      { source: "Go", line: "09:07:45 panic: runtime error: invalid memory address or nil pointer dereference" },
    ],
  },
];

export function LogIntelligenceDemo() {
  const [scenarioId, setScenarioId] = useState<Scenario["id"]>(scenarios[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<Scenario | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const selectScenario = (id: Scenario["id"]) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsRunning(false);
    setResult(null);
    setScenarioId(id);
  };

  const runAnalysis = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsRunning(true);
    setResult(null);
    timerRef.current = setTimeout(() => {
      setResult(scenario);
      setIsRunning(false);
    }, 850);
  };

  return (
    <div className="log-demo">
      <div className="log-demo-engine-label">
        <CircleGauge size={14} />
        <span>Sample/demo analysis engine</span>
        <p>Rule-based scenario output. Not connected to a live LLM or production log source.</p>
      </div>

      <div className="log-demo-layout">
        <div className="log-demo-input">
          <div className="log-demo-section-header">
            <div>
              <span className="log-demo-kicker">Scenario</span>
              <h3>Select incident data</h3>
            </div>
            <Radio size={18} aria-hidden="true" />
          </div>

          <label className="log-demo-select-label" htmlFor="log-scenario">Sample scenario</label>
          <select
            id="log-scenario"
            className="log-demo-select"
            value={scenarioId}
            onChange={(event) => selectScenario(event.target.value as Scenario["id"])}
          >
            {scenarios.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>

          <p className="log-demo-scenario-description">{scenario.description}</p>

          <div className="log-demo-log-console" aria-label={`${scenario.name} sample logs`}>
            <div className="log-demo-console-header">
              <span><SquareTerminal size={13} /> Sample log stream</span>
              <b>{scenario.logs.length} events</b>
            </div>
            <div className="log-demo-console-body">
              {scenario.logs.map((log) => (
                <div className="log-demo-log-line" key={`${log.source}-${log.line}`}>
                  <span className={`log-source log-source-${log.source.toLowerCase().replace(" ", "-")}`}>{log.source}</span>
                  <code>{log.line}</code>
                </div>
              ))}
            </div>
          </div>

          <button type="button" className="log-demo-run" onClick={runAnalysis} disabled={isRunning}>
            {isRunning ? <LoaderCircle className="log-demo-spinner" size={16} /> : <Waypoints size={16} />}
            {isRunning ? "Analyzing evidence..." : "Run Analysis"}
          </button>
        </div>

        <div className="log-demo-output" aria-live="polite">
          {isRunning ? (
            <div className="log-demo-loading" role="status">
              <div className="log-demo-loading-head">
                <LoaderCircle className="log-demo-spinner" size={20} />
                <div>
                  <b>Correlating transaction evidence</b>
                  <span>Normalizing Go, IBM MQ and Solace events</span>
                </div>
              </div>
              <div className="log-demo-skeleton log-demo-skeleton-wide" />
              <div className="log-demo-skeleton" />
              <div className="log-demo-skeleton log-demo-skeleton-short" />
            </div>
          ) : result ? (
            <div className="log-demo-results">
              <div className="log-demo-results-head">
                <div>
                  <span>Analysis result</span>
                  <h3>{result.classification}</h3>
                </div>
                <span className={`log-demo-severity severity-${result.severity.toLowerCase()}`}>
                  <AlertTriangle size={13} />
                  {result.severity}
                </span>
              </div>

              <div className="log-demo-summary-grid">
                <div>
                  <span>Transaction ID</span>
                  <b>{result.transactionId}</b>
                </div>
                <div>
                  <span>Correlated events</span>
                  <b>{result.events.length} across 3 sources</b>
                </div>
              </div>

              <div className="log-demo-correlation">
                <div className="log-demo-correlation-header">
                  <span><Route size={14} /> Transaction correlation</span>
                  <b>{result.transactionId}</b>
                </div>
                <div className="log-demo-timeline" role="list" aria-label="Correlated transaction timeline">
                  {result.events.map((event, index) => (
                    <div className="log-demo-timeline-item" role="listitem" key={`${event.source}-${event.time}`}>
                      <div className={`log-demo-timeline-dot dot-${event.status}`}>
                        {event.status === "success" ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                      </div>
                      {index < result.events.length - 1 && <span className="log-demo-timeline-line" aria-hidden="true" />}
                      <b>{event.source}</b>
                      <span>{event.time}</span>
                      <p>{event.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="log-demo-findings">
                <article>
                  <span><AlertTriangle size={14} /> Root cause</span>
                  <p>{result.rootCause}</p>
                </article>
                <article>
                  <span><ChevronRight size={14} /> Recommended troubleshooting</span>
                  <ol>
                    {result.recommendations.map((recommendation) => (
                      <li key={recommendation}>{recommendation}</li>
                    ))}
                  </ol>
                </article>
              </div>
            </div>
          ) : (
            <div className="log-demo-empty">
              <span className="log-demo-empty-icon"><Waypoints size={22} /></span>
              <h3>Ready for analysis</h3>
              <p>Select a scenario, then run the sample analysis to correlate logs and display incident guidance.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
