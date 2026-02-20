/**
 * Leaderboard.jsx — Live ranked leaderboard
 */
export default function Leaderboard({ leaderboard, currentUser }) {
    if (!leaderboard || leaderboard.length === 0) {
        return (
            <div className="leaderboard">
                <h2 className="leaderboard-title">🏆 Leaderboard</h2>
                <p className="leaderboard-empty">No scores yet. Win a round to appear here!</p>
            </div>
        );
    }

    const medals = ["🥇", "🥈", "🥉"];

    return (
        <div className="leaderboard">
            <h2 className="leaderboard-title">🏆 Leaderboard</h2>
            <ul className="leaderboard-list">
                {leaderboard.map((entry, idx) => (
                    <li
                        key={entry.username}
                        className={`leaderboard-item${entry.username === currentUser ? " leaderboard-me" : ""}`}
                    >
                        <span className="leaderboard-rank">
                            {medals[idx] || `#${idx + 1}`}
                        </span>
                        <span className="leaderboard-username">{entry.username}</span>
                        <span className="leaderboard-score">
                            {entry.score} {entry.score === 1 ? "win" : "wins"}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
