import {useEffect, useId, useLayoutEffect, useRef} from 'react';
import './FilterPopover.css';

export default function FilterPopover({
    label,
    size,
    open,
    onToggle,
    onClose,
    children,
    disabled = false,
    active = false,
    triggerRef: triggerRefProp,
}) {
    const id = useId();
    const wrapperRef = useRef(null);
    const panelRef = useRef(null);
    const localTriggerRef = useRef(null);
    const triggerRef = triggerRefProp ?? localTriggerRef;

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
    }, [open, onClose, triggerRef]);

    useLayoutEffect(() => {
        if (!open || !panelRef.current) return;
        const panel = panelRef.current;
        function position() {
            panel.style.removeProperty('--filter-shift');
            panel.style.removeProperty('--filter-top');
            if (window.innerWidth < 768) return;
            const rect = panel.getBoundingClientRect();
            panel.style.setProperty('--filter-shift', Math.min(0, window.innerWidth - 12 - rect.right) + 'px');
            const anchor = triggerRef.current?.getBoundingClientRect();
            if (anchor && rect.bottom > window.innerHeight - 12 && anchor.top > rect.height + 12) {
                panel.style.setProperty('--filter-top', (-rect.height - 8) + 'px');
            }
        }
        position();
        window.addEventListener('resize', position);
        return () => window.removeEventListener('resize', position);
    }, [open, triggerRef]);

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
                disabled={disabled}
                aria-expanded={open}
                data-active={active}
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
                ref={panelRef}
                data-size={size}
                id={id}
                hidden={!open}
            >
                {children}
            </div>
        </div>
    );
}
