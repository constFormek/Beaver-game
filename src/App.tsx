import "./App.css";
import GameCanvas from "./components/GameCanvas";
import { useState } from "react";

export type AppState = "menu" | "loading" | "playing" | "error" | "lose" | "win";

function App() {
  const [appState, setAppState] = useState<AppState>("menu");
  const [attempt, setAttempt] = useState<number>(0);

  const handleClick = () => {
    setAttempt((prev) => prev + 1);
    setAppState("loading");
  };

  return (
    <div className="relative">
      <div className="fixed top-4 right-4 z-50 bg-black text-white p-3 rounded">
        Current state: {appState}
      </div>
      {appState === "menu" && (
        <div className="fixed z-20 inset-0 bg-black flex items-center justify-center text-white/80 flex-col gap-4">
          <button
            onClick={handleClick}
            className="bg-[#69401d]  px-6 py-4 rounded-full cursor-pointer hover:bg-[#513722] transition-colors "
          >
            START THE GAME
          </button>
        </div>
      )}

      {appState === "loading" && <div>Loading...</div>}

      {appState === "error" && (
        <div className="relative z-50">
          Something went wrong while loading the game.
          <button
            className="cursor-pointer"
            type="button"
            onClick={() => {
              setAppState("menu");
            }}
          >
            Back to menu
          </button>
        </div>
      )}

      <GameCanvas attempt={attempt} setAppState={setAppState} />
    </div>
  );
}

export default App;
