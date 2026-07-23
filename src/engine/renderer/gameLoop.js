import { changeBackgroundColor } from "./backgroundColor.js";

let lastTime = 0;
let fps = 0;

export function getFps(rounded) {
    if (rounded)
        return Math.round(fps);
    else
        return fps;
}

function gameLoop(currentTime) {
    // calculate how much time has passed since the last frame
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    // get the framerate
    fps = 1 / deltaTime;
    console.log(getFps(true));

    changeBackgroundColor("#000000");

    requestAnimationFrame(gameLoop);
}
// start the loop
requestAnimationFrame(gameLoop);