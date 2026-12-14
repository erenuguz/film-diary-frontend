import HeroBackground from './components/HeroBackground';
import HeroOverlays from './components/HeroOverlays';
import './MediaHero.css';

export default function MediaHero({backdropUrl, labelledBy, children}) {
    return (
        <section className="hero" aria-labelledby={labelledBy}>
            {backdropUrl && <HeroBackground url={backdropUrl} />}
            <HeroOverlays />
            <div className="hero__inner">{children}</div>
        </section>
    );
}
