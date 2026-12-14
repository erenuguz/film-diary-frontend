import {useScrollThreshold} from '@/hooks/useScrollThreshold';
import Logo from './components/Logo';
import Nav from './components/Nav';
import './Header.css';
import HeaderSearch from './components/HeaderSearch';
import HeaderActions from './components/HeaderActions';
import LoginButton from './components/LoginButton';
import MobileToggle from './components/MobileToggle';
import useHeaderMenu from './hooks/useHeaderMenu';
import useMobileHeaderVisibility from './hooks/useMobileHeaderVisibility';
import MobilePanel from './components/MobilePanel';
import SearchToggle from './components/SearchToggle';
import MobileSearch from './components/MobileSearch';
import ThemeToggle from '@/features/theme/components/ThemeToggle';

export default function Header() {
    const scrollProgress = useMobileHeaderVisibility();
    const scrolled = useScrollThreshold('--header-scroll-threshold');
    const {
        isMenuOpen,
        isSearchOpen,
        headerRef,
        toggleRef,
        searchToggleRef,
        toggleSearch,
        toggleMenu,
        closeMenu,
        closeSearch,
    } = useHeaderMenu();
    return (
        <header
            ref={headerRef}
            className="header"
            data-scrolled={scrolled}
            data-hidden={scrollProgress === 1}
            style={{'--header-hide-progress': scrollProgress}}
        >
            <div className="header__surface">
                <div className="header__inner">
                    <Logo />
                    <Nav />
                    <HeaderSearch />
                    <div className="header__theme-toggle">
                        <ThemeToggle />
                    </div>
                    <HeaderActions />
                    <div className="header__mobile-actions">
                        <LoginButton />
                        <ThemeToggle />
                        <SearchToggle
                            isOpen={isSearchOpen}
                            onClick={toggleSearch}
                            buttonRef={searchToggleRef}
                        />

                        <MobileToggle
                            isOpen={isMenuOpen}
                            onClick={toggleMenu}
                            buttonRef={toggleRef}
                        />
                    </div>
                </div>
                {isSearchOpen && <MobileSearch onClose={closeSearch} />}
                {isMenuOpen && <MobilePanel onClose={closeMenu} />}
            </div>
        </header>
    );
}
