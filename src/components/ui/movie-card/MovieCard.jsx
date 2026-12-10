import MovieCardInfo from './components/MovieCardInfo';
import MovieCardPoster from './components/MovieCardPoster';
import './MovieCard.css';

export default function MovieCard({movie}) {
    return (
        <article className="movie-card">
            <MovieCardPoster movie={movie} />
            <MovieCardInfo movie={movie} />
        </article>
    );
}
