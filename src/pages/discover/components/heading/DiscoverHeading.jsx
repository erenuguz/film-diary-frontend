import DiscoverSearch from './components/DiscoverSearch';
import ThemeSelect from '@/features/theme/components/ThemeSelect';
import './DiscoverHeading.css';

export default function DiscoverHeading({query, onQueryChange}) {
    return (
        <div className="discover-heading">
            <h1 id="discover-title" className="discover-heading__title">
                Keşfet
            </h1>
            <div className="discover-heading__tools">
                <DiscoverSearch value={query} onChange={onQueryChange} />
                <ThemeSelect />
            </div>
        </div>
    );
}
