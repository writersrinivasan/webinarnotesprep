"use client";

import Navbar from "@/components/Navbar";

const LEADERBOARD = [
  { rank: "🥇", name: "@sarah_dev", xp: 420, modules: "4/6", badges: "🔥🎯🏗️" },
  { rank: "🥈", name: "@mike_codes", xp: 385, modules: "4/6", badges: "🔥🎯" },
  { rank: "🥉", name: "YOU", xp: 350, modules: "3/6", badges: "🔥", you: true },
  { rank: "4", name: "@dev_ninja", xp: 320, modules: "3/6", badges: "🔥" },
  { rank: "5", name: "@code_guru", xp: 290, modules: "3/6", badges: "" },
  { rank: "6", name: "@ai_explorer", xp: 275, modules: "2/6", badges: "🔥" },
  { rank: "7", name: "@techsmith", xp: 240, modules: "2/6", badges: "" },
  { rank: "8", name: "@build_fast", xp: 210, modules: "2/6", badges: "" },
  { rank: "9", name: "@debugger42", xp: 185, modules: "2/6", badges: "" },
  { rank: "10", name: "@ml_master", xp: 160, modules: "1/6", badges: "" },
];

export default function LeaderboardPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "var(--navbar-height)", position: "relative", zIndex: 1 }}>
        <section className="section" style={{ maxWidth: 900 }}>
          <h1 className="section-title animate-in" style={{ fontSize: "var(--fs-3xl)" }}>
            🏆 Live Leaderboard
          </h1>

          {/* Cohort Progress */}
          <div className="glass-strong animate-in animate-in-delay-1" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-xl)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-sm)" }}>
              <span style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)" }}>
                Cohort Progress — April 2026
              </span>
              <span style={{ fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--accent-primary)" }}>
                Module 4 of 6 · 67%
              </span>
            </div>
            <div className="progress-bar" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: "67%" }}></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-md)", fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>
              <span>247 attendees</span>
              <span>Avg score: 312 XP</span>
              <span>Top score: 420 XP</span>
            </div>
          </div>

          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "60px 1fr 80px 80px 120px",
              padding: "var(--space-md) var(--space-lg)",
              fontSize: "var(--fs-xs)",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontWeight: 600,
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <span>Rank</span>
            <span>Engineer</span>
            <span>XP</span>
            <span>Modules</span>
            <span>Badges</span>
          </div>

          {/* Rows */}
          {LEADERBOARD.map((row, i) => (
            <div
              key={i}
              className={`leaderboard-row animate-in animate-in-delay-${Math.min(i + 1, 6)}`}
              style={row.you ? {
                background: "rgba(108, 99, 255, 0.08)",
                borderLeft: "3px solid var(--accent-primary)",
              } : {}}
            >
              <span className="rank">{row.rank}</span>
              <span style={{ fontWeight: row.you ? 700 : 500, color: row.you ? "var(--accent-primary)" : "var(--text-primary)" }}>
                {row.name}
              </span>
              <span style={{ fontWeight: 700, color: "var(--accent-yellow)" }}>{row.xp}</span>
              <span style={{ color: "var(--text-secondary)" }}>{row.modules}</span>
              <span style={{ letterSpacing: 2 }}>{row.badges}</span>
            </div>
          ))}

          {/* Your Badges */}
          <div style={{ marginTop: "var(--space-3xl)" }}>
            <h2 className="section-title animate-in">🎖️ Your Badges</h2>
            <div style={{ display: "flex", gap: "var(--space-lg)", flexWrap: "wrap" }}>
              {[
                { emoji: "🔥", name: "Prompt Master", unlocked: true },
                { emoji: "🎯", name: "Debug Hero", unlocked: true },
                { emoji: "🏗️", name: "Architect", unlocked: false },
                { emoji: "🤖", name: "Agent Whisperer", unlocked: false },
                { emoji: "🧪", name: "Tune Smith", unlocked: false },
                { emoji: "🏢", name: "Enterprise", unlocked: false },
              ].map((badge, i) => (
                <div
                  key={i}
                  className={`glass animate-in animate-in-delay-${Math.min(i + 1, 6)}`}
                  style={{
                    padding: "var(--space-lg)",
                    textAlign: "center",
                    minWidth: 120,
                    opacity: badge.unlocked ? 1 : 0.4,
                    animation: badge.unlocked ? "glow-pulse 3s ease-in-out infinite" : undefined,
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "var(--space-sm)" }}>{badge.emoji}</div>
                  <div style={{ fontSize: "var(--fs-sm)", fontWeight: 600 }}>{badge.name}</div>
                  <span className={`badge ${badge.unlocked ? "badge-success" : "badge-locked"}`} style={{ marginTop: "var(--space-sm)" }}>
                    {badge.unlocked ? "✅ Earned" : "🔒 Locked"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
