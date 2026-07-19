export class ActivateViewerModel {
    #registry;
    #scene;
    #camera;
    #controls;
    #viewport;
    #activeModel = null;

    /**
     * @param {ViewerModelRegistry} registry
     * @param {ViewerScene} scene
     * @param {ViewerCamera} camera
     * @param {ViewerControls} controls
     * @param {BrowserViewport} viewport
     */
    constructor(registry, scene, camera, controls, viewport) {
        this.#registry = registry;
        this.#scene = scene;
        this.#camera = camera;
        this.#controls = controls;
        this.#viewport = viewport;
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {Promise<ViewerModel>}
     */
    async execute(mode) {
        const nextModel = await this.#registry.get(mode);

        if (this.#activeModel === nextModel) {
            return nextModel;
        }

        this.#activeModel?.setVisible(false);

        if (!nextModel.isAttached()) {
            this.#configure(nextModel);
            this.#scene.add(nextModel);
        }

        nextModel.setVisible(true);

        const bounds = nextModel.getBounds();

        const dimensions = this.#viewport.dimensions;

        this.#camera.adjust(
           dimensions.aspectRatio,
        )
        this.#camera.setPosition(bounds.center);
        console.log(this.#camera);

        this.#controls.update();

        this.#activeModel = nextModel;

        return nextModel;
    }

    /**
     * @param {ViewerModel} model
     */
    #configure(model) {
        const position = {x: 0,y:0,z:0};
        model.setScale(0.05);
        model.setPosition(position);
        model.enableShadows();
        console.log('model configured')
    }
}
