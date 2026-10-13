import MovieCard from '@/components/ui/movie-card/MovieCard';
import './MovieGrid.css';

export default function MovieGrid({movies}) {
    return (
        <div className="discover-movie-grid">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}
