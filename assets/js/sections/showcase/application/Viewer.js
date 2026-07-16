import * as THREE from "three";

export class Viewer {
    #scene;
    #renderer;
    #camera;
    #controls;
    #modelLoader;
    #environment;
    #switchViewerMode;
    #viewport;
    #modelRepository;
    #model = null;
    #animationFrameId = null;
    #initialized = false;

    /**
     *
     * @param {ViewerScene} scene
     * @param {ViewerRenderer} renderer
     * @param {ViewerCamera} camera
     * @param {ViewerControls} controls
     * @param {ViewerModelLoader} modelLoader
     * @param {ViewerEnvironment} environment
     * @param {SwitchViewerMode} switchViewerMode
     * @param {BrowserViewport} viewport
     * @param {ModelRepository} modelRepository
     */
    constructor(
        scene,
        renderer,
        camera,
        controls,
        modelLoader,
        environment,
        switchViewerMode,
        viewport,
        modelRepository
    ) {
        this.#scene = scene;
        this.#renderer = renderer;
        this.#camera = camera;
        this.#controls = controls;
        this.#modelLoader = modelLoader;
        this.#environment = environment;
        this.#switchViewerMode = switchViewerMode;
        this.#viewport = viewport;
        this.#modelRepository = modelRepository;
    }

    /**
     * @param {ViewerModeType} mode
     * @returns {Promise<Viewer>}
     */
    async initialize(mode) {
        if (this.#initialized) {
            this.switchMode(mode);

            return this;
        }

        const modelUrl =
            this.#modelRepository.getModelUrl(mode);

        this.switchMode(mode);

        await this.#loadModel(modelUrl);

        this.#startAnimationLoop();

        this.#initialized = true;

        return this;
    }

    /**
     * @param {ViewerModeType} mode
     */
    switchMode(mode) {
        const configuration =
            this.#switchViewerMode.execute(mode);

        this.#environment.configure(
            configuration.scene
        );

        this.#scene.configure(
            this.#environment
        );

        this.#renderer.configure(
            this.#viewport.width,
            this.#viewport.height,
            this.#viewport.pixelRatio,
            configuration.renderer
        );

        this.#camera.configure(
            configuration.camera
        );

        this.#controls.configure(
            configuration.controls
        );
    }

    /**
     * @param {string} modelUrl
     */
    async #loadModel(modelUrl) {
        const gltf =
            await this.#modelLoader.load(
                modelUrl
            );
        // this.resize();
        this.#model = gltf.scene;
        this.#model.scale.setScalar(0.05);

        const box = new THREE.Box3().setFromObject(this.#model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        // const maxDimension = Math.max(size.x, size.y, size.z);

        // const fov = this.#camera.fov * (Math.PI / 180);
        // const cameraDistance = Math.abs(maxDimension / 2 / Math.tan(fov / 2));

        // this.#camera.instance.position.set(center.x, center.y, center.z);
        this.#camera.position(center);
        this.#camera.adjust(
            this.#viewport.aspectRatio,
        )


        // Place it perfectly in the center of the screen
        this.#model.position.set(0, 0, 0);

        this.#model.castShadow = true;
        this.#model.receiveShadow = true;

        this.#controls.update();

        this.#scene.add(this.#model);
    }

    #startAnimationLoop() {
        /*
         * Prevent duplicate animation loops.
         */
        if (this.#animationFrameId !== null) {
            return;
        }

        const animate = () => {
            this.#animationFrameId =
                requestAnimationFrame(animate);

            this.#controls.update();

            this.#renderer.render(
                this.#scene,
                this.#camera
            );
        };

        animate();
    }

    resize() {
        this.#camera.adjust(
            this.#viewport.aspectRatio
        )

        this.#renderer.setSize(
            this.#viewport.width,
            this.#viewport.height
        );
        this.#renderer.setPixelRatio(
            this.#viewport.pixelRatio
        );
    }

    // dispose() {
    //     if (this.#animationFrameId !== null) {
    //         cancelAnimationFrame(
    //             this.#animationFrameId
    //         );
    //
    //         this.#animationFrameId = null;
    //     }
    //
    //     this.#initialized = false;
    // }
}

