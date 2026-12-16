let frame = 0;
let running = false;

window.absentina = {
    start(game) {
        const canvas = document.getElementById("theCanvas");
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        canvas.addEventListener("contextmenu", event => event.preventDefault());

        window.absentina.game = game;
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
    // Diagnostics: the F12 profiler's last frame, every entry (GameHost.PerfDump). Profiler must be on.
    perf() {
        return window.absentina.game ? window.absentina.game.invokeMethod("PerfDump") : "";
    },
    stop() {
        running = false;
        cancelAnimationFrame(frame);
    }
};
