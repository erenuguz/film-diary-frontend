import FallbackImage from '@/components/ui/fallback-image/FallbackImage';
import './ContentPoster.css';

export default function ContentPoster({posterUrl, title}) {
    return (
        <FallbackImage
            className="content-poster"
            src={posterUrl}
            alt={`${title} afişi`}
            decoding="async"
            fallback={<div className="content-poster content-poster--empty">Afiş yok</div>}
        />
    );
}
