// export class SwitchViewerMode {
//     #scene;
//     #renderer;
//     #configurations;
//     #environment;
//
//     /**
//      *
//      * @param {ViewerScene} scene
//      * @param {ViewerRenderer} renderer
//      * @param {ViewerEnvironment} environment
//      * @param {Map<ViewerModeType, ViewerModeConfiguration>} configurations
//      */
//     constructor(
//         scene,
//         renderer,
//         environment,
//         configurations,
//     ) {
//         this.#scene = scene;
//         this.#renderer = renderer;
//         this.#environment = environment;
//         this.#configurations = configurations;
//     }
//
//     /**
//      * @param {ViewerModeType} mode
//      * @param {number} width
//      * @param {number} height
//      * @param {number} aspect
//      * @param {number} pixelRatio
//      */
//     execute(mode, width, height, aspect, pixelRatio) {
//         const configuration = this.#configurations.get(mode);
//         this.#environment.configure(configuration.scene);
//
//         if (!configuration) {
//             throw new Error(`Unsupported viewer mode: ${mode}`);
//         }
//
//         this.#scene.configure(
//             this.#environment,
//         );
//
//         this.#renderer.configure(
//             width,
//             height,
//             pixelRatio,
//             configuration.renderer
//         );
//     }
// }

export class SwitchViewerMode {
    #configurations;

    /**
     * @param {Map<ViewerModeType, ViewerModeConfiguration>} configurations
     */
    constructor(configurations) {
        this.#configurations = configurations;
    }

    /**
     * @param {ViewerModeType} mode
     * @returns {ViewerModeConfiguration}
     */
    execute(mode) {
        const configuration =
            this.#configurations.get(mode);

        if (!configuration) {
            throw new Error(`Unsupported viewer mode: ${mode}`);
        }

        return configuration;
    }
}
