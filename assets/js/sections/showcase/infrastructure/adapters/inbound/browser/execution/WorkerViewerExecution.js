export class WorkerViewerExecution {
    /** @type {Worker} */
    #worker;

    /** @type {HTMLCanvasElement} */
    #canvas;

    /** @type {WorkerElementProxy} */
    #elementProxy;

    /** @type {Map<number, {resolve: Function, reject: Function}>}*/
    #pendingRequests = new Map();

    #requestId = 0;

    #canvasTransferred = false;

    /**
     * @param {Worker} worker
     * @param {HTMLCanvasElement} canvas
     * @param {WorkerElementProxy} elementProxy
     */
    constructor(worker, canvas, elementProxy) {
        this.#worker = worker;
        this.#canvas = canvas;
        this.#elementProxy = elementProxy;

        this.#worker.addEventListener('message', this.#handleMessage)
    }

    /**
     * Used from BrowserController when worker and offscreen canvas are supported by the client browser
     *
     * @param {ViewerExecutionOptions} options
     */
    async initialize(options) {
        if (this.#canvasTransferred) {
            throw new Error('Canvas has already been transferred.');
        }

        const offscreenCanvas = this.#canvas.transferControlToOffscreen();

        this.#canvasTransferred = true;

        await this.#request(
            'start',
            {
                canvas: offscreenCanvas,
                canvasId: this.#elementProxy.id,
                options,
            },
            [offscreenCanvas]
        );
    }

    /**
     * Used from BrowserController when worker and offscreen canvas are supported by the client browser
     *
     * @param {ViewerExecutionOptions} options
     */
    async switchMode(options) {
        await this.#request(
            'switch-mode',
            {
                options
            }
        );
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#elementProxy.sendSize();

        this.#worker.postMessage({
            type: 'resize',
            dimensions,
        });
    }

    #request(type, payload, transfer = []) {
        const requestId = ++this.#requestId;

        return new Promise((resolve, reject) => {
            this.#pendingRequests.set(requestId, {resolve, reject});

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

    #handleMessage = (event) => {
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

        const error = new Error(message.error ?? 'Viewer worker failed.');

        if (message.stack) {
            error.stack = message.error;
        }

        pending.reject(error);
    }
}
