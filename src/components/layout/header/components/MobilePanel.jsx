import HeaderSearch from './HeaderSearch';
import Nav from './Nav';
import HeaderActions from './HeaderActions';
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
            <HeaderSearch />
            <Nav />
            <HeaderActions />
        </div>
    );
}
