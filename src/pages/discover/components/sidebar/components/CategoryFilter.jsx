import RadioGroup from '@/components/ui/radio-group/RadioGroup';
import {categoryOptions} from '../../../data/discoverOptions';

export default function CategoryFilter({value, onChange}) {
    return (
        <RadioGroup
            label="Kategori"
            options={categoryOptions}
            value={value}
            onChange={onChange}
        />
    );
}
