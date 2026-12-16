let frame = 0;
let running = false;

// The client's saved files (login, settings, editor map), kept across visits (Core/BrowserStore.cs).
window.absentinaStore = {
    get(key) { return localStorage.getItem(key); },
    set(key, value) { localStorage.setItem(key, value); },
    remove(key) { localStorage.removeItem(key); }
};

window.absentina = {
    start(game) {
        const canvas = document.getElementById("theCanvas");
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        canvas.addEventListener("contextmenu", event => event.preventDefault());

        running = true;
        // invokeMethod (not invokeMethodAsync) runs the game's frame synchronously inside this
        // animation frame. The async call could finish after the browser had already shown the
        // canvas, so now and then a frame landed between two paints.
        function tick() {
            if (!running) return;
            if (game.invokeMethod("Tick") && running)
                frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
    },
    stop() {
        running = false;
        cancelAnimationFrame(frame);
    }
};
