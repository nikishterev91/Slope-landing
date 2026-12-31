export class BrowserAnimationScheduler {
    constructor() {
        if (
            'function' !== typeof globalThis.requestAnimationFrame ||
            'function' !== typeof globalThis.cancelAnimationFrame
        ) {
            throw new Error('requestAnimationFrame is not available.');
        }
    }
    /**
     * @param {AnimationFrameCallback} callback
     *
     * @returns {number}
     */
    request(callback) {
        return globalThis.requestAnimationFrame(callback);
    }

    /**
     * @param {number} frameId
     *
     * @returns {void}
     */
    cancel(frameId) {
        globalThis.cancelAnimationFrame(frameId);
    }
}
