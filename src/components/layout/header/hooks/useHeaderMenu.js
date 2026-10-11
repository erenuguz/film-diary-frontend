import {useEffect, useRef, useState} from 'react';

export default function useHeaderMenu() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const toggleRef = useRef(null);

    const toggleMenu = () => {
        setIsMenuOpen((current) => !current);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleOutsideClick = (event) => {
            if (!headerRef.current?.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
                toggleRef.current?.focus();
            }
        };

        document.addEventListener('pointerdown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isMenuOpen]);

    useEffect(() => {
        const desktopQuery = window.matchMedia('(min-width: 1025px)');

        const handleDesktopChange = (event) => {
            if (event.matches) {
                setIsMenuOpen(false);
            }
        };

        desktopQuery.addEventListener('change', handleDesktopChange);

        return () => {
            desktopQuery.removeEventListener('change', handleDesktopChange);
        };
    }, []);

    return {
        isMenuOpen,
        headerRef,
        toggleRef,
        toggleMenu,
        closeMenu,
    };
}
