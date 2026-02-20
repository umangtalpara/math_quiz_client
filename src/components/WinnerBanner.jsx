/**
 * WinnerBanner.jsx — Overlay shown when a winner is declared
 */
import { useEffect, useState } from "react";

export default function WinnerBanner({ winner, nextRoundIn, currentUser, onDismiss }) {
    const [countdown, setCountdown] = useState(nextRoundIn || 7);

    useEffect(() => {
        if (!winner) return;
        setCountdown(nextRoundIn || 7);

        const interval = setInterval(() => {
            setCountdown((c) => {
                if (c <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return c - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [winner, nextRoundIn]);

    if (!winner) return null;

    const isMe = winner === currentUser;

    return (
        <div className="winner-overlay">
            <div className="winner-banner">
                <div className="winner-emoji">{isMe ? "🎉" : "🏆"}</div>
                <h2 className="winner-title">
                    {isMe ? "You Won!" : `${winner} Won!`}
                </h2>
                <p className="winner-message">
                    {isMe
                        ? "Congratulations! You answered first!"
                        : `${winner} was the fastest this round.`}
                </p>
                <div className="winner-countdown">
                    Next question in <span className="countdown-number">{countdown}s</span>
                </div>
            </div>
        </div>
    );
}
