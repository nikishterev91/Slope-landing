export class RenderViewerLoop {
    /** @type {ViewerRuntime} */
    #gateway;
    /** @type {AnimationScheduler} */
    #scheduler;
    /** @type {number|null} */
    #frameId = null;

    /**
     * @param {ViewerRuntime} gateway
     * @param {AnimationScheduler} scheduler
     */
    constructor(gateway, scheduler) {
        this.#gateway = gateway;
        this.#scheduler = scheduler;
    }

    start() {
        if (null !== this.#frameId) {
            return;
        }

        const animate = () => {
            this.#frameId = this.#scheduler.request(animate);
            this.#gateway.render();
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
