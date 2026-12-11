import MovieCard from '@/components/ui/movie-card/MovieCard';
import './MovieGrid.css';

export default function MovieGrid({movies, view = 'grid'}) {
    return (
        <div className={`discover-movie-grid${view === 'list' ? ' discover-movie-grid--list' : ''}`}>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} variant={view === 'list' ? 'horizontal' : 'vertical'} />
            ))}
        </div>
    );
}
