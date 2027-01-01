import {
  MAXIMUM_SATIETY,
  MIN_MISSING_SATIETY,
  SATIETY_LOSS_PER_SECOND,
  SATIETY_RESTORE_PER_FOOD,
  STARVATION_DAMAGE_PER_SECOND,
} from "../constants";
import { playersResources, playerStats } from "../state";

export const updateSurvival = (dt: number) => {
  if (playerStats.satiety <= 0) {
    const updatedHealth =
      playerStats.health - dt * STARVATION_DAMAGE_PER_SECOND;
    playerStats.health = Math.max(updatedHealth, 0);
  } else {
    const updatedSatiety = playerStats.satiety - dt * SATIETY_LOSS_PER_SECOND;
    playerStats.satiety = Math.max(updatedSatiety, 0);
  }
};


// TODO: Reconsider food waste when introducing different food types.
export const eatFood = () => {
  if (playersResources.food <= 0 || playerStats.satiety >= (MAXIMUM_SATIETY - MIN_MISSING_SATIETY))
    return;



  const newSatiety = playerStats.satiety + SATIETY_RESTORE_PER_FOOD;
  playerStats.satiety = Math.min(newSatiety, MAXIMUM_SATIETY);
  playersResources.food -= 1;
  console.log(playersResources.food);
};
