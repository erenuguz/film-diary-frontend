import footerData from '../../data/footerData';
import './FooterSocials.css';

import SocialIcon from './components/social-icon/SocialIcon';

export default function FooterSocials() {
    if (!footerData.socials.length) return null;

    return (
        <div className="footer-socials" role="group" aria-label="Sosyal medya">
            {footerData.socials.map(({platform, href}) => (
                <a key={platform} className="footer-socials__item" href={href} aria-label={platform}>
                    <SocialIcon platform={platform} />
                </a>
            ))}
        </div>
    );
}
