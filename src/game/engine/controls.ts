
export type ActionType = keyof typeof keyBinding;

export const keyBinding = {
    "moveUp": ["KeyW", "ArrowUp"],
    "moveDown": ["KeyS", "ArrowDown"],
    "moveRight": ["KeyD", "ArrowRight"],
    "moveLeft": ["KeyA", "ArrowLeft"],
} as const