import {useId, useState} from 'react';
import FilterGroup from './FilterGroup';
import {useDiscoverGenres} from '../../../hooks/useDiscoverGenres';
import './GenreFilter.css';
import FilterExpandButton from './FilterExpandButton';

const INITIAL_VISIBLE_COUNT = 6;

export default function GenreFilter({
    category,
    selectedGenreIds,
    onGenreToggle,
}) {
    const [expanded, setExpanded] = useState(false);
    const listId = useId();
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
                    <div id={listId} className="discover-genre-options">
                        {visibleGenres.map((genre) => (
                            <label
                                className="discover-genre-option"
                                key={genre.id}
                            >
                                <input
                                    className="discover-genre-option__input"
                                    type="checkbox"
                                    name="genre"
                                    value={genre.id}
                                    checked={selectedGenreIds.includes(
                                        genre.id
                                    )}
                                    onChange={() => onGenreToggle(genre)}
                                />

                                <span
                                    className="discover-genre-option__box"
                                    aria-hidden="true"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <path d="m5 12 4 4L19 6" />
                                    </svg>
                                </span>

                                <span className="discover-genre-option__name">
                                    {genre.name}
                                </span>
                            </label>
                        ))}
                    </div>

                    {hiddenCount > 0 && (
                        <FilterExpandButton
                            expanded={expanded}
                            controls={listId}
                            onToggle={() => setExpanded((current) => !current)}
                            moreLabel={`Daha fazla göster (${hiddenCount})`}
                        />
                    )}
                </>
            )}
        </FilterGroup>
    );
}
