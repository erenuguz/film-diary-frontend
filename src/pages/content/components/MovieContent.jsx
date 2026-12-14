import {useMovieDetails} from '@/features/catalog/hooks/useMovieDetails';
import ContentSummary from './content-summary/ContentSummary';
import ContentDetails from './content-details/ContentDetails';

export default function MovieContent({tmdbId}) {
    const {movie, loading, error} = useMovieDetails(tmdbId);

    if (loading || error) {
        return (
            <ContentSummary
                message={error ? `Film bilgileri getirilemedi. ${error}` : 'Film yükleniyor...'}
                failed={Boolean(error)}
            />
        );
    }

    const year = movie.releaseDate?.slice(0, 4);

    const metadata = [
        year,
        movie.runtime > 0 ? `${movie.runtime} dakika` : null,
    ].filter(Boolean);

    const content = {
        ...movie,
        metadata,
    };

    return (
        <>
            <ContentSummary content={content} contentType="movie" />
            <ContentDetails contentType="movie" rating={content.rating} voteCount={content.voteCount} />
        </>
    );
}
