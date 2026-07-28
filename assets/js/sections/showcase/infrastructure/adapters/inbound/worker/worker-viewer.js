import { WorkerProxyManager } from "./input/WorkerProxyManager";
import { createViewer } from "../../../../composition/createViewer";

const proxyManager = new WorkerProxyManager();

/** @type {Viewer|null} */
let viewer = null;

async function start(data) {
    console.log('START BEGIN');

    const proxy = proxyManager.getProxy(data.canvasId);

    /*
    * OrbitControls can use the same proxy as both the event target and ownerDocument.
    */
    proxy.ownerDocument = proxy;

    viewer = await createViewer({
        canvas: data.canvas,
        controlsElement: proxy,
    });

    console.log('VIEWER CREATED');
    console.log('VIEWER INITIALIZED');

    console.log(viewer);

    console.log(data);
    await viewer.initialize(data.options);
}

function makeProxy(data) {
    proxyManager.makeProxy(data);
}

function handleEvent(data) {
    proxyManager.handleEvent(data);
}

async function switchMode(data) {
    if (!viewer) {
        throw new Error('Viewer has not been initialized.');
    }

    await viewer.switchMode(data.options);
}

function resize(data) {
    if (!viewer) {
        return;
    }

    viewer.resize(data.dimensions);
}

const handlers = {
    start,
    'make-proxy': makeProxy,
    event: handleEvent,
    'switch-mode': switchMode,
    resize,
};

self.onmessage = async event => {
    const data = event.data;

    const handler = handlers[data.type];

    if ('function' !== typeof handler) {
        throw new Error(`No worker handler for type "${data.type}".`);
    }

    try {
        await handler(data);
    } catch (error) {
        console.error('Viewer worker error:', error);

        throw error;
    }
}
