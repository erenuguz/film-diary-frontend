import {useContext, useRef} from 'react';
import {useNavIndicator} from '../../hooks/useNavIndicator';
import {AuthContext} from '@/features/auth/AuthContext';
import navData from '../../data/navData';
import {NavLink} from 'react-router';
import './Nav.css';

export default function Nav() {
    const {user} = useContext(AuthContext);
    const items = user ? [...navData, {id:'library', label:'Kütüphanem', href:'/my'}] : navData;
    const listRef = useRef(null);
    const indicatorRef = useRef(null);
    useNavIndicator(listRef, indicatorRef);
    return (
        <nav className="header-nav" aria-label="Ana menü">
            <ul ref={listRef} className="header-nav__list">
                {items.map((item) => (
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
                <li ref={indicatorRef} className="header-nav__indicator" aria-hidden="true" />
            </ul>
        </nav>
    );
}
