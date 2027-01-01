type GameScene = "combat" | "exploration";
let gameScene: GameScene = "exploration";

export const setGameScene = (state: GameScene) => {
  gameScene = state;
};

export const getGameScene = () => {
    return gameScene;
}
