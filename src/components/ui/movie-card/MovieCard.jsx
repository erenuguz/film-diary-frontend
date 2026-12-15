import CatalogCard from '@/features/catalog/components/CatalogCard';
import MovieCardMetadata from './components/movie-card-metadata/MovieCardMetadata';

export default function MovieCard({movie, variant = 'vertical'}) {
    return (
        <CatalogCard
            content={movie}
            href={`/movies/${movie.id}`}
            contentType="movie"
            variant={variant}
            metadata={<MovieCardMetadata movie={movie} />}
        />
    );
}
