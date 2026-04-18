"use client";

import { Award, Code2, Star, Trophy } from "lucide-react";

const ACHIEVEMENTS = [
  {
    id: "achieve-star",
    icon: <Star size={20} />,
    color: "#f97316",
    title: "Star Performer Award",
    org: "Vyu Technologies",
    year: "2024",
    desc: "Recognized for exceptional contribution to the Vyu Android SDK and bifrost event pipeline — awarded for delivering critical infrastructure that reduced data sync failures by 90%.",
  },
  {
    id: "achieve-codechef",
    icon: <Code2 size={20} />,
    color: "#7c3aed",
    title: "CodeChef — 3★ Competitive Coder",
    org: "CodeChef",
    year: "2022",
    desc: "Achieved 3-star rating on CodeChef with consistent performance across long challenge contests. Strong in data structures, algorithms, and optimization problems.",
  },
  {
    id: "achieve-hackerrank",
    icon: <Trophy size={20} />,
    color: "#10b981",
    title: "HackerRank — 5★ Problem Solver",
    org: "HackerRank",
    year: "2022",
    desc: "5-star gold badge in Problem Solving on HackerRank. Ranked in the top percentile for algorithm challenges spanning graphs, dynamic programming, and complexity optimization.",
  },
  {
    id: "achieve-cp",
    icon: <Award size={20} />,
    color: "#06b6d4",
    title: "Codeforces Active Competitor",
    org: "Codeforces",
    year: "2021–2023",
    desc: "Regular participant in Codeforces Div. 2 & 3 rounds. Consistently placed in the top 30% — developed strong competitive programming foundations during undergrad.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "100px 24px",
      }}
    >
      <div style={{ marginBottom: "48px" }}>
        <span className="section-label">achievements</span>
        <h2
          style={{
            fontSize: "clamp(24px, 3vw, 36px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginTop: "12px",
          }}
        >
          Recognition & milestones
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
        className="achieve-grid"
      >
        {ACHIEVEMENTS.map((a) => (
          <div
            key={a.id}
            id={a.id}
            className="glass-card"
            style={{
              padding: "24px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background accent */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: `${a.color}10`,
                pointerEvents: "none",
              }}
            />

            <div style={{ display: "flex", gap: "16px" }}>
              {/* Icon */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: `${a.color}15`,
                  border: `1px solid ${a.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: a.color,
                  flexShrink: 0,
                }}
              >
                {a.icon}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      lineHeight: 1.4,
                    }}
                  >
                    {a.title}
                  </h3>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono), monospace",
                      flexShrink: 0,
                    }}
                  >
                    {a.year}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    color: a.color,
                    marginBottom: "8px",
                    fontWeight: 500,
                  }}
                >
                  {a.org}
                </div>

                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                  }}
                >
                  {a.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .achieve-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
