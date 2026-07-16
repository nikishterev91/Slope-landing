export class ViewerModelLoader {
    #loader;

    /**
     *
     * @param {GLTFLoaderInstance} loader
     */
    constructor(loader) {
        this.#loader = loader;
    }

    get instance() {
        return this.#loader;
    }

    /**
     * @param {string} url
     */
    async load(url) {
        console.log(typeof this.#loader);
        return await this.#loader.loadAsync(url);
    }
}
