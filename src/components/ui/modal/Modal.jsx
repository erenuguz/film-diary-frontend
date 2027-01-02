import {useEffect, useId, useRef} from 'react';
import IconButton from '../icon-button/IconButton';
import './Modal.css';

export default function Modal({title, children, onClose, pending = false, className = ''}) {
    const ref = useRef(null);
    const id = useId();
    useEffect(() => {
        const dialog = ref.current;
        const previous = document.activeElement;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();
        return () => {
            if (dialog.open) dialog.close();
            document.body.style.overflow = overflow;
            if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
        };
    }, []);
    return <dialog ref={ref} className={`ui-modal ${className}`} aria-labelledby={id}
        onCancel={event => { event.preventDefault(); if (!pending) onClose(); }}>
        <header className="ui-modal__header"><h2 id={id}>{title}</h2>
            <IconButton icon="close" label="Kapat" disabled={pending} onClick={onClose} />
        </header>
        {children}
    </dialog>;
}
