import {Link} from 'react-router';
import BrandMark from '@/components/ui/brand-mark/BrandMark';
import footerData from '../../data/footerData';
import './FooterBrand.css';

export default function FooterBrand() {
    const {brand} = footerData;

    return (
        <div className="footer-brand">
            <Link
                to={brand.href}
                className="footer-brand__name"
                aria-label="Film Diary ana sayfa"
            >
                <BrandMark />
                <span>{brand.name}</span>
            </Link>

            <p className="footer-brand__description">{brand.description}</p>
        </div>
    );
}
