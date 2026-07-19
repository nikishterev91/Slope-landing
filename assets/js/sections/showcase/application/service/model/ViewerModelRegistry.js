export class ViewerModelRegistry {
    #modelLoader;
    #modelRepository;
    #createViewerModel;
    #models = new Map();

    /**
     * @param {ViewerModelLoader} modelLoader
     * @param {ModelRepository} modelRepository
     * @param {CreateViewerModel} createViewerModel
     */
    constructor(modelLoader, modelRepository, createViewerModel) {
        this.#modelLoader = modelLoader;
        this.#modelRepository = modelRepository;
        this.#createViewerModel = createViewerModel;
    }


    /**
     * @param {ViewerModeType} mode
     *
     * @returns {Promise<ViewerModel>}
     */
    async get(mode) {
        const cachedModel = this.#models.get(mode);

        if (cachedModel) {
            return cachedModel;
        }

        const modelUrl = this.#modelRepository.getModelUrl(mode);

        const gltf = await this.#modelLoader.load(modelUrl);

        const viewerModel = this.#createViewerModel(gltf.scene);

        this.#models.set(mode, viewerModel);

        return viewerModel;
    }

    /**
     * @param {ViewerModeType} mode
     * @returns {boolean}
     */
    has(mode) {
        return this.#models.has(mode);
    }
}

