let nextProxyId = 0;

export class WorkerElementProxy {
    /** @type {number} */
    id;

    /** @type {HTMLElement} */
    #element;

    /** @type {Worker} */
    #worker;

    /** @type {AbortController} */
    #abortController;

    /**
     * @param {HTMLElement} element
     * @param {Worker} worker
     * @param {Record<string, Function>} eventHandlers
     */
    constructor(element, worker, eventHandlers) {
        this.id = ++nextProxyId;
        console.log(this.id);

        this.#element = element;
        this.#worker = worker;
        this.#abortController = new AbortController();

        this.#element.style.touchAction = 'none';


        this.#worker.postMessage({
            type: 'make-proxy',
            id: this.id,
        });

        const sendEvent = (data) => {
            this.#worker.postMessage({
                type: 'event',
                id: this.id,
                data
            });
        }

        for (const [eventName, handler] of Object.entries(eventHandlers)) {
            this.#element.addEventListener(eventName,
                event => {
                    handler(event, sendEvent);
                },
                {
                    // signal: this.#abortController.signal,
                    // passive:
                    //     'wheel'!== eventName  &&
                    //     'pointerdown'!== eventName &&
                    //     'pointermove' !==  eventName,

                    signal: this.#abortController.signal,
                    // passive: 'contextmenu' !== eventName
                    passive: false
                }
            );
        }

        this.sendSize();
    }

    sendSize() {
        const rect = this.#element.getBoundingClientRect();

        this.#worker.postMessage({
            type: 'event',
            id: this.id,
            data: {
                type: 'size',
                left: rect.left,
                top: rect.top,
                width: this.#element.clientWidth,
                height: this.#element.clientHeight
            }
        })
    }

    dispose() {
        this.#abortController.abort();
    }
}
