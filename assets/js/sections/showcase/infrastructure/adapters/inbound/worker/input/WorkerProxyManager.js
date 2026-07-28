import { WorkerElementProxyReceiver } from "./WorkerElementProxyReceiver";

export class WorkerProxyManager {
    /** @type {Map<number, WorkerElementProxyReceiver>} */
    #targets = new Map();

    constructor() {
        this.handleEvent = this.handleEvent.bind(this);
    }

    /**
     * @param {{id: number}} data
     */
    makeProxy(data) {
        this.#targets.set(
            data.id,
            new WorkerElementProxyReceiver()
        );
    }

    /**
     * @param {number} id
     *
     * @returns {WorkerElementProxyReceiver}
     */
    getProxy(id) {
        const proxy = this.#targets.get(id);
        if (!proxy) {
            throw new Error(`No worker element proxy exists for ID ${id}.`);
        }

        return proxy;
    }

    /**
     * @param {{
     *   id: number,
     *   data: Object
     * }} message
     */
    handleEvent(message) {
        const proxy = this.getProxy(message.id);

        proxy.handleEvent(message.data);
    }
}
