import footerData from '../../data/footerData';
import './FooterSocials.css';

function SocialIcon({platform}) {
    if (platform === 'Instagram') {
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
            </svg>
        );
    }
    if (platform === 'YouTube') {
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="3" y="6" width="18" height="12" rx="4" />
                <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="m5 4 14 16M19 4 5 20" />
        </svg>
    );
}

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
