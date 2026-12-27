import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import LoginButton from '../account-buttons/login-button/LoginButton';
import MobileToggle from '../mobile-toggle/MobileToggle';
import SearchToggle from '../search-toggle/SearchToggle';
import HeaderProfile from '../header-profile/HeaderProfile';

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
