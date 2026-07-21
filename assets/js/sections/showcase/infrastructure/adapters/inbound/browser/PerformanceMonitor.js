import Stats from "three/addons/libs/stats.module.js";

export class ViewerPerformanceMonitor {
    #stats;
    #details;
    #renderer;

    #frames = 0;
    #lastFpsUpdate = performance.now();
    #fps = 0;

    constructor(renderer, container) {
        this.#renderer = renderer;

        this.#stats = new Stats();
        this.#stats.showPanel(0);

        this.#stats.dom.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            z-index: 10000;
        `;

        this.#details = document.createElement("pre");

        this.#details.style.cssText = `
            position: absolute;
            top: 50px;
            left: 200;
            z-index: 10000;
            margin: 0;
            padding: 8px;
            color: white;
            background: rgba(0, 0, 0, 0.75);
            font: 12px monospace;
            pointer-events: none;
        `;

        if (getComputedStyle(container).position === "static") {
            container.style.position = "relative";
        }

        container.appendChild(this.#stats.dom);
        container.appendChild(this.#details);
    }

    begin() {
        this.#stats.begin();
    }

    end() {
        this.#stats.end();

        this.#frames++;

        const now = performance.now();
        const elapsed = now - this.#lastFpsUpdate;

        if (elapsed >= 1000) {
            this.#fps = Math.round(
                this.#frames * 1000 / elapsed
            );

            this.#frames = 0;
            this.#lastFpsUpdate = now;
        }

        const { render, memory, programs } =
            this.#renderer.info;

        this.#details.textContent = [
            `FPS: ${this.#fps}`,
            `Draw calls: ${render.calls}`,
            `Triangles: ${render.triangles.toLocaleString()}`,
            `Lines: ${render.lines.toLocaleString()}`,
            `Points: ${render.points.toLocaleString()}`,
            `Geometries: ${memory.geometries}`,
            `Textures: ${memory.textures}`,
            `Programs: ${programs?.length ?? 0}`,
        ].join("\n");

        this.#renderer.info.reset();
    }

    dispose() {
        this.#stats.dom.remove();
        this.#details.remove();
    }
}
