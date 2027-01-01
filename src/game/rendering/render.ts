import { entities, interactionState } from "../state";
import { world } from "../world/world";

import { getSortY, renderEntity } from "./entities";
import { renderWorld } from "./terrain";
import { renderHUD } from "./ui";

export const renderExploration = (ctx: CanvasRenderingContext2D) => {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.save();

  ctx.translate(-Math.round(world.camera.x), -Math.round(world.camera.y));

  renderWorld(ctx);

  const sortedEntities = [...entities].sort(
    (a, b) => getSortY(a) - getSortY(b),
  );

  sortedEntities.forEach((entity) => {
    renderEntity({
      ctx,
      entity,
      isInteractionTarget: entity === interactionState.target,

    });
  });

  ctx.restore();
  
  renderHUD(ctx);
};
