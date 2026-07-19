export class ViewerScene {
    #scene;

    /**
     * @param {SceneInstance} scene
     */
    constructor(scene) {
        if (!scene?.isScene) {
            throw new TypeError(
                'ViewerScene requires a Scene instance.'
            );
        }
        this.#scene = scene;
    }

    get instance() {
        return this.#scene;
    }

    /**
     * @param {ViewerEnvironment} environment
     */
    configure(environment) {
        this.#scene.environment = environment.lighting;
        this.#scene.background = environment.background;
        this.#scene.environmentIntensity = environment.intensity;

        this.#scene.add(environment.sun);
        this.#scene.add(environment.sunHelper)
    }

    /**
     *
     * @param {Object} object
     */
    add(object) {
        console.log(object.instance);
        this.#scene.add(object.instance);
    }

    /**
     *
     * @param {Object} object
     */
    remove(object) {
        this.#scene.remove(object.instance);
    }
}
