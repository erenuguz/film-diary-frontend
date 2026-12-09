import {Link} from 'react-router';
import BrandMark from '@/components/ui/brand-mark/BrandMark';
import './Logo.css';

export default function Logo() {
    return (
        <Link to="/" className="header-logo" aria-label="Film Diary ana sayfa">
            <BrandMark />
            <span>Film Diary</span>
        </Link>
    );
}
