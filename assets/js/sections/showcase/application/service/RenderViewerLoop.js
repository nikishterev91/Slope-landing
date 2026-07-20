export class RenderViewerLoop {
    /** @type {ViewerFrameRenderer} */
    #frameRenderer;
    /** @type {AnimationScheduler} */
    #scheduler;
    /** @type {number|null} */
    #frameId = null;

    /**
     * @param {ViewerFrameRenderer} frameRenderer
     * @param {AnimationScheduler} scheduler
     */
    constructor(frameRenderer, scheduler) {
        this.#frameRenderer = frameRenderer;
        this.#scheduler = scheduler;
    }

    start() {
        if (null !== this.#frameId) {
            return;
        }

        const animate = () => {
            this.#frameId = this.#scheduler.request(animate);
            this.#frameRenderer.render();
        };

        animate();
    }

    stop() {
        if (null === this.#frameId) {
            return;
        }

        this.#scheduler.cancel(this.#frameId);
        this.#frameId = null;
    }
}
