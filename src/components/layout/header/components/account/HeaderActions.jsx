import LoginButton from './components/guest-buttons/login-button/LoginButton';
import RegisterButton from './components/guest-buttons/register-button/RegisterButton';
import './HeaderActions.css';
import HeaderProfile from './components/profile/HeaderProfile';

export default function HeaderActions({user, showGuestActions}) {
    return (
        <div className="header-actions">
            {user && <HeaderProfile displayName={user.displayName} />}

            {showGuestActions && (
                <>
                    <LoginButton />
                    <RegisterButton />
                </>
            )}
        </div>
    );
}
