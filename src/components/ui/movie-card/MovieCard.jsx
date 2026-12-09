import MovieCardInfo from './components/MovieCardInfo';
import MovieCardPoster from './components/MovieCardPoster';
import './MovieCard.css';

export default function MovieCard({movie, variant = 'default'}) {
    return (
        <article className={`movie-card movie-card--${variant}`}>
            <MovieCardPoster movie={movie} variant={variant} />
            <MovieCardInfo movie={movie} variant={variant} />
        </article>
    );
}
