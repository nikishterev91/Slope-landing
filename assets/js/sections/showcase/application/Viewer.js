export class Viewer {
    /** @type {ViewerRuntime} */
    #runtime;

    /** @type {ViewerModeConfigurator} */
    #modeConfigurator;

    /** @type {RenderViewerLoop} */
    #renderViewerLoop;
;
    /** @type {ViewerModelRegistry} */
    #modelRegistry;

    /**
     * @param {ViewerRuntime} runtime
     * @param {ViewerModeConfigurator} switchViewerMode
     * @param {RenderViewerLoop} renderViewerLoop
     * @param {ViewerModelRegistry} modelRegistry
     */
    constructor(
        runtime,
        switchViewerMode,
        renderViewerLoop,
        modelRegistry,
    ) {
        this.#runtime = runtime;
        this.#modeConfigurator = switchViewerMode;
        this.#renderViewerLoop = renderViewerLoop
        this.#modelRegistry = modelRegistry;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {ViewportDimensions} dimensions
     *
     * @returns {Promise<Viewer>}
     */
    async initialize(mode, dimensions) {
        await this.switchMode(mode, dimensions);

        this.#renderViewerLoop.start();

        return this;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {ViewportDimensions} dimensions
     */
    async switchMode(mode, dimensions) {
        const config
            = this.#modeConfigurator.getModeConfiguration(mode);

        this.#runtime.configureMode(
            config.modeConfiguration,
            config.environment
        );

        this.resize(dimensions);

        await this.#handleModel(mode,config.modeConfiguration.model, dimensions);
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#runtime.resize(dimensions);
    }

    /**
     * @param {string} mode
     * @param {ModelModeConfiguration} modelConfig
     * @param {ViewportDimensions} dimensions
     * @returns {Promise<void>}
     */
    async #handleModel(mode, modelConfig, dimensions) {
        if (!this.#modelRegistry.has(mode)) {
            const modelUrl = this.#modelRegistry.getModelUrl(mode)

            this.#modelRegistry.cache(mode, await this.#runtime.createViewerModel(modelUrl));
        }

        const newModel = this.#modelRegistry.getModel(mode);

        const activeModel = this.#modelRegistry.getActiveModel();

        this.#runtime.activateModel(
            modelConfig,
            dimensions,
            newModel,
            activeModel
        );

        if (newModel !== activeModel) {
            this.#modelRegistry.setActiveModel(newModel);
        }
    }
}

