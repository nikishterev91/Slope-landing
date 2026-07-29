import * as THREE from 'three';

export class ThreeJsModelBoundsCalculator {
    /**
     * Used In ViewerModel -> BoundsCalculator
     *
     * @param {ViewerModelInstance} model
     *
     * @returns {ModelBounds}
     */
    calculate(model) {
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        return {
            center: {
                x: center.x,
                y: center.y,
                z: center.z,
            },
            size: {
                x: size.x,
                y: size.y,
                z: size.z,
            },
            min: {
                x: box.min.x,
                y: box.min.y,
                z: box.min.z,
            },

            max: {
                x: box.max.x,
                y: box.max.y,
                z: box.max.z,
            },
        };
    }
}
