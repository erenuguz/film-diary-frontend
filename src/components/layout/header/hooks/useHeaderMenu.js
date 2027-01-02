import {useEffect, useRef, useState} from 'react';
import {isThemeLayoutMobile} from '@/styles/theme';

export default function useHeaderMenu() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const toggleRef = useRef(null);
    const toggleMenu = () => setIsMenuOpen((current) => !current);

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
        const handleDesktopChange = () => {
            if (!isThemeLayoutMobile('--header-is-mobile')) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleDesktopChange);

        return () => {
            window.removeEventListener('resize', handleDesktopChange);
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
