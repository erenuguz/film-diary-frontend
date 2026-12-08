import {useId} from 'react';
import FilterGroup from './FilterGroup';
import './RatingFilter.css';

export default function RatingFilter({
    minRating,
    maxRating,
    onRatingChange,
    error,
}) {
    const errorId = useId();

    return (
        <FilterGroup title="TMDB puanı / 10">
            <div className="discover-rating__fields">
                <label className="discover-rating__field">
                    <span>En az</span>
                    <input
                        type="number"
                        name="min-rating"
                        min="0"
                        max="10"
                        step="0.1"
                        placeholder="0"
                        value={minRating}
                        onChange={(event) =>
                            onRatingChange('from', event.target.value)
                        }
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? errorId : undefined}
                    />
                </label>

                <label className="discover-rating__field">
                    <span>En çok</span>
                    <input
                        type="number"
                        name="max-rating"
                        min="0"
                        max="10"
                        step="0.1"
                        placeholder="10"
                        value={maxRating}
                        onChange={(event) =>
                            onRatingChange('to', event.target.value)
                        }
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? errorId : undefined}
                    />
                </label>
            </div>

            {error && (
                <p id={errorId} className="discover-rating__error" role="alert">
                    {error}
                </p>
            )}
        </FilterGroup>
    );
}
