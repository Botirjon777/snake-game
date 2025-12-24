import type { Position } from "../../types/game.types";
import Snake from "../snake/Snake";
import Food from "../food/Food";
import type { Direction } from "../../types/game.types";

export default function PlayGround({
  snake,
  food,
  direction,
}: {
  snake: Position[];
  food: Position;
  direction: Direction;
}) {
  return (
    <div className="playground">
      <Snake snake={snake} direction={direction} />
      <Food position={food} />
    </div>
  );
}
