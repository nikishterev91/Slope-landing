import {ViewerScene} from "../model/ViewerScene";
import {ViewerModelLoader} from "../model/ViewerModelLoader";

export class ViewerModelRuntime {
    /** @type {ViewerScene} */
    #scene;

    /** @type {ViewerModelLoader} */
    #modelLoader;

    /** @type {CreateViewerModel} */
    #createViewerModel;

    /**
     * @param {ViewerScene} scene
     * @param {ViewerModelLoader} modelLoader
     * @param {CreateViewerModel} createViewerModel
     */
    constructor(
        scene,
        modelLoader,
        createViewerModel
    ) {
        this.#validate(scene, renderer);
        this.#scene = scene;
        this.#modelLoader = modelLoader;
        this.#createViewerModel = createViewerModel;
    }

    /**
     * @param {string} modelUrl
     * @returns {Promise<ViewerModel>}
     */
    async load(modelUrl) {
        const gltf = await this.#modelLoader.load(modelUrl);

        return this.#createViewerModel(gltf.scene);
    }

    /**
     * @param {ViewerModel} model
     * @param {ModelModeConfiguration} configuration
     */
    prepare(model, configuration) {
        if (model.isAttached()) {
            return;
        }

        model.setScale(
            configuration.scale
        );

        model.setPosition(
            configuration.position
        );

        model.handleShadows(
            configuration.enableShadows
        );

        this.#scene.add(model);
    }

    /**
     * @param {ViewerModel} nextModel
     * @param {ViewerModel|null} previousModel
     */
    activate(nextModel, previousModel) {
        if (nextModel !== previousModel) {
            previousModel?.setVisible(false);
        }

        nextModel.setVisible(true);
    }

    #validate(scene, modelLoader) {
        if (!(scene instanceof ViewerScene)) {
            throw new TypeError('Scene must be an instance of ViewerScene at Model Runtime');
        }

        if (!(modelLoader instanceof ViewerModelLoader)) {
            throw new TypeError('ModelLoader must be an instance of ViewerModelLoader at Model Runtime');
        }
    }
}
