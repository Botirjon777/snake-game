import "./GameOverlay.css";

type GameOverlayProps = {
  score: number;
  onRestart: () => void;
};

export function GameOverlay({ score, onRestart }: GameOverlayProps) {
  return (
    <div className="game-overlay">
      <div className="game-overlay-content">
        <h2 className="game-over-title">Game Over!</h2>
        <p className="final-score">
          Final Score: <span>{score}</span>
        </p>
        <button className="restart-button" onClick={onRestart}>
          Play Again
        </button>
        <p className="game-tip">Use arrow keys or WASD to control the snake</p>
      </div>
    </div>
  );
}
