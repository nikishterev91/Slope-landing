import { createViewerController } from '../../../../../composition/createViewerController.js';

let controller3D = null;

/**
 * @param {HTMLElement} container
 *
 * @returns {ViewerBrowserController}
 */
window.initThreeJsShowcase = async function (container) {
    if (!container) {
        throw new Error('Three JS Container is missing in 3D model showcase!');
    }

    if (!controller3D) {
        controller3D = await createViewerController(container);
    }

    return controller3D;
};


