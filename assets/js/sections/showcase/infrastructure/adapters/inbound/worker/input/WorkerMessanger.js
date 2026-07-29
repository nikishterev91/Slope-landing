export class WorkerMessenger {
    /** @type {Worker} */
    #worker;

    /**
     * @type {Map<number, {
     *     resolve: Function,
     *     reject, Function
     * }>}
     */
    #pendingRequests = new Map();

    #requestId = 0;

    /**
     * @param {Worker} worker
     */
    constructor(worker) {
        this.#worker = worker;

        this.#worker.addEventListener(
            'message',
            this.#handleMessage
        );
    }

    /**
     * @param {string} type
     * @param {Object} payload
     * @param {Transferable[]} transfer
     *
     * @returns {Promise<unknown>}
     */
    request(type, payload, transfer = []) {
        const requestId = ++this.#requestId;

        return new Promise((resolve, reject) => {
           this.#pendingRequests.set(
               requestId,
               {resolve, reject}
           );

           this.#worker.postMessage(
               {
                   type,
                   requestId,
                   ...payload
               },
               transfer
           );
        });
    }

    /**
     * @param {string} type
     * @param {Object} payload
     * @param {Transferable[]} transfer
     */
    send(type, payload, transfer = []) {
        this.#worker.postMessage(
            {
                type,
                ...payload
            },
            transfer
        );
    }

    #handleMessage = event => {
        const message = event.data;

        const pending = this.#pendingRequests.get(message.requestId);

        if (!pending) {
            return;
        }

        this.#pendingRequests.delete(message.requestId);

        if (message.success) {
            pending.resolve(message.result);

            return;
        }

        const error = new Error(message.error ?? 'Worker request failed.');

        if (message.stack) {
            error.stack = message.stack;
        }

        pending.reject(error);
    }
}
