import type { Position } from "../../types/game.types";
import { CELL_SIZE } from "../../constants/game.constants";

export function SnakeBody({ position }: { position: Position }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${position.x * CELL_SIZE}px`,
        top: `${position.y * CELL_SIZE}px`,
        width: `${CELL_SIZE}px`,
        height: `${CELL_SIZE}px`,
      }}
    >
      <svg width={CELL_SIZE} height={CELL_SIZE} viewBox="0 0 20 20">
        <defs>
          <linearGradient
            id="snakeBodyGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>

        <rect width="20" height="20" rx="6" fill="url(#snakeBodyGradient)" />

        <circle cx="10" cy="10" r="1.5" fill="rbga(255,255,255,0.1)" />
      </svg>
    </div>
  );
}
