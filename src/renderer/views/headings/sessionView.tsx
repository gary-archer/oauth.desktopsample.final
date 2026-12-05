import {type JSX, useEffect, useState} from 'react';
import {NavigatedEvent} from '../events/navigatedEvent';
import {UIEventNames} from '../events/uiEventNames';
import type {SessionViewProps} from './sessionViewProps';

/*
 * Render the session id used by API logs once data is loaded
 */
export function SessionView(props: SessionViewProps): JSX.Element {

    const text = `API Session ID: ${props.sessionId}`;
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        startup();
        return () => cleanup();
    }, []);

    function startup() {
        props.eventBus.on(UIEventNames.Navigated, onNavigate);
    }

    function cleanup() {
        props.eventBus.detach(UIEventNames.Navigated, onNavigate);
    }

    /*
     * The session button state becomes disabled when the login required view is active
     */
    function onNavigate(event: NavigatedEvent) {
        setIsVisible(event.getIsAuthenticatedView());
    }

    return  (
        <>
            {isVisible &&
                <div className='text-right px-2 py-2'>
                    <span className="text-sm">{text}</span>
                </div>
            }
        </>
    );
}
