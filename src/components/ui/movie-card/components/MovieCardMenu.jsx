import {useEffect, useId, useRef, useState} from 'react';
import './MovieCardMenu.css';

export default function MovieCardMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const containerRef = useRef(null);
    const buttonRef = useRef(null);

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
        <div className="movie-card-menu" ref={containerRef}>
            <button
                ref={buttonRef}
                type="button"
                className="movie-card-menu__toggle"
                aria-label="Film işlemleri"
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
                    className="movie-card-menu__panel"
                    role="group"
                    aria-label="Film işlemleri"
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
