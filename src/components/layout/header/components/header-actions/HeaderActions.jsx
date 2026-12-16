import LoginButton from '../account-buttons/login-button/LoginButton';
import RegisterButton from '../account-buttons/register-button/RegisterButton';
import './HeaderActions.css';

export default function HeaderActions() {
    return (
        <div className="header-actions">
            <LoginButton />
            <RegisterButton />
        </div>
    );
}
