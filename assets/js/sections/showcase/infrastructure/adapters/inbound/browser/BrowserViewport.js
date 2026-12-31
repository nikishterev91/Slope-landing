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

    /**
     * Manual calculation so Three.js does not perform hidden multiplication internally,
     * limiting maximum drawer buffer size (HD-DPI)
     *
     * @returns {ViewportDimensions}
     */
    get dimensions() {
        const displayWidth = this.#container.clientWidth;
        const displayHeight = this.#container.clientHeight;

        const pixelRatio = Math.min(window.devicePixelRatio ?? 1, 2);

        const width = Math.floor(displayWidth * pixelRatio);

        const height = Math.floor(displayHeight * pixelRatio);

        return {
            width,
            height,
            aspectRatio: displayWidth / displayHeight,
            pixelRatio,
        };
    }
}
