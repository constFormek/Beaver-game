import { loadedSprites } from "../assets/loader";
import { getSpriteDef } from "../sprite-defs";
import { world } from "../world/world";

export const renderDecorations = (ctx: CanvasRenderingContext2D) => {
  for (const decoration of world.decorations) {
    const spriteDef = getSpriteDef(decoration.sprite);
    if (spriteDef.type === "animated") continue;

    const img = loadedSprites[spriteDef.imageId];

    const { width, height } = spriteDef.frame;

    const sx = width * decoration.variantIndex;
    const sy = 0;

    ctx.drawImage(
      img,
      sx,
      sy,
      width,
      height,
      decoration.x,
      decoration.y,
      width,
      height,
    );
  }
};
