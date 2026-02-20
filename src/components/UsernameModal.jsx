/**
 * UsernameModal.jsx — Prompts the user to enter a display name before playing
 */
import { useState } from "react";

export default function UsernameModal({ onConfirm }) {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed || trimmed.length < 2) {
            setError("Username must be at least 2 characters.");
            return;
        }
        if (trimmed.length > 20) {
            setError("Username must be 20 characters or fewer.");
            return;
        }
        onConfirm(trimmed);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <div className="modal-logo">⚡</div>
                <h1 className="modal-title">Math Quiz Battle</h1>
                <p className="modal-subtitle">
                    Compete in real-time against other players!<br />
                    First correct answer wins the round.
                </p>
                <form onSubmit={handleSubmit} className="modal-form">
                    <input
                        type="text"
                        className="modal-input"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setError("");
                        }}
                        placeholder="Enter your username..."
                        maxLength={20}
                        autoFocus
                    />
                    {error && <p className="modal-error">{error}</p>}
                    <button type="submit" className="modal-btn">
                        Join the Battle →
                    </button>
                </form>
            </div>
        </div>
    );
}
