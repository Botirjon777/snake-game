import type { Position, Direction } from "../../types/game.types";
import { CELL_SIZE } from "../../constants/game.constants";

type SnakeHeadProps = {
  position: Position;
  direction: Direction;
};

export function SnakeHead({ position, direction }: SnakeHeadProps) {
  const rotation = {
    UP: 0,
    RIGHT: 90,
    DOWN: 180,
    LEFT: 270,
  }[direction];

  return (
    <div
      style={{
        position: "absolute",
        left: `${position.x * CELL_SIZE}px`,
        top: `${position.y * CELL_SIZE}px`,
        width: `${CELL_SIZE}px`,
        height: `${CELL_SIZE}px`,
        transform: `rotate(${rotation}deg)`,
        transformOrigin: "center",
      }}
    >
      <svg width={CELL_SIZE} height={CELL_SIZE} viewBox="0 0 20 20">
        <defs>
          <linearGradient
            id="snakeHeadGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <rect width="20" height="20px" rx="6" fill="url(#snakeHeadGradient)" />

        {/* EYES */}
        <circle cx="6" cy="6" r="2.5" fill="white" />
        <circle cx="14" cy="6" r="2.5" fill="white" />
        <circle cx="6.5" cy="6" r="1.2" fill="#1e293b" />
        <circle cx="14.5" cy="6" r="1.2" fill="#1e293b" />

        {/* EYE SHINE */}
        <circle cx="5.5" cy="5.5" r="0.8" fill="white" opacity="0.6" />
        <circle cx="13.5" cy="5.2" r="0.8" fill="white" opacity="0.6" />
      </svg>
    </div>
  );
}
