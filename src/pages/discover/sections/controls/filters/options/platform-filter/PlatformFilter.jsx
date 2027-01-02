import FilterGroup from '@/components/ui/catalog-filters/filter-group/FilterGroup';
import {providerOptions} from '@/pages/discover/data/discoverOptions';
import './PlatformFilter.css';

export default function PlatformFilter({selectedIds, onToggle}) {
    return (
        <FilterGroup title="Platform" caption="Türkiye">
            <div className="discover-platforms">
                {providerOptions.map((provider) => (
                    <button
                        key={provider.id}
                        type="button"
                        aria-pressed={selectedIds.includes(provider.id)}
                        onClick={() => onToggle(provider.id)}
                    >
                        <span className={`discover-platforms__brand discover-platforms__brand--${provider.brand}`} aria-hidden="true" />
                        <span>{provider.name}</span>
                    </button>
                ))}
            </div>
        </FilterGroup>
    );
}
