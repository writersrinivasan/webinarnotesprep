"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar" style={scrolled ? { boxShadow: "var(--shadow-md)" } : {}}>
      <a href="/" className="navbar-brand">
        <span className="logo-icon">⚡</span>
        GenAI Masterclass
      </a>

      <div className="navbar-center">
        <a href="/" className="nav-link active">Lobby</a>
        <a href="/module/1" className="nav-link">Modules</a>
        <a href="/leaderboard" className="nav-link">🏆 Leaderboard</a>
        <a href="/resources" className="nav-link">📚 Resources</a>
      </div>

      <div className="navbar-right">
        <div className="timer">
          <span className="dot"></span>
          <span>LIVE</span>
        </div>
        <div className="xp-display">⚡ 0 XP</div>
        <div className="profile-avatar" style={{ width: 36, height: 36, fontSize: "0.875rem" }}>
          SE
        </div>
      </div>
    </nav>
  );
}
