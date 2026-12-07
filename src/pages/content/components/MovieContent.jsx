import {useMovieDetails} from '@/features/catalog/hooks/useMovieDetails';
import ContentSummary from './content-summary/ContentSummary';

export default function MovieContent({tmdbId}) {
    const {movie, loading, error} = useMovieDetails(tmdbId);

    if (loading) {
        return (
            <p id="content-title" role="status">
                Film yükleniyor...
            </p>
        );
    }

    if (error) {
        return (
            <p id="content-title" role="alert">
                Film bilgileri getirilemedi. {error}
            </p>
        );
    }

    const year = movie.releaseDate?.slice(0, 4);

    const metadata = [
        year,
        movie.runtime > 0 ? `${movie.runtime} dakika` : null,
        ...movie.genres,
    ].filter(Boolean);

    const content = {
        ...movie,
        typeLabel: 'Film',
        metadata,
    };

    return <ContentSummary content={content} />;
}
