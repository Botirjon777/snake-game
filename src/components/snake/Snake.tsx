import type { Position, Direction } from "../../types/game.types";
import { SnakeHead } from "./SnakeHead";
import { SnakeBody } from "./SnakeBody";
import { SnakeTail } from "./SnakeTail";

export default function Snake({
  snake,
  direction,
}: {
  snake: Position[];
  direction: Direction;
}) {
  return (
    <>
      {snake.map((segment, index) => {
        if (index === 0) {
          return (
            <SnakeHead key={index} position={segment} direction={direction} />
          );
        } else if (index === snake.length - 1) {
          return <SnakeTail key={index} position={segment} />;
        } else {
          return <SnakeBody key={index} position={segment} />;
        }
      })}
    </>
  );
}
