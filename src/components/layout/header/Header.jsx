import {useScrollThreshold} from '@/hooks/useScrollThreshold';
import Logo from './components/Logo';
import Nav from './components/Nav';
import './Header.css';
import HeaderSearch from './components/HeaderSearch';
import HeaderActions from './components/HeaderActions';
import MobileToggle from './components/MobileToggle';
import useHeaderMenu from './hooks/useHeaderMenu';
import MobilePanel from './components/MobilePanel';
import SearchToggle from './components/SearchToggle';
import MobileSearch from './components/MobileSearch';
import ThemeToggle from '@/features/theme/components/ThemeToggle';
import useHeaderVisibility from './hooks/useHeaderVisibility';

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
                    <div className="header__mobile-actions">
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
