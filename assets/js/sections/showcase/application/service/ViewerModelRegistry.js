import {ViewerModel} from "../../domain/model/ViewerModel";

export class ViewerModelRegistry {
    /** @type {ModelRepository} */
    #modelRepository;

    /** @type {Map<string, ViewerModel>} */
    #models = new Map();

    /** @type {ViewerModel|null} */
    #activeModel = null;

    /**
     * @param {ModelRepository} modelRepository
     */
    constructor( modelRepository) {
        this.#modelRepository = modelRepository;
    }


    /**
     * @param {ViewerModeType} mode
     *
     * @returns {ViewerModel}
     */
    getModel(mode) {
        if (!this.has(mode)) {
            throw new Error(`Model ${mode} not found`);
        }

        return this.#models.get(mode);
    }

    /**
     * @returns {ViewerModel|null} model
     */
    getActiveModel() {
        return this.#activeModel;
    }

    /**
     * @param {ViewerModel} model
     */
    setActiveModel(model) {
        this.#validate(model);
        this.#activeModel = model;
    }

    /**
     * @returns {string}
     */
    getModelUrl(mode) {
        return  this.#modelRepository.getModelUrl(mode);
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {boolean}
     */
    has(mode) {
        return this.#models.has(mode);
    }

    /**
     * @param {ViewerModeType} mode
     * @param {ViewerModel} model
     */
    cache(mode, model) {
        this.#validate(model);
        this.#models.set(mode, model);
    }

    /**
     * @param {ViewerModel} model
     */
    #validate(model) {
        if (!(model instanceof ViewerModel)) {
            throw new TypeError('Model must be an instance of ViewerModel');
        }
    }
}

