import footerData from '../data/footerData';
import './FooterBrand.css';
import {Link} from 'react-router';

export default function FooterBrand() {
    const {brand} = footerData;

    return (
        <div className="footer-brand">
            <Link
                to={brand.href}
                className="footer-brand__name"
                aria-label="Film Diary ana sayfa"
            >
                {brand.name}
            </Link>

            <p className="footer-brand__description">{brand.description}</p>
        </div>
    );
}
