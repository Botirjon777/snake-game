import type { Position } from "../../types/game.types";
import { CELL_SIZE } from "../../constants/game.constants";
import "./Food.css";

export default function Food({ position }: { position: Position }) {
  return (
    <div
      className="food-container"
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
          <radialGradient id="foodGradient">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#dc2626" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx="10"
          cy="10"
          r="7"
          fill="url(#foodGradient)"
          filter="url(#glow)"
          className="food-pulse"
        />

        <path
          d="M 10 3 Q 9 1, 8 2"
          stroke="#059669"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />

        <circle cx="8" cy="7" r="2" fill="white" opacity="0.4" />
      </svg>
    </div>
  );
}
