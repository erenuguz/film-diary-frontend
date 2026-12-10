import MovieHorizontalPoster from './components/MovieHorizontalPoster';
import MovieHorizontalInfo from './components/MovieHorizontalInfo';
import './MovieHorizontalCard.css';

export default function MovieHorizontalCard({movie}) {
    return (
        <article className="movie-horizontal-card">
            <MovieHorizontalPoster movie={movie} />
            <MovieHorizontalInfo movie={movie} />
        </article>
    );
}
