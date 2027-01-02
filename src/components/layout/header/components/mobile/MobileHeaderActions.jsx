import ThemeToggle from '@/features/theme/components/theme-toggle/ThemeToggle';
import LoginButton from '../account/components/guest-buttons/login-button/LoginButton';
import MobileToggle from './components/mobile-toggle/MobileToggle';
import HeaderProfile from '../account/components/profile/HeaderProfile';

export default function MobileHeaderActions({
    isMenuOpen,
    menuButtonRef,
    onToggleMenu,
    user,
    showGuestActions,
}) {
    return (
        <div className="header__mobile-actions">
            {user && <HeaderProfile displayName={user.displayName} />}
            {showGuestActions && <LoginButton />}
            <ThemeToggle />
            <MobileToggle
                isOpen={isMenuOpen}
                onClick={onToggleMenu}
                buttonRef={menuButtonRef}
            />
        </div>
    );
}
