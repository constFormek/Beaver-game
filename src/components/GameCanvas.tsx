import { useRef, useEffect, useCallback } from "react";
import { initializeGame, startGame, stopGame } from "../game/engine/engine";
import type { AppState } from "../App";

interface GameCanvasProps {
  attempt: number;
  setAppState: React.Dispatch<React.SetStateAction<AppState>>;
}
const GameCanvas = ({ attempt, setAppState }: GameCanvasProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleGameEnd = useCallback(
    (endCondition: "win" | "lose") => {
      setAppState(endCondition);
    },
    [setAppState],
  );
  useEffect(() => {
    if (attempt === 0) return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    let cancelled = false;

    const run = async () => {
      try {
        await initializeGame(canvas, wrapper);
        if (cancelled) return;
        setAppState("playing");
        startGame((endCondition: "win" | "lose") =>
          handleGameEnd(endCondition),
        );
      } catch (error) {
        if (cancelled) return;
        console.error("Game initialization failed: ", error);
        setAppState("error");
      }
    };

    run();

    return () => {
      cancelled = true;
      stopGame();
      setAppState("menu");
    };
  }, [attempt, setAppState, handleGameEnd]);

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
