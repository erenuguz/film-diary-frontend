import {useState} from 'react';
import HeroAtmosphere from './components/hero-atmosphere/HeroAtmosphere';
import './HeroBackground.css';

export default function HeroBackground({url, atmosphereEnabled}) {
    const [loadedUrl, setLoadedUrl] = useState(null);

    return (
        <div className="hero-background" aria-hidden="true">
            <img className="hero-background__extension" src={url} alt="" decoding="async" />
            <img
                className="hero-background__image"
                src={url}
                data-loaded={loadedUrl === url}
                onLoad={() => setLoadedUrl(url)}
                alt=""
                fetchPriority="high"
                decoding="async"
            />
            {atmosphereEnabled && loadedUrl === url && <HeroAtmosphere />}
        </div>
    );
}
