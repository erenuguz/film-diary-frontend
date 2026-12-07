import MovieCardPoster from './components/MovieCardPoster';
import MovieCardInfo from './components/MovieCardInfo';
import './MovieCard.css';

export default function MovieCard({movie}) {
    return (
        <article className="movie-card">
            <MovieCardPoster movie={movie} />
            <MovieCardInfo movie={movie} />
        </article>
    );
}
