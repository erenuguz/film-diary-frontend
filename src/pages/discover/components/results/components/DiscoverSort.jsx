import {useId} from 'react';
import {sortOptions} from '../../../data/discoverOptions';
import './DiscoverSort.css';

export default function DiscoverSort() {
    const id = useId();
    return (
        <div className="discover-sort">
            <label htmlFor={id}>Sırala</label>
            <select
                id={id}
                defaultValue="popular"
                disabled
                aria-label="Sıralama, yakında"
            >
                {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
