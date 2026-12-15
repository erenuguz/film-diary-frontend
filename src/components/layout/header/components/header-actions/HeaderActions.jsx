import LoginButton from './components/login-button/LoginButton';
import RegisterButton from './components/register-button/RegisterButton';
import './HeaderActions.css';

export default function HeaderActions() {
    return (
        <div className="header-actions">
            <LoginButton />
            <RegisterButton />
        </div>
    );
}
