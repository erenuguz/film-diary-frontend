import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import {getPopularMovies} from '@/features/catalog/api/movieApi';
import MovieVerticalCard from '@/components/ui/cards/movie-card/vertical/MovieVerticalCard';
import '../shared/FeaturedContent.css';

const VISIBLE_MOVIE_COUNT = 6;

export default function FeaturedMovies() {
    const [state, setState] = useState({
        movies: [],
        loading: true,
        error: null,
    });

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
    }, []);

    const {movies, loading, error} = state;

    return (
        <section
            className="featured-content"
            aria-labelledby="featured-movies-title"
        >
            <div className="featured-content__inner">
                <div className="featured-content__heading">
                    <h2
                        id="featured-movies-title"
                        className="featured-content__title"
                    >
                        Popüler Filmler
                    </h2>

                    <Link className="featured-content__link" to="/discover">
                        Tümünü Gör <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {loading && (
                    <p className="featured-content__status" role="status">
                        Filmler yükleniyor...
                    </p>
                )}

                {error && (
                    <p className="featured-content__status" role="alert">
                        {error}
                    </p>
                )}

                {!loading && !error && movies.length === 0 && (
                    <p className="featured-content__status">
                        Gösterilecek film bulunamadı.
                    </p>
                )}

                {movies.length > 0 && (
                    <ul className="featured-content__grid">
                        {movies.slice(0, VISIBLE_MOVIE_COUNT).map((movie) => (
                            <li key={movie.id}>
                                <MovieVerticalCard
                                    content={movie}
                                    href={`/movies/${movie.id}`}
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
