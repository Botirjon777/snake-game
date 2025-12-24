import type { Position } from "../../types/game.types";
import { CELL_SIZE } from "../../constants/game.constants";

export function SnakeTail({ position }: { position: Position }) {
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
            id="snakeTailGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>

        <rect width="20" height="20" rx="7" fill="url(#snakeTailGradient)" />
      </svg>
    </div>
  );
}
