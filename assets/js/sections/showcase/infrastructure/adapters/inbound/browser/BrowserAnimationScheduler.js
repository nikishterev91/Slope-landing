export class BrowserAnimationScheduler {
    /**
     * @param {AnimationFrameCallback} callback
     *
     * @returns {number}
     */
    request(callback) {
        return window.requestAnimationFrame(callback);
    }

    /**
     * @param {number} frameId
     *
     * @returns {void}
     */
    cancel(frameId) {
        window.cancelAnimationFrame(frameId);
    }
}
