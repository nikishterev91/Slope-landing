import { EventDispatcher } from 'three'

function noop() {}

/* Orbit Controls fictional DOM Element in Web Worker */
export class WorkerElementProxyReceiver extends EventDispatcher {
    left = 0;
    top = 0;
    width = 1;
    height = 1;

    style = {
        touchAction: 'none',
    };

    ownerDocument = this;
    documentElement = this;

    constructor() {
        super();
    }

    /**
     * OrbitControls reads these as properties.
     */
    get clientWidth() {
        return this.width;
    }

    get clientHeight() {
        return this.height;
    }

    getBoundingClientRect() {
        return {
            left: this.left,
            top: this.top,
            width: this.width,
            height: this.height,
            right: this.left + this.width,
            bottom: this.top + this.height,
            x: this.left,
            y: this.top,
        };
    }

    /**
     * @param {Object} data
     */
    handleEvent(data) {
        if ('size' === data.type) {
            this.left = data.left;
            this.top = data.top;
            this.width = data.width;
            this.height = data.height;

            return;
        }

        data.preventDefault = noop;
        data.stopPropagation = noop;
        data.stopImmediatePropagation = noop;

        this.dispatchEvent(data);
    }

    focus() {}

    setPointerCapture() {}

    releasePointerCapture() {}

    hasPointerCapture() {
        return false;
    }

    getRootNode() {
        return this;
    }
}
