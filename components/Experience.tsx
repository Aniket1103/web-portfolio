"use client";

import { MapPin, Building2, ChevronRight } from "lucide-react";

const EXPERIENCES = [
  {
    id: "exp-vyu",
    role: "Software Engineer",
    company: "Vyu Technologies",
    location: "Remote",
    period: "2023 – Present",
    type: "Full-time",
    tags: ["Kotlin", "Android SDK", "MQTT", "WebRTC", "Kafka"],
    bullets: [
      "Designed and built the Vyu Android SDK — a real-time signaling and media session SDK used in enterprise IoT and surveillance applications, handling concurrent device connections over MQTT with sub-200ms P99 latency.",
      "Architected a Kafka-based event pipeline (bifrost) to synchronize device state across distributed services, achieving 99.9%+ message delivery reliability with dead-letter handling and replay support.",
      "Led the data sync service (bifrost-data-sync) that processes millions of events daily with horizontal scalability — designed for zero-downtime deploys and graceful consumer rebalancing.",
      "Built a config management system with dynamic threshold hot-reloading via Kafka, eliminating service restarts for config changes and reducing configuration propagation time to under 5 seconds.",
    ],
  },
  {
    id: "exp-previous",
    role: "Backend Engineer",
    company: "Product Startup",
    location: "Pune, India",
    period: "2022 – 2023",
    type: "Full-time",
    tags: ["Python", "FastAPI", "PostgreSQL", "Celery", "Redis"],
    bullets: [
      "Replaced a 4.9-day manual verification workflow with an automated validation platform, reducing turnaround time by ~95% (to under 1 hour) for enterprise clients.",
      "Designed a real-time multi-device validation system supporting concurrent sessions with optimistic locking to prevent race conditions at database level.",
      "Implemented a dynamic confidence-score based filtering system that reduced false positives in scan classification by ~30%, with hot-reloadable thresholds via config service.",
      "Set up end-to-end observability (structured logging, Prometheus metrics, Grafana dashboards) enabling the team to identify and resolve latency regressions within minutes of deployment.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        padding: "100px 0",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div style={{ marginBottom: "48px" }}>
          <span className="section-label">experience</span>
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginTop: "12px",
            }}
          >
            Where I&apos;ve built things
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.id}
              id={exp.id}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "32px",
                paddingTop: i === 0 ? "0" : "40px",
                paddingBottom: "40px",
                borderBottom:
                  i < EXPERIENCES.length - 1
                    ? "1px solid var(--border)"
                    : "none",
              }}
              className="exp-row"
            >
              {/* Left column */}
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono), monospace",
                    marginBottom: "8px",
                  }}
                >
                  {exp.period}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "6px",
                  }}
                >
                  <Building2 size={13} color="var(--text-muted)" />
                  <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                    {exp.company}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginBottom: "16px",
                  }}
                >
                  <MapPin size={13} color="var(--text-muted)" />
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {exp.location}
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {exp.tags.map((t) => (
                    <span key={t} className="tag" style={{ fontSize: "11px", padding: "2px 8px" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right column */}
              <div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: "4px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {exp.role}
                </h3>
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--accent-light)",
                    marginBottom: "20px",
                    fontWeight: 500,
                  }}
                >
                  {exp.company} · {exp.type}
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        gap: "10px",
                        fontSize: "14px",
                        color: "var(--text-secondary)",
                        lineHeight: 1.7,
                      }}
                    >
                      <ChevronRight
                        size={14}
                        style={{ color: "var(--accent-light)", flexShrink: 0, marginTop: "4px" }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .exp-row {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
