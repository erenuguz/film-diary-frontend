import {useEffect, useId, useRef, useState} from 'react';
import Input from '@/components/ui/input/Input';
import {useCatalogSearch} from '@/features/catalog/hooks/useCatalogSearch';
import SearchResults from './components/search-results/SearchResults';
import './HeaderSearch.css';

export default function HeaderSearch({autoFocus = false, onSelect}) {
    const [query, setQuery] = useState('');
    const {movies, series, warnings, loading, error, retry} = useCatalogSearch(query);
    const [isOpen, setIsOpen] = useState(false);
    const searchRef = useRef(null);
    const inputRef = useRef(null);
    const resultsId = useId();
    const showResults = isOpen && Boolean(query.trim());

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
        <div
            ref={searchRef}
            className="header-search"
            role="search"
            onKeyDown={(event) => {
                if (event.key !== 'Escape' || !showResults || autoFocus) return;
                inputRef.current?.focus();
                setIsOpen(false);
            }}
        >
            <svg
                className="header-search__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                aria-hidden="true"
            >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
            </svg>
            <Input
                ref={inputRef}
                type="search"
                maxLength={150}
                aria-controls={showResults ? resultsId : undefined}
                name="search"
                autoFocus={autoFocus}
                placeholder="Film veya dizi ara..."
                aria-label="Film veya dizi ara"
                value={query}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
            />

            {showResults && (
                <SearchResults
                    id={resultsId}
                    movies={movies}
                    series={series}
                    loading={loading}
                    error={error}
                    warnings={warnings}
                    onRetry={retry}
                    onSelect={() => {
                        setIsOpen(false);
                        onSelect?.();
                    }}
                />
            )}
        </div>
    );
}
