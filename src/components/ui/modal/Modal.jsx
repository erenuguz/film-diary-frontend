import {useEffect, useId, useRef} from 'react';
import Button from '@/components/ui/button/Button';
import './Modal.css';

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    variant = 'default',
}) {
    const dialogRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!isOpen) {
            if (dialog.open) dialog.close();
            return;
        }

        if (!dialog.open) dialog.showModal();

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
            if (dialog.open) dialog.close();
        };
    }, [isOpen]);

    const handleCancel = (event) => {
        event.preventDefault();
        onClose();
    };

    const handleBackdropClick = (event) => {
        if (event.target !== event.currentTarget) return;

        const bounds = event.currentTarget.getBoundingClientRect();

        const isOutside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;

        if (isOutside) onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            className={`modal modal--${variant}`}
            aria-labelledby={titleId}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
        >
            <div className="modal__header">
                <h2 id={titleId} className="modal__title">
                    {title}
                </h2>

                <Button
                    variant="ghost"
                    size="small"
                    onClick={onClose}
                    aria-label="Pencereyi kapat"
                >
                    Kapat
                </Button>
            </div>

            <div className="modal__content">{children}</div>
        </dialog>
    );
}
