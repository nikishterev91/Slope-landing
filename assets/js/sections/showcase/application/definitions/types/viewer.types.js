/**
 * @typedef {'realistic' | 'wireframe'} ViewerModeType
 */

/**
 * @typedef {Object} ViewportDimensions
 * @property {number} width
 * @property {number} height
 * @property {number} aspectRatio
 * @property {number} pixelRatio
 */

/**
 * @typedef {Object} ViewerExecutionOptions
 * @property {ViewerModeType} mode
 * @property {ViewportDimensions} dimensions
 */

/**
 * @typedef {Object} Vector3D
 * @property {number} x
 * @property {number} y
 * @property {number} z
 */

/**
 * @typedef {Object} ModelBounds
 *
 * @property {Vector3D} center
 * @property {Vector3D} size
 * @property {Vector3D} min
 * @property {Vector3D} max
 */

/**
 * @typedef {Object} Vector3Configuration
 * @property {number} x
 * @property {number} y
 * @property {number} z
 */

/**
 * @typedef {Object} Vector2Configuration
 * @property {number} x
 * @property {number} y
 */
