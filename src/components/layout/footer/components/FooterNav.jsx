import footerData from '../data/footerData';
import './FooterNav.css';
import {Link} from 'react-router';

export default function FooterNav() {
    return (
        <nav className="footer-nav" aria-label="Alt menü">
            <ul className="footer-nav__list">
                {footerData.links.map((link) => (
                    <li key={link.id}>
                        <Link to={link.href} className="footer-nav__link">
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
