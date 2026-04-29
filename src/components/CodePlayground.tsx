"use client";

import { useState, useEffect, useRef } from "react";

interface Challenge {
  title: string;
  instructions: string;
  starterCode: string;
  xp: number;
  timeLimit: number;
}

const AI_SUGGESTIONS: Record<string, string> = {
  "validate": `  // Validate input fields
  if (!email || !password || !name) {
    return { error: "All fields are required", status: 400 };
  }
  
  // Validate email format
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: "Invalid email format", status: 400 };
  }`,
  "hash": `  // Hash the password using bcrypt
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);`,
  "return": `  // Create user and return success response
  const userId = crypto.randomUUID();
  const user = { id: userId, email, name, password: hashedPassword };
  
  return {
    status: 201,
    data: { id: userId, email, name, message: "User registered successfully" }
  };`,
  "async": `async function registerUser({ email, password, name }: RegisterInput): Promise<RegisterResponse> {`,
  "default": `  // Process the registration request
  try {
    const result = await processRegistration(email, password, name);
    return { status: 200, data: result };
  } catch (error) {
    return { status: 500, error: "Registration failed" };
  }`,
};

export default function CodePlayground({
  challenge,
  onComplete,
}: {
  challenge: Challenge;
  instructions?: string;
  onComplete: (xp: number) => void;
}) {
  const [code, setCode] = useState(challenge.starterCode);
  const [ghostText, setGhostText] = useState("");
  const [showGhost, setShowGhost] = useState(false);
  const [acceptedCount, setAcceptedCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(challenge.timeLimit);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Timer
  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  // Simulate AI suggestions on typing
  useEffect(() => {
    if (submitted) return;
    const timeout = setTimeout(() => {
      const lastLine = code.split("\n").pop()?.trim().toLowerCase() || "";
      let suggestion = "";

      if (lastLine.includes("valid")) suggestion = AI_SUGGESTIONS["validate"];
      else if (lastLine.includes("hash") || lastLine.includes("bcrypt")) suggestion = AI_SUGGESTIONS["hash"];
      else if (lastLine.includes("return") || lastLine.includes("response")) suggestion = AI_SUGGESTIONS["return"];
      else if (lastLine.includes("async") || lastLine.includes("function")) suggestion = AI_SUGGESTIONS["async"];
      else if (code.length > challenge.starterCode.length + 20) suggestion = AI_SUGGESTIONS["default"];

      if (suggestion) {
        setGhostText(suggestion);
        setShowGhost(true);
      }
    }, 800);

    return () => clearTimeout(timeout);
  }, [code, submitted, challenge.starterCode.length]);

  const acceptSuggestion = () => {
    if (ghostText) {
      setCode((prev) => prev + "\n" + ghostText);
      setAcceptedCount((c) => c + 1);
      setGhostText("");
      setShowGhost(false);
    }
  };

  const dismissSuggestion = () => {
    setGhostText("");
    setShowGhost(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = Math.min(challenge.xp, acceptedCount * 10);
    onComplete(score);
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="animate-in" style={{ height: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
        <div>
          <h2 style={{ fontSize: "var(--fs-xl)", fontWeight: 700 }}>
            🎮 {challenge.title}
          </h2>
          <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", marginTop: "var(--space-xs)" }}>
            {challenge.instructions}
          </p>
        </div>
        <div style={{ display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
          <div className="timer" style={{ color: timeLeft < 60 ? "var(--accent-pink)" : "var(--text-secondary)" }}>
            ⏱ {formatTime(timeLeft)}
          </div>
          <span className="badge badge-success">⚡ {challenge.xp} XP</span>
        </div>
      </div>

      {/* Accepted counter */}
      <div
        className="glass"
        style={{
          display: "flex",
          gap: "var(--space-xl)",
          padding: "var(--space-md) var(--space-lg)",
          marginBottom: "var(--space-md)",
          fontSize: "var(--fs-sm)",
        }}
      >
        <span>AI Suggestions Accepted: <strong style={{ color: "var(--accent-green)" }}>{acceptedCount}</strong></span>
        <span>Lines Written: <strong>{code.split("\n").length}</strong></span>
        <span>Goal: Accept 3+ suggestions</span>
      </div>

      {/* Code Editor */}
      <div
        className="glass-strong"
        style={{
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Editor Tab Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "var(--space-sm) var(--space-md)",
            borderBottom: "1px solid var(--border-subtle)",
            background: "rgba(0,0,0,0.3)",
            gap: "var(--space-md)",
          }}
        >
          <span style={{ display: "flex", gap: 6 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }}></span>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }}></span>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }}></span>
          </span>
          <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            register.ts
          </span>
        </div>

        {/* Code Area */}
        <div style={{ position: "relative" }}>
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={submitted}
            spellCheck={false}
            style={{
              width: "100%",
              minHeight: 350,
              padding: "var(--space-lg)",
              background: "transparent",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--fs-sm)",
              lineHeight: 1.7,
              border: "none",
              outline: "none",
              resize: "vertical",
              tabSize: 2,
            }}
          />

          {/* Ghost suggestion overlay */}
          {showGhost && !submitted && (
            <div
              style={{
                position: "absolute",
                bottom: "var(--space-lg)",
                left: "var(--space-lg)",
                right: "var(--space-lg)",
                background: "rgba(108, 99, 255, 0.08)",
                border: "1px solid var(--border-accent)",
                borderRadius: "var(--radius-md)",
                padding: "var(--space-md)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-sm)" }}>
                <span className="badge">🤖 AI Suggestion</span>
                <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>
                  Press Tab to accept · Esc to dismiss
                </span>
              </div>
              <pre
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--fs-xs)",
                  color: "var(--text-muted)",
                  whiteSpace: "pre-wrap",
                  opacity: 0.7,
                  lineHeight: 1.6,
                }}
              >
                {ghostText}
              </pre>
              <div style={{ display: "flex", gap: "var(--space-sm)", marginTop: "var(--space-sm)" }}>
                <button className="btn btn-primary btn-sm" onClick={acceptSuggestion}>
                  ✓ Accept (Tab)
                </button>
                <button className="btn btn-ghost btn-sm" onClick={dismissSuggestion}>
                  ✕ Dismiss (Esc)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "var(--space-md)", marginTop: "var(--space-lg)", justifyContent: "flex-end" }}>
        {!submitted ? (
          <>
            <button className="btn btn-secondary">💡 Hint</button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              Submit Code →
            </button>
          </>
        ) : (
          <div className="glass" style={{ padding: "var(--space-lg)", width: "100%", textAlign: "center" }}>
            <span style={{ fontSize: "2rem" }}>✅</span>
            <p style={{ fontWeight: 600, marginTop: "var(--space-sm)" }}>
              Challenge Complete! +{Math.min(challenge.xp, acceptedCount * 10)} XP
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
