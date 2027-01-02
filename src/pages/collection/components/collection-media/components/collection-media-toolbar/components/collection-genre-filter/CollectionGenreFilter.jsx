import {useState} from 'react';
import FilterPopover from '@/components/ui/catalog-filters/filter-popover/FilterPopover';
import GenreOptions from '@/components/ui/catalog-filters/genre-options/GenreOptions';

export default function CollectionGenreFilter({genres, selectedGenres, onToggle, onOpenChange, loading}) {
    const [open, setOpen] = useState(false);

    function changeOpen(value) {
        setOpen(value);
        onOpenChange(value);
    }

    return (
        <FilterPopover
            label="Tür"
            size="wide"
            open={open}
            onToggle={() => changeOpen(!open)}
            onClose={() => changeOpen(false)}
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
