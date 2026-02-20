/**
 * QuizCard.jsx — Displays the current math question and answer input
 */
import { useState } from "react";

export default function QuizCard({ question, onSubmit, disabled, hasWinner }) {
    const [answer, setAnswer] = useState("");
    const [shake, setShake] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!answer.trim()) {
            setShake(true);
            setTimeout(() => setShake(false), 500);
            return;
        }
        onSubmit(answer.trim());
        setAnswer("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleSubmit(e);
    };

    return (
        <div className="quiz-card">
            <div className="question-label">Current Question</div>
            <div className="question-text">{question || "Waiting for question..."}</div>

            <form onSubmit={handleSubmit} className="answer-form">
                <input
                    type="number"
                    className={`answer-input${shake ? " shake" : ""}`}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your answer..."
                    disabled={disabled || !question}
                    autoFocus
                />
                <button
                    type="submit"
                    className="submit-btn"
                    disabled={disabled || !question}
                >
                    {hasWinner ? "⏳ Next Round..." : "Submit"}
                </button>
            </form>

            {disabled && !hasWinner && (
                <p className="hint-text">⚡ Be the first to answer correctly!</p>
            )}
        </div>
    );
}
