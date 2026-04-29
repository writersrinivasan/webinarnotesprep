"use client";

import { useState } from "react";

interface PromptChallenge {
  title: string;
  instructions: string;
  referencePrompt: string;
  xp: number;
}

export default function PromptLab({
  challenge,
  onComplete,
}: {
  challenge: PromptChallenge;
  onComplete: (xp: number) => void;
}) {
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [showReference, setShowReference] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const simulateAIResponse = (userPrompt: string) => {
    const length = userPrompt.length;
    const hasSpecifics = /regex|format|length|min|max|throw|error|validate/i.test(userPrompt);
    const hasStructure = /email|password|name|field/i.test(userPrompt);

    if (length > 100 && hasSpecifics && hasStructure) {
      return `function validateRegistration(data: RegistrationData): ValidationResult {
  const errors: string[] = [];
  
  // Email validation with regex
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(data.email)) {
    errors.push("Invalid email format");
  }
  
  // Password validation: min 8 chars, uppercase, number
  if (data.password.length < 8) errors.push("Password must be at least 8 characters");
  if (!/[A-Z]/.test(data.password)) errors.push("Password must contain uppercase letter");
  if (!/[0-9]/.test(data.password)) errors.push("Password must contain a number");
  
  // Name validation
  if (!data.name || data.name.trim().length === 0) {
    errors.push("Name is required");
  }
  
  return { valid: errors.length === 0, errors };
}`;
    } else if (length > 50 && hasStructure) {
      return `function validateData(data: any) {
  if (!data.email) return false;
  if (!data.password) return false;
  if (!data.name) return false;
  return true;
}`;
    } else {
      return `function validate(input: any) {
  return input !== null && input !== undefined;
}`;
    }
  };

  const scorePrompt = (userPrompt: string): number => {
    let s = 0;
    if (userPrompt.length > 30) s += 1;
    if (userPrompt.length > 60) s += 1;
    if (userPrompt.length > 100) s += 1;
    if (/email/i.test(userPrompt)) s += 1;
    if (/password/i.test(userPrompt)) s += 1;
    if (/regex|format/i.test(userPrompt)) s += 1;
    if (/min|length|char/i.test(userPrompt)) s += 1;
    if (/error|throw|exception/i.test(userPrompt)) s += 1;
    if (/name|required|non-empty/i.test(userPrompt)) s += 1;
    if (/uppercase|number|special/i.test(userPrompt)) s += 1;
    return Math.min(10, s);
  };

  const handleSend = () => {
    if (!prompt.trim()) return;
    const response = simulateAIResponse(prompt);
    const promptScore = scorePrompt(prompt);
    setAiResponse(response);
    setScore(promptScore);
    setAttempts((a) => a + 1);
  };

  const handleComplete = () => {
    setSubmitted(true);
    const xpEarned = Math.round(challenge.xp * ((score || 0) / 10));
    onComplete(xpEarned);
  };

  const scoreColor = (s: number) => {
    if (s >= 8) return "var(--accent-green)";
    if (s >= 5) return "var(--accent-yellow)";
    return "var(--accent-pink)";
  };

  return (
    <div className="animate-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
        <div>
          <h2 style={{ fontSize: "var(--fs-xl)", fontWeight: 700 }}>🎯 {challenge.title}</h2>
          <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", marginTop: "var(--space-xs)" }}>
            {challenge.instructions}
          </p>
        </div>
        <span className="badge badge-success">⚡ {challenge.xp} XP</span>
      </div>

      {/* Prompt Input */}
      <div className="glass-strong" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-lg)" }}>
        <label style={{ fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "var(--space-sm)", display: "block" }}>
          Your Prompt to AI:
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="// Write a natural language comment that describes the function you want AI to generate..."
          disabled={submitted}
          style={{
            width: "100%",
            minHeight: 100,
            padding: "var(--space-md)",
            background: "rgba(0,0,0,0.3)",
            color: "var(--text-primary)",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--fs-sm)",
            lineHeight: 1.6,
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            outline: "none",
            resize: "vertical",
          }}
        />
        <div style={{ display: "flex", gap: "var(--space-md)", marginTop: "var(--space-md)" }}>
          <button className="btn btn-primary" onClick={handleSend} disabled={submitted || !prompt.trim()}>
            Send to AI →
          </button>
          <button className="btn btn-ghost" onClick={() => setShowReference(!showReference)}>
            {showReference ? "Hide" : "Show"} Reference Prompt 💡
          </button>
          <span style={{ marginLeft: "auto", fontSize: "var(--fs-xs)", color: "var(--text-muted)", alignSelf: "center" }}>
            Attempts: {attempts}/3
          </span>
        </div>
      </div>

      {/* Reference prompt */}
      {showReference && (
        <div className="glass animate-in" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-lg)", borderLeft: "3px solid var(--accent-yellow)" }}>
          <div style={{ fontSize: "var(--fs-xs)", fontWeight: 600, color: "var(--accent-yellow)", marginBottom: "var(--space-sm)" }}>
            💡 Reference (Ideal) Prompt:
          </div>
          <pre style={{ fontFamily: "var(--font-mono)", fontSize: "var(--fs-xs)", color: "var(--text-secondary)", whiteSpace: "pre-wrap", lineHeight: 1.5 }}>
            {challenge.referencePrompt}
          </pre>
        </div>
      )}

      {/* AI Response */}
      {aiResponse && (
        <div className="glass-strong animate-in" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-lg)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-md)" }}>
            <span style={{ fontSize: "var(--fs-sm)", fontWeight: 600 }}>🤖 AI-Generated Code:</span>
            {score !== null && (
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)" }}>
                <span style={{ fontSize: "var(--fs-sm)", fontWeight: 700, color: scoreColor(score) }}>
                  Prompt Score: {score}/10
                </span>
                <span style={{ fontSize: "var(--fs-sm)", color: scoreColor(score) }}>
                  {score >= 8 ? "🟢" : score >= 5 ? "🟡" : "🔴"}
                </span>
              </div>
            )}
          </div>
          <pre style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--fs-xs)",
            color: "var(--accent-green)",
            whiteSpace: "pre-wrap",
            lineHeight: 1.6,
            padding: "var(--space-md)",
            background: "rgba(0,0,0,0.3)",
            borderRadius: "var(--radius-md)",
          }}>
            {aiResponse}
          </pre>

          {score !== null && score < 8 && !submitted && (
            <p style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)", marginTop: "var(--space-md)" }}>
              💡 Tip: Add more specificity — mention data types, edge cases, error handling patterns, and validation rules to improve your score.
            </p>
          )}
        </div>
      )}

      {/* Complete button */}
      {score !== null && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          {!submitted ? (
            <button className="btn btn-primary btn-lg" onClick={handleComplete}>
              Complete Exercise →
            </button>
          ) : (
            <div className="glass" style={{ padding: "var(--space-lg)", width: "100%", textAlign: "center" }}>
              <span style={{ fontSize: "2rem" }}>✅</span>
              <p style={{ fontWeight: 600, marginTop: "var(--space-sm)" }}>
                Exercise Complete! +{Math.round(challenge.xp * (score / 10))} XP
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
