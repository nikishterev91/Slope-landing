export class ViewerScene {
    /** @type {SceneInstance} */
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

        this.add(environment.sun);
        this.add(environment.sunHelper)
    }

    /**
     *
     * @param {Object3DInstance} object
     */
    add(object) {
        this.#scene.add(object);
    }

    /**
     * @param {Object3DInstance} object
     */
    remove(object) {
        this.#scene.remove(object);
    }
}
