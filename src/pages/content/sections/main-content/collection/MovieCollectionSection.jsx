import {useCallback, useState} from 'react';
import Button from '@/components/ui/button/Button';
import SmallCard from '@/components/ui/cards/small-card/SmallCard';
import {getMovieCollection} from '@/features/catalog/api/movieApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import './MovieCollectionSection.css';

export default function MovieCollectionSection({collectionId, movieId}) {
    const [attempt, setAttempt] = useState(0);
    const loadCollection = useCallback(
        (signal) => getMovieCollection(collectionId, signal),
        [collectionId],
    );
    const {ref, data: collection, loading, failed} = useVisibleCatalogResource(
        `collection:${collectionId}:${attempt}`,
        loadCollection,
    );
    const movies = collection?.movies.filter(({id}) => id !== movieId) ?? [];

    if (!loading && !failed && movies.length === 0) return null;

    return (
        <section
            ref={ref}
            className="detail-collection-section"
            id="detail-collection"
            aria-labelledby="detail-collection-title"
        >
            <header>
                <h2 id="detail-collection-title">Serinin diğer filmleri</h2>
            </header>

            <div className="detail-collection">
                {loading && <p className="detail-collection__label" role="status">Film serisi yükleniyor…</p>}
                {failed && (
                    <div className="detail-collection__retry">
                        <p className="detail-collection__label" role="alert">Film serisi şu anda alınamadı.</p>
                        <Button onClick={() => setAttempt((current) => current + 1)} variant="secondary" size="small">
                            Tekrar dene
                        </Button>
                    </div>
                )}
                {movies.length > 0 && (
                    <>
                        {collection.title && <p className="detail-collection__label">{collection.title}</p>}
                        <ul className="detail-collection__movies">
                            {movies.map(({id, title, posterUrl, releaseDate}) => (
                                <li key={id}>
                                    <SmallCard
                                        href={`/movies/${id}`}
                                        title={title}
                                        image={posterUrl}
                                        subtitle={releaseDate?.slice(0, 4)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </section>
    );
}
