export class ViewerBrowserController {
    /** @type {ViewerExecution} */
    #execution;

    /** @type {BrowserViewport} */
    #viewport;

    /** @type {HTMLElement} */
    #container;

    /** @type {ResizeObserver|null} */
    #resizeObserver = null;

    #initialized = false;

    /**
     * @param {ViewerExecution} execution
     * @param {BrowserViewport} viewport
     * @param {HTMLElement} container
     */
    constructor(execution, viewport, container) {
        this.#execution = execution;
        this.#container = container;
        this.#viewport = viewport;
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {Promise<void>}
     */
    async initialize(mode) {
        if (this.#initialized) {
            await this.switchMode(mode);

            return;
        }

        await this.#execution.initialize({
            mode: mode,
            dimensions: this.#viewport.dimensions
        });

        this.#startObservingContainer();

        this.#initialized = true;
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {Promise<void>}
     */
    async switchMode(mode) {
        if (!this.#initialized) {
            await this.initialize(mode);

            return;
        }

        await this.#execution.switchMode({
            mode: mode,
            dimensions: this.#viewport.dimensions
        });
    }

    #startObservingContainer() {
        if (this.#resizeObserver) {
            return;
        }

        this.#resizeObserver = new ResizeObserver(
            entries => {
                const entry = entries[0];
                if (!entry) {
                    return;
                }

                const { width, height } = entry.contentRect;

                if (width <= 0 || height <= 0) {
                    return;
                }

                this.#execution.resize(this.#viewport.dimensions);
            }
        );

        this.#resizeObserver.observe(this.#container);
    }
}
