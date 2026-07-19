export class SwitchViewerMode {
    #scene;
    #camera;
    #controls;
    #environment;
    #configurations;

    /**
     * @param {ViewerScene} scene
     * @param {ViewerCamera} camera
     * @param {ViewerControls} controls
     * @param {ViewerEnvironment} environment
     * @param {Map<ViewerModeType, ViewerModeConfiguration>} configurations
     */
    constructor(
        scene,
        camera,
        controls,
        environment,
        configurations
    ) {
        console.log('in switch mode constructor',camera)
        this.#scene = scene;
        this.#camera = camera;
        this.#controls = controls;
        this.#environment = environment;
        this.#configurations = configurations;
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {ViewerModeConfiguration}
     */
    execute(mode) {
        const modeConfig = this.#configurations.get(mode);

        if (!modeConfig) {
            throw new Error(`Unsupported viewer mode: ${mode}`);
        }

        this.#environment.configure(modeConfig.scene);
        this.#scene.configure(this.#environment);
        this.#camera.configure(modeConfig.camera);
        this.#controls.configure(modeConfig.controls);
    }

    /**
     * @param {ViewerModel} model
     */
    configureModel(model) {
        const position = {x: 0,y:0,z:0};
        model.setScale(0.05);
        model.setPosition(position);
        model.enableShadows();
    }
}
