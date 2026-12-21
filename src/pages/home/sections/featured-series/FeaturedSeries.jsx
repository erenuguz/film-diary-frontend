import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import VerticalCard from '@/components/ui/cards/vertical-card/VerticalCard';
import {getDiscoverResults} from '@/features/catalog/api/catalogApi';
import '../featured-movies/FeaturedMovies.css';

const VISIBLE_SERIES_COUNT = 6;

export default function FeaturedSeries() {
    const [state, setState] = useState({
        items: [],
        loading: true,
        error: false,
    });

    useEffect(() => {
        const controller = new AbortController();

        async function loadSeries() {
            try {
                const {items} = await getDiscoverResults({
                    category: 'series',
                    sort: 'popular',
                    page: 1,
                    signal: controller.signal,
                });

                if (!controller.signal.aborted) {
                    setState({items, loading: false, error: false});
                }
            } catch {
                if (!controller.signal.aborted) {
                    setState({items: [], loading: false, error: true});
                }
            }
        }

        loadSeries();
        return () => controller.abort();
    }, []);

    const {items, loading, error} = state;

    return (
        <section
            className="featured-movies"
            aria-labelledby="featured-series-title"
        >
            <div className="featured-movies__inner">
                <div className="featured-movies__heading">
                    <h2
                        id="featured-series-title"
                        className="featured-movies__title"
                    >
                        Popüler Diziler
                    </h2>
                    <Link
                        className="featured-movies__link"
                        to="/discover?category=series"
                    >
                        Tümünü Gör <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {loading && (
                    <p className="featured-movies__status" role="status">
                        Diziler yükleniyor...
                    </p>
                )}

                {error && (
                    <p className="featured-movies__status" role="alert">
                        Popüler diziler şu anda alınamıyor.
                    </p>
                )}

                {!loading && !error && items.length === 0 && (
                    <p className="featured-movies__status">
                        Gösterilecek dizi bulunamadı.
                    </p>
                )}

                {items.length > 0 && (
                    <ul className="featured-movies__grid">
                        {items.slice(0, VISIBLE_SERIES_COUNT).map((series) => (
                            <li key={series.id}>
                                <VerticalCard
                                    content={series}
                                    contentType="series"
                                    href={`/series/${series.id}`}
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
