import HeroContent from './components/HeroContent';
import HeroVisual from './components/HeroVisual';
import heroData from './data/heroData';
import './Hero.css';

export default function Hero({movies, loading, error}) {
    const posters = movies
        .filter((movie) => movie.posterUrl)
        .slice(0, heroData.posterCount);

    return (
        <section className="hero" aria-labelledby="hero-title">
            <div className="hero__inner">
                <HeroContent />
                <HeroVisual posters={posters} loading={loading} error={error} />
            </div>
        </section>
    );
}
