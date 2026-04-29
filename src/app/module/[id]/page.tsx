"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import CodePlayground from "@/components/CodePlayground";
import PromptLab from "@/components/PromptLab";
import QuizComponent from "@/components/QuizComponent";

const STEPS = [
  {
    id: 1,
    title: "Understanding Token Prediction",
    type: "concept",
    narrative:
      "Every time Copilot suggests code, it's predicting the next most likely tokens based on your context. Let's see how context quality affects suggestion quality.",
    conceptCard: {
      title: "How AI Code Completion Works",
      points: [
        "LLMs predict the next token based on context window (up to 128K tokens)",
        "Your file, open tabs, comments, and function names all provide context",
        "Better context = dramatically better suggestions",
        "Multi-line completions use greedy decoding with temperature control",
      ],
    },
  },
  {
    id: 2,
    title: "Your First Copilot Challenge",
    type: "playground",
    narrative:
      "Now it's your turn. Write a REST API endpoint using AI suggestions. The key: write clear function signatures and comments to guide the AI.",
    challenge: {
      title: "Build a REST API Endpoint",
      instructions: "Write a function signature and comments, then let AI complete the implementation. Try to accept at least 3 AI suggestions.",
      starterCode: `// TODO: Create a REST API endpoint that handles user registration
// Requirements:
// - Accept POST requests with email, password, name
// - Validate input fields
// - Hash the password
// - Return success response with user ID

`,
      xp: 30,
      timeLimit: 300,
    },
  },
  {
    id: 3,
    title: "Prompt-to-Code Patterns",
    type: "prompt-lab",
    narrative:
      "The best Copilot users don't just type code — they write prompts disguised as comments. Let's practice the art of prompt-to-code.",
    promptChallenge: {
      title: "Which Prompt Produces Better Code?",
      instructions: "Write a natural language comment that will produce a complete data validation function. Your prompt will be scored on clarity and specificity.",
      referencePrompt: "// Validate user registration data: check email format with regex, password min 8 chars with uppercase and number, name non-empty string. Throw descriptive errors for each validation failure.",
      xp: 30,
    },
  },
  {
    id: 4,
    title: "A/B Comparison Quiz",
    type: "quiz",
    narrative:
      "Let's test your understanding. Given two prompts, which one produces better AI-generated code?",
    quiz: {
      questions: [
        {
          id: "q1",
          question: "Which comment produces a better AI code suggestion?",
          optionA: "// make a function to sort",
          optionB: "// Sort an array of User objects by lastLoginDate descending, handling null dates by placing them last",
          correctAnswer: "B",
          explanation: "Specific context (data type, sort direction, edge cases) helps the AI generate precise, production-ready code instead of a generic sort function.",
        },
        {
          id: "q2",
          question: "Which approach gets better multi-line completions?",
          optionA: "Writing a detailed JSDoc comment with @param and @returns before the function",
          optionB: "Starting to type the function body immediately",
          correctAnswer: "A",
          explanation: "JSDoc annotations provide rich type and purpose context that LLMs use to generate more accurate multi-line completions.",
        },
        {
          id: "q3",
          question: "What most improves Copilot suggestion quality?",
          optionA: "Having many unrelated files open in your editor",
          optionB: "Having related files open + clear variable names + descriptive comments in the current file",
          correctAnswer: "B",
          explanation: "Copilot uses neighboring tabs and the current file context. Relevant open files and clear naming dramatically improve suggestion relevance.",
        },
      ],
      xp: 40,
    },
  },
  {
    id: 5,
    title: "Module 1 Complete! 🎉",
    type: "checkpoint",
    narrative: "Excellent work! You've mastered the fundamentals of AI-powered code completion. You're ready for the next level: AI Debugging.",
  },
];

export default function Module1Page() {
  const [currentStep, setCurrentStep] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const step = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;

  const handleXPGain = (xp: number) => {
    setTotalXP((prev) => prev + xp);
    setCompletedSteps((prev) => [...new Set([...prev, currentStep])]);
  };

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "var(--navbar-height)" }}>
        {/* Breadcrumb */}
        <div
          style={{
            padding: "var(--space-md) var(--space-xl)",
            fontSize: "var(--fs-sm)",
            color: "var(--text-muted)",
            borderBottom: "1px solid var(--border-subtle)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <a href="/" style={{ color: "var(--text-muted)" }}>Home</a>
          {" > "}
          <span style={{ color: "var(--text-secondary)" }}>Module 1</span>
          {" > "}
          <span style={{ color: "var(--accent-primary)" }}>{step.title}</span>
        </div>

        {/* Main Split View */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "340px 1fr",
            minHeight: "calc(100vh - var(--navbar-height) - 50px - 56px)",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Left: Instructor Panel */}
          <aside
            className="glass-strong"
            style={{
              borderRadius: 0,
              borderRight: "1px solid var(--border-subtle)",
              padding: "var(--space-xl)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-lg)",
              overflowY: "auto",
            }}
          >
            {/* Instructor Avatar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-md)",
                paddingBottom: "var(--space-lg)",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <div
                className="profile-avatar"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--gradient-warm)",
                  fontSize: "1.2rem",
                }}
              >
                🎓
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "var(--fs-sm)" }}>Instructor</div>
                <span className="badge badge-live" style={{ fontSize: "10px" }}>● Live</span>
              </div>
            </div>

            {/* Narrative */}
            <div
              className="glass"
              style={{
                padding: "var(--space-lg)",
                borderLeft: "3px solid var(--accent-primary)",
              }}
            >
              <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: 1.7, fontStyle: "italic" }}>
                &ldquo;{step.narrative}&rdquo;
              </p>
            </div>

            {/* Concept Card */}
            {step.type === "concept" && step.conceptCard && (
              <div className="card animate-in" style={{ background: "rgba(108, 99, 255, 0.08)", borderColor: "var(--border-accent)" }}>
                <h3 style={{ fontSize: "var(--fs-base)", fontWeight: 700, marginBottom: "var(--space-md)", color: "var(--accent-secondary)" }}>
                  💡 {step.conceptCard.title}
                </h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-sm)" }}>
                  {step.conceptCard.points.map((point, i) => (
                    <li
                      key={i}
                      style={{
                        fontSize: "var(--fs-xs)",
                        color: "var(--text-secondary)",
                        lineHeight: 1.5,
                        paddingLeft: "var(--space-md)",
                        position: "relative",
                      }}
                    >
                      <span style={{ position: "absolute", left: 0, color: "var(--accent-green)" }}>▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Step Progress */}
            <div style={{ marginTop: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-sm)" }}>
                <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>
                  Step {currentStep + 1} of {STEPS.length}
                </span>
                <span style={{ fontSize: "var(--fs-xs)", fontWeight: 600, color: "var(--accent-yellow)" }}>
                  ⚡ {totalXP} XP earned
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>

              {/* Step indicators */}
              <div style={{ display: "flex", gap: "var(--space-xs)", marginTop: "var(--space-md)", justifyContent: "center" }}>
                {STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentStep(i)}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      border: "none",
                      cursor: "pointer",
                      transition: "all var(--transition-fast)",
                      background:
                        i === currentStep
                          ? "var(--accent-primary)"
                          : completedSteps.includes(i)
                          ? "var(--accent-green)"
                          : "var(--bg-tertiary)",
                    }}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Right: Workspace Panel */}
          <div style={{ padding: "var(--space-xl)", overflowY: "auto" }}>
            {step.type === "concept" && (
              <div className="animate-in" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", paddingTop: "var(--space-3xl)" }}>
                <div style={{ fontSize: "4rem", marginBottom: "var(--space-lg)" }}>🚀</div>
                <h2 style={{ fontSize: "var(--fs-3xl)", fontWeight: 800, marginBottom: "var(--space-md)" }}>
                  {step.title}
                </h2>
                <p style={{ fontSize: "var(--fs-lg)", color: "var(--text-secondary)", marginBottom: "var(--space-2xl)", lineHeight: 1.7 }}>
                  Understanding how AI code completion works under the hood will make you 10x more effective at using it.
                </p>
                <div className="glass" style={{ padding: "var(--space-xl)", textAlign: "left" }}>
                  <h3 style={{ fontSize: "var(--fs-lg)", fontWeight: 600, marginBottom: "var(--space-lg)", color: "var(--accent-secondary)" }}>
                    🎯 What You&apos;ll Learn in This Module
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
                    {["Token prediction & context windows", "Prompt-to-code patterns", "Multi-line completion strategies", "A/B prompt comparison skills"].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-sm)", fontSize: "var(--fs-sm)", color: "var(--text-secondary)" }}>
                        <span style={{ color: "var(--accent-green)" }}>✓</span> {item}
                      </div>
                    ))}
                  </div>
                </div>
                <button className="btn btn-primary btn-lg" style={{ marginTop: "var(--space-2xl)" }} onClick={nextStep}>
                  Start Exercises →
                </button>
              </div>
            )}

            {step.type === "playground" && step.challenge && (
              <CodePlayground
                challenge={step.challenge}
                onComplete={(xp) => {
                  handleXPGain(xp);
                  nextStep();
                }}
              />
            )}

            {step.type === "prompt-lab" && step.promptChallenge && (
              <PromptLab
                challenge={step.promptChallenge}
                onComplete={(xp) => {
                  handleXPGain(xp);
                  nextStep();
                }}
              />
            )}

            {step.type === "quiz" && step.quiz && (
              <QuizComponent
                quiz={step.quiz}
                onComplete={(xp) => {
                  handleXPGain(xp);
                  nextStep();
                }}
              />
            )}

            {step.type === "checkpoint" && (
              <div className="animate-in" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", paddingTop: "var(--space-3xl)" }}>
                <div style={{ fontSize: "5rem", marginBottom: "var(--space-lg)", animation: "float 3s ease-in-out infinite" }}>🏆</div>
                <h2 style={{ fontSize: "var(--fs-3xl)", fontWeight: 800, marginBottom: "var(--space-md)", background: "var(--gradient-primary)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Module 1 Complete!
                </h2>
                <p style={{ fontSize: "var(--fs-lg)", color: "var(--text-secondary)", marginBottom: "var(--space-xl)" }}>
                  You earned <strong style={{ color: "var(--accent-yellow)" }}>{totalXP} XP</strong> and unlocked the <strong style={{ color: "var(--accent-primary)" }}>🔥 Prompt Master</strong> badge!
                </p>
                <div className="glass" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-xl)" }}>
                  <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-2xl)" }}>
                    <div className="stat-item" style={{ alignItems: "center" }}>
                      <span className="stat-value" style={{ color: "var(--accent-yellow)" }}>{totalXP}</span>
                      <span className="stat-label">XP Earned</span>
                    </div>
                    <div className="stat-item" style={{ alignItems: "center" }}>
                      <span className="stat-value" style={{ color: "var(--accent-green)" }}>{completedSteps.length}</span>
                      <span className="stat-label">Exercises</span>
                    </div>
                    <div className="stat-item" style={{ alignItems: "center" }}>
                      <span className="stat-value">🔥</span>
                      <span className="stat-label">Badge</span>
                    </div>
                  </div>
                </div>
                <a href="/module/2" className="btn btn-primary btn-lg">
                  Continue to Module 2: AI Debugging →
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "var(--space-md) var(--space-xl)",
            borderTop: "1px solid var(--border-subtle)",
            background: "rgba(10, 10, 18, 0.9)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <button className="btn btn-ghost" onClick={prevStep} disabled={currentStep === 0}>
            ← Previous
          </button>
          <span style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", fontWeight: 600 }}>
            Step {currentStep + 1}/{STEPS.length}: {step.title}
          </span>
          <button className="btn btn-primary" onClick={nextStep} disabled={currentStep === STEPS.length - 1}>
            Next →
          </button>
        </div>
      </main>
    </>
  );
}
