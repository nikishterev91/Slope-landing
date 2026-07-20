export class RenderViewerLoop {
    /** @type {EcosystemGateway3D} */
    #gateway;
    /** @type {AnimationScheduler} */
    #scheduler;
    /** @type {number|null} */
    #frameId = null;

    /**
     * @param {EcosystemGateway3D} gateway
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
            this.#gateway.fireRenderEvent();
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
