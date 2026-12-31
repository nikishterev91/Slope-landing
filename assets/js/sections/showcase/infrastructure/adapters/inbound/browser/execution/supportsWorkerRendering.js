/**
 * @returns {boolean}
 */
export function supportsWorkerRendering() {
     return (
         'undefined' !== typeof Worker &&
         'undefined' !== typeof OffscreenCanvas &&
         'transferControlToOffscreen' in HTMLCanvasElement.prototype
     );
}
