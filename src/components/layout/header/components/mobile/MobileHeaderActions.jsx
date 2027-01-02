import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import LoginButton from '../account/components/guest-buttons/login-button/LoginButton';
import MobileToggle from './components/mobile-toggle/MobileToggle';
import SearchToggle from '../search/components/search-toggle/SearchToggle';
import HeaderProfile from '../account/components/profile/HeaderProfile';

export default function MobileHeaderActions({
    isMenuOpen,
    isSearchOpen,
    menuButtonRef,
    searchButtonRef,
    onToggleMenu,
    onToggleSearch,
    user,
    showGuestActions,
}) {
    return (
        <div className="header__mobile-actions">
            {user && <HeaderProfile displayName={user.displayName} />}
            {showGuestActions && <LoginButton />}
            <ThemeToggle />
            <SearchToggle
                isOpen={isSearchOpen}
                onClick={onToggleSearch}
                buttonRef={searchButtonRef}
            />
            <MobileToggle
                isOpen={isMenuOpen}
                onClick={onToggleMenu}
                buttonRef={menuButtonRef}
            />
        </div>
    );
}
