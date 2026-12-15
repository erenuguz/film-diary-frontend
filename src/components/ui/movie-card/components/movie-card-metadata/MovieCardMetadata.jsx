import CardMetadata from '@/components/ui/content-card/components/card-metadata/CardMetadata';

export default function MovieCardMetadata({movie}) {
    const year = movie.releaseDate?.slice(0, 4) || movie.year || '—';
    return <CardMetadata items={[year, ...(movie.genres || []).slice(0, 2)]} />;
}
