let frame = 0;
let running = false;

// Runs the WebGL calls the game queued, in order, through KNI's own glue (Libs/GLBatch/Bridge.cs).
// Each entry is: function id, object id, argument size in bytes, then the arguments.
window.absentinaGL = {
    flush(start, length) {
        const module = globalThis.Module || Blazor.runtime.Module;
        const functions = nkJSObject.funcMap, heap = module.HEAP32;
        let i = start >> 2;
        const end = (start + length) >> 2;
        while (i < end) {
            const size = heap[i + 2];
            functions[heap[i]](heap[i + 1], module, (i + 3) << 2);
            i += 3 + (size >> 2);
        }
    }
};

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
