import LoginButton from '../account-buttons/login-button/LoginButton';
import RegisterButton from '../account-buttons/register-button/RegisterButton';
import './HeaderActions.css';
import HeaderProfile from '../header-profile/HeaderProfile';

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
