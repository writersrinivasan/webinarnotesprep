"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";

const MODULES = [
  {
    id: 1,
    icon: "🚀",
    title: "Code Completion",
    subtitle: "Build with Copilot",
    description: "Master AI-powered code generation and become a Copilot power user.",
    stars: 1,
    duration: "20 min",
    xp: 100,
    unlocked: true,
    exercises: 5,
  },
  {
    id: 2,
    icon: "🔬",
    title: "AI Debugging",
    subtitle: "Prompt Debugging Lab",
    description: "Hunt bugs using AI prompts and learn diagnostic prompt engineering.",
    stars: 2,
    duration: "20 min",
    xp: 100,
    unlocked: false,
    exercises: 4,
  },
  {
    id: 3,
    icon: "🏗️",
    title: "Architecture",
    subtitle: "AI Architect Studio",
    description: "Design systems with AI as your architecture partner.",
    stars: 3,
    duration: "20 min",
    xp: 100,
    unlocked: false,
    exercises: 4,
  },
  {
    id: 4,
    icon: "🤖",
    title: "AI Agents",
    subtitle: "Co-worker Simulator",
    description: "Delegate tasks to autonomous AI agents and manage their workflows.",
    stars: 4,
    duration: "20 min",
    xp: 100,
    unlocked: false,
    exercises: 4,
  },
  {
    id: 5,
    icon: "🧪",
    title: "Fine-Tuning",
    subtitle: "Custom AI Workshop",
    description: "Customize AI models for your domain with simulated fine-tuning.",
    stars: 5,
    duration: "20 min",
    xp: 100,
    unlocked: false,
    exercises: 3,
  },
  {
    id: 6,
    icon: "🏢",
    title: "Enterprise AI",
    subtitle: "AI Ops Command Center",
    description: "Scale AI across your engineering org with governance and ops.",
    stars: 6,
    duration: "20 min",
    xp: 100,
    unlocked: false,
    exercises: 4,
  },
];

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 3, seconds: 42 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds === 0) {
          if (prev.minutes === 0) return prev;
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span style={{ fontFamily: "var(--font-mono)" }}>
      {String(timeLeft.minutes).padStart(2, "0")}:
      {String(timeLeft.seconds).padStart(2, "0")}
    </span>
  );
}

function OnlineCounter() {
  const [count, setCount] = useState(247);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + (Math.random() > 0.5 ? 1 : -1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return <span>{count}</span>;
}

function StarRating({ count }: { count: number }) {
  return (
    <span className="stars">
      {"⭐".repeat(count)}
      {"☆".repeat(Math.max(0, 6 - count))}
    </span>
  );
}

export default function Home() {
  const [activeSkillCheck, setActiveSkillCheck] = useState(false);

  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "var(--navbar-height)" }}>
        {/* Hero Section */}
        <section className="hero">
          <div className="animate-in">
            <span className="badge badge-live" style={{ marginBottom: "var(--space-lg)", display: "inline-flex" }}>
              ● LIVE SESSION
            </span>
          </div>

          <h1 className="hero-title animate-in animate-in-delay-1">
            GenAI for Software Engineers
          </h1>

          <p className="hero-subtitle animate-in animate-in-delay-2">
            From Copilot to Co-worker
          </p>

          <div className="hero-meta animate-in animate-in-delay-3">
            <div className="timer">
              <span className="dot"></span>
              <OnlineCounter /> Engineers Online
            </div>

            <div className="timer">
              ◷ Starting in <CountdownTimer />
            </div>

            <div className="timer">
              ⏱ 2 Hours · 6 Modules · 24 Exercises
            </div>
          </div>

          <div className="animate-in animate-in-delay-4" style={{ display: "flex", gap: "var(--space-md)" }}>
            <a href="/module/1" className="btn btn-primary btn-lg">
              Enter Classroom →
            </a>
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => setActiveSkillCheck(!activeSkillCheck)}
            >
              Pre-Session Skill Check
            </button>
          </div>
        </section>

        {/* Skill Check Modal */}
        {activeSkillCheck && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 200,
            }}
            onClick={() => setActiveSkillCheck(false)}
          >
            <div
              className="glass-strong animate-in"
              style={{ maxWidth: 500, padding: "var(--space-2xl)", width: "90%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ fontSize: "var(--fs-2xl)", fontWeight: 700, marginBottom: "var(--space-lg)" }}>
                📋 Pre-Session Skill Check
              </h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-xl)" }}>
                Help us personalize your experience. How familiar are you with these topics?
              </p>

              {[
                "AI Code Completion (GitHub Copilot, etc.)",
                "Prompt Engineering",
                "AI Agents & Tool Use",
                "Fine-Tuning LLMs",
                "Enterprise AI Governance",
              ].map((skill, i) => (
                <div key={i} style={{ marginBottom: "var(--space-lg)" }}>
                  <label style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", display: "block", marginBottom: "var(--space-xs)" }}>
                    {skill}
                  </label>
                  <div style={{ display: "flex", gap: "var(--space-sm)" }}>
                    {["Beginner", "Intermediate", "Advanced"].map((level) => (
                      <button key={level} className="btn btn-sm btn-secondary">
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button className="btn btn-primary" style={{ width: "100%", marginTop: "var(--space-md)" }}>
                Submit & Enter Lobby
              </button>
            </div>
          </div>
        )}

        {/* Modules Section */}
        <section className="section">
          <h2 className="section-title animate-in">
            📚 Learning Modules
          </h2>

          <div className="module-grid">
            {MODULES.map((mod, i) => (
              <a
                key={mod.id}
                href={mod.unlocked ? `/module/${mod.id}` : "#"}
                style={{ textDecoration: "none" }}
              >
                <div
                  className={`card module-card animate-in animate-in-delay-${i + 1} ${
                    mod.unlocked ? "card-active" : "card-locked"
                  }`}
                >
                  <div className="module-icon">{mod.icon}</div>
                  <span className="module-number">Module {mod.id}</span>
                  <span className="module-title">{mod.title}</span>
                  <span className="module-subtitle">{mod.subtitle}</span>
                  <p style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", lineHeight: 1.4 }}>
                    {mod.description}
                  </p>
                  <div className="module-meta">
                    <StarRating count={mod.stars} />
                  </div>
                  <div className="module-meta">
                    <span>⏱ {mod.duration}</span>
                    <span>⚡ {mod.xp} XP</span>
                    <span>📝 {mod.exercises}</span>
                  </div>
                  <span className={`badge ${mod.unlocked ? "badge-success" : "badge-locked"}`}>
                    {mod.unlocked ? "🔓 Ready" : "🔒 Locked"}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Profile Section */}
        <section className="section">
          <h2 className="section-title animate-in">👤 Your Profile</h2>

          <div className="glass-strong profile-card animate-in animate-in-delay-1">
            <div className="profile-avatar">SE</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "var(--fs-lg)" }}>Software Engineer</div>
              <div style={{ color: "var(--text-muted)", fontSize: "var(--fs-sm)" }}>
                Ready to level up with AI
              </div>
            </div>
            <div className="profile-stats" style={{ marginLeft: "auto" }}>
              <div className="stat-item">
                <span className="stat-value" style={{ color: "var(--accent-yellow)" }}>0</span>
                <span className="stat-label">XP</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">0/6</span>
                <span className="stat-label">Modules</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">—</span>
                <span className="stat-label">Rank</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div style={{ marginTop: "var(--space-lg)" }} className="animate-in animate-in-delay-2">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-sm)" }}>
              <span style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)" }}>
                Overall Progress
              </span>
              <span style={{ fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--text-muted)" }}>
                0%
              </span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "0%" }}></div>
            </div>
          </div>

          {/* Badges Preview */}
          <div style={{ marginTop: "var(--space-xl)" }} className="animate-in animate-in-delay-3">
            <h3 style={{ fontSize: "var(--fs-base)", fontWeight: 600, marginBottom: "var(--space-md)", color: "var(--text-secondary)" }}>
              Badges to Earn
            </h3>
            <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
              {[
                { emoji: "🔥", name: "Prompt Master", module: 1 },
                { emoji: "🎯", name: "Debug Hero", module: 2 },
                { emoji: "🏗️", name: "Architect", module: 3 },
                { emoji: "🤖", name: "Agent Whisperer", module: 4 },
                { emoji: "🧪", name: "Tune Smith", module: 5 },
                { emoji: "🏢", name: "Enterprise", module: 6 },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="glass"
                  style={{
                    padding: "var(--space-md)",
                    textAlign: "center",
                    minWidth: 100,
                    opacity: 0.5,
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "var(--space-xs)" }}>{badge.emoji}</div>
                  <div style={{ fontSize: "var(--fs-xs)", fontWeight: 600 }}>{badge.name}</div>
                  <span className="badge badge-locked" style={{ marginTop: "var(--space-sm)" }}>
                    🔒 Module {badge.module}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "var(--space-2xl)",
            color: "var(--text-muted)",
            fontSize: "var(--fs-sm)",
            borderTop: "1px solid var(--border-subtle)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <p>GenAI Masterclass © 2026 · Built for Software Engineers</p>
        </footer>
      </main>
    </>
  );
}
