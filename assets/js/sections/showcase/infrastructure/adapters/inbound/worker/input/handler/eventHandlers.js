function copyProperties(source, properties, target) {
    for (const property of properties) {
        target[property] = source[property];
    }
}

function makeSendPropertiesHandler(properties) {
    return function sendProperties(event, sendEvent) {
        const data = {
            type: event.type,
        };

        copyProperties(event, properties, data);

        sendEvent(data);
    };
}

const pointerEventHandler =
    makeSendPropertiesHandler([
        'ctrlKey',
        'metaKey',
        'shiftKey',
        'altKey',

        'button',
        'buttons',

        'pointerType',
        'pointerId',
        'isPrimary',

        'clientX',
        'clientY',

        'pageX',
        'pageY',
    ]);

const wheelEventHandlerImpl =
    makeSendPropertiesHandler([
        'clientX',
        'clientY',

        'deltaX',
        'deltaY',
        'deltaZ',
        'deltaMode',

        'ctrlKey',
        'metaKey',
        'shiftKey',
        'altKey',
    ]);

function wheelEventHandler(event, sendEvent) {
    event.preventDefault();

    wheelEventHandlerImpl(event, sendEvent);
}

function pointerEventHandlerWithCapture(event, sendEvent) {
    event.preventDefault();

    const element = event.currentTarget;

    if ('pointerdown' === event.type  && 'function' === typeof element.setPointerCapture) {
        element.setPointerCapture(event.pointerId);
    }

    pointerEventHandler(event, sendEvent);

    if (
        ('pointerup' === event.type  || 'pointercancel' === event.type) &&
        'function' === typeof element.hasPointerCapture && element.hasPointerCapture(event.pointerId)
    ) {
        element.releasePointerCapture(event.pointerId);
    }
}

function contextMenuHandler(event) {
    event.preventDefault();
}

export const eventHandlers = {
    contextmenu: contextMenuHandler,
    pointerdown: pointerEventHandlerWithCapture,
    pointermove: pointerEventHandlerWithCapture,
    pointerup: pointerEventHandlerWithCapture,
    pointercancel: pointerEventHandlerWithCapture,
    wheel: wheelEventHandler,
};
