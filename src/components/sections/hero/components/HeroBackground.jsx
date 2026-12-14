import {useState} from 'react';
import './HeroBackground.css';

export default function HeroBackground({url}) {
    const [loadedUrl, setLoadedUrl] = useState(null);

    return (
        <div className="hero-background" aria-hidden="true">
            <img
                className="hero-background__image"
                src={url}
                data-loaded={loadedUrl === url}
                onLoad={() => setLoadedUrl(url)}
                alt=""
                fetchPriority="high"
                decoding="async"
            />
        </div>
    );
}
