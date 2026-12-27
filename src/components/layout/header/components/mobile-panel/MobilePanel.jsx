import Nav from '../nav/Nav';
import RegisterButton from '../account-buttons/register-button/RegisterButton';
import './MobilePanel.css';

export default function MobilePanel({onClose, showGuestActions}) {
    const handleLinkClick = (event) => {
        if (event.target.closest('a')) {
            onClose();
        }
    };

    return (
        <div
            id="header-mobile-panel"
            className="header-mobile-panel"
            onClick={handleLinkClick}
        >
            <Nav />
            {showGuestActions && (
                <div className="header-actions">
                    <RegisterButton />
                </div>
            )}
        </div>
    );
}
