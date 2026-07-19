export class RenderViewer {
    #scene;
    #renderer;
    #camera;
    #controls;

    /**
     * @param {ViewerScene} scene
     * @param {ViewerRenderer} renderer
     * @param {ViewerCamera} camera
     * @param {ViewerControls} controls
     */
    constructor(
        scene,
        renderer,
        camera,
        controls
    ) {
        this.#scene = scene;
        this.#renderer = renderer;
        this.#camera = camera;
        this.#controls = controls;
    }

    execute() {
        this.#controls.update();

        this.#renderer.render(
            this.#scene,
            this.#camera
        );
    }
}
