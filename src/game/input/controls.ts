import type { InputAction } from "../types";
import { isKeyHeld, isKeyPressed } from "./input";

export const keyBinding = {
  moveUp: ["KeyW", "ArrowUp"],
  moveDown: ["KeyS", "ArrowDown"],
  moveRight: ["KeyD", "ArrowRight"],
  moveLeft: ["KeyA", "ArrowLeft"],
  harvest: ["KeyE"],
  pickUp: ["KeyE"],
  repair: ["KeyR"],
  eat: ["KeyF"],
  enterCombat: ["KeyC"],
  leaveCombat: ["Escape"]
} as const;

export const isActionHeld = (action: InputAction) => {
  const validKeys = keyBinding[action];
  return validKeys.some((key) => isKeyHeld(key));
};

export const isActionPressed = (action: InputAction) => {
  const validKeys = keyBinding[action];
  return validKeys.some((key) => isKeyPressed(key));
};
