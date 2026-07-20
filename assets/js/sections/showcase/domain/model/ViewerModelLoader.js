export class ViewerModelLoader {
    /** @type {GLTFLoaderInstance} */
    #loader;

    /**
     *
     * @param {GLTFLoaderInstance} loader
     */
    constructor(loader) {
        this.#loader = loader;
    }

    /**
     * @param {string} url
     */
    async load(url) {
        return await this.#loader.loadAsync(url);
    }
}
