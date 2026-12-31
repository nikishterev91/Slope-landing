export class RenderViewerLoop {
    /** @type {ViewerFrameRenderer} */
    #frameRenderer;

    /** @type {AnimationScheduler} */
    #scheduler;

    /** @type {ViewerPerformanceMonitor|null} */
    #performanceMonitor;

    /** @type {number|null} */
    #frameId = null;

    /**
     * @param {ViewerFrameRenderer} frameRenderer
     * @param {AnimationScheduler} scheduler
     * @param {ViewerPerformanceMonitor} performanceMonitor
     */
    constructor(frameRenderer, scheduler, performanceMonitor = null) {
        this.#frameRenderer = frameRenderer;
        this.#scheduler = scheduler;
        this.#performanceMonitor = performanceMonitor
    }

    start() {
        if (null !== this.#frameId) {
            return;
        }

        const animate = () => {
            this.#performanceMonitor?.begin();

            this.#frameRenderer.render();

            this.#performanceMonitor?.end();

            this.#frameId = this.#scheduler.request(animate);
        };

        this.#frameId = this.#scheduler.request(animate);
    }

    stop() {
        if (null === this.#frameId) {
            return;
        }

        this.#scheduler.cancel(this.#frameId);
        this.#frameId = null;
    }
}
