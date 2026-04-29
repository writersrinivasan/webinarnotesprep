"use client";

import Navbar from "@/components/Navbar";

const RESOURCES = [
  { icon: "📄", title: "Prompt Engineering Cheat Sheet", format: "PDF", size: "2.4 MB" },
  { icon: "📄", title: "AI Agent Architecture Patterns", format: "PDF", size: "3.1 MB" },
  { icon: "📁", title: "Exercise Code Solutions", format: "GitHub", size: "—" },
  { icon: "📄", title: "Enterprise AI Adoption Playbook", format: "PDF", size: "4.8 MB" },
  { icon: "🔗", title: "Curated Tool & API Reference Links", format: "Web", size: "—" },
];

const WORKSHOPS = [
  { title: "Advanced Prompt Engineering", date: "May 15, 2026", price: "$79", spots: 12 },
  { title: "Building Production AI Agents", date: "May 22, 2026", price: "$99", spots: 8 },
  { title: "Fine-Tuning LLMs for Your Codebase", date: "June 5, 2026", price: "$129", spots: 15 },
];

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "var(--navbar-height)", position: "relative", zIndex: 1 }}>
        <section className="section" style={{ maxWidth: 900 }}>
          <h1 className="section-title animate-in" style={{ fontSize: "var(--fs-3xl)" }}>
            📚 Resource Hub
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-2xl)", fontSize: "var(--fs-lg)" }} className="animate-in animate-in-delay-1">
            Your post-webinar toolkit — everything you need to keep leveling up.
          </p>

          {/* Session Recap */}
          <div className="glass-strong animate-in animate-in-delay-2" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-xl)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "var(--fs-lg)", fontWeight: 700, marginBottom: "var(--space-xs)" }}>
                  🔄 Replay Your Session
                </h3>
                <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)" }}>
                  Review your exercises, scores, and AI interactions from the live session.
                </p>
              </div>
              <button className="btn btn-primary">View Session Recap →</button>
            </div>
          </div>

          {/* Downloadable Assets */}
          <h2 className="section-title animate-in animate-in-delay-3" style={{ fontSize: "var(--fs-xl)" }}>
            📥 Downloadable Assets
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)", marginBottom: "var(--space-2xl)" }}>
            {RESOURCES.map((res, i) => (
              <div
                key={i}
                className="glass animate-in"
                style={{
                  padding: "var(--space-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  animationDelay: `${0.3 + i * 0.1}s`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-md)" }}>
                  <span style={{ fontSize: "1.5rem" }}>{res.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{res.title}</div>
                    <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>
                      {res.format} · {res.size}
                    </span>
                  </div>
                </div>
                <button className="btn btn-secondary btn-sm">Download</button>
              </div>
            ))}
          </div>

          {/* Certificate */}
          <div className="glass-strong animate-in" style={{
            padding: "var(--space-2xl)",
            textAlign: "center",
            marginBottom: "var(--space-2xl)",
            background: "linear-gradient(135deg, rgba(108, 99, 255, 0.1) 0%, rgba(0, 212, 255, 0.05) 100%)",
            border: "1px solid var(--border-accent)",
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "var(--space-md)" }}>🎓</div>
            <h3 style={{ fontSize: "var(--fs-2xl)", fontWeight: 700, marginBottom: "var(--space-sm)" }}>
              Certificate of Completion
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-md)" }}>
              &quot;GenAI for Software Engineers: From Copilot to Co-worker&quot;
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-2xl)", marginBottom: "var(--space-xl)" }}>
              <div className="stat-item" style={{ alignItems: "center" }}>
                <span className="stat-value" style={{ color: "var(--accent-yellow)" }}>350</span>
                <span className="stat-label">XP Score</span>
              </div>
              <div className="stat-item" style={{ alignItems: "center" }}>
                <span className="stat-value" style={{ color: "var(--accent-green)" }}>Top 15%</span>
                <span className="stat-label">Percentile</span>
              </div>
              <div className="stat-item" style={{ alignItems: "center" }}>
                <span className="stat-value">🥈</span>
                <span className="stat-label">Silver Tier</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center" }}>
              <button className="btn btn-primary">Download PDF</button>
              <button className="btn btn-secondary">Share on LinkedIn</button>
            </div>
          </div>

          {/* Advanced Workshops */}
          <h2 className="section-title animate-in" style={{ fontSize: "var(--fs-xl)" }}>
            🎓 Continue Learning
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "var(--space-lg)", marginBottom: "var(--space-2xl)" }}>
            {WORKSHOPS.map((ws, i) => (
              <div key={i} className="card animate-in" style={{ animationDelay: `${0.1 * i}s` }}>
                <h3 style={{ fontWeight: 700, marginBottom: "var(--space-sm)" }}>{ws.title}</h3>
                <div style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", marginBottom: "var(--space-md)" }}>
                  📅 {ws.date}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: "var(--accent-primary)" }}>{ws.price}</span>
                  <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>{ws.spots} spots left</span>
                </div>
                <button className="btn btn-secondary" style={{ width: "100%", marginTop: "var(--space-md)" }}>
                  Learn More
                </button>
              </div>
            ))}
          </div>

          {/* Community */}
          <div className="glass animate-in" style={{ padding: "var(--space-xl)", textAlign: "center" }}>
            <h3 style={{ fontWeight: 700, marginBottom: "var(--space-sm)" }}>💬 Join the Community</h3>
            <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", marginBottom: "var(--space-lg)" }}>
              Connect with fellow engineers, share insights, and get help.
            </p>
            <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center" }}>
              <button className="btn btn-primary">Join Slack Channel</button>
              <button className="btn btn-secondary">Subscribe to Newsletter</button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
