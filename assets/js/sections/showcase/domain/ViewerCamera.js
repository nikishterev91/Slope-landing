export class ViewerCamera {
    #camera;

    /**
     *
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

        this.#camera.lookAt(center);
    }

    /**
     * @param {number} aspectRatio
     */
    adjust(aspectRatio) {
        console.log(aspectRatio);
        this.#camera.aspect = aspectRatio;
        this.#camera.updateProjectionMatrix();
    }
}
