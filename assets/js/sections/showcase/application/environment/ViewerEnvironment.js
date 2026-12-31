export class ViewerEnvironment {
    /** @type {LightingTexture} */
    #lighting;

    /** @type {BackgroundTexture} */
    #background;

    /** @type {DirectionalLightInstance} */
    #sun;

    /** @type {DirectionalLightHelperInstance} */
    #sunHelper;

    /** @type {number} */
    #intensity

    /**
     *
     * @param {LightingTexture} lightingTexture
     * @param {BackgroundTexture} backgroundTexture
     * @param {DirectionalLightInstance} directionalLight
     * @param {DirectionalLightHelperInstance} directionalLightHelper
     */
    constructor(
        lightingTexture,
        backgroundTexture,
        directionalLight,
        directionalLightHelper,
    ) {
        this.#lighting = lightingTexture;
        this.#background = backgroundTexture;
        this.#sun = directionalLight;
        this.#sunHelper = directionalLightHelper;
    }

    /**
     * @param {SceneModeConfiguration} configuration
     */
    configure(configuration) {
        this.#sun.position.set(
            configuration.sun.position.x,
            configuration.sun.position.y,
            configuration.sun.position.z,
        );

        this.#sun.target.position.set(
            configuration.sun.target.position.x,
            configuration.sun.target.position.y,
            configuration.sun.target.position.z,
        );

        this.#configureSunShadows(configuration.sun);

        this.#sunHelper.size = configuration.sunHelper.size;
        this.#intensity = configuration.environmentIntensity

        this.#sun.target.updateMatrixWorld();
        this.#sunHelper.update();


    }

    /**
     *
     * @returns {LightingTexture}
     */
    get lighting() {
        return this.#lighting;
    }

    /**
     *
     * @returns {BackgroundTexture}
     */
    get background() {
        return this.#background;
    }

    /**
     *
     * @returns {DirectionalLightInstance}
     */
    get sun() {
        return this.#sun;
    }

    /**
     *
     * @returns {DirectionalLightHelperInstance}
     */
    get sunHelper() {
        return this.#sunHelper;
    }

    /**
     *
     * @returns {number}
     */
    get intensity() {
        return this.#intensity;
    }

    /**
     *
     * @param {SunConfiguration} sunConfig
     */
    #configureSunShadows(sunConfig) {
        this.#sun.castShadow = sunConfig.shadows.castShadow;

        this.#sun.shadow.mapSize.set(
            sunConfig.shadows.mapSize.x,
            sunConfig.shadows.mapSize.y,
        );

        this.#sun.shadow.camera.near = sunConfig.cameraShadows.near;
        this.#sun.shadow.camera.far = sunConfig.cameraShadows.far;
        this.#sun.shadow.camera.left = sunConfig.cameraShadows.left;
        this.#sun.shadow.camera.right = sunConfig.cameraShadows.right;
        this.#sun.shadow.camera.top = sunConfig.cameraShadows.top;
        this.#sun.shadow.camera.bottom = sunConfig.cameraShadows.bottom;
    }
}

