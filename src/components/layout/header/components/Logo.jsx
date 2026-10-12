import './Logo.css';
import {Link} from 'react-router';
export default function Logo() {
    return (
        <Link to="/" className="header-logo" aria-label="Film Diary ana sayfa">
            Film Diary
        </Link>
    );
}
