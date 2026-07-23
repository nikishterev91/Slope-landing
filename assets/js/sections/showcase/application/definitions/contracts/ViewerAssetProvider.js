/**
 * Provides asset locations required by the Viewer application.
 *
 * @typedef {Object} ViewerAssetProvider
 *
 * @property {
 *     (mode: ViewerModeType) => string
 * } getModelUrl
 *
 * @property {
 *     () => {
 *         lightingHdrUrl: string,
 *         backgroundHdrUrl: string
 *     }
 * } getEnvironmentUrls
 */
