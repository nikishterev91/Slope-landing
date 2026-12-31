/**
 * @typedef {Object} ShadowCameraConfiguration
 * @property {number} near
 * @property {number} far
 * @property {number} left
 * @property {number} right
 * @property {number} top
 * @property {number} bottom
 */

/**
 * @typedef {Object} SunShadowConfiguration
 * @property {boolean} castShadow
 * @property {Vector2Configuration} mapSize
 */

/**
 * @typedef {Object} SunConfiguration
 * @property {boolean} visible
 * @property {Vector3Configuration} position
 * @property {SunShadowConfiguration} shadows
 * @property {ShadowCameraConfiguration} cameraShadows
 */

/**
 * @typedef {Object} SunHelperConfiguration
 * @property {boolean} visible
 * @property {number} size
 */

/**
 * @typedef {Object} SceneModeConfiguration
 * @property {number} environmentIntensity
 * @property {SunConfiguration} sun
 * @property {SunHelperConfiguration} sunHelper
 */

/**
 * @typedef {Object} RendererShadowConfiguration
 * @property {boolean} enabled
 */

/**
 * @typedef {Object} RendererModeConfiguration
 * @property {RendererShadowConfiguration} shadows
 */

/**
 * @typedef {Object} CameraModeConfiguration
 * @property {number} fov
 * @property {number} near
 * @property {number} far
 * @property {Vector3Configuration} position
 */

/**
 * @typedef {Object} ControlsModeConfiguration
 * @property {boolean} enableDamping
 * @property {number} dampingFactor
 * @property {boolean} enablePan
 * @property {boolean} enableZoom
 * @property {boolean} enableRotate
 * @property {number} minDistance
 * @property {number} maxDistance
 * @property {Vector3Configuration} target
 */

/**
 * @typedef {Object} ModelModeConfiguration
 * @property {boolean} enableShadows
 * @property {number} scale
 * @property {Vector3D} position
 */

/**
 * @typedef {Object} ViewerModeConfiguration
 * @property {SceneModeConfiguration} scene
 * @property {RendererModeConfiguration} renderer
 * @property {CameraModeConfiguration} camera
 * @property {ControlsModeConfiguration} controls
 * @property {ModelModeConfiguration} model
 */
