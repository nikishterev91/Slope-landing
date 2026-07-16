import { createViewer } from '../../../../composition/createViewer.js';

let viewer = null;

/**
 * @param {HTMLElement} container
 *
 * @returns {Viewer}
 */
window.initThreeJsShowcase = async function (container) {
    if (!container) {
        throw new Error('Three JS Container is missing in 3D model showcase!');
    }

    if (!viewer) {
        viewer = await createViewer(container);
    }

    return viewer;
};


