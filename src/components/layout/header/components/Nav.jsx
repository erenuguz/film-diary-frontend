import navData from '../data/navData';
import './Nav.css';
import {NavLink} from 'react-router';

export default function Nav() {
    return (
        <nav className="header-nav" aria-label="Ana menü">
            <ul className="header-nav__list">
                {navData.map((item) => (
                    <li key={item.id}>
                        <NavLink
                            to={item.href}
                            className={({isActive}) =>
                                [
                                    'header-nav__link',
                                    isActive && 'header-nav__link--active',
                                ]
                                    .filter(Boolean)
                                    .join(' ')
                            }
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
