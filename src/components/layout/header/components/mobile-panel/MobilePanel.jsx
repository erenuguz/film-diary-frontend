import Nav from '../nav/Nav';
import RegisterButton from '../header-actions/components/register-button/RegisterButton';
import './MobilePanel.css';

export default function MobilePanel({onClose}) {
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
            <div className="header-actions">
                <RegisterButton />
            </div>
        </div>
    );
}
