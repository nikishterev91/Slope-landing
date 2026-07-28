export class ViewerRenderer {
    /** @type {RendererInstance} */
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
        this.#renderer.setSize(width, height, false);
        this.#renderer.setPixelRatio(pixelRatio);
    }

    /**
     * @param {SceneInstance} scene
     * @param {PerspectiveCameraInstance} camera
     */
    render(scene, camera) {
        this.#renderer.render(scene, camera);
    }
}
