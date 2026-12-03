
import { useRef , useEffect} from "react";
import { start } from "../game/engine/engine";

const GameCanvas = () => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrapper = wrapperRef.current;
        if (!canvas || !wrapper) return;

        start(canvas, wrapper)

        return () => {
           stop()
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