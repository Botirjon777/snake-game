import { useState, useRef, useEffect, useCallback } from "react";
import type { Position, Direction } from "../types/game.types";
import {
  GRID_SIZE,
  INITIAL_SPEED,
  MIN_SPEED,
  SPEED_INCREMENT,
  SPEED_INCREASE_INTERVAL,
  INITIAL_SNAKE,
} from "../constants/game.constants";

export function useGameLogic() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 10, y: 10 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const directionRef = useRef(direction);
  const foodRef = useRef(food);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    foodRef.current = food;
  }, [food]);

  // Generate random food position
  const generateFood = useCallback(() => {
    let newFood: Position;
    let isOnSnake = true;

    while (isOnSnake) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };

      isOnSnake = snake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }

    setFood(newFood!);
  }, [snake]);

  // Initialize food on mount
  useEffect(() => {
    generateFood();
  }, []);

  // Collision detection functions
  const checkWallCollision = (head: Position): boolean => {
    return (
      head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE
    );
  };

  const checkSelfCollision = (snakeArray: Position[]): boolean => {
    const head = snakeArray[0];
    const body = snakeArray.slice(1);
    return body.some((segment) => segment.x === head.x && segment.y === head.y);
  };

  const checkFoodCollision = (head: Position, foodPos: Position): boolean => {
    return head.x === foodPos.x && head.y === foodPos.y;
  };

  // Move snake function
  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      let newHead = { ...head };

      const currentDirection = directionRef.current;
      if (currentDirection === "RIGHT") newHead.x += 1;
      else if (currentDirection === "LEFT") newHead.x -= 1;
      else if (currentDirection === "UP") newHead.y -= 1;
      else if (currentDirection === "DOWN") newHead.y += 1;

      if (checkWallCollision(newHead)) {
        setGameOver(true);
        setIsPlaying(false);
        return prevSnake;
      }

      if (checkFoodCollision(newHead, foodRef.current)) {
        setScore((prev) => prev + 1);
        generateFood();
        return [newHead, ...prevSnake];
      }

      const newSnake = [newHead, ...prevSnake.slice(0, -1)];

      if (checkSelfCollision(newSnake)) {
        setGameOver(true);
        setIsPlaying(false);
        return prevSnake;
      }

      return newSnake;
    });
  }, [generateFood]);

  // Increase speed every N points
  useEffect(() => {
    if (score > 0 && score % SPEED_INCREASE_INTERVAL === 0) {
      setSpeed((prevSpeed) => Math.max(MIN_SPEED, prevSpeed - SPEED_INCREMENT));
    }
  }, [score]);

  // Game loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      moveSnake();
    }, speed);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, speed, moveSnake]);

  // Start game function
  const startGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setDirection("RIGHT");
    directionRef.current = "RIGHT";
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setGameOver(false);
    generateFood();
    setIsPlaying(true);
  }, [generateFood]);

  // Toggle pause
  const togglePause = useCallback(() => {
    if (!gameOver) {
      setIsPlaying((prev) => !prev);
    }
  }, [gameOver]);

  return {
    snake,
    food,
    direction,
    score,
    isPlaying,
    gameOver,
    speed,
    setDirection,
    startGame,
    togglePause,
  };
}
