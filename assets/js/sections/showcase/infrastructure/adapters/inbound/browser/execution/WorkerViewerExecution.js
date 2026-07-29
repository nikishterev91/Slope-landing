export class WorkerViewerExecution {
    /** @type {HTMLCanvasElement} */
    #canvas;

    /** @type {WorkerElementProxy} */
    #elementProxy;

    /** @type {WorkerMessenger} */
    #messenger;

    #canvasTransferred = false;

    /**
     * @param {HTMLCanvasElement} canvas
     * @param {WorkerElementProxy} elementProxy
     * @param {WorkerMessenger} messenger
     */
    constructor(canvas, elementProxy, messenger) {
        this.#canvas = canvas;
        this.#elementProxy = elementProxy;
        this.#messenger = messenger;
    }

    /**
     * Used by the BrowserController when web worker and offscreen canvas is supported by the client's browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async initialize(options) {
        if (this.#canvasTransferred) {
            throw new Error('Canvas has already been transferred');
        }

        const offscreenCanvas = this.#canvas.transferControlToOffscreen();

        this.#canvasTransferred = true;

        await this.#messenger.request(
            'start',
            {
                canvas: offscreenCanvas,
                canvasId: this.#elementProxy.id,
                options
            },
            [offscreenCanvas]
        )
    }

    /**
     * Used by the BrowserController when web worker and offscreen canvas is supported by the client's browser
     *
     * @param {ViewerExecutionOptions} options
     *
     * @returns {Promise<void>}
     */
    async switchMode(options) {
        await this.#messenger.request(
            'switch-mode',
            {
                options
            }
        )
    }

    /**
     * Used by the BrowserController when web worker and offscreen canvas is supported by the client's browser
     *
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#elementProxy.sendSize();

        this.#messenger.send(
            'resize',
            {
                dimensions
            }
        );
    }
}
