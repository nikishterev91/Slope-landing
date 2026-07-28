import { EventDispatcher } from 'three'

function noop() {}

export class WorkerElementProxyReceiver extends EventDispatcher {
    left = 0;
    top = 0;
    width = 1;
    height = 1;

    #captured = new Set();


    style = {
        touchAction: 'none',
    };

    ownerDocument = this;
    documentElement = this;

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

        console.log(
            data.type,
            this._listeners
        );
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
