import './HeroOverlays.css';

export default function HeroOverlays() {
    return (
        <div className="hero-overlays" aria-hidden="true">
            <span className="hero-overlays__shade" />
            <span className="hero-overlays__direction" />
            <span className="hero-overlays__mobile" />
            <span className="hero-overlays__bottom" />
        </div>
    );
}
