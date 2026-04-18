"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ExternalLink, Mail } from "lucide-react";

// Inline SVGs since this lucide-react version doesn't have Github/Linkedin
function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

const CODE_SNIPPET = `// system design philosophy
const engineer = {
  name: "Aniket Bagayatkar",
  focus: ["distributed-systems", "high-throughput", "reliability"],
  principles: {
    latency: "p99 < 100ms",
    availability: "99.9%+",
    scalability: "horizontal-first",
  },
  currentStatus: "open-to-work" as const,
};`;

export default function Hero() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity =
          cursorRef.current.style.opacity === "0" ? "1" : "0";
      }
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "80px",
      }}
    >
      {/* Background grid */}
      <div className="grid-bg" style={{ position: "absolute", inset: 0 }} />

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "60px 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          {/* Status badge */}
          <div
            id="hero-status"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: "20px",
              marginBottom: "28px",
              animation: "fadeInUp 0.6s ease forwards",
              opacity: 0,
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#10b981",
                boxShadow: "0 0 8px #10b981",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#10b981",
                fontFamily: "var(--font-mono), monospace",
              }}
            >
              Open to SDE-2 opportunities
            </span>
          </div>

          <h1
            id="hero-name"
            style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "16px",
              animation: "fadeInUp 0.6s ease 0.1s forwards",
              opacity: 0,
            }}
          >
            Aniket{" "}
            <span className="gradient-text">Bagayatkar</span>
          </h1>

          <p
            id="hero-tagline"
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              fontWeight: 500,
              color: "var(--text-secondary)",
              marginBottom: "16px",
              lineHeight: 1.5,
              animation: "fadeInUp 0.6s ease 0.2s forwards",
              opacity: 0,
            }}
          >
            Backend-heavy Full Stack Engineer building{" "}
            <span style={{ color: "var(--accent-light)" }}>
              scalable distributed systems
            </span>
          </p>

          <p
            style={{
              fontSize: "15px",
              color: "var(--text-muted)",
              maxWidth: "440px",
              lineHeight: 1.7,
              marginBottom: "36px",
              animation: "fadeInUp 0.6s ease 0.3s forwards",
              opacity: 0,
            }}
          >
            3.5 years crafting high-performance systems — real-time
            architectures, event-driven pipelines, and reliable distributed
            infrastructure at scale.
          </p>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "40px",
              animation: "fadeInUp 0.6s ease 0.4s forwards",
              opacity: 0,
            }}
          >
            <a href="#projects" id="hero-cta-projects" className="btn-primary">
              View Projects
              <ExternalLink size={14} />
            </a>
            <a
              href="/Aniket_Bagayatkar_Resume.pdf"
              id="hero-cta-resume"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Download Resume
            </a>
            <a href="#contact" id="hero-cta-contact" className="btn-secondary">
              Contact
            </a>
          </div>

          {/* Social links */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              animation: "fadeInUp 0.6s ease 0.5s forwards",
              opacity: 0,
            }}
          >
            {[
              {
                href: "https://github.com/aniketbagayatkar",
                icon: <GitHubIcon size={18} />,
                label: "GitHub",
                id: "hero-github",
              },
              {
                href: "https://linkedin.com/in/aniket-bagayatkar",
                icon: <LinkedInIcon size={18} />,
                label: "LinkedIn",
                id: "hero-linkedin",
              },
              {
                href: "mailto:aniket.bagayatkar@gmail.com",
                icon: <Mail size={18} />,
                label: "Email",
                id: "hero-email",
              },
            ].map((s) => (
              <a
                key={s.id}
                href={s.href}
                id={s.id}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  s.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                aria-label={s.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-hover)";
                  (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Code card */}
        <div
          id="hero-code-card"
          style={{
            animation: "fadeIn 0.8s ease 0.4s forwards",
            opacity: 0,
          }}
        >
          <div
            style={{
              background: "#0d0d1a",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 0 60px rgba(124,58,237,0.1)",
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: c,
                    opacity: 0.8,
                  }}
                />
              ))}
              <span
                style={{
                  marginLeft: "8px",
                  fontSize: "11px",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono), monospace",
                }}
              >
                engineer.ts
              </span>
            </div>

            {/* Code content */}
            <pre
              style={{
                padding: "24px",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "13px",
                lineHeight: "1.75",
                overflowX: "auto",
                margin: 0,
                color: "var(--text-secondary)",
              }}
            >
              <code>
                {CODE_SNIPPET.split("\n").map((line, i) => (
                  <div key={i}>
                    <SyntaxLine line={line} />
                  </div>
                ))}
                <span ref={cursorRef} style={{ color: "var(--accent-light)" }}>
                  █
                </span>
              </code>
            </pre>
          </div>

          {/* Stats bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "12px",
              marginTop: "12px",
            }}
          >
            {[
              { value: "3.5+", label: "Years Exp." },
              { value: "95%", label: "Latency Cut" },
              { value: "∞", label: "Scale Ready" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  padding: "12px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "var(--accent-light)",
                    fontFamily: "var(--font-mono), monospace",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "var(--text-muted)",
          textDecoration: "none",
          animation: "fadeIn 1s ease 1s forwards",
          opacity: 0,
        }}
        id="scroll-indicator"
      >
        <span style={{ fontSize: "11px", fontFamily: "var(--font-mono), monospace" }}>
          scroll
        </span>
        <ArrowDown size={14} style={{ animation: "fadeInUp 1s ease infinite" }} />
      </a>

      <style jsx>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}

type Token = { text: string; color: string };

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let remaining = line;

  const patterns: Array<{ regex: RegExp; color: string }> = [
    { regex: /^(\/\/.*)/, color: "#4a4a6a" },
    { regex: /^(const|let|var|as|return)\b/, color: "#c084fc" },
    { regex: /^("(?:[^"\\]|\\.)*")/, color: "#86efac" },
    { regex: /^(`(?:[^`\\]|\\.)*`)/, color: "#86efac" },
    { regex: /^(true|false|null|undefined)\b/, color: "#60a5fa" },
    { regex: /^([a-zA-Z_][a-zA-Z0-9_]*)(?=\s*:)/, color: "#7dd3fc" },
  ];

  while (remaining.length > 0) {
    let matched = false;
    for (const { regex, color } of patterns) {
      const m = remaining.match(regex);
      if (m) {
        tokens.push({ text: m[0], color });
        remaining = remaining.slice(m[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      if (tokens.length > 0 && tokens[tokens.length - 1].color === "default") {
        tokens[tokens.length - 1].text += remaining[0];
      } else {
        tokens.push({ text: remaining[0], color: "default" });
      }
      remaining = remaining.slice(1);
    }
  }
  return tokens;
}

function SyntaxLine({ line }: { line: string }) {
  const tokens = tokenizeLine(line);
  return (
    <>
      {tokens.map((t, i) => (
        <span
          key={i}
          style={{ color: t.color === "default" ? "var(--text-secondary)" : t.color }}
        >
          {t.text}
        </span>
      ))}
    </>
  );
}
