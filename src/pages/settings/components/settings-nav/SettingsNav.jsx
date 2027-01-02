import {NavLink} from 'react-router';
import settingsSections from '../../data/settingsSections';
import './SettingsNav.css';

export default function SettingsNav() {
    return (
        <nav className="settings-nav" aria-label="Ayar kategorileri">
            <ul>
                {settingsSections.map(({path, label}) => (
                    <li key={path}>
                        <NavLink to={path} end>{label}</NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
