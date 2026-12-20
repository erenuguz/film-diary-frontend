import CatalogCard from '../CatalogCard';
import MovieCardMetadata from './components/movie-card-metadata/MovieCardMetadata';

export default function MovieCard({movie, variant = 'vertical'}) {
    return (
        <CatalogCard
            content={movie}
            href={`/movies/${movie.id}`}
            contentType="movie"
            variant={variant}
            renderMetadata={(credits) => (
                <MovieCardMetadata movie={movie} runtime={movie.runtime || credits?.runtime} />
            )}
        />
    );
}
