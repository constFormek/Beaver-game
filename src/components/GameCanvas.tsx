
import { useRef , useEffect} from "react";
import { handleKeyDown, handleKeyUp, handleLostFocus } from "../game/engine/input";
import { CANVAS_TARGET_H, CANVAS_TARGET_W, TILE_SIZE } from "../game/constants";

let lastTime: number = 0;



const game = () => {
    const now = Date.now();
    const dt = (now - lastTime) / 1000.0; // delta time in ms

    update(dt);
   // render();

    lastTime = now;
    requestAnimationFrame(game);
}


const update = (dt: number) => {}
const render = () => {
    const canvas = gameObject.ctx?.canvas;
    const buffer = 1;
    

    if (!canvas || !gameObject.ctx) return;
    const rowsCount = Math.round(canvas.width / TILE_SIZE) + buffer;
    const colsCount = Math.round(canvas.height / TILE_SIZE) + buffer;



    for (let i = 0; i < rowsCount; i++) {
        const x = TILE_SIZE * i;
        gameObject.ctx.fillStyle = "#fff";
        for (let j = 0; j < colsCount; j++) {
            const y = TILE_SIZE * j;
            gameObject.ctx?.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
        }
    }

    // temporary
    gameObject.ctx.fillStyle = "#A7754D";
    gameObject.ctx.fillRect(200,200, 16,32);
    gameObject.ctx.fillStyle = "#000";

};

interface GameObject {
    scale: number,
    ctx: CanvasRenderingContext2D | null,
}
const gameObject: GameObject = {
    scale: 1,
    ctx: null,
}

const GameCanvas = () => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrapper = wrapperRef.current;
        if (!canvas || !wrapper) return;

        window.addEventListener("keypress", (e) => handleKeyDown(e))
        window.addEventListener("keydown", (e) => handleKeyDown(e));
        window.addEventListener("keyup", (e) => handleKeyUp(e));
        window.addEventListener("blur", (e) => handleLostFocus(e));
        document.addEventListener("visibilitychange", (e) => handleLostFocus(e))

        const ro = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            const { width, height } = entry.contentRect;
            const colsCount = width / CANVAS_TARGET_W;
            const rowsCount = height / CANVAS_TARGET_H;
            const scale = Math.max(1, Math.floor(Math.min(colsCount, rowsCount)));

            const internalSize = {
                width: Math.ceil(width / scale),
                height: Math.ceil(height / scale)
            };

            const displaySize = {
                width: internalSize.width * scale,
                height: internalSize.height * scale,
            }

            canvas.width = internalSize.width;
            canvas.height = internalSize.height;

            canvas.style.width = `${displaySize.width}px`;
            canvas.style.height = `${displaySize.height}px`;

            const ctx = canvas.getContext("2d");
            gameObject.scale = scale;
            gameObject.ctx = ctx;

            render(); 
        });

        ro.observe(wrapper);

        return () => {
            ro.disconnect();
            
            window.removeEventListener("keypress", (e) => handleKeyDown(e))
            window.removeEventListener("keydown", (e) => handleKeyDown(e));
            window.removeEventListener("keyup", (e) => handleKeyUp(e));
            window.removeEventListener("blur", (e) => handleLostFocus(e));
            document.removeEventListener("visibilitychange", (e) => handleLostFocus(e));
        }
    }, [])

    return (
        <div 
        ref={wrapperRef}
        className="fixed inset-0 overflow-hidden flex items-start justify-start">
            <canvas
            style={{ imageRendering: 'pixelated'}}
            ref={canvasRef} 
            ></canvas>
        </div>
        
    )
}

export default GameCanvas;