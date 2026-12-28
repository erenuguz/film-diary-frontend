import Nav from '@/components/layout/header/components/nav/Nav';
import RegisterButton from '@/components/layout/header/components/account/components/guest-buttons/register-button/RegisterButton';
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
