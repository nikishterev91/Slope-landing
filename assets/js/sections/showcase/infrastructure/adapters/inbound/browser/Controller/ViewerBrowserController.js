export class ViewerBrowserController {
    /** @type {Viewer} */
    #viewer;
    /** @type {BrowserViewport} */
    #viewport;
    /** @type {HTMLElement} */
    #container;
    /** @type {ResizeObserver|null} */
    #resizeObserver = null;
    #initialized = false;

    /**
     * @param {Viewer} viewer
     * @param {BrowserViewport} viewport
     * @param {HTMLElement} container
     */
    constructor(viewer, viewport, container) {
        this.#viewer = viewer;
        this.#container = container;
        this.#viewport = viewport;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {HTMLElement} container
     *
     * @returns {Promise<void>}
     */
    async initialize(mode, container) {
        if (this.#initialized) {
            await this.switchMode(mode, container);

            return;
        }

        await this.#viewer.initialize(mode, this.#viewport.dimensions);
        this.#startObservingContainer(container);

        this.#initialized = true;
    }

    /**
     * @param {ViewerModeType} mode
     * @param {HTMLElement} container
     *
     * @returns {Promise<void>}
     */
    async switchMode(mode, container) {
        if (!this.#initialized) {
            await this.initialize(mode, container);

            return;
        }

        await this.#viewer.switchMode(mode, this.#viewport.dimensions);
    }

    /**
     * @param {HTMLElement} container
     */
    #startObservingContainer(container) {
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

                this.#viewer.resize(this.#viewport.dimensions);
            }
        );

        this.#resizeObserver.observe(container);
    }
}
