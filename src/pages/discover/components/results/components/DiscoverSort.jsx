import {useId} from 'react';
import {sortOptions} from '../../../data/discoverOptions';
import './DiscoverSort.css';

export default function DiscoverSort({value, onChange, disabled = false}) {
    const id = useId();

    return (
        <div className="discover-sort">
            <label htmlFor={id}>Sırala</label>

            <select
                id={id}
                value={disabled ? 'relevance' : value}
                onChange={(event) => onChange(event.target.value)}
                disabled={disabled}
                aria-label={
                    disabled
                        ? 'Arama sonuçları eşleşmeye göre sıralanır'
                        : 'İçerikleri sırala'
                }
            >
                {disabled ? (
                    <option value="relevance">Arama eşleşmesi</option>
                ) : (
                    sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))
                )}
            </select>
        </div>
    );
}
