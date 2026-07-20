export class ViewerBrowserController {
    /** @type {Viewer} */
    #viewer;
    /** @type {HTMLElement} */
    #container;
    /** @type {ResizeObserver|null} */
    #resizeObserver = null;
    #initialized = false;

    /**
     * @param {Viewer} viewer
     * @param {HTMLElement} container
     */
    constructor(viewer, container) {
        this.#viewer = viewer;
        this.#container = container;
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

        await this.#viewer.initialize(mode);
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

        await this.#viewer.switchMode(mode);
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

                this.#viewer.resize();
            }
        );

        this.#resizeObserver.observe(container);
    }
}
