export class Viewer {
    /** @type {EcosystemGateway3D} */
    #gateway;

    /** @type {ViewerModeConfigurator} */
    #modeConfigurator;

    /** @type {RenderViewerLoop} */
    #renderViewerLoop;
;
    /** @type {ViewerModelRegistry} */
    #modelRegistry;

    /** @type {BrowserViewport} */
    #viewport;

    /**
     * @param {EcosystemGateway3D} gateway
     * @param {ViewerModeConfigurator} switchViewerMode
     * @param {RenderViewerLoop} renderViewerLoop
     * @param {ViewerModelRegistry} modelRegistry
     * @param {BrowserViewport} viewport
     */
    constructor(
        gateway,
        switchViewerMode,
        renderViewerLoop,
        modelRegistry,
        viewport
    ) {
        this.#gateway = gateway;
        this.#modeConfigurator = switchViewerMode;
        this.#renderViewerLoop = renderViewerLoop
        this.#modelRegistry = modelRegistry;
        this.#viewport = viewport;
    }

    /**
     * @param {ViewerModeType} mode
     * @returns {Promise<Viewer>}
     */
    async initialize(mode) {
        await this.switchMode(mode);

        return this;
    }

    /**
     * @param {ViewerModeType} mode
     */
    async switchMode(mode) {
        const config
            = this.#modeConfigurator.getModeConfiguration(mode);

        this.#gateway.initializeConfigurationSequence(
            config.modeConfiguration,
            config.environment
        );

        this.resize();
        this.#renderViewerLoop.start();

        await this.#handleModel(mode,config.modeConfiguration.model);
    }

    resize() {
        this.#gateway.fireResizeEvent(
            this.#viewport.dimensions
        );
    }

    /**
     * @param {string} mode
     * @param {ModelModeConfiguration} modelConfig
     * @returns {Promise<void>}
     */
    async #handleModel(mode, modelConfig) {
        if (this.#modelRegistry.has(mode)) {
            const modelUrl = this.#modelRegistry.getModelUrl(mode)

            this.#modelRegistry.cache(mode, await this.#gateway.createViewerModel(modelUrl));
        }

        const newModel = this.#modelRegistry.getModel(mode);

        const activeModel = this.#modelRegistry.getActiveModel();

        this.#gateway.initializeModelConfigurationSequence(
            modelConfig,
            this.#viewport.dimensions,
            newModel,
            activeModel
        );

        if (newModel !== activeModel) {
            this.#modelRegistry.setActiveModel(newModel);
        }
    }
}

