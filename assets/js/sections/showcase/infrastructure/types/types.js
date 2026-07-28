/**
 * @typedef {import('three').DataTexture} LightingTexture
 */

/**
 * @typedef {import('three').DataTexture} BackgroundTexture
 */

/**
 * @typedef {import('three').DirectionalLight} DirectionalLightInstance
 */

/**
 * @typedef {import('three').DirectionalLightHelper} DirectionalLightHelperInstance
 * @property {number} size
 */

/**
 * @typedef {import('three').Scene} SceneInstance
 */

/**
 * @typedef {import('three').Object3D} Object3DInstance
 */

/**
 * @typedef {Object3DInstance} ViewerModelInstance
 */

/**
 * @typedef {
 *     import('three').WebGLRenderer |
 *     import('three/webgpu').WebGPURenderer
 * } RendererInstance
 */

/**
 * @typedef {import('three').PerspectiveCamera} PerspectiveCameraInstance
 */

/**
 * @typedef {
 *     import('three/addons/controls/OrbitControls.js').OrbitControls
 * } OrbitControlsInstance
 */

/**
 * @typedef {
 *     import('three/addons/loaders/GLTFLoader.js').GLTFLoader
 * } GLTFLoaderInstance
 */

/**
 * @typedef {Object} ThreeAssets
 * @property {SceneInstance} scene
 * @property {RendererInstance} renderer
 * @property {PerspectiveCameraInstance} perspectiveCamera
 * @property {OrbitControlsInstance} orbitControls
 * @property {GLTFLoaderInstance} gltfLoader
 * @property {LightingTexture} lightingTexture
 * @property {BackgroundTexture} backgroundTexture
 * @property {DirectionalLightInstance} directionalLight
 * @property {DirectionalLightHelperInstance} directionalLightHelper
 */

/**
 * @typedef {Object} DecoderPaths
 * @property {string} dracoDecoderPath
 * @property {string} basisTranscoderPath
 */

/**
 * @typedef {Object} SerializedError
 *
 * @property {string} error
 * @property {string|undefined} stack
 */
