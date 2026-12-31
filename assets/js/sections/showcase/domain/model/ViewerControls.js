export class ViewerControls {
    /** @type {OrbitControlsInstance} */
    #controls;

    /**
     * @param {OrbitControlsInstance} controls
     */
    constructor(controls) {
        this.#controls = controls;
    }

    get instance() {
        return this.#controls;
    }

    /**
     * @param {ControlsModeConfiguration} configuration
     */
    configure(configuration) {
        this.#controls.enableDamping = configuration.enableDamping;
        this.#controls.dampingFactor = configuration.dampingFactor;

        this.#controls.enablePan = configuration.enablePan;
        this.#controls.enableZoom = configuration.enableZoom;
        this.#controls.enableRotate = configuration.enableRotate;

        this.#controls.minDistance = configuration.minDistance;
        this.#controls.maxDistance = configuration.maxDistance;

        this.#controls.target.set(
            configuration.target.x,
            configuration.target.y,
            configuration.target.z,
        );

        this.update();
    }

    /**
     *
     * @param {Vector3D} position
     */
    setTarget(position) {
        this.#controls.target.set(position.x, position.y, position.z);
    }

    update() {
        this.#controls.update();
    }
}
