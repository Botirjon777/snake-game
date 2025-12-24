import Button from "../ui/Button";

type GameControlsProps = {
  isPlaying: boolean;
  gameOver: boolean;
  onStart: () => void;
  onPause: () => void;
};

export function GameControls({
  isPlaying,
  gameOver,
  onStart,
  onPause,
}: GameControlsProps) {
  return (
    <div className="game-controls">
      {!isPlaying && !gameOver && <Button onClick={onStart}>Start Game</Button>}
      {isPlaying && <Button onClick={onPause}>Pause the Game</Button>}
      {gameOver && <Button onClick={onStart}>Play Again</Button>}
    </div>
  );
}
