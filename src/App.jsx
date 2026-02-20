import { useState, useEffect, useCallback } from "react";
import socket from "./socket";
import QuizCard from "./components/QuizCard";
import Leaderboard from "./components/Leaderboard";
import WinnerBanner from "./components/WinnerBanner";
import UsernameModal from "./components/UsernameModal";
import "./App.css";

export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [username, setUsername] = useState(() => localStorage.getItem("quiz_username") || "");
  const [question, setQuestion] = useState(null);
  const [winner, setWinner] = useState(null);
  const [nextRoundIn, setNextRoundIn] = useState(7);
  const [leaderboard, setLeaderboard] = useState([]);
  const [feedback, setFeedback] = useState(null); // { type: "success"|"error"|"info", message }
  const [connected, setConnected] = useState(socket.connected);

  // ── Socket event listeners ─────────────────────────────────────────────────
  useEffect(() => {
    // Connection status
    socket.on("connect", () => {
      setConnected(true);
      console.log("[Socket] Connected:", socket.id);
    });

    socket.on("disconnect", (reason) => {
      setConnected(false);
      console.log("[Socket] Disconnected:", reason);
    });

    // New question — clear winner state, show fresh question
    socket.on("new_question", ({ question }) => {
      setQuestion(question);
      setWinner(null);           // reset winner for new round
      setFeedback(null);         // clear previous feedback
    });

    // Someone won the round
    socket.on("winner_declared", ({ winner, nextRoundIn }) => {
      setWinner(winner);
      setNextRoundIn(nextRoundIn || 7);
    });

    // Live leaderboard push
    socket.on("leaderboard_update", ({ leaderboard }) => {
      setLeaderboard(leaderboard);
    });

    // Result of this user's answer submission
    socket.on("answer_result", ({ correct, message, winner: isWinner, tooLate }) => {
      setFeedback({
        type: correct ? "success" : tooLate ? "warning" : "error",
        message,
      });
      // Auto-clear feedback after 3 seconds
      setTimeout(() => setFeedback(null), 3000);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("new_question");
      socket.off("winner_declared");
      socket.off("leaderboard_update");
      socket.off("answer_result");
    };
  }, []);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleUsernameConfirm = useCallback((name) => {
    localStorage.setItem("quiz_username", name);
    setUsername(name);
  }, []);

  const handleAnswerSubmit = useCallback(
    (answer) => {
      if (!username || !question) return;
      socket.emit("submit_answer", {
        username,
        answer,
        clientTimestamp: Date.now(), // for fairness logging on server
      });
    },
    [username, question]
  );

  // ── Render ─────────────────────────────────────────────────────────────────
  // Show username modal if user hasn't entered a name yet
  if (!username) {
    return <UsernameModal onConfirm={handleUsernameConfirm} />;
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <span className="app-logo">⚡</span>
          <span className="app-title">Math Quiz Battle</span>
        </div>
        <div className="header-right">
          <span className={`connection-dot ${connected ? "connected" : "disconnected"}`} />
          <span className="connection-label">{connected ? "Live" : "Reconnecting..."}</span>
          <span className="user-badge">👤 {username}</span>
        </div>
      </header>

      {/* Winner Banner Overlay */}
      {winner && (
        <WinnerBanner
          winner={winner}
          nextRoundIn={nextRoundIn}
          currentUser={username}
        />
      )}

      {/* Main content */}
      <main className="app-main">
        {/* Feedback toast */}
        {feedback && (
          <div className={`feedback-toast feedback-${feedback.type}`}>
            {feedback.message}
          </div>
        )}

        {/* Connection warning */}
        {!connected && (
          <div className="feedback-toast feedback-warning">
            ⚠️ Connection lost. Reconnecting...
          </div>
        )}

        {/* Quiz area */}
        <section className="quiz-section">
          <QuizCard
            question={question}
            onSubmit={handleAnswerSubmit}
            disabled={!!winner || !connected}
            hasWinner={!!winner}
          />
        </section>

        {/* Leaderboard */}
        <section className="leaderboard-section">
          <Leaderboard leaderboard={leaderboard} currentUser={username} />
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Real-time Math Quiz · First correct answer wins </p>
      </footer>
    </div>
  );
}
