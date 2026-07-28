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
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async initialize(options) {
        await this.#viewer.initialize(options);
    }

    /**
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
