// get the game renderer
export const renderer = document.getElementById("gameRenderer");
export const rendererCtx = renderer.getContext("2d");

// function to resize the renderer as needed
function resizeRenderer() {
    // get the window width/height
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // then, set the renderer to that size
    renderer.height = windowHeight;
    renderer.width = windowWidth;
}

// on start, resize the renderer
resizeRenderer();
// when window resizes, resize the renderer
window.addEventListener("resize", () => {
    resizeRenderer();
});