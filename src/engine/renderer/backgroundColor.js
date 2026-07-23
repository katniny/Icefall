import { renderer, rendererCtx } from "./renderer.js";

export function changeBackgroundColor(color) {
    rendererCtx.fillStyle = color;
    rendererCtx.fillRect(0, 0, renderer.width, renderer.height);
}