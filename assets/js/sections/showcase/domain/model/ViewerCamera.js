export class ViewerCamera {
    /** @type {PerspectiveCameraInstance} */
    #camera;

    /**
     * @param {PerspectiveCameraInstance} camera
     */
    constructor(camera) {
        this.#camera = camera
    }

    get instance() {
        return this.#camera;
    }

    /**
     * @param {CameraModeConfiguration} configuration
     */
    configure(configuration) {
        this.#camera.fov = configuration.fov;
        this.#camera.near = configuration.near;
        this.#camera.far = configuration.far;
    }

    /**
     * @param {Vector3D} center
     */
    setPosition(center) {
        this.#camera.position.set(
            center.x,
            center.y,
            center.z,
        );

        this.#camera.lookAt(center.x, center.y, center.z);
    }

    /**
     * @param {number} aspectRatio
     */
    adjust(aspectRatio) {
        this.#camera.aspect = aspectRatio;
        this.#camera.updateProjectionMatrix();
    }
}
