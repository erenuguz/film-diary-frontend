import MovieCard from '@/features/catalog/components/movie-card/MovieCard';
import '../DiscoverContentGrid.css';

export default function MovieGrid({movies, view = 'grid'}) {
    return (
        <div className={`discover-content-grid discover-movie-grid${view === 'list' ? ' discover-content-grid--list discover-movie-grid--list' : ''}`}>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} variant={view === 'list' ? 'horizontal' : 'vertical'} />
            ))}
        </div>
    );
}
