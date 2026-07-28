import {ViewerScene} from "../model/ViewerScene";
import {ViewerCamera} from "../model/ViewerCamera";
import {ViewerRenderer} from "../model/ViewerRenderer";
import {ViewerControls} from "../model/ViewerControls";

export class ViewerFrameRenderer {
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
    constructor(
        scene,
        camera,
        renderer,
        controls
    ) {
        this.#validate(scene, camera, renderer, controls);

        this.#scene = scene;
        this.#camera = camera;
        this.#renderer = renderer;
        this.#controls = controls;
    }

    render() {
        this.#controls.update();

        this.#renderer.render(
            this.#scene.instance,
            this.#camera.instance
        );

        console.log(
            this.#camera.instance.position.x,
            this.#camera.instance.position.y,
            this.#camera.instance.position.z
        );
    }

    #validate(scene, camera, renderer, controls) {
        if (!(scene instanceof ViewerScene)) {
            throw new TypeError('Scene must be an instance of ViewerScene at Frame Renderer.');
        }

        if (!(camera instanceof ViewerCamera)) {
            throw new TypeError('Camera must be an instance of ViewerCamera at Frame Renderer.');
        }

        if (!(renderer instanceof ViewerRenderer)) {
            throw new TypeError('Renderer must be an instance of ViewerRenderer at Frame Renderer.');
        }

        if (!(controls instanceof ViewerControls)) {
            throw new TypeError('Controls must be an instance of ViewerControls at Frame Renderer.');
        }
    }
}
