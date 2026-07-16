export class ViewerRenderer {
    #renderer;
    // #isWebGPU;

    /**
     *
     * @param {RendererInstance} renderer
     */
    constructor(renderer) {
        this.#renderer = renderer;
        // this.#isWebGPU = renderer.isWebGPURenderer;
    }

    get instance() {
        return this.#renderer;
    }

    /**
     * @param {number} width
     * @param {number} height
     * @param {number} pixelRatio
     * @param {RendererModeConfiguration} configuration
     */

    async configure(width, height, pixelRatio, configuration) {
        this.setPixelRatio(pixelRatio);
        this.setSize(width, height);

        this.#renderer.shadowMap.enabled = configuration.shadows.enabled;
    }

    /**
     * @param {number} pixelRatio
     */
    setPixelRatio(pixelRatio) {
        this.#renderer.setPixelRatio(
            Math.min(pixelRatio, 2)
        );
    }

    /**
     * @param {number} width
     * @param {number} height
     */
    setSize(width, height) {
        this.#renderer.setSize(width, height);
    }

    /**
     * @param {ViewerScene} scene
     * @param {ViewerCamera} camera
     */
    render(scene, camera) {

        const sceneInstance = scene.instance;
        const cameraInstance = camera.instance;

        if (!sceneInstance?.isScene) {
            throw new TypeError(
                'ViewerRenderer.render() expected a THREE.Scene instance.'
            );
        }

        if (!cameraInstance?.isCamera) {
            throw new TypeError(
                'ViewerRenderer.render() expected a THREE.Camera instance.'
            );
        }

        this.#renderer.render(scene.instance, camera.instance);
    }
}
