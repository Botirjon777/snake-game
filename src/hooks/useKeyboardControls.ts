import { useEffect } from "react";
import type { Direction } from "../types/game.types";

type UseKeyboardControlsProps = {
  isPlaying: boolean;
  gameOver: boolean;
  currentDirection: Direction;
  onDirectionChange: (direction: Direction) => void;
};

export function useKeyboardControls({
  isPlaying,
  gameOver,
  currentDirection,
  onDirectionChange,
}: UseKeyboardControlsProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isPlaying || gameOver) return;

      const opposites: Record<Direction, Direction> = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      };

      let newDirection: Direction | null = null;

      switch (event.key) {
        case "ArrowUp":
        case "w":
        case "W":
          newDirection = "UP";
          break;
        case "ArrowDown":
        case "s":
        case "S":
          newDirection = "DOWN";
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          newDirection = "LEFT";
          break;
        case "ArrowRight":
        case "d":
        case "D":
          newDirection = "RIGHT";
          break;
      }

      if (newDirection && opposites[newDirection] !== currentDirection) {
        onDirectionChange(newDirection);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, gameOver, currentDirection, onDirectionChange]);
}
