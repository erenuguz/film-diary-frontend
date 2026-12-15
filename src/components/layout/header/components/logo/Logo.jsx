import {Link} from 'react-router';
import './Logo.css';

export default function Logo() {
    return (
        <Link to="/" className="header-logo" aria-label="Film Diary ana sayfa">
            <span>Film Diary</span>
        </Link>
    );
}
