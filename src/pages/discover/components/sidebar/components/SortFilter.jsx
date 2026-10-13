import Select from '@/components/ui/select/Select';
import {sortOptions} from '../../../data/discoverOptions';

export default function SortFilter() {
    return (
        <Select
            label="Sıralama"
            name="discover-sort"
            options={sortOptions}
            defaultValue="recent"
        />
    );
}
