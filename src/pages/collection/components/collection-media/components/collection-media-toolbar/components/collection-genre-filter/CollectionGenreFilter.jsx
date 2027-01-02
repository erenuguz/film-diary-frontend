import {useState} from 'react';
import FilterPopover from '@/components/ui/catalog-filters/filter-popover/FilterPopover';
import GenreOptions from '@/components/ui/catalog-filters/genre-options/GenreOptions';

export default function CollectionGenreFilter({genres, selectedGenres, onToggle, loading}) {
    const [open, setOpen] = useState(false);

    return (
        <FilterPopover
            label="Tür"
            size="wide"
            open={open}
            onToggle={() => setOpen((value) => !value)}
            onClose={() => setOpen(false)}
        >
            <GenreOptions
                genres={genres}
                loading={loading}
                selectedGenreIds={selectedGenres}
                onGenreToggle={({id}) => onToggle(id)}
            />
        </FilterPopover>
    );
}
