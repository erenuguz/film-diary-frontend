import {useEffect, useId, useRef} from 'react';

export default function FilterPopover({
    label,
    size,
    open,
    onToggle,
    onClose,
    children,
}) {
    const id = useId();
    const wrapperRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        if (!open) return;

        function closeOutside(event) {
            if (!wrapperRef.current?.contains(event.target)) onClose();
        }

        function closeOnEscape(event) {
            if (event.key !== 'Escape') return;
            onClose();
            if (wrapperRef.current?.contains(document.activeElement)) {
                triggerRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOutside);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [open, onClose]);

    return (
        <div
            className="discover-filter-popover"
            ref={wrapperRef}
            onBlur={(event) => {
                if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    onClose();
                }
            }}
        >
            <button
                type="button"
                className="discover-filter-trigger"
                aria-expanded={open}
                aria-controls={id}
                onClick={onToggle}
                ref={triggerRef}
            >
                {label}
                <span
                    className="discover-filter-trigger__arrow"
                    aria-hidden="true"
                />
            </button>
            <div
                className="discover-filter-popover__panel"
                data-size={size}
                id={id}
                hidden={!open}
            >
                {children}
            </div>
        </div>
    );
}
