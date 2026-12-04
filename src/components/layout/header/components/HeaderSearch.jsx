import {useEffect, useRef, useState} from 'react';
import Input from '@/components/ui/input/Input';
import SearchResults from './search-results/SearchResults';
import './HeaderSearch.css';
import {useMovieSearch} from '@/features/catalog/hooks/useMovieSearch';

export default function HeaderSearch({autoFocus = false}) {
    const [query, setQuery] = useState('');
    const {movies, loading, error} = useMovieSearch(query);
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
                    loading={loading}
                    error={error}
                />
            )}
        </div>
    );
}
