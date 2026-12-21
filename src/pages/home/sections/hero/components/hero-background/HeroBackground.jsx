import HeroAtmosphere from './components/hero-atmosphere/HeroAtmosphere';
import './HeroBackground.css';

export default function HeroBackground({imageUrl}) {
    return (
        <div className="hero-background" aria-hidden="true">
            {imageUrl && (
                <>
                    <img className="hero-background__extension" src={imageUrl} alt="" decoding="async" />
                    <img
                        className="hero-background__image"
                        src={imageUrl}
                        alt=""
                        fetchPriority="high"
                        decoding="async"
                    />
                    <HeroAtmosphere />
                </>
            )}
        </div>
    );
}
