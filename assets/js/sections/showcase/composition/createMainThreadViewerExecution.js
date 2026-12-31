import { MainThreadViewerExecution } from "../infrastructure/adapters/inbound/browser/execution/MainThreadViewerExecution";
import { createViewer } from "./createViewer";

/**
 * @param {HTMLCanvasElement} canvas
 *
 * @returns {Promise<ViewerExecution>}
 */
export async function createMainThreadViewerExecution(canvas) {
    const viewer =  await createViewer( { canvas } );

    return new MainThreadViewerExecution(viewer);
}
