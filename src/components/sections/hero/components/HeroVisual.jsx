import heroData from '../data/heroData';
import './HeroVisual.css';

export default function HeroVisual() {
    return (
        <div className="hero-visual" aria-hidden="true">
            {heroData.posters.map((poster) => (
                <div className="hero-visual__poster" key={poster.id}>
                    <img
                        src={poster.posterUrl}
                        alt=""
                        className="hero-visual__image"
                    />
                </div>
            ))}
        </div>
    );
}
