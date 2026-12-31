/**
 * @callback AnimationFrameCallback
 * @param {DOMHighResTimeStamp} timestamp
 * @returns {void}
 */

/**
 * @typedef {Object} AnimationScheduler
 *
 * @property {
 *     (callback: AnimationFrameCallback) => number
 * } request
 *
 * @property {
 *     (requestId: number) => void
 * } cancel
 */
