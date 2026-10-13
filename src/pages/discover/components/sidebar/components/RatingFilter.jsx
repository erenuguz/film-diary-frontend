import Select from '@/components/ui/select/Select';
import {ratingOptions} from '../../../data/discoverOptions';

export default function RatingFilter() {
    return (
        <Select
            label="Minimum Puan"
            name="discover-rating"
            options={ratingOptions}
            defaultValue="all"
        />
    );
}
