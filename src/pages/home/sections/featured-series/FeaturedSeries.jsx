import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import SeriesVerticalCard from '@/components/ui/cards/series-card/vertical/SeriesVerticalCard';
import {getDiscoverResults} from '@/features/catalog/api/discoverApi';
import '../shared/FeaturedContent.css';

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
            className="featured-content"
            aria-labelledby="featured-series-title"
        >
            <div className="featured-content__inner">
                <div className="featured-content__heading">
                    <h2
                        id="featured-series-title"
                        className="featured-content__title"
                    >
                        Popüler Diziler
                    </h2>
                    <Link
                        className="featured-content__link"
                        to="/discover?category=series"
                    >
                        Tümünü Gör <span aria-hidden="true">→</span>
                    </Link>
                </div>

                {loading && (
                    <p className="featured-content__status" role="status">
                        Diziler yükleniyor...
                    </p>
                )}

                {error && (
                    <p className="featured-content__status" role="alert">
                        Popüler diziler şu anda alınamıyor.
                    </p>
                )}

                {!loading && !error && items.length === 0 && (
                    <p className="featured-content__status">
                        Gösterilecek dizi bulunamadı.
                    </p>
                )}

                {items.length > 0 && (
                    <ul className="featured-content__grid">
                        {items.slice(0, VISIBLE_SERIES_COUNT).map((series) => (
                            <li key={series.id}>
                                <SeriesVerticalCard
                                    content={series}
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
