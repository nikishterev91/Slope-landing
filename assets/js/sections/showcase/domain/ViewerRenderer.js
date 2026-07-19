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

    /**
     * @param {number} width
     * @param {number} height
     * @param {number} pixelRatio
     */
    adjust(width, height, pixelRatio) {
        this.#renderer.setSize(width, height);
        this.#renderer.setPixelRatio(pixelRatio);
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
                'ViewerRenderer.render() requires a Scene instance.'
            );
        }

        if (!cameraInstance?.isCamera) {
            throw new TypeError(
                'ViewerRenderer.render() requires a Camera instance.'
            );
        }

        this.#renderer.render(sceneInstance, cameraInstance);
    }
}
