import {useId} from 'react';
import FilterGroup from './FilterGroup';
import './YearFilter.css';

export default function YearFilter({yearFrom, yearTo, onYearChange, error}) {
    const errorId = useId();

    return (
        <FilterGroup title="Yapım yılı">
            <div className="discover-year__fields">
                <input
                    type="number"
                    name="year-from"
                    min="1"
                    max="9999"
                    step="1"
                    aria-label="Başlangıç yılı"
                    placeholder="Başlangıç"
                    value={yearFrom}
                    onChange={(event) =>
                        onYearChange('from', event.target.value)
                    }
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                />

                <input
                    type="number"
                    name="year-to"
                    min="1"
                    max="9999"
                    step="1"
                    aria-label="Bitiş yılı"
                    placeholder="Bitiş"
                    value={yearTo}
                    onChange={(event) => onYearChange('to', event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? errorId : undefined}
                />
            </div>

            {error && (
                <p id={errorId} className="discover-year__error" role="alert">
                    {error}
                </p>
            )}
        </FilterGroup>
    );
}
