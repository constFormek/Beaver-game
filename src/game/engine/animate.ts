import { SPRITE_DEFS } from "../entities/definitions";
import type { Entity, SpriteDef } from "../types";

export const animateEntity = (entity: Entity, dt: number) => {

  const spriteDef: SpriteDef = SPRITE_DEFS[entity.id];
  const { animations } = spriteDef;

  const frames = animations[entity.state]?.frames;
  const fps = animations[entity.state]?.fps;
  if (!frames || !fps) return;

  entity.elapsedTime += dt;

  if (entity.elapsedTime >= 1 / fps) {
    entity.frameIndex = (entity.frameIndex + 1) % frames;
    entity.elapsedTime -= 1 / fps;
  }
};
