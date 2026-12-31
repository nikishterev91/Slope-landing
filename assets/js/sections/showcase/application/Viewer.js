export class Viewer {
    /** @type {ViewerDisplay} */
    #display;

    /** @type {ViewerModelRuntime} */
    #modelRuntime;

    /** @type {ViewerModeConfigurator} */
    #modeConfigurator;

    /** @type {RenderViewerLoop} */
    #renderLoop;

    /** @type {ViewerModelRegistry} */
    #modelRegistry;

    /**
     * @param {ViewerDisplay} display
     * @param {ViewerModelRuntime} modelRuntime
     * @param {ViewerModeConfigurator} modeConfigurator
     * @param {RenderViewerLoop} renderLoop
     * @param {ViewerModelRegistry} modelRegistry
     */
    constructor(
        display,
        modelRuntime,
        modeConfigurator,
        renderLoop,
        modelRegistry
    ) {
        this.#display = display;
        this.#modelRuntime = modelRuntime;
        this.#modeConfigurator = modeConfigurator;
        this.#renderLoop = renderLoop;
        this.#modelRegistry = modelRegistry;
    }

    /**
     * @param {ViewerExecutionOptions} options
     */
    async initialize(options) {
        await this.switchMode(options);

        this.#renderLoop.start();

        return this;
    }

    /**
     * @param {ViewerExecutionOptions} options
     */
    async switchMode(options) {
        const { mode, dimensions } = options;
        const configuredMode =
            this.#modeConfigurator.getModeConfiguration(mode);

        this.#display.configure(
            configuredMode.modeConfiguration,
            configuredMode.environment
        );

        this.#display.resize(dimensions);

        await this.#activateModel(mode, configuredMode.modeConfiguration.model);
    }

    resize(dimensions) {
        this.#display.resize(dimensions);
    }

    async #activateModel(mode, modelConfiguration) {
        if (!this.#modelRegistry.has(mode)) {
            const modelUrl = this.#modelRegistry.getModelUrl(mode);

            const model = await this.#modelRuntime.load(modelUrl);

            this.#modelRegistry.cache(mode, model);
        }

        const nextModel = this.#modelRegistry.getModel(mode);

        const previousModel = this.#modelRegistry.getActiveModel();

        this.#modelRuntime.prepare(nextModel, modelConfiguration);

        this.#modelRuntime.activate(nextModel, previousModel);

        const bounds = nextModel.getBounds();

        this.#display.frame(bounds);

        if (nextModel !== previousModel) {
            this.#modelRegistry.setActiveModel(nextModel);
        }
    }
}
