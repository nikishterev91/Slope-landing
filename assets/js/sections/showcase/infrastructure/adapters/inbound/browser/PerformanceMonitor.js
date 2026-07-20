import Stats from "three/addons/libs/stats.module.js";
export class ViewerPerformanceMonitor {
    /** @type {Stats} */
    #stats;

    /** @type {HTMLElement} */
    #details;

    /** @type {import("three").WebGLRenderer} */
    #renderer;

    /**
     * @param {import("three").WebGLRenderer} renderer
     * @param {HTMLElement} container
     */
    constructor(renderer, container) {
        this.#renderer = renderer;

        this.#stats = new Stats();
        this.#stats.showPanel(0); // 0: FPS, 1: milliseconds, 2: memory

        this.#details = document.createElement("pre");

        this.#details.style.cssText = `
            position: absolute;
            top: 50px;
            left: 0;
            z-index: 1000;
            margin: 0;
            padding: 8px;
            color: white;
            background: rgba(0, 0, 0, 0.75);
            font: 12px monospace;
            pointer-events: none;
        `;

        container.appendChild(this.#stats.dom);
        container.appendChild(this.#details);
    }

    begin() {
        this.#stats.begin();
    }

    end() {
        this.#stats.end();

        const { render, memory } = this.#renderer.info;

        this.#details.textContent = [
            `Draw calls: ${render.calls}`,
            `Triangles: ${render.triangles.toLocaleString()}`,
            `Lines: ${render.lines.toLocaleString()}`,
            `Points: ${render.points.toLocaleString()}`,
            `Geometries: ${memory.geometries}`,
            `Textures: ${memory.textures}`,
            `Programs: ${this.#renderer.info.programs?.length ?? 0}`,
        ].join("\n");
    }

    dispose() {
        this.#stats.dom.remove();
        this.#details.remove();
    }
}
