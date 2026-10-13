import './Footer.css';
import FooterBrand from './components/FooterBrand';
import FooterNav from './components/FooterNav';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <FooterBrand />
                <FooterNav />
            </div>
        </footer>
    );
}
