import Input from '@/components/ui/input/Input';
import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import {useScrollThreshold} from './hooks/useScrollThreshold';
import HeaderActions from './components/header-actions/HeaderActions';
import Logo from './components/logo/Logo';
import MobileHeaderActions from './components/mobile-header-actions/MobileHeaderActions';
import MobilePanel from './components/mobile-panel/MobilePanel';
import Nav from './components/nav/Nav';
import useHeaderMenu from './hooks/useHeaderMenu';
import useHeaderVisibility from './hooks/useHeaderVisibility';
import './Header.css';
import './components/header-search/HeaderSearch.css';
import LoginPopover from './components/login-popover/LoginPopover';
import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfilePopover from './components/profile-popover/ProfilePopover';

function HeaderSearch() {
    return (
        <div className="header-search">
            <svg
                className="header-search__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                aria-hidden="true"
            >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
            </svg>

            <Input
                type="search"
                placeholder="Film veya dizi ara..."
                aria-label="Film veya dizi ara"
                readOnly
            />
        </div>
    );
}

export default function Header() {
    const scrolled = useScrollThreshold('--header-scroll-threshold');
    const scrollProgress = useHeaderVisibility();
    const {isMenuOpen, headerRef, toggleRef, toggleMenu, closeMenu} =
        useHeaderMenu();
    const hideProgress = isMenuOpen ? 0 : scrollProgress;
    const {user, status} = useContext(AuthContext);
    const showGuestActions = !user && status !== 'loading';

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

                    <HeaderActions
                        user={user}
                        showGuestActions={showGuestActions}
                    />
                    <MobileHeaderActions
                        user={user}
                        showGuestActions={showGuestActions}
                        isMenuOpen={isMenuOpen}
                        menuButtonRef={toggleRef}
                        onToggleMenu={toggleMenu}
                    />
                    <LoginPopover />
                    {user && <ProfilePopover user={user} />}
                </div>

                {isMenuOpen && (
                    <MobilePanel
                        onClose={closeMenu}
                        showGuestActions={showGuestActions}
                    />
                )}
            </div>
        </header>
    );
}
