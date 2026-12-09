import './HeroBackground.css';

export default function HeroBackground({url}) {
    return (
        <div className="hero-background" aria-hidden="true">
            <img
                className="hero-background__image"
                src={url}
                alt=""
                fetchPriority="high"
                decoding="async"
            />
        </div>
    );
}
