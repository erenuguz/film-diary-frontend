import footerData from '../data/footerData';
import './FooterNav.css';

export default function FooterNav() {
    return (
        <nav className="footer-nav" aria-label="Alt menü">
            <ul className="footer-nav__list">
                {footerData.links.map((link) => (
                    <li key={link.id}>
                        <a
                            href={link.href}
                            className="footer-nav__link"
                            target={link.external ? '_blank' : undefined}
                            rel={
                                link.external
                                    ? 'noopener noreferrer'
                                    : undefined
                            }
                            aria-label={
                                link.external
                                    ? `${link.label} — yeni sekmede açılır`
                                    : undefined
                            }
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
