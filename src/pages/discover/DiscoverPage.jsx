import {useState} from 'react';
import ActiveFilters from './components/active-filters/ActiveFilters';
import DiscoverHeading from './components/heading/DiscoverHeading';
import DiscoverResults from './components/results/DiscoverResults';
import DiscoverSort from './components/results/components/DiscoverSort';
import DiscoverViewToggle from './components/results/components/DiscoverViewToggle';
import ResultsSummary from './components/results/components/ResultsSummary';
import DiscoverFilterBar from './components/filters/DiscoverFilterBar';
import discoverData from './data/discoverData';
import {useDiscoverContents} from './hooks/useDiscoverContents';
import {useDiscoverFilters} from './hooks/useDiscoverFilters';
import './DiscoverPage.css';

export default function DiscoverPage() {
    const filters = useDiscoverFilters();
    const {params} = filters;
    const [view, setView] = useState('grid');
    const searching = Boolean(params.query.trim());
    const validationError = searching ? null : filters.yearError || filters.ratingError;
    const contents = useDiscoverContents(params, {enabled: !validationError});

    return (
        <section className="discover" aria-label="Keşfet">
            <div className="discover__inner">
                <DiscoverHeading
                    query={params.query}
                    onQueryChange={filters.changeQuery}
                    category={params.category}
                    onCategoryChange={filters.changeCategory}
                >
                    <ResultsSummary
                        count={contents.totalResults}
                        contentLabel={discoverData[params.category].contentLabel}
                        loading={contents.loading}
                        error={validationError || contents.error}
                    />
                </DiscoverHeading>
                <div className="discover__toolbar">
                    <DiscoverFilterBar filters={filters} />
                    <div className="discover__view-controls">
                        <DiscoverSort value={params.sort} onChange={filters.changeSort} disabled={searching} />
                        <DiscoverViewToggle value={view} onChange={setView} />
                    </div>
                </div>
                {searching && (
                    <p className="discover__search-note">Arama sırasında filtreler duraklatıldı.</p>
                )}
                {filters.canClear && (
                    <ActiveFilters filters={filters.activeFilters} onClear={filters.clearFilters} />
                )}
                <DiscoverResults
                    filters={params}
                    contents={contents}
                    view={view}
                    validationError={validationError}
                    canClear={filters.canClear}
                    onClear={filters.clearFilters}
                    onPageChange={filters.changePage}
                />
            </div>
        </section>
    );
}
