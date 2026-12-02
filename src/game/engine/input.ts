
export const handleKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;
    const pressedKey = e.code;
    gameObject.keyCollection.push(pressedKey);
}

export const handleKeyUp = (e: KeyboardEvent) => {
    const releasedKey: string = e.code;
    gameObject.keyCollection = gameObject.keyCollection.filter(key => key !== releasedKey)
}