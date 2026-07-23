/**
 * Defines a strategy for executing the Viewer.
 *
 * Implementations may run the Viewer directly on the main
 * thread or delegate execution to a Web Worker.
 *
 * @typedef {Object} ViewerExecution
 *
 * @property {
 *     (options: ViewerExecutionOptions) => Promise<void>
 * } initialize
 *
 * @property {
 *     (options: ViewerExecutionOptions) => Promise<void>
 * } switchMode
 *
 * @property {
 *     (viewportDimensions: ViewportDimensions) => void
 * } resize
 */
