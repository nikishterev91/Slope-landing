export class ViewerModel {
    #model;
    #modelBounds;

    /**
     * @param {ViewerModelInstance} model
     * @param {ThreeJsModelBoundsCalculator} boundsCalculator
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
        console.log(scale);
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


    enableShadows() {
        this.#model.traverse((object) => {
            if (!object.isMesh) {
                return;
            }

            object.castShadow = true;
            object.receiveShadow = true;
        });
    }

    disableShadows() {
        this.#model.traverse((object) => {
            if (!object.isMesh) {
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
