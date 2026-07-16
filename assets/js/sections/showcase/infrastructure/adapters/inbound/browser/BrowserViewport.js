export class BrowserViewport {
    #container;

    /**
     * @param {HTMLElement} container
     */
    constructor(container) {
        this.#container = container;
    }

    /**
     * @returns {number}
     */
    get width() {
        return this.#container.clientWidth;
    }

    /**
     * @returns {number}
     */
    get height() {
        return this.#container.clientHeight;
    }

    /**
     * @returns {number}
     */
    get aspectRatio() {
        return this.width / this.height;
    }

    /**
     * @returns {number}
     */
    get pixelRatio() {
        return window.devicePixelRatio;
    }
}
