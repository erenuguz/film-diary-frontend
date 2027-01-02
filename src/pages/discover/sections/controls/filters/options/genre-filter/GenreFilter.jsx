import GenreOptions from '@/components/ui/catalog-filters/genre-options/GenreOptions';
import {useDiscoverGenres} from '@/pages/discover/hooks/useDiscoverGenres';

export default function GenreFilter({category, selectedGenreIds, onGenreToggle}) {
    const {genres, loading, error} = useDiscoverGenres(category);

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
