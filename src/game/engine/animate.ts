import { ENTITY_DEFS } from "../entities/definitions";
import type { AnimatedEntity } from "../entities/types";
import { getSpriteDef, type SpriteDef } from "../sprite-defs";


export const animateEntity = (entity: AnimatedEntity, dt: number) => {
  const spriteName = ENTITY_DEFS[entity.kind].sprite;
  const spriteDef: SpriteDef = getSpriteDef(spriteName);
  if (spriteDef.type === "static") return;

  const { animations } = spriteDef;

  const { frames, fps } = animations[entity.state] ?? animations.idle;
  if (frames <= 0 || fps <= 0) return;

  entity.elapsedTime += dt;

  if (entity.elapsedTime >= 1 / fps) {
    entity.frameIndex = (entity.frameIndex + 1) % frames;
    entity.elapsedTime -= 1 / fps;
  }
};
