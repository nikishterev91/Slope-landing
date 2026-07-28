import { BrowserViewport } from "../infrastructure/adapters/inbound/browser/BrowserViewport";
import { ViewerBrowserController } from "../infrastructure/adapters/inbound/browser/Controller/ViewerBrowserController";
import { createBestViewerExecution } from "./createBestViewerExecution";

/**
 * @param {HTMLElement} container
 *
 * @returns {Promise<ViewerBrowserController>}
 */
export async function createViewerController(container) {
    const canvas = document.createElement("canvas");

    canvas.className = 'viewer-canvas';

    container.appendChild(canvas);

    const viewport = new BrowserViewport(container);

    const execution = await createBestViewerExecution(container, canvas);

    return new ViewerBrowserController(execution, viewport, canvas);
}
