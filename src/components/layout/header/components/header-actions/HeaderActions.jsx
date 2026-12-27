import LoginButton from '../account-buttons/login-button/LoginButton';
import RegisterButton from '../account-buttons/register-button/RegisterButton';
import './HeaderActions.css';
import LoginPopover from '../login-popover/LoginPopover';

export default function HeaderActions() {
    return (
        <div className="header-actions">
            <LoginButton />
            <LoginPopover />
            <RegisterButton />
        </div>
    );
}
