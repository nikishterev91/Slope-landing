export class ViewerRenderer {
    /** @type {RendererInstance} */
    #renderer;

    /**
     *
     * @param {RendererInstance} renderer
     */
    constructor(renderer) {
        this.#renderer = renderer;
    }

    /**
     * @param {number} width
     * @param {number} height
     * @param {number} pixelRatio
     */
    adjust(width, height, pixelRatio) {
        /* updateStyle(false) property vital for performance due to hidden multiplication */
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
