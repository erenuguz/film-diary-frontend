import Button from '@/components/ui/button/Button';
import CollectionMovieCard from './collection-movie-card/CollectionMovieCard';
import './MovieCollectionSection.css';

export default function MovieCollectionSection({collection, movieId, loading, failed, retry}) {
    const movies = collection?.movies?.filter(({id}) => id !== movieId) ?? [];

    if (!loading && !failed && movies.length === 0) return null;

    return (
        <section className="detail-collection-section" id="detail-collection" aria-labelledby="detail-collection-title">
            <header>
                <h2 id="detail-collection-title">Serinin diğer filmleri</h2>
            </header>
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
                            {movies.map((movie) => (
                                <li key={movie.id}>
                                    <CollectionMovieCard movie={movie} />
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </section>
    );
}
