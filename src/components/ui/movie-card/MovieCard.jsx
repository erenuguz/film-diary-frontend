import ContentCard from '@/components/ui/content-card/ContentCard';
import MovieCardMetadata from './components/MovieCardMetadata';

export default function MovieCard({movie, variant = 'vertical'}) {
    return (
        <ContentCard
            content={movie}
            href={`/movies/${movie.id}`}
            contentType="movie"
            variant={variant}
            metadata={<MovieCardMetadata movie={movie} />}
        />
    );
}
