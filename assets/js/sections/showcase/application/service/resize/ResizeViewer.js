export class ResizeViewer {
    #camera;
    #renderer;

    /**
     * @param {ViewerCamera} camera
     * @param {ViewerRenderer} renderer
     */
    constructor(camera, renderer) {
        this.#camera = camera;
        this.#renderer = renderer;
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    execute(dimensions) {
        this.#camera.adjust(dimensions.aspectRatio);
        this.#renderer.adjust(
            dimensions.width,
            dimensions.height,
            dimensions.pixelRatio,
        );
    }
}
