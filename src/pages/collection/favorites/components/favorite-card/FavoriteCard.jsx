import {useCallback, useState} from 'react';
import Button from '@/components/ui/button/Button';
import MovieVerticalCard from '@/components/ui/cards/movie-card/vertical/MovieVerticalCard';
import SeriesVerticalCard from '@/components/ui/cards/series-card/vertical/SeriesVerticalCard';
import {getMovieDetails} from '@/features/catalog/api/movieApi';
import {getSeriesDetails} from '@/features/catalog/api/seriesApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import './FavoriteCard.css';

export default function FavoriteCard({mediaType, tmdbId}) {
    const [attempt, setAttempt] = useState(0);
    const isSeries = mediaType === 'series';
    const loadDetails = useCallback(
        (signal) => (isSeries ? getSeriesDetails : getMovieDetails)(tmdbId, signal),
        [isSeries, tmdbId],
    );
    const {ref, data, failed} = useVisibleCatalogResource(
        [mediaType, tmdbId, attempt].join(':'),
        loadDetails,
    );
    const Card = isSeries ? SeriesVerticalCard : MovieVerticalCard;
    const href = (isSeries ? '/series/' : '/movies/') + tmdbId;

    return (
        <li ref={ref} className="favorite-card">
            {data ? (
                <Card content={data} href={href} />
            ) : (
                <div className="favorite-card__status">
                    <p>{failed ? 'İçerik bilgileri alınamadı.' : 'İçerik yükleniyor…'}</p>
                    {failed && (
                        <Button
                            onClick={() => setAttempt((value) => value + 1)}
                            variant="secondary"
                            size="small"
                        >
                            Tekrar Dene
                        </Button>
                    )}
                </div>
            )}
        </li>
    );
}
