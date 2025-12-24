import { useGameLogic } from "../../hooks/useGameLogic";
import { useKeyboardControls } from "../../hooks/useKeyboardControls";
import PlayGround from "./PlayGround";
import { ScoreDisplay } from "./ScoreDisplay";
import { GameControls } from "./GameControls";
import { GameOverlay } from "./GameOverlay";
import { VscSnake } from "react-icons/vsc";
import "./GameScene.css";

export default function GameScene() {
  const gameLogic = useGameLogic();

  useKeyboardControls({
    isPlaying: gameLogic.isPlaying,
    gameOver: gameLogic.gameOver,
    currentDirection: gameLogic.direction,
    onDirectionChange: gameLogic.setDirection,
  });

  return (
    <div className="game-scene">
      <h1 className="game-title">
        <span className="snake-emoji">
          <VscSnake />
        </span>
        Snake Game
      </h1>

      <ScoreDisplay score={gameLogic.score} />

      <GameControls
        isPlaying={gameLogic.isPlaying}
        gameOver={gameLogic.gameOver}
        onStart={gameLogic.startGame}
        onPause={gameLogic.togglePause}
      />

      <div className="playground-container">
        <PlayGround
          snake={gameLogic.snake}
          food={gameLogic.food}
          direction={gameLogic.direction}
        />
        {gameLogic.gameOver && (
          <GameOverlay
            score={gameLogic.score}
            onRestart={gameLogic.startGame}
          />
        )}
      </div>
    </div>
  );
}
