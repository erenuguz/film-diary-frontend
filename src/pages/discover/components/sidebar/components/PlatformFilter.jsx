import FilterGroup from './FilterGroup';
import {providerOptions} from '../../../data/discoverOptions';
import './PlatformFilter.css';

export default function PlatformFilter({selectedIds, onToggle}) {
    return (
        <FilterGroup title="Platform · Türkiye">
            <div className="discover-platforms">
                {providerOptions.map((provider) => (
                    <button key={provider.id} type="button" aria-pressed={selectedIds.includes(provider.id)} onClick={() => onToggle(provider.id)}>
                        <span className={`discover-platforms__brand discover-platforms__brand--${provider.brand}`} aria-hidden="true">{provider.mark}</span>
                        <span>{provider.name}</span>
                        {selectedIds.includes(provider.id) && <span className="discover-platforms__check" aria-hidden="true">✓</span>}
                    </button>
                ))}
            </div>
        </FilterGroup>
    );
}
