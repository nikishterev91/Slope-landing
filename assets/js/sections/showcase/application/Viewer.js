export class Viewer {
    #switchViewerMode;
    #renderViewerLoop;
    #resizeViewer;
    #activateViewerModel;
    #initialized = false;

    /**
     * @param {SwitchViewerMode} switchViewerMode
     * @param {RenderViewerLoop} renderViewerLoop
     * @param {ResizeViewer} resizeViewer
     * @param {ActivateViewerModel} activateViewerModel
     */
    constructor(
        switchViewerMode,
        renderViewerLoop,
        resizeViewer,
        activateViewerModel
    ) {
        this.#switchViewerMode = switchViewerMode;
        this.#renderViewerLoop = renderViewerLoop
        this.#resizeViewer = resizeViewer;
        this.#activateViewerModel = activateViewerModel;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {ViewportDimensions} dimensions
     * @returns {Promise<Viewer>}
     */
    async initialize(mode, dimensions) {
        if (this.#initialized) {
            await this.switchMode(mode, dimensions);

            return this;
        }

        await this.switchMode(mode, dimensions);

        this.#initialized = true;

        return this;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {ViewportDimensions} dimensions
     */
    async switchMode(mode, dimensions) {
        this.#switchViewerMode.execute(mode);
        this.resize(dimensions);
        this.#renderViewerLoop.start();

        const model = await this.#activateViewerModel.execute(mode);
        this.#switchViewerMode.configureModel(model);
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#resizeViewer.execute(dimensions);
    }
}

