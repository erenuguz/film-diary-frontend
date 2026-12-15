import footerData from '../../data/footerData';
import {Link} from 'react-router';
import './FooterNav.css';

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
