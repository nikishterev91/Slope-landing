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
     * Used by BrowserController when worker and offscreen canvas are not supported by the client's browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async initialize(options) {
        await this.#viewer.initialize(options);
    }

    /**
     * Used by BrowserController when worker and offscreen canvas are not supported by the client's browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async switchMode(options) {
        await this.#viewer.switchMode(options)
    }

    /**
     * Used by BrowserController when worker and offscreen canvas are not supported by the client's browser
     *
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#viewer.resize(dimensions);
    }
}
