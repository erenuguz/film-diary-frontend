import FooterBrand from './components/footer-brand/FooterBrand';
import FooterCopyright from './components/footer-copyright/FooterCopyright';
import FooterNav from './components/footer-nav/FooterNav';
import FooterSocials from './components/footer-socials/FooterSocials';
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
