import { isKeyHeld } from "./input";

export type Action = keyof typeof keyBinding;

export const keyBinding = {
    "moveUp": ["KeyW", "ArrowUp"],
    "moveDown": ["KeyS", "ArrowDown"],
    "moveRight": ["KeyD", "ArrowRight"],
    "moveLeft": ["KeyA", "ArrowLeft"],
} as const

export const wasActionMade = (action: Action) => {
    const validKeys = keyBinding[action];
    let wasHeld = false;
    return validKeys.some(key => isKeyHeld(key))

}