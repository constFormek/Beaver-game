import { CANVAS_TARGET_H, CANVAS_TARGET_W } from "../constants";
import { viewport } from "../state";

let ro: ResizeObserver | null = null;

export const initializeViewport = (
  ctx: CanvasRenderingContext2D,
  wrapper: HTMLDivElement,
) => {
  ro?.disconnect();
  
  ro = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry || !ctx) return;
    const { internalSize } = viewport;

    const { width, height } = entry.contentRect;
    const colsCount = width / CANVAS_TARGET_W;
    const rowsCount = height / CANVAS_TARGET_H;
    viewport.canvasScale = Math.max(
      1,
      Math.floor(Math.min(colsCount, rowsCount)),
    );

    internalSize.width = Math.ceil(width / viewport.canvasScale);
    internalSize.height = Math.ceil(height / viewport.canvasScale);

    const displaySize = {
      width: internalSize.width * viewport.canvasScale,
      height: internalSize.height * viewport.canvasScale,
    };

    ctx.canvas.width = internalSize.width;
    ctx.canvas.height = internalSize.height;

    ctx.imageSmoothingEnabled = false;

    ctx.canvas.style.width = `${displaySize.width}px`;
    ctx.canvas.style.height = `${displaySize.height}px`;
  });

  ro.observe(wrapper);
};

export const destroyViewport = () => {
  ro?.disconnect();
  ro = null;
};
