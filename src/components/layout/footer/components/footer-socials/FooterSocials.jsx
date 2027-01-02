import footerData from '../../data/footerData';
import './FooterSocials.css';

import SocialIcon from './components/social-icon/SocialIcon';

export default function FooterSocials() {
    return (
        <div className="footer-socials" role="group" aria-label="Sosyal medya">
            {footerData.socials.map((platform) => (
                <span key={platform} className="footer-socials__item" role="img" aria-label={platform}>
                    <SocialIcon platform={platform} />
                </span>
            ))}
        </div>
    );
}
