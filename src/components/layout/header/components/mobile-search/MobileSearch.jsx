import HeaderSearch from '../header-search/HeaderSearch';
import './MobileSearch.css';

export default function MobileSearch({onClose}) {
    return (
        <div id="header-mobile-search" className="header-mobile-search">
            <div className="header-mobile-search__inner">
                <HeaderSearch autoFocus onSelect={onClose} />
            </div>
        </div>
    );
}
