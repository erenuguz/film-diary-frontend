import CatalogCard from '@/features/catalog/CatalogCard';
import '../DiscoverContentGrid.css';

export default function MovieGrid({movies, view = 'grid'}) {
    return (
        <div className={`discover-content-grid discover-movie-grid${view === 'list' ? ' discover-content-grid--list discover-movie-grid--list' : ''}`}>
            {movies.map((movie) => (
                <CatalogCard key={movie.id} content={movie} contentType="movie" variant={view === 'list' ? 'horizontal' : 'vertical'} />
            ))}
        </div>
    );
}
