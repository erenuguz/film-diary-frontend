import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import {getPopularMovies} from '@/features/catalog/api/catalogApi';
import VerticalCard from '@/components/ui/cards/vertical-card/VerticalCard';
import './FeaturedMovies.css';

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
            className="featured-movies"
            aria-labelledby="featured-movies-title"
        >
            <div className="featured-movies__inner">
                <div className="featured-movies__heading">
                    <h2
                        id="featured-movies-title"
                        className="featured-movies__title"
                    >
                        Popüler Filmler
                    </h2>

                    <Link className="featured-movies__link" to="/discover">
                        Tümünü Gör <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {loading && (
                    <p className="featured-movies__status" role="status">
                        Filmler yükleniyor...
                    </p>
                )}

                {error && (
                    <p className="featured-movies__status" role="alert">
                        {error}
                    </p>
                )}

                {!loading && !error && movies.length === 0 && (
                    <p className="featured-movies__status">
                        Gösterilecek film bulunamadı.
                    </p>
                )}

                {movies.length > 0 && (
                    <ul className="featured-movies__grid">
                        {movies.slice(0, VISIBLE_MOVIE_COUNT).map((movie) => (
                            <li key={movie.id}>
                                <VerticalCard
                                    content={movie}
                                    contentType="movie"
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
