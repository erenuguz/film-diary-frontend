import {useEffect, useState} from 'react';
import SeriesVerticalCard from '@/components/ui/cards/series-card/vertical/SeriesVerticalCard';
import {getPopularSeries} from '@/features/catalog/api/seriesApi';
import FeaturedContent from '../FeaturedContent';

const VISIBLE_SERIES_COUNT = 6;

export default function FeaturedSeries() {
    const [state, setState] = useState({
        items: [],
        loading: true,
        error: null,
    });

    useEffect(() => {
        const controller = new AbortController();

        async function loadSeries() {
            try {
                const items = await getPopularSeries(controller.signal);

                if (!controller.signal.aborted) {
                    setState({items, loading: false, error: null});
                }
            } catch {
                if (!controller.signal.aborted) {
                    setState({items: [], loading: false, error: 'Popüler diziler şu anda alınamıyor.'});
                }
            }
        }

        loadSeries();
        return () => controller.abort();
    }, []);

    const {items, loading, error} = state;

    return (
        <FeaturedContent
            titleId="featured-series-title"
            title="Popüler Diziler"
            discoverHref="/discover?category=series"
            items={items.slice(0, VISIBLE_SERIES_COUNT)}
            loading={loading}
            error={error}
            loadingMessage="Diziler yükleniyor..."
            emptyMessage="Gösterilecek dizi bulunamadı."
            renderCard={(series) => (
                <SeriesVerticalCard content={series} href={`/series/${series.id}`} />
            )}
        />
    );
}
