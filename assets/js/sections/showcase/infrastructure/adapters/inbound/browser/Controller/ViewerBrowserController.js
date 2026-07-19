export class ViewerBrowserController {
    /** @type {BrowserViewport} */
    #viewport;
    /** @type {Viewer} */
    #viewer;
    /** @type {HTMLElement} */
    #container;
    /** @type {ResizeObserver} */
    #resizeObserver = null;
    #initialized = false;

    /**
     * @param {BrowserViewport} viewport
     * @param {Viewer} viewer
     * @param {HTMLElement} container
     */
    constructor(viewport, viewer, container) {
        this.#viewport = viewport;
        this.#viewer = viewer;
        this.#container = container;
    }

    /**
     * @param {ViewerModeType} mode
     * @returns {Promise<void>}
     */
    async initialize(mode) {
        const dimensions = this.#viewport.dimensions;
        if (this.#initialized) {
            await this.switchMode(mode);

            return;
        }

        await this.#viewer.initialize(mode, dimensions);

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

        await this.#viewer.switchMode(mode, this.#viewport.dimensions);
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

                console.log('i should be resizing now')
                this.#viewer.resize(this.#viewport.dimensions);
            }
        );
    }
}
