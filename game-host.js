let frame = 0;
let running = false;

window.absentina = {
    start(game) {
        const canvas = document.getElementById("theCanvas");
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        canvas.addEventListener("contextmenu", event => event.preventDefault());

        running = true;
        async function tick() {
            if (running && await game.invokeMethodAsync("Tick") && running)
                frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
    },
    stop() {
        running = false;
        cancelAnimationFrame(frame);
    }
};
