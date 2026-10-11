import './Footer.css';
import FooterBrand from './components/FooterBrand';
import FooterNav from './components/FooterNav';

export default function Footer() {
    return (
        <div className="footer__inner">
            <FooterBrand />
            <FooterNav />
        </div>
    );
}
