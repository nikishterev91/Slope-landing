export class BrowserViewport {
    /**
     * @type {HTMLElement}
     */
    #container;

    /**
     * @param {HTMLElement} container
     */
    constructor(container) {
        this.#container = container;
    }

    get container() {
        return this.#container;
    }

    /**
     * @returns {ViewportDimensions}
     */
    get dimensions() {
        const width = this.#container.clientWidth;
        const height = this.#container.clientHeight;
        const aspectRatio = width / height;
        const pixelRatio = Math.min(window.devicePixelRatio, 2);

        return {
            width: width,
            height: height,
            aspectRatio: aspectRatio,
            pixelRatio: pixelRatio,
        }
    }
}
