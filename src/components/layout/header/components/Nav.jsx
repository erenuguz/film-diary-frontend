import navData from '../data/navData';
import './Nav.css';

export default function Nav() {
    return (
        <nav className="header-nav" aria-label="Ana menü">
            <ul className="header-nav__list">
                {navData.map((item) => (
                    <li key={item.id}>
                        <a href={item.href} className="header-nav__link">
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
