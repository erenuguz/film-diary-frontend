import MovieCard from '@/components/ui/movie-card/MovieCard';
import MovieHorizontalCard from '@/components/ui/movie-horizontal-card/MovieHorizontalCard';
import './MovieGrid.css';

export default function MovieGrid({movies, view = 'grid'}) {
    const Card = view === 'list' ? MovieHorizontalCard : MovieCard;

    return (
        <div className={`discover-movie-grid${view === 'list' ? ' discover-movie-grid--list' : ''}`}>
            {movies.map((movie) => (
                <Card key={movie.id} movie={movie} />
            ))}
        </div>
    );
}
