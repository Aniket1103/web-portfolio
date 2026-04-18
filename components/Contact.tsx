"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle } from "lucide-react";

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

const CONTACT_LINKS = [
  {
    id: "contact-email",
    icon: <Mail size={18} />,
    label: "Email",
    value: "aniket.bagayatkar@gmail.com",
    href: "mailto:aniket.bagayatkar@gmail.com",
    color: "#f97316",
  },
  {
    id: "contact-linkedin",
    icon: <LinkedInIcon size={18} />,
    label: "LinkedIn",
    value: "linkedin.com/in/aniket-bagayatkar",
    href: "https://linkedin.com/in/aniket-bagayatkar",
    color: "#0a66c2",
  },
  {
    id: "contact-github",
    icon: <GitHubIcon size={18} />,
    label: "GitHub",
    value: "github.com/aniketbagayatkar",
    href: "https://github.com/aniketbagayatkar",
    color: "#e8e8f0",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only demo form
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border)",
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
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span className="section-label" style={{ justifyContent: "center" }}>
            contact
          </span>

          <div style={{ position: "relative", display: "inline-block", marginTop: "0" }}>
            <span className="section-label" style={{ display: "none" }} />
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginTop: "16px",
              marginBottom: "16px",
            }}
          >
            Let&apos;s build something{" "}
            <span className="gradient-text-accent">great together</span>
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            I&apos;m actively looking for SDE-2 opportunities in backend and
            full-stack roles. If you&apos;re building something challenging, I&apos;d
            love to talk.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Contact links */}
          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-mono), monospace",
                marginBottom: "20px",
              }}
            >
              Reach me at
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {CONTACT_LINKS.map((c) => (
                <a
                  key={c.id}
                  id={c.id}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "16px 20px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                    color: "var(--text-primary)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-hover)";
                    (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                  }}
                >
                  <span
                    style={{
                      color: c.color,
                      display: "flex",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    {c.icon}
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono), monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "2px",
                      }}
                    >
                      {c.label}
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                      {c.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-mono), monospace",
                marginBottom: "20px",
              }}
            >
              Send a message
            </h3>

            {submitted ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "48px",
                  background: "var(--bg-card)",
                  border: "1px solid rgba(16,185,129,0.3)",
                  borderRadius: "12px",
                  gap: "12px",
                }}
              >
                <CheckCircle size={36} color="#10b981" />
                <h4 style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)" }}>
                  Message received!
                </h4>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", textAlign: "center" }}>
                  Thanks for reaching out. I&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "16px" }}
              >
                {[
                  { id: "form-name", name: "name", label: "Name", type: "text", placeholder: "John Smith" },
                  { id: "form-email", name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
                ].map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      style={{
                        display: "block",
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono), monospace",
                        marginBottom: "6px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      name={f.name}
                      placeholder={f.placeholder}
                      required
                      value={form[f.name as keyof typeof form]}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, [f.name]: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        color: "var(--text-primary)",
                        fontSize: "14px",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                        fontFamily: "inherit",
                      }}
                      onFocus={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                      }}
                      onBlur={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="form-message"
                    style={{
                      display: "block",
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono), monospace",
                      marginBottom: "6px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    placeholder="Tell me about the role or what you're building..."
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--text-primary)",
                      fontSize: "14px",
                      outline: "none",
                      transition: "border-color 0.2s ease",
                      fontFamily: "inherit",
                      resize: "vertical",
                    }}
                    onFocus={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                    }}
                    onBlur={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    }}
                  />
                </div>

                <button
                  type="submit"
                  id="form-submit"
                  className="btn-primary"
                  style={{ alignSelf: "flex-start" }}
                >
                  Send Message
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
