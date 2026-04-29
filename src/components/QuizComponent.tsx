"use client";

import { useState } from "react";

interface Question {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  correctAnswer: string;
  explanation: string;
}

interface Quiz {
  questions: Question[];
  xp: number;
}

export default function QuizComponent({
  quiz,
  onComplete,
}: {
  quiz: Quiz;
  onComplete: (xp: number) => void;
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [quizDone, setQuizDone] = useState(false);

  const q = quiz.questions[currentQ];
  const userAnswer = answers[q.id];
  const isCorrect = userAnswer === q.correctAnswer;

  const selectAnswer = (answer: string) => {
    if (showResult) return;
    setAnswers((prev) => ({ ...prev, [q.id]: answer }));
    setShowResult(true);
  };

  const nextQuestion = () => {
    setShowResult(false);
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      const correctCount = quiz.questions.filter(
        (question) => answers[question.id] === question.correctAnswer
      ).length;
      const xpEarned = Math.round(quiz.xp * (correctCount / quiz.questions.length));
      setQuizDone(true);
      onComplete(xpEarned);
    }
  };

  if (quizDone) {
    const correctCount = quiz.questions.filter(
      (question) => answers[question.id] === question.correctAnswer
    ).length;

    return (
      <div className="animate-in" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", paddingTop: "var(--space-2xl)" }}>
        <div style={{ fontSize: "4rem", marginBottom: "var(--space-lg)" }}>
          {correctCount === quiz.questions.length ? "🎯" : correctCount >= quiz.questions.length / 2 ? "👍" : "📚"}
        </div>
        <h2 style={{ fontSize: "var(--fs-2xl)", fontWeight: 700, marginBottom: "var(--space-md)" }}>
          Quiz Complete!
        </h2>
        <p style={{ fontSize: "var(--fs-lg)", color: "var(--text-secondary)" }}>
          You got <strong style={{ color: "var(--accent-green)" }}>{correctCount}</strong> out of{" "}
          <strong>{quiz.questions.length}</strong> correct
        </p>
        <div className="glass" style={{ padding: "var(--space-lg)", marginTop: "var(--space-xl)", display: "inline-block" }}>
          <span style={{ fontSize: "var(--fs-xl)", fontWeight: 700, color: "var(--accent-yellow)" }}>
            +{Math.round(quiz.xp * (correctCount / quiz.questions.length))} XP
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in" style={{ maxWidth: 700, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-xl)" }}>
        <h2 style={{ fontSize: "var(--fs-xl)", fontWeight: 700 }}>📊 A/B Comparison Quiz</h2>
        <div style={{ display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
          <span style={{ fontSize: "var(--fs-sm)", color: "var(--text-muted)" }}>
            Question {currentQ + 1}/{quiz.questions.length}
          </span>
          <span className="badge badge-success">⚡ {quiz.xp} XP</span>
        </div>
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", gap: "var(--space-sm)", marginBottom: "var(--space-xl)", justifyContent: "center" }}>
        {quiz.questions.map((_, i) => (
          <div
            key={i}
            style={{
              width: 32,
              height: 4,
              borderRadius: "var(--radius-full)",
              background: i === currentQ ? "var(--accent-primary)" : i < currentQ ? "var(--accent-green)" : "var(--bg-tertiary)",
              transition: "all var(--transition-base)",
            }}
          />
        ))}
      </div>

      {/* Question */}
      <div className="glass-strong" style={{ padding: "var(--space-xl)", marginBottom: "var(--space-lg)" }}>
        <h3 style={{ fontSize: "var(--fs-lg)", fontWeight: 600, marginBottom: "var(--space-xl)", lineHeight: 1.5 }}>
          {q.question}
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
          {[
            { label: "A", text: q.optionA },
            { label: "B", text: q.optionB },
          ].map((opt) => {
            const isSelected = userAnswer === opt.label;
            const isRight = showResult && opt.label === q.correctAnswer;
            const isWrong = showResult && isSelected && !isCorrect;

            return (
              <button
                key={opt.label}
                onClick={() => selectAnswer(opt.label)}
                className="glass"
                style={{
                  padding: "var(--space-lg)",
                  textAlign: "left",
                  cursor: showResult ? "default" : "pointer",
                  border: isRight
                    ? "2px solid var(--accent-green)"
                    : isWrong
                    ? "2px solid var(--accent-pink)"
                    : "1px solid var(--border-subtle)",
                  background: isRight
                    ? "rgba(0, 230, 118, 0.08)"
                    : isWrong
                    ? "rgba(255, 64, 129, 0.08)"
                    : undefined,
                  transition: "all var(--transition-base)",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-md)" }}>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "var(--fs-sm)",
                      flexShrink: 0,
                      background: isRight ? "var(--accent-green)" : isWrong ? "var(--accent-pink)" : "var(--bg-tertiary)",
                      color: isRight || isWrong ? "white" : "var(--text-secondary)",
                    }}
                  >
                    {isRight ? "✓" : isWrong ? "✕" : opt.label}
                  </span>
                  <pre style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--fs-sm)",
                    color: "var(--text-primary)",
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.5,
                    margin: 0,
                  }}>
                    {opt.text}
                  </pre>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {showResult && (
        <div
          className="glass animate-in"
          style={{
            padding: "var(--space-lg)",
            marginBottom: "var(--space-lg)",
            borderLeft: `3px solid ${isCorrect ? "var(--accent-green)" : "var(--accent-pink)"}`,
          }}
        >
          <div style={{ fontWeight: 600, fontSize: "var(--fs-sm)", color: isCorrect ? "var(--accent-green)" : "var(--accent-pink)", marginBottom: "var(--space-sm)" }}>
            {isCorrect ? "✅ Correct!" : "❌ Not quite — here's why:"}
          </div>
          <p style={{ fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            {q.explanation}
          </p>
        </div>
      )}

      {/* Next */}
      {showResult && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button className="btn btn-primary" onClick={nextQuestion}>
            {currentQ < quiz.questions.length - 1 ? "Next Question →" : "Complete Quiz →"}
          </button>
        </div>
      )}
    </div>
  );
}
