import {useMovieDetails} from '@/features/catalog/hooks/useMovieDetails';
import HeroBackground from './components/hero-background/HeroBackground';
import HeroContent from './components/hero-content/HeroContent';
import HeroFilmLabel from './components/hero-film-label/HeroFilmLabel';
import HeroOverlays from './components/hero-overlays/HeroOverlays';
import heroData from './data/heroData';
import useHeroViewportHeight from './hooks/useHeroViewportHeight';
import './Hero.css';

export default function Hero() {
    const heroRef = useHeroViewportHeight();
    const {movie, loading, error} = useMovieDetails(heroData.movieId);

    const message = loading
        ? 'Arka plan görseli yükleniyor...'
        : error || !movie?.backdropUrl
          ? 'Arka plan görseli şu anda gösterilemiyor.'
          : '';

    return (
        <section ref={heroRef} className="hero" aria-labelledby="hero-title">
            {movie?.backdropUrl && (
                <HeroBackground
                    url={movie.backdropUrl}
                    atmosphereEnabled={heroData.atmosphereEnabled}
                />
            )}

            <HeroOverlays />

            <div className="hero__inner">
                <HeroContent />

                {message && (
                    <p className="hero__status" role="status">
                        {message}
                    </p>
                )}
                <HeroFilmLabel title={movie?.title} movieId={movie?.id} />
            </div>
        </section>
    );
}
