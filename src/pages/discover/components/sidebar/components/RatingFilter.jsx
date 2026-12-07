import FilterGroup from './FilterGroup';
import {ratingOptions} from '../../../data/discoverOptions';
import './RatingFilter.css';

export default function RatingFilter() {
    return (
        <FilterGroup title="En düşük puan / 10" disabled>
            <div className="discover-rating-options">
                {ratingOptions.map((option) => (
                    <label
                        className="discover-rating-option"
                        key={option.value}
                    >
                        <input
                            type="radio"
                            name="minimum-rating"
                            value={option.value}
                            defaultChecked={option.value === 'all'}
                        />
                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </FilterGroup>
    );
}
