export class ViewerModel {
    /** @type {ViewerModelInstance} */
    #model;

    /** @type {ModelBoundsCalculator} */
    #modelBounds;

    /**
     * @param {ViewerModelInstance} model
     * @param {ModelBoundsCalculator} boundsCalculator
     */
    constructor(model, boundsCalculator) {
        this.#model = model;
        this.#modelBounds = boundsCalculator;
    }

    get instance() {
        return this.#model;
    }

    /**
     * @param {number} scale
     */
    setScale(scale) {
        this.#model.scale.setScalar(scale);
    }

    /**
     * @param {Vector3Configuration} position
     */
    setPosition(position) {
        this.#model.position.set(
            position.x,
            position.y,
            position.z
        );
    }

    /**
     * @returns {ModelBounds}
     */
    getBounds() {
        return this.#modelBounds.calculate(
            this.#model
        );
    }

    /**
     * @param {boolean} enabled
     */
    handleShadows(enabled) {
        this.#model.traverse((object) => {
            if (!object.isMesh) {
                return;
            }

            if (enabled) {
                object.castShadow = true;
                object.receiveShadow = true;

                return;
            }

            object.castShadow = false;
            object.receiveShadow = false;
        });
    }

    /**
     * @param {boolean} visible
     */
    setVisible(visible) {
        this.#model.visible = visible;
    }

    isAttached() {
        return null !== this.#model.parent;
    }
}
