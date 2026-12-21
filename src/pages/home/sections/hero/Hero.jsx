import {useEffect, useState} from 'react';
import {getMovieDetails} from '@/features/catalog/api/catalogApi';
import HeroBackground from './components/hero-background/HeroBackground';
import HeroContent from './components/hero-content/HeroContent';
import HeroFilmLabel from './components/hero-film-label/HeroFilmLabel';
import './Hero.css';

export default function Hero({movieId}) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadMovie() {
            try {
                const movie = await getMovieDetails(movieId, controller.signal);

                if (!controller.signal.aborted) {
                    setResult({movieId, movie});
                }
            } catch {
                if (!controller.signal.aborted) {
                    setResult({movieId, movie: null});
                }
            }
        }

        loadMovie();
        return () => controller.abort();
    }, [movieId]);

    const current = result?.movieId === movieId ? result : null;
    const movie = current?.movie;

    let message = '';
    if (!current) {
        message = 'Arka plan görseli yükleniyor...';
    } else if (!movie?.backdropUrl) {
        message = 'Arka plan görseli şu anda gösterilemiyor.';
    }

    return (
        <section className="hero" aria-labelledby="hero-title">
            <HeroBackground imageUrl={movie?.backdropUrl} />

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
