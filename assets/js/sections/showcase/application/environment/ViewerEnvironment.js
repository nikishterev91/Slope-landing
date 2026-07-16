export class ViewerEnvironment {
    #lighting;
    #background;
    #sun;
    #sunHelper;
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
     *
     * @param {SceneModeConfiguration} configuration
     */
    configure(configuration) {
        this.#sun.position.set(
            configuration.sun.position.x,
            configuration.sun.position.y,
            configuration.sun.position.z,
        );
        this.#sun.castShadow = configuration.sun.shadows.castShadow;

        this.#sun.shadow.mapSize.set(
            configuration.sun.shadows.mapSize.x,
            configuration.sun.shadows.mapSize.y,
        );

        this.#sun.shadow.camera.near = configuration.sun.cameraShadows.near;
        this.#sun.shadow.camera.far = configuration.sun.cameraShadows.far;

        this.#sun.shadow.camera.left = configuration.sun.cameraShadows.left;
        this.#sun.shadow.camera.right = configuration.sun.cameraShadows.right;
        this.#sun.shadow.camera.top = configuration.sun.cameraShadows.top;
        this.#sun.shadow.camera.bottom = configuration.sun.cameraShadows.bottom;

        this.#sunHelper.size = configuration.sunHelper.size;
        this.#intensity = configuration.environmentIntensity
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
}

