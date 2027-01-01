import { pause } from "../engine/engine";

let heldKeys: string[] = [];
let pressedKeys: string[] = [];

export const handleKeyDown = (e: KeyboardEvent) => {
  if (e.repeat) return;
  const pressedKey = e.code;
  heldKeys.push(pressedKey);
  pressedKeys.push(pressedKey);
};

export const handleKeyUp = (e: KeyboardEvent) => {
  const releasedKey: string = e.code;
  heldKeys = heldKeys.filter((key) => key !== releasedKey);
};

export const handleLostFocus = (e: Event) => {
  pause();
  if (e.type === "visibilitychange" && !document.hidden) return;
  heldKeys = [];
  pressedKeys = [];
};

export const clearPressedKeys = () => (pressedKeys = []);

export const isKeyPressed = (code: string) => {
  return pressedKeys.includes(code);
};

export const isKeyHeld = (code: string): boolean => {
  return heldKeys.includes(code);
};
