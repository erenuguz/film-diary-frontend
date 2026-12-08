import {useState} from 'react';
import FilterGroup from './FilterGroup';
import {useDiscoverGenres} from '../../../hooks/useDiscoverGenres';
import './GenreFilter.css';

const INITIAL_VISIBLE_COUNT = 6;

export default function GenreFilter({
    category,
    selectedGenreIds,
    onGenreToggle,
}) {
    const [expanded, setExpanded] = useState(false);
    const {genres, loading, error} = useDiscoverGenres(category);

    const visibleGenres = expanded
        ? genres
        : genres.slice(0, INITIAL_VISIBLE_COUNT);

    const hiddenCount = Math.max(genres.length - INITIAL_VISIBLE_COUNT, 0);

    return (
        <FilterGroup title="Tür" disabled={loading || Boolean(error)}>
            {loading && <p role="status">Türler yükleniyor...</p>}

            {error && (
                <p role="alert">Türler getirilemedi. Lütfen tekrar dene.</p>
            )}

            {!loading && !error && (
                <>
                    <div
                        id={`discover-genres-${category}`}
                        className="discover-genre-options"
                    >
                        {visibleGenres.map((genre) => (
                            <label
                                className="discover-filter-option"
                                key={genre.id}
                            >
                                <input
                                    type="checkbox"
                                    name="genre"
                                    value={genre.id}
                                    checked={selectedGenreIds.includes(
                                        genre.id
                                    )}
                                    onChange={() => onGenreToggle(genre)}
                                />
                                <span>{genre.name}</span>
                            </label>
                        ))}
                    </div>

                    {hiddenCount > 0 && (
                        <button
                            type="button"
                            className="discover-genres-toggle"
                            aria-expanded={expanded}
                            aria-controls={`discover-genres-${category}`}
                            onClick={() => setExpanded((current) => !current)}
                        >
                            {expanded
                                ? 'Daha az göster'
                                : `Daha fazla göster (${hiddenCount})`}
                        </button>
                    )}
                </>
            )}
        </FilterGroup>
    );
}
