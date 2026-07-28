export class WorkerViewerExecution {
    /** @type {Worker} */
    #worker;

    /** @type {HTMLCanvasElement} */
    #canvas;

    /** @type {WorkerElementProxy} */
    #elementProxy;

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
    }

    /**
     * @param {ViewerExecutionOptions} options
     */
    async initialize(options) {
        if (this.#canvasTransferred) {
            throw new Error('Canvas has already been transferred.');
        }

        const offscreenCanvas = this.#canvas.transferControlToOffscreen();

        this.#canvasTransferred = true;

        await this.#start(offscreenCanvas, options);
    }

    /**
     * @param {ViewerExecutionOptions} options
     */
    async switchMode(options) {
        console.log('SWITCH MODE');

        this.#worker.postMessage({
            type: 'switch-mode',
            options,
        });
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

    /**
     * @param {OffscreenCanvas} offscreenCanvas
     * @param {ViewerExecutionOptions} options
     */
    async #start(offscreenCanvas, options) {
        this.#worker.postMessage(
            {
                type: 'start',
                canvas: offscreenCanvas,
                canvasId: this.#elementProxy.id,
                options: options,
            },
            [offscreenCanvas]
        );
    }
}
