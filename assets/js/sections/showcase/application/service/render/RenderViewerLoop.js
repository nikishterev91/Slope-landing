export class RenderViewerLoop {
    #scheduler;
    #renderViewer;
    #frameId = null;

    /**
     * @param {AnimationScheduler} scheduler
     * @param {RenderViewer} renderViewer
     */
    constructor(scheduler, renderViewer) {
        this.#scheduler = scheduler;
        this.#renderViewer = renderViewer;
    }

    start() {
        if (null !== this.#frameId) {
            return;
        }

        const animate = () => {
            this.#frameId = this.#scheduler.request(animate);
            this.#renderViewer.execute();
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
