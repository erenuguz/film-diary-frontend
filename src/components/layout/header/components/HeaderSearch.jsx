import {useEffect, useRef, useState} from 'react';
import Input from '@/components/ui/input/Input';
import SearchResults from './search-results/SearchResults';
import './HeaderSearch.css';
import {useCatalogSearch} from '@/features/catalog/hooks/useCatalogSearch';

export default function HeaderSearch({autoFocus = false}) {
    const [query, setQuery] = useState('');
    const {movies, series, loading, error} = useCatalogSearch(query);
    const [isOpen, setIsOpen] = useState(false);
    const searchRef = useRef(null);

    useEffect(() => {
        function handleOutsideClick(event) {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener('pointerdown', handleOutsideClick);

        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
        };
    }, []);

    return (
        <div ref={searchRef} className="header-search" role="search">
            <Input
                type="search"
                name="search"
                autoFocus={autoFocus}
                placeholder="Film ara..."
                aria-label="Film ara"
                value={query}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
            />

            {isOpen && query.trim() && (
                <SearchResults
                    movies={movies}
                    series={series}
                    loading={loading}
                    error={error}
                    onSelect={() => setIsOpen(false)}
                />
            )}
        </div>
    );
}
