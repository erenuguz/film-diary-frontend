import CheckboxGroup from '@/components/ui/checkbox-group/CheckboxGroup';
import {countryOptions} from '../../../data/discoverOptions';

export default function CountryFilter() {
    return <CheckboxGroup label="Ülke" options={countryOptions} />;
}
