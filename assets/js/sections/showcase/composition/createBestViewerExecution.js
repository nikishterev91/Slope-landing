import { supportsWorkerRendering } from "../infrastructure/adapters/inbound/browser/execution/supportsWorkerRendering";
import { createMainThreadViewerExecution } from "./createMainThreadViewerExecution";
import { createWorkerViewerExecution } from "./createWorkerViewerExecution";

/**
 * @param container
 * @param canvas
 *
 * @returns {Promise<ViewerExecution>}
 */
export async function createBestViewerExecution(container, canvas) {
    if (supportsWorkerRendering()) {
        try {
            return createWorkerViewerExecution(canvas);
        } catch(error) {
            console.warn("Worker renderer unavailable; using main thread.", error);

            // The canvas may already have been transferred.
            canvas.remove();

            const fallbackCanvas = document.createElement("canvas");

            fallbackCanvas.className = "viewer-canvas";

            container.appendChild(fallbackCanvas);

            return createMainThreadViewerExecution(fallbackCanvas);
        }
    }

    return createMainThreadViewerExecution(canvas);
}
