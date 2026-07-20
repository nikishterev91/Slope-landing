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
 */

/**
 * @typedef {import('three').Scene} SceneInstance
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
 * @typedef {'realistic' | 'wireframe'} ViewerModeType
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

/**
 * @typedef {'realistic' | 'wireframe'} ViewerModeType
 */

/**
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

/**
 * @typedef {Object} DecoderPaths
 * @property {string} dracoDecoderPath
 * @property {string} basisTranscoderPath
 */

/**
 * @typedef {Object} Vector3D
 * @property {number} x
 * @property {number} y
 * @property {number} z
 */

/**
 * @typedef {Object3D} Object3D
 */

/**
 * @typedef {Object3D} ViewerModelInstance
 */

/**
 * @typedef {ThreeJsModelBoundsCalculator} ModelBoundsCalculator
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
 * @callback CreateViewerModel
 *
 * @param {ViewerModelInstance} model
 *
 * @returns {ViewerModel}
 */

/**
 * @typedef {Object} ViewportDimensions
 * @property {number} width
 * @property {number} height
 * @property {number} aspectRatio
 * @property {number} pixelRatio
 */

/**
 * @typedef {BrowserAnimationScheduler} AnimationScheduler
 */

/**
 * @callback AnimationFrameCallback
 * @param {DOMHighResTimeStamp} timestamp
 * @returns {void}
 */
