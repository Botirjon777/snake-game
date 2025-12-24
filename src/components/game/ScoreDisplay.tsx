export function ScoreDisplay({ score }: { score: number }) {
  return (
    <div className="score-display">
      <span className="score-label">Score:</span>
      <span className="score-value">{score}</span>
    </div>
  );
}
