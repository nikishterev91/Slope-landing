import { WorkerViewerExecution} from '../infrastructure/adapters/inbound/browser/execution/WorkerViewerExecution.js';
import { WorkerElementProxy } from '../infrastructure/adapters/inbound/worker/input/WorkerElementProxy.js';
import { eventHandlers } from '../infrastructure/adapters/inbound/worker/input/eventHandlers.js';
import {WorkerMessenger} from "../infrastructure/adapters/inbound/worker/input/WorkerMessanger";

/**
 * @param {HTMLCanvasElement} canvas
 *
 * @returns {WorkerViewerExecution}
 */
export function createWorkerViewerExecution(canvas) {
    const worker =
        new Worker(
            new URL(
                '../infrastructure/adapters/inbound/worker/worker-viewer.js',
                import.meta.url
            ),
            {
                type: 'module',
            }
        );

    const messenger = new WorkerMessenger(worker);

    const elementProxy = new WorkerElementProxy(canvas, messenger, eventHandlers);

    return new WorkerViewerExecution(canvas, elementProxy, messenger);
}
