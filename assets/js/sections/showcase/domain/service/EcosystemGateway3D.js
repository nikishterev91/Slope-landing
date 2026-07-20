import {ViewerScene} from "../model/ViewerScene";
import {ViewerCamera} from "../model/ViewerCamera";
import {ViewerRenderer} from "../model/ViewerRenderer";
import {ViewerControls} from "../model/ViewerControls";
import {ViewerModelLoader} from "../model/ViewerModelLoader";
import {ViewerModel} from "../model/ViewerModel";

export class EcosystemGateway3D {
    /** @type {ViewerScene} */
    #scene;
    /** @type {ViewerCamera} */
    #camera;
    /** @type {ViewerRenderer} */
    #renderer;
    /** @type {ViewerControls} */
    #controls;
    /** @type {ViewerModelLoader} */
    #modelLoader;
    /** @type {CreateViewerModel} */
    #createViewerModel;

    /**
     * @param {ViewerScene} scene
     * @param {ViewerCamera} camera
     * @param {ViewerRenderer} renderer
     * @param {ViewerControls} controls
     * @param {ViewerModelLoader} modelLoader
     * @param {CreateViewerModel} createViewerModel
     */
    constructor(
        scene,
        camera,
        renderer,
        controls,
        modelLoader,
        createViewerModel,
    ) {
        this.#validate(scene, camera, renderer, controls, modelLoader);

        this.#scene = scene;
        this.#camera = camera;
        this.#renderer = renderer;
        this.#controls = controls;
        this.#modelLoader = modelLoader;
        this.#createViewerModel = createViewerModel;
    }

    /**
     * @param configuration
     * @param {ViewerEnvironment} environment
     */
    initializeConfigurationSequence(configuration, environment) {
        this.#scene.configure(environment);
        this.#camera.configure(configuration.camera);
        this.#controls.configure(configuration.controls);
    }

    fireResizeEvent(dimensions) {
        this.#camera.adjust(dimensions.aspectRatio);
        this.#renderer.adjust(
            dimensions.width,
            dimensions.height,
            dimensions.pixelRatio,
        );
    }

    fireRenderEvent() {
        this.#controls.update();

        this.#renderer.render(
            this.#scene.instance,
            this.#camera.instance,
        );
    }

    /**
     * @param {string} modelUrl
     *
     * @returns {Promise<ViewerModel>}
     */
    async createViewerModel(modelUrl) {
        const gltf = await this.#modelLoader.load(modelUrl);

        return this.#createViewerModel(gltf.scene);
    }

    /**
     * @param {ModelModeConfiguration} configuration
     * @param {ViewportDimensions} dimensions
     * @param {ViewerModel} newModel
     * @param {ViewerModel|null} previousModel
     */
    initializeModelConfigurationSequence(configuration, dimensions, newModel, previousModel) {
        if (!(newModel instanceof ViewerModel)) {
            throw new TypeError('Model must be an instance of ViewerModel');
        }

        previousModel?.setVisible(false);

        if (!newModel.isAttached()) {
            newModel.setScale(configuration.scale);
            newModel.setPosition(configuration.position);
            newModel.handleShadows(configuration.enableShadows);

            this.#scene.add(newModel);
        }

        newModel.setVisible(true);

        const bounds = newModel.getBounds();
        this.#camera.setPosition(bounds.center);

        this.#camera.adjust(
            dimensions.aspectRatio,
        )

        this.#controls.update();
    }

    #validate(scene, camera, renderer, controls, modelLoader) {
        if (!(scene instanceof ViewerScene)) {
            throw new TypeError('Scene must be an instance of ViewerScene');
        }

        if (!(camera instanceof ViewerCamera)) {
            throw new TypeError('Camera must be an instance of ViewerCamera');
        }

        if (!(renderer instanceof ViewerRenderer)) {
            throw new TypeError('Renderer must be an instance of ViewerRenderer');
        }

        if (!(controls instanceof ViewerControls)) {
            throw new TypeError('Controls must be an instance of ViewerControls');
        }

        if (!(modelLoader instanceof ViewerModelLoader)) {
            throw new TypeError('ModelLoader must be an instance of ViewerModelLoader');
        }
    }
}
