import './HeroVisual.css';

export default function HeroVisual({posters, loading, error}) {
    return (
        <div className="hero-visual">
            {loading && <p className="hero-visual__status" role="status">Afişler yükleniyor...</p>}
            {error && <p className="hero-visual__status" role="status">Afişler şu anda getirilemiyor.</p>}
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
