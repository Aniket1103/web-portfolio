"use client";

import { Server, Cpu, Database } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: <Server size={18} />,
    title: "Distributed Systems",
    desc: "Designing fault-tolerant, horizontally scalable architectures that hold up under real production stress.",
  },
  {
    icon: <Cpu size={18} />,
    title: "Performance Engineering",
    desc: "Profiling, tracing, and optimizing hot paths — turning p99 latency problems into p50 wins.",
  },
  {
    icon: <Database size={18} />,
    title: "Event-Driven Pipelines",
    desc: "Building reliable, high-throughput Kafka-based pipelines with exactly-once guarantees and dead-letter handling.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "100px 24px",
      }}
    >
      <div style={{ marginBottom: "48px" }}>
        <span className="section-label">about me</span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "60px",
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Bio */}
        <div>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginBottom: "24px",
              lineHeight: 1.2,
            }}
          >
            Systems thinker.{" "}
            <span className="gradient-text">Problem solver.</span>
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              color: "var(--text-secondary)",
              fontSize: "15px",
              lineHeight: 1.8,
            }}
          >
            <p>
              I&apos;m a backend-heavy full-stack engineer with ~3.5 years of
              experience building systems that need to be fast, reliable, and
              maintainable at scale. My strongest suit is designing distributed
              systems — the kind that don&apos;t fall apart when traffic spikes
              or a service goes down.
            </p>
            <p>
              I think deeply about tradeoffs: consistency vs. availability,
              throughput vs. latency, simplicity vs. flexibility. Every
              architectural decision I make is driven by a clear understanding
              of the problem and its constraints.
            </p>
            <p>
              Beyond code, I care about observability — if you can&apos;t
              measure it, you can&apos;t improve it. I instrument everything,
              trace the slow paths, and fix the right bottlenecks.
            </p>
          </div>

          {/* Quick facts */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginTop: "32px",
            }}
          >
            {[
              { label: "Experience", value: "~3.5 years" },
              { label: "Focus", value: "Backend / Infra" },
              { label: "Education", value: "B.E. Computer Engg." },
              { label: "Status", value: "🟢 Open to work" },
            ].map((f) => (
              <div
                key={f.label}
                style={{
                  padding: "12px 16px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    marginBottom: "4px",
                    fontFamily: "var(--font-mono), monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {f.label}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--text-primary)",
                  }}
                >
                  {f.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={i}
              className="glass-card"
              style={{ padding: "20px" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "10px",
                }}
              >
                <span style={{ color: "var(--accent-light)" }}>{h.icon}</span>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  {h.title}
                </h3>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
