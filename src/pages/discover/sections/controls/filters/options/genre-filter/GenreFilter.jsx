import GenreOptions from '@/components/ui/catalog-filters/genre-options/GenreOptions';

export default function GenreFilter({options, selectedGenreIds, onGenreToggle}) {
    const {genres, loading, error} = options;

    return (
        <GenreOptions
            genres={genres}
            loading={loading}
            error={error}
            selectedGenreIds={selectedGenreIds}
            onGenreToggle={onGenreToggle}
        />
    );
}
