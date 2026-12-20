import CardMetadata from '../../../card-metadata/CardMetadata';

function formatRuntime(minutes) {
    if (!Number.isInteger(minutes) || minutes <= 0) return null;
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return [hours ? `${hours} sa` : '', remainder ? `${remainder} dk` : '']
        .filter(Boolean)
        .join(' ');
}

export default function MovieCardMetadata({movie, runtime}) {
    const year = movie.releaseDate?.slice(0, 4) || movie.year || '—';
    return <CardMetadata items={[year, formatRuntime(runtime)]} genres={movie.genres} />;
}
