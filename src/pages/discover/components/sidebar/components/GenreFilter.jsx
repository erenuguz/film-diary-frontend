import CheckboxGroup from '@/components/ui/checkbox-group/CheckboxGroup';
import {genreOptions} from '../../../data/discoverOptions';

export default function GenreFilter() {
    return <CheckboxGroup label="Tür" options={genreOptions} />;
}
