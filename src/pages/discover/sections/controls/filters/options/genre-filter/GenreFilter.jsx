import FilterGroup from '../../../shared/filter-group/FilterGroup';
import {useDiscoverGenres} from '@/pages/discover/hooks/useDiscoverGenres';
import './GenreFilter.css';

export default function GenreFilter({
    category,
    selectedGenreIds,
    onGenreToggle,
}) {
    const {genres, loading, error} = useDiscoverGenres(category);

    return (
        <FilterGroup title="Tür" disabled={loading || Boolean(error)}>
            {loading && <p role="status">Türler yükleniyor...</p>}

            {error && (
                <p role="alert">Türler getirilemedi. Lütfen tekrar dene.</p>
            )}

            {!loading && !error && (
                <div className="discover-genre-options">
                    {genres.map((genre) => (
                        <label className="discover-genre-option" key={genre.id}>
                            <input
                                className="discover-genre-option__input"
                                type="checkbox"
                                name="genre"
                                value={genre.id}
                                checked={selectedGenreIds.includes(genre.id)}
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
            )}
        </FilterGroup>
    );
}
