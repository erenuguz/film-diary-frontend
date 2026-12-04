import './HeroVisual.css';

export default function HeroVisual({posters}) {
    return (
        <div className="hero-visual" aria-hidden="true">
            {posters.map((poster) => (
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
