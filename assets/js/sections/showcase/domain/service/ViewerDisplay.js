import {ViewerScene} from "../model/ViewerScene";
import {ViewerCamera} from "../model/ViewerCamera";
import {ViewerRenderer} from "../model/ViewerRenderer";
import {ViewerControls} from "../model/ViewerControls";

export class ViewerDisplay {
    /** @type {ViewerScene} */
    #scene;
    /** @type {ViewerCamera} */
    #camera;
    /** @type {ViewerRenderer} */
    #renderer;
    /** @type {ViewerControls} */
    #controls;

    /**
     * @param {ViewerScene} scene
     * @param {ViewerCamera} camera
     * @param {ViewerRenderer} renderer
     * @param {ViewerControls} controls
     */
    constructor(scene, camera, renderer, controls) {
        this.#validate(scene, camera, renderer, controls);

        this.#scene = scene;
        this.#camera = camera;
        this.#renderer = renderer;
        this.#controls = controls;
    }

    /**
     * @param {ViewerModeConfiguration} configuration
     * @param {ViewerEnvironment} environment
     */
    configure(configuration, environment) {
        this.#scene.configure(environment);
        this.#camera.configure(configuration.camera);
        this.#controls.configure(configuration.controls);
    }

    /**
     * @param {ViewportDimensions} dimensions
     */
    resize(dimensions) {
        this.#camera.adjust(
            dimensions.aspectRatio
        );

        this.#renderer.adjust(
            dimensions.width,
            dimensions.height,
            dimensions.pixelRatio
        );
    }

    /**
     * @param {ModelBounds} bounds
     */
    frame(bounds) {
        this.#camera.frame(bounds.center);
        // this.#controls.setTarget(bounds.center);
        this.#controls.update();
    }

    #validate(scene, camera, renderer, controls) {
        if (!(scene instanceof ViewerScene)) {
            throw new TypeError('Scene must be an instance of ViewerScene at ViewerDisplay');
        }

        if (!(camera instanceof ViewerCamera)) {
            throw new TypeError('Camera must be an instance of ViewerCamera at ViewerDisplay');
        }

        if (!(renderer instanceof ViewerRenderer)) {
            throw new TypeError('Renderer must be an instance of ViewerRenderer at ViewerDisplay');
        }

        if (!(controls instanceof ViewerControls)) {
            throw new TypeError('Controls must be an instance of ViewerControls at ViewerDisplay');
        }
    }
}
