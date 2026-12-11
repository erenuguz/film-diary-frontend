import {useEffect, useRef, useState} from 'react';
import {isThemeLayoutMobile} from '@/styles/theme';

export default function useHeaderMenu() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const searchToggleRef = useRef(null);
    const headerRef = useRef(null);
    const toggleRef = useRef(null);

    const toggleMenu = () => {
        setIsSearchOpen(false);
        setIsMenuOpen((current) => !current);
    };

    const toggleSearch = () => {
        setIsMenuOpen(false);
        setIsSearchOpen((current) => !current);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const closeSearch = () => {
        setIsSearchOpen(false);
    };

    useEffect(() => {
        if (!isMenuOpen && !isSearchOpen) return;

        const handleOutsideClick = (event) => {
            if (!headerRef.current?.contains(event.target)) {
                setIsMenuOpen(false);
                setIsSearchOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
                setIsSearchOpen(false);

                if (isSearchOpen) {
                    searchToggleRef.current?.focus();
                } else {
                    toggleRef.current?.focus();
                }
            }
        };

        document.addEventListener('pointerdown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isMenuOpen, isSearchOpen]);

    useEffect(() => {
        const handleDesktopChange = () => {
            if (!isThemeLayoutMobile('--header-is-mobile')) {
                setIsMenuOpen(false);
                setIsSearchOpen(false);
            }
        };

        window.addEventListener('resize', handleDesktopChange);

        return () => {
            window.removeEventListener('resize', handleDesktopChange);
        };
    }, []);

    return {
        isMenuOpen,
        isSearchOpen,
        headerRef,
        toggleRef,
        searchToggleRef,
        toggleMenu,
        toggleSearch,
        closeMenu,
        closeSearch,
    };
}
