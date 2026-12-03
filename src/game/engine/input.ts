
let heldKeys: string[] = [];
let pressedKeys: string[] = [];

export const handleKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;
    const pressedKey = e.code;
    heldKeys.push(pressedKey);
    pressedKeys.push(pressedKey)
    console.log(e.code);
}

export const handleKeyUp = (e: KeyboardEvent) => {
    const releasedKey: string = e.code;
    heldKeys =  heldKeys.filter(key => key !== releasedKey)
    console.log(e.code);

}

export const handleLostFocus = (e: Event)=> {
    // auto-pause
    if (e.type === "visibilitychange" && !document.hidden) return;
    heldKeys = [];
    pressedKeys = [];
}

export const isKeyPressed = (code: string) => {
    return pressedKeys.includes(code);
}

export const isKeyHeld = (code: string): boolean => {
    return heldKeys.includes(code);
}
