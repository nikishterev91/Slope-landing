export class MainThreadViewerExecution  {
    /** @type {Viewer} */
    #viewer;

    /**
     * @param {Viewer} viewer
     */
    constructor(viewer) {
        this.#viewer = viewer;
    }

    /**
     * Used from BrowserController when worker and offscreen canvas are not supported by the client browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async initialize(options) {
        await this.#viewer.initialize(options);
    }

    /**
     * Used from BrowserController when worker and offscreen canvas are not supported by the client browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async switchMode(options) {
        await this.#viewer.switchMode(options)
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#viewer.resize(dimensions);
    }
}
