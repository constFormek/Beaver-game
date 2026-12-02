
import { useRef , useEffect} from "react";

const TARGET_W = 320;
const TARGET_H = 180;

const render = () => {
    const canvas = gameObject.ctx?.canvas;
    const buffer = 1;
    const squareSize = 16;
    if (!canvas || !gameObject.ctx) return;
    const colsCount = Math.round(canvas.width / squareSize) + buffer;
    const rowsCount = Math.round(canvas.height / squareSize) + buffer;

    for (let i = 0; i < colsCount; i++) {
        const x = squareSize * i;
        gameObject.ctx.fillStyle = "fff";
        for (let j = 0; j < rowsCount; j++) {
            const y = squareSize * j;
            gameObject.ctx.strokeRect(x,y,squareSize,squareSize);
        }   
    }
};

interface GameObject {
    scale: number,
    ctx: CanvasRenderingContext2D | null,
}
const gameObject: GameObject = {
    scale: 1,
    ctx: null,
}

const Canvas = () => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrapper = wrapperRef.current;
        if (!canvas || !wrapper) return;

        const ro = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            const { width, height } = entry.contentRect;

            const widthTimes = width / TARGET_W;
            const heightTimes = height / TARGET_H;
            const scale = Math.max(1, Math.floor(Math.min(widthTimes, heightTimes)));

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

export default Canvas;