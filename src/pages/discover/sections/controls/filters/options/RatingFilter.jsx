import RangeFilter from '../shared/range-filter/RangeFilter';

export default function RatingFilter({minRating, maxRating, onRatingChange}) {
    return <RangeFilter title="Puan" min={0} max={10} step={0.1} from={minRating} to={maxRating} onChange={onRatingChange} format={(value) => value.toFixed(1)} />;
}
