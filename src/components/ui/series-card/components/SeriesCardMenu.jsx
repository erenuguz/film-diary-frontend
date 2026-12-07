import {useEffect, useId, useRef, useState} from 'react';
import './SeriesCardMenu.css';

export default function SeriesCardMenu({title}) {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const containerRef = useRef(null);
    const buttonRef = useRef(null);
    const label = `${title} dizisi için işlemler`;

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        function handleOutsideClick(event) {
            if (!containerRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    return (
        <div ref={containerRef} className="series-card-menu" data-open={isOpen}>
            <button
                ref={buttonRef}
                type="button"
                className="series-card-menu__toggle"
                aria-label={label}
                aria-expanded={isOpen}
                aria-controls={isOpen ? menuId : undefined}
                onClick={() => setIsOpen((current) => !current)}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                >
                    <path d="M12 5v14M5 12h14" />
                </svg>
            </button>

            {isOpen && (
                <div
                    id={menuId}
                    className="series-card-menu__panel"
                    role="group"
                    aria-label={label}
                >
                    <button type="button" onClick={() => setIsOpen(false)}>
                        Favorilere ekle
                    </button>

                    <button type="button" onClick={() => setIsOpen(false)}>
                        İstek listesine ekle
                    </button>
                </div>
            )}
        </div>
    );
}
