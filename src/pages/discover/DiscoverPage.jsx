import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import {useState} from 'react';
import DiscoverComments from './sections/comments/DiscoverComments';
import DiscoverControls from './sections/controls/DiscoverControls';
import DiscoverHeading from './sections/heading/DiscoverHeading';
import DiscoverResults from './sections/results/DiscoverResults';
import {useDiscoverContents} from './hooks/useDiscoverContents';
import {useDiscoverFilters} from './hooks/useDiscoverFilters';
import './DiscoverPage.css';
import {useSearchParams} from 'react-router';

export default function DiscoverPage() {
    const [searchParams] = useSearchParams();
    const category =
        searchParams.get('category') === 'series' ? 'series' : 'movie';

    return <DiscoverPageContent key={category} initialCategory={category} />;
}

function DiscoverPageContent({initialCategory}) {
    const filters = useDiscoverFilters(initialCategory);
    const {params} = filters;
    const {settings} = useAppearance();
    const [viewOverride, setView] = useState(null);
    const view = viewOverride ?? settings.discoverView;
    const searching = Boolean(params.query.trim());
    const validationError = searching
        ? null
        : filters.yearError || filters.ratingError;
    const contents = useDiscoverContents(params, {enabled: !validationError});

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <DiscoverHeading
                    query={params.query}
                    onQueryChange={filters.changeQuery}
                    category={params.category}
                    onCategoryChange={filters.changeCategory}
                    totalResults={contents.totalResults}
                    contentLabel={
                        params.category === 'series' ? 'dizi' : 'film'
                    }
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
                <DiscoverComments />
            </div>
        </section>
    );
}
