import {useMovieDetails} from '@/features/catalog/hooks/useMovieDetails';
import MediaHero from '@/components/ui/media-hero/MediaHero';
import HeroContent from './components/HeroContent';
import HeroFilmLabel from './components/HeroFilmLabel';
import heroData from './data/heroData';
import './Hero.css';

export default function Hero() {
    const {movie, loading, error} = useMovieDetails(heroData.movieId);

    const message = loading
        ? 'Arka plan görseli yükleniyor...'
        : error || !movie?.backdropUrl
          ? 'Arka plan görseli şu anda gösterilemiyor.'
          : '';

    return (
        <MediaHero backdropUrl={movie?.backdropUrl} labelledBy="hero-title">
            <HeroContent />

            {message && (
                <p className="hero__status" role="status">
                    {message}
                </p>
            )}

            <HeroFilmLabel title={movie?.title} movieId={movie?.id} />
        </MediaHero>
    );
}
