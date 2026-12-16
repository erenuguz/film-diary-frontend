import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import {useScrollThreshold} from './hooks/useScrollThreshold';
import HeaderActions from './components/header-actions/HeaderActions';
import HeaderSearch from './components/header-search/HeaderSearch';
import Logo from './components/logo/Logo';
import MobileHeaderActions from './components/mobile-header-actions/MobileHeaderActions';
import MobilePanel from './components/mobile-panel/MobilePanel';
import MobileSearch from './components/mobile-search/MobileSearch';
import Nav from './components/nav/Nav';
import useHeaderMenu from './hooks/useHeaderMenu';
import useHeaderVisibility from './hooks/useHeaderVisibility';
import './Header.css';

export default function Header() {
    const scrolled = useScrollThreshold('--header-scroll-threshold');
    const scrollProgress = useHeaderVisibility();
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
    const hideProgress = isMenuOpen || isSearchOpen ? 0 : scrollProgress;
    return (
        <header
            ref={headerRef}
            className="header"
            data-scrolled={scrolled}
            data-hidden={hideProgress === 1}
            style={{'--header-hide-progress': hideProgress}}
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
                    <MobileHeaderActions
                        isMenuOpen={isMenuOpen}
                        isSearchOpen={isSearchOpen}
                        menuButtonRef={toggleRef}
                        searchButtonRef={searchToggleRef}
                        onToggleMenu={toggleMenu}
                        onToggleSearch={toggleSearch}
                    />
                </div>
                {isSearchOpen && <MobileSearch onClose={closeSearch} />}
                {isMenuOpen && <MobilePanel onClose={closeMenu} />}
            </div>
        </header>
    );
}
