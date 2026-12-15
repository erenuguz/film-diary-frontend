import footerData from '../../data/footerData';
import './FooterCopyright.css';

export default function FooterCopyright() {
    return (
        <p className="footer-copyright">
            <span>© {new Date().getFullYear()} {footerData.brand.name}</span>
            <span>{footerData.copyright}</span>
        </p>
    );
}
