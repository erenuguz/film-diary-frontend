import HeaderSearch from './HeaderSearch';
import './MobileSearch.css';

export default function MobileSearch() {
    return (
        <div id="header-mobile-search" className="header-mobile-search">
            <div className="header-mobile-search__inner">
                <HeaderSearch autoFocus />
            </div>
        </div>
    );
}
