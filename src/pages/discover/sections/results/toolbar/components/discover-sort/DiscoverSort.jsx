import {useEffect, useId, useRef, useState} from 'react';
import {sortOptions} from '@/pages/discover/data/discoverOptions';
import './DiscoverSort.css';

export default function DiscoverSort({value, onChange, disabled = false}) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const menuId = useId();
    const isOpen = open && !disabled;

    const selectedLabel = disabled
        ? 'Arama eşleşmesi'
        : sortOptions.find((option) => option.value === value)?.label;

    useEffect(() => {
        if (!isOpen) return;

        menuRef.current?.querySelector('[aria-checked="true"]')?.focus();

        function handleOutside(event) {
            if (!containerRef.current?.contains(event.target)) {
                setOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === 'Escape') {
                setOpen(false);
                triggerRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', handleOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    function selectOption(nextValue) {
        onChange(nextValue);
        setOpen(false);
        triggerRef.current?.focus();
    }

    function handleMenuKeyDown(event) {
        const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
        if (!keys.includes(event.key)) return;

        event.preventDefault();

        const buttons = [...menuRef.current.querySelectorAll('button')];
        const currentIndex = buttons.indexOf(document.activeElement);
        let nextIndex;

        if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = buttons.length - 1;
        else {
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            nextIndex =
                (currentIndex + direction + buttons.length) % buttons.length;
        }

        buttons[nextIndex]?.focus();
    }

    return (
        <div
            className="discover-sort"
            ref={containerRef}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpen(false);
                }
            }}
        >
            <button
                ref={triggerRef}
                type="button"
                className="discover-sort__trigger"
                disabled={disabled}
                aria-label={`Sırala: ${selectedLabel}`}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={isOpen ? menuId : undefined}
                onClick={() => setOpen((current) => !current)}
                onKeyDown={(event) => {
                    if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
                        event.preventDefault();
                        setOpen(true);
                    }
                }}
            >
                <span>Sırala:</span>
                <strong>{selectedLabel}</strong>

                <svg
                    className="discover-sort__arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                >
                    <path d="m7 10 5 5 5-5" />
                </svg>
            </button>

            {isOpen && (
                <div
                    ref={menuRef}
                    id={menuId}
                    className="discover-sort__menu"
                    role="menu"
                    aria-label="Sıralama seçenekleri"
                    onKeyDown={handleMenuKeyDown}
                >
                    {sortOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            role="menuitemradio"
                            aria-checked={value === option.value}
                            tabIndex={value === option.value ? 0 : -1}
                            className="discover-sort__option"
                            onClick={() => selectOption(option.value)}
                        >
                            <span>{option.label}</span>

                            {value === option.value && (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="m5 12 4 4L19 6" />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
