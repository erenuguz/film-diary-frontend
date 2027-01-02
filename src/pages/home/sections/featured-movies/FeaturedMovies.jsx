import {useEffect, useState} from 'react';
import {getPopularMovies} from '@/features/catalog/api/movieApi';
import MovieVerticalCard from '@/components/ui/cards/movie-card/vertical/MovieVerticalCard';
import FeaturedContent from '../FeaturedContent';

const VISIBLE_MOVIE_COUNT = 6;

export default function FeaturedMovies() {
    const [state, setState] = useState({
        movies: [],
        loading: true,
        error: null,
    });

    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        getPopularMovies(controller.signal)
            .then((movies) => {
                if (!controller.signal.aborted) {
                    setState({movies, loading: false, error: null});
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setState({
                        movies: [],
                        loading: false,
                        error: 'Popüler filmler şu anda alınamıyor.',
                    });
                }
            });

        return () => controller.abort();
    }, [attempt]);

    const {movies, loading, error} = state;

    return (
        <FeaturedContent
            titleId="featured-movies-title"
            title="Popüler Filmler"
            discoverHref="/discover"
            items={movies.slice(0, VISIBLE_MOVIE_COUNT)}
            loading={loading}
            error={error}
            onRetry={() => {
                setState((current) => ({...current, error: null, loading: true}));
                setAttempt((value) => value + 1);
            }}
            loadingMessage="Filmler yükleniyor..."
            emptyMessage="Gösterilecek film bulunamadı."
            renderCard={(movie) => (
                <MovieVerticalCard content={movie} href={`/movies/${movie.id}`} />
            )}
        />
    );
}
