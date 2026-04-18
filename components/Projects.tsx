"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

const ARCH_DIAGRAM = `
┌──────────────────────────────────────────────────────────────┐
│                   Remote Sample Validation Platform           │
│                                                              │
│  Client Layer                  Service Layer                 │
│  ─────────────────             ─────────────────────────    │
│  [Web UI]  [Mobile]  ────►    [FastAPI Gateway]             │
│                               [Auth + Rate Limiter]          │
│                                       │                      │
│                               [Validation Engine]            │
│                               [Celery Workers × N]           │
│                                       │                      │
│  Data Layer                           ▼                      │
│  ─────────────────             [PostgreSQL + Redis]          │
│  [S3 Samples]  ─────────►     [Real-time WebSocket]         │
│                               [Notif Service]                │
└──────────────────────────────────────────────────────────────┘`;

const TECH_STACK = [
  { name: "Python / FastAPI", category: "backend" },
  { name: "PostgreSQL", category: "database" },
  { name: "Redis", category: "cache" },
  { name: "Celery", category: "async" },
  { name: "AWS S3", category: "storage" },
  { name: "WebSocket", category: "realtime" },
  { name: "Docker", category: "infra" },
  { name: "Prometheus + Grafana", category: "observability" },
];

const SECTIONS = [
  {
    id: "problem",
    label: "Problem",
    color: "#f97316",
    content: (
      <div>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "14px", marginBottom: "16px" }}>
          Enterprise clients were running physical sample validation through a{" "}
          <strong style={{ color: "var(--text-primary)" }}>4.9-day manual process</strong> —
          samples collected in the field were sent to labs, manually categorized, then
          reviewed by analysts before results were communicated back.
        </p>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "14px" }}>
          Key pain points: no real-time visibility, high error rates from manual categorization,
          no audit trail, and zero scalability. A backlog of 200+ samples meant week-long delays
          in critical decision-making workflows.
        </p>
      </div>
    ),
  },
  {
    id: "solution",
    label: "Solution",
    color: "#10b981",
    content: (
      <div>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "14px", marginBottom: "16px" }}>
          Built a <strong style={{ color: "var(--text-primary)" }}>Remote Sample Validation Platform</strong> —
          a distributed system that automates sample ingestion, intelligent classification,
          and real-time validation across multiple devices simultaneously.
        </p>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "14px" }}>
          Field agents upload samples via mobile/web clients. Background workers (Celery) process
          samples in parallel — running confidence-score-based classification. Results surface
          in real time via WebSocket, with configurable confidence thresholds per client.
        </p>
      </div>
    ),
  },
  {
    id: "architecture",
    label: "Architecture",
    color: "#7c3aed",
    content: (
      <div>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "16px", lineHeight: 1.8 }}>
          The system is separated into three layers: an API gateway (FastAPI) handling auth,
          rate limiting, and request routing; a distributed worker pool (Celery) for CPU-intensive
          classification; and a data layer with PostgreSQL for persistence and Redis for caching
          and pub/sub.
        </p>
        <pre
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "11px",
            lineHeight: 1.6,
            color: "var(--text-secondary)",
            background: "#0d0d1a",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "16px",
            overflowX: "auto",
            whiteSpace: "pre",
          }}
        >
          {ARCH_DIAGRAM}
        </pre>
        <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginTop: "12px", lineHeight: 1.7 }}>
          Optimistic locking at the DB layer prevents concurrent write conflicts on shared samples.
          All worker failures are captured with retry logic + dead-letter queues.
        </p>
      </div>
    ),
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState<string[]>(["problem"]);

  const toggle = (id: string) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="projects"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "100px 24px",
      }}
    >
      <div style={{ marginBottom: "48px" }}>
        <span className="section-label">projects</span>
        <h2
          style={{
            fontSize: "clamp(24px, 3vw, 36px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginTop: "12px",
          }}
        >
          What I&apos;ve shipped
        </h2>
      </div>

      {/* Project Card */}
      <div
        id="project-rsvp"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "32px",
            borderBottom: "1px solid var(--border)",
            background: "linear-gradient(135deg, rgba(124,58,237,0.06) 0%, transparent 60%)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono), monospace",
                    background: "var(--bg-secondary)",
                    padding: "3px 10px",
                    borderRadius: "4px",
                    border: "1px solid var(--border)",
                  }}
                >
                  case-study
                </span>
              </div>
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  letterSpacing: "-0.02em",
                  marginBottom: "8px",
                }}
              >
                Remote Sample Validation Platform
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", maxWidth: "500px" }}>
                Replaced a 4.9-day manual process with a fully automated, real-time
                validation system — processing samples across distributed workers with
                dynamic confidence-score classification.
              </p>
            </div>

            {/* Impact badges */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { value: "~95%", label: "Turnaround reduction" },
                { value: "4.9d → 1h", label: "Processing time" },
                { value: "99.9%", label: "Uptime" },
              ].map((m) => (
                <div key={m.label} className="metric-badge">
                  <span>{m.value}</span>
                  <span style={{ fontSize: "11px", fontWeight: 400, color: "var(--text-muted)" }}>
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion sections */}
        <div>
          {SECTIONS.map((s, i) => (
            <div
              key={s.id}
              style={{
                borderBottom:
                  i < SECTIONS.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <button
                id={`project-section-${s.id}`}
                onClick={() => toggle(s.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 32px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: s.color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                    }}
                  >
                    {s.label}
                  </span>
                </div>
                {expanded.includes(s.id) ? (
                  <ChevronUp size={16} color="var(--text-muted)" />
                ) : (
                  <ChevronDown size={16} color="var(--text-muted)" />
                )}
              </button>

              {expanded.includes(s.id) && (
                <div style={{ padding: "0 32px 24px" }}>{s.content}</div>
              )}
            </div>
          ))}
        </div>

        {/* Tech Stack + Impact footer */}
        <div
          style={{
            padding: "24px 32px",
            borderTop: "1px solid var(--border)",
            background: "rgba(255,255,255,0.01)",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "24px",
            alignItems: "center",
          }}
          className="project-footer"
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono), monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "10px",
              }}
            >
              Tech Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {TECH_STACK.map((t) => (
                <span
                  key={t.name}
                  className={
                    t.category === "observability"
                      ? "tag tag-orange"
                      : t.category === "infra"
                      ? "tag tag-cyan"
                      : t.category === "database" || t.category === "cache"
                      ? "tag tag-green"
                      : "tag"
                  }
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
          <a
            href="#contact"
            id="project-discuss"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              color: "var(--accent-light)",
              textDecoration: "none",
              transition: "opacity 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.7")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
          >
            Discuss this project
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .project-footer {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
