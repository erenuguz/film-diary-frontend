import footerData from '../data/footerData';
import './FooterBrand.css';

export default function FooterBrand() {
    const {brand} = footerData;

    return (
        <div className="footer-brand">
            <a
                href={brand.href}
                className="footer-brand__name"
                aria-label="Film Diary ana sayfa"
            >
                {brand.name}
            </a>

            <p className="footer-brand__description">{brand.description}</p>
        </div>
    );
}
