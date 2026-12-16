import {Link} from 'react-router';
import Button from '@/components/ui/button/Button';
import {useMovieCollection} from '@/features/catalog/hooks/useMovieCollection';
import DetailSection from '@/pages/content/components/detail-section/DetailSection';
import PreviewImage from '@/pages/content/components/preview-image/PreviewImage';
import './MovieCollectionSection.css';

export default function MovieCollectionSection({collectionId, movieId}) {
    const {collection, loading, failed, retry} = useMovieCollection(collectionId);
    const movies = collection?.movies?.filter(({id}) => id !== movieId) ?? [];

    if (!loading && !failed && movies.length === 0) return null;

    return (
        <DetailSection id="detail-collection" title="Serinin diğer filmleri">
            <div className="detail-collection">
                {loading && <p className="detail-collection__label" role="status">Film serisi yükleniyor…</p>}
                {failed && (
                    <div className="detail-collection__retry">
                        <p className="detail-collection__label" role="status">Film serisi şu anda alınamadı.</p>
                        <Button onClick={retry} variant="secondary" size="small">Tekrar dene</Button>
                    </div>
                )}
                {movies.length > 0 && (
                    <>
                        {collection.title && <p className="detail-collection__label">{collection.title}</p>}
                        <ul className="detail-collection__movies">
                            {movies.map(({id, title, posterUrl, releaseDate}) => (
                                <li key={id}>
                                    <Link className="detail-collection__movie" to={`/movies/${id}`}>
                                        {posterUrl ? <PreviewImage src={posterUrl} /> : (
                                            <span className="detail-collection__placeholder" aria-hidden="true" />
                                        )}
                                        <strong>{title}</strong>
                                        {releaseDate && <span>{releaseDate.slice(0, 4)}</span>}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </DetailSection>
    );
}
