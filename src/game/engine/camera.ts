import { DEADZONE_MARGIN_PERCENTAGE } from "../constants";
import { ENTITY_DEFS } from "../entities/definitions";
import { clamp } from "../helpers";
import { viewport, player } from "../state";
import type { Camera, Size } from "../types";
import { world } from "../world/world";


export const getDeadzone = (camera: Camera, viewport: Size) => {
  const deadzoneMarginX = viewport.width * (DEADZONE_MARGIN_PERCENTAGE * 0.01);
  const deadzoneMarginY = viewport.height * (DEADZONE_MARGIN_PERCENTAGE * 0.01);
  return {
    x: camera.x + deadzoneMarginX,
    y: camera.y + deadzoneMarginY,
    width: viewport.width - deadzoneMarginX * 2,
    height: viewport.height - deadzoneMarginY * 2,
  };
};

export const checkForOvershoot = () => {
  const hitbox = ENTITY_DEFS[player.kind].hitbox;
  const deadzone = getDeadzone(world.camera, viewport.internalSize);

  const dLeftEdge = deadzone.x;
  const dRightEdge = deadzone.x + deadzone.width;
  const dTopEdge = deadzone.y;
  const dBottomEdge = deadzone.y + deadzone.height;

  const hLeftEdge = player.x + hitbox.offsetX;
  const hRightEdge = player.x + hitbox.offsetX + hitbox.width;
  const hTopEdge = player.y + hitbox.offsetY;
  const hBottomEdge = player.y + hitbox.offsetY + hitbox.height;

  let lOvershoot = 0;
  let rOvershoot = 0;
  let bOvershoot = 0;
  let tOvershoot = 0;

  if (hLeftEdge < dLeftEdge) lOvershoot = hLeftEdge - dLeftEdge;
  else if (hRightEdge > dRightEdge) rOvershoot = hRightEdge - dRightEdge;
  if (hTopEdge < dTopEdge) tOvershoot = hTopEdge - dTopEdge;
  else if (hBottomEdge > dBottomEdge) bOvershoot = hBottomEdge - dBottomEdge;

  const xAxis = lOvershoot + rOvershoot;
  const yAxis = bOvershoot + tOvershoot;

  return {
    xAxis,
    yAxis,
  };
};

export const clampCameraToWorld = () => {
  const maxX = Math.max(0, world.sizeInPx.width - viewport.internalSize.width);
  const maxY = Math.max(
    0,
    world.sizeInPx.height - viewport.internalSize.height,
  );

  world.camera.x = clamp(world.camera.x, 0, maxX);
  world.camera.y = clamp(world.camera.y, 0, maxY);
};
