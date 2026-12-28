import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import {useScrollThreshold} from './hooks/useScrollThreshold';
import HeaderActions from './components/account/HeaderActions';
import Logo from './components/logo/Logo';
import MobileHeaderActions from './components/mobile/MobileHeaderActions';
import MobilePanel from './components/mobile/components/mobile-panel/MobilePanel';
import Nav from './components/nav/Nav';
import useHeaderMenu from './hooks/useHeaderMenu';
import useHeaderVisibility from './hooks/useHeaderVisibility';
import './Header.css';
import HeaderSearchPreview from './components/search/components/search-preview/HeaderSearchPreview';
import LoginPopover from './components/account/components/login-popover/LoginPopover';
import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import ProfilePopover from './components/account/components/profile/components/profile-popover/ProfilePopover';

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
                    <HeaderSearchPreview />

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
