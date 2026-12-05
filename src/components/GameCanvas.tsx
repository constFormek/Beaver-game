import { useRef, useEffect, useCallback } from "react";
import { initializeGame, startGame, stopGame } from "../game/engine/engine";
import type { AppState } from "../App";

interface GameCanvasProps {
  shouldStart: boolean;
  setAppState: React.Dispatch<React.SetStateAction<AppState>>;
}
const GameCanvas = ({ shouldStart, setAppState }: GameCanvasProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleGameInitialization = useCallback(
    async (canvas: HTMLCanvasElement, wrapper: HTMLDivElement) => {
      try {
        await initializeGame(canvas, wrapper);
        setAppState("playing");
        startGame();
      } catch (error) {
        console.error("Game initialization failed: ", error);
        setAppState("error");
      }
    },
    [setAppState],
  );

  useEffect(() => {
    if (!shouldStart) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    handleGameInitialization(canvas, wrapper);

    return () => {
      stopGame();
    };
  }, [shouldStart, handleGameInitialization]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    return () => {
      stopGame();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="fixed z-10 inset-0 overflow-hidden flex items-start justify-start"
    >
      <canvas style={{ imageRendering: "pixelated" }} ref={canvasRef}></canvas>
    </div>
  );
};

export default GameCanvas;
