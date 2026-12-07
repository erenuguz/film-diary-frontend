import {useTheme} from '../useTheme';
import './ThemeSelect.css';

export default function ThemeSelect() {
    const {preference, changePreference} = useTheme();
    return (
        <select
            className="theme-select"
            aria-label="Renk teması"
            value={preference}
            onChange={(event) => changePreference(event.target.value)}
        >
            <option value="light">Açık tema</option>
            <option value="dark">Koyu tema</option>
            <option value="system">Sistem</option>
        </select>
    );
}
