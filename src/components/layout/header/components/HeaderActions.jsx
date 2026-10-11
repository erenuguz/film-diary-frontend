import LoginButton from './LoginButton';
import RegisterButton from './RegisterButton';
import './HeaderActions.css';

export default function HeaderActions() {
    return (
        <div className="header-actions">
            <LoginButton />
            <RegisterButton />
        </div>
    );
}
