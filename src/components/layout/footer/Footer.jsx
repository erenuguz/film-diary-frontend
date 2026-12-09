import FooterBrand from './components/FooterBrand';
import FooterCopyright from './components/FooterCopyright';
import FooterNav from './components/FooterNav';
import FooterSocials from './components/FooterSocials';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <FooterBrand />
                <FooterNav />
                <FooterSocials />
                <FooterCopyright />
            </div>
        </footer>
    );
}
