import {useState} from 'react';
import DiscoverControls from './sections/controls/DiscoverControls';
import DiscoverHeading from './sections/heading/DiscoverHeading';
import DiscoverResults from './sections/results/DiscoverResults';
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
                    totalResults={contents.totalResults}
                    contentLabel={discoverData[params.category].contentLabel}
                    loading={contents.loading}
                    error={validationError || contents.error}
                />
                <DiscoverControls
                    filters={filters}
                    searching={searching}
                    view={view}
                    onViewChange={setView}
                />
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
