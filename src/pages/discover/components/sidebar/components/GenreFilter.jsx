import FilterGroup from './FilterGroup';
import {genreOptions} from '../../../data/discoverOptions';
import './GenreFilter.css';

export default function GenreFilter() {
    return (
        <FilterGroup title="Tür" disabled>
            <div className="discover-genre-options">
                {genreOptions.map((option) => (
                    <label
                        className="discover-filter-option"
                        key={option.value}
                    >
                        <input
                            type="checkbox"
                            name="genre"
                            value={option.value}
                        />
                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </FilterGroup>
    );
}
