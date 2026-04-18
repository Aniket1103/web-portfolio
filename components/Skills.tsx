"use client";

const SKILL_GROUPS = [
  {
    id: "languages",
    label: "Languages",
    color: "var(--accent-light)",
    skills: [
      { name: "Python", level: 95 },
      { name: "Kotlin", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    id: "backend",
    label: "Backend & Systems",
    color: "#10b981",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Kafka", level: 85 },
      { name: "Celery", level: 85 },
      { name: "Next.js", level: 75 },
      { name: "MQTT", level: 80 },
      { name: "WebSocket", level: 80 },
      { name: "REST API Design", level: 90 },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    color: "#06b6d4",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "Redis", level: 82 },
      { name: "Docker", level: 85 },
      { name: "AWS (S3, EC2)", level: 75 },
      { name: "Prometheus", level: 78 },
      { name: "Grafana", level: 75 },
      { name: "Git / GitHub", level: 90 },
    ],
  },
  {
    id: "concepts",
    label: "Core Concepts",
    color: "#f97316",
    skills: [
      { name: "Distributed Systems Design", level: 88 },
      { name: "Event-Driven Architecture", level: 87 },
      { name: "System Observability", level: 82 },
      { name: "Database Optimization", level: 83 },
      { name: "Async / Concurrency", level: 85 },
      { name: "API Design & Versioning", level: 85 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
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
          <span className="section-label">skills</span>
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginTop: "12px",
            }}
          >
            Technical toolkit
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
          className="skills-grid"
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              id={`skill-group-${group.id}`}
              className="glass-card"
              style={{ padding: "24px" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: group.color,
                    boxShadow: `0 0 8px ${group.color}50`,
                  }}
                />
                <h3
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: group.color,
                    fontFamily: "var(--font-mono), monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {group.label}
                </h3>
              </div>

              <div
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
              >
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "5px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          color: "var(--text-secondary)",
                          fontFamily: "var(--font-mono), monospace",
                        }}
                      >
                        {skill.name}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-mono), monospace",
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: "3px",
                        borderRadius: "2px",
                        background: "rgba(255,255,255,0.06)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${skill.level}%`,
                          borderRadius: "2px",
                          background: `linear-gradient(90deg, ${group.color}aa, ${group.color})`,
                          transition: "width 1s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
