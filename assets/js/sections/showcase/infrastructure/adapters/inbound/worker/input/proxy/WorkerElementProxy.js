let nextProxyId = 0;

/*
   Represent a browser DOM element to the worker
   and forwards input/size information (running on the main thread)
*/
export class WorkerElementProxy {
    /** @type {number} */
    #id;

    /** @type {HTMLElement} */
    #element;

    /** @type {WorkerMessenger} */
    #messenger;

    /** @type {AbortController} */
    #abortController;

    /**
     * @param {HTMLElement} element
     * @param {WorkerMessenger} messenger
     * @param {Record<string, Function>} eventHandlers
     */
    constructor(element, messenger, eventHandlers) {
        this.#id = ++nextProxyId;

        this.#element = element;
        this.#messenger = messenger;
        this.#abortController = new AbortController();

        this.#element.style.touchAction = 'none';

        this.#messenger.send(
            'make-proxy',
            {
                id: this.id
            }
        );

        const sendEvent = (data) => {
            this.#messenger.send(
                'event',
                {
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
                    signal: this.#abortController.signal,
                    passive: false
                }
            );
        }

        this.sendSize();
    }

    get id() {
        return this.#id;
    }

    sendSize() {
        const rect = this.#element.getBoundingClientRect();

        this.#messenger.send(
            'event',
            {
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
}
