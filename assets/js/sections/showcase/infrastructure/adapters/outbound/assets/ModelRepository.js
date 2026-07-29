export class ModelRepository {
    #models = Object.freeze({
        realistic:
            // '/models/2k-radius-terrain-decimated-10k.glb',
            '/models/some-experiment-with-the-roughness-3-center-of-the-world.glb',

        wireframe:
            '/models/wireframe.glb',
    });

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {string}
     */
    getModelUrl(mode) {
        const url = this.#models[mode];

        if (!url) {
            throw new Error(`No model asset configured for viewer mode: ${mode}`);
        }

        return url;
    }
}
