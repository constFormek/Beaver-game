
import { useState, useRef } from "react";

type dimensions = {
    width: number,
    height: number,
}

let lastTime: number = 0;
const game = () => {
    const now = Date.now();
    const dt = (now - lastTime) / 1000.0; // delta time in ms

    update(dt);
    render();

    lastTime = now;
    requestAnimationFrame(game);
}

const update = () => {}


const Canvas = () => {
    const [dimensions, setDimensions] = useState<dimensions>({
        width: 512,
        height: 480,
    })
    const ctx = useRef<HTMLCanvasElement | null>(null);

    ctx.current?.getContext("2d");


    return (
        <canvas ref={ctx} width={dimensions.width} height={dimensions.height}>

        </canvas>
    )
}

export default Canvas;