import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import {useContext} from 'react';
import {WatchedContext} from '@/features/watched/WatchedContext';
import DiscoverControls from './sections/controls/DiscoverControls';
import DiscoverHeading from './sections/heading/DiscoverHeading';
import DiscoverResults from './sections/results/DiscoverResults';
import {useDiscoverContents} from './hooks/useDiscoverContents';
import {useDiscoverFilters} from './hooks/useDiscoverFilters';
import './DiscoverPage.css';

export default function DiscoverPage() {
    useDocumentTitle('Keşfet');
    const watched = useContext(WatchedContext);
    const filters = useDiscoverFilters(watched.status === 'ready');
    const {params} = filters;
    const {settings} = useAppearance();
    const view = filters.view ?? settings.discoverView;
    const searching = Boolean(params.query.trim());
    const validationError = searching
        ? null
        : filters.yearError || filters.ratingError;
    const contents = useDiscoverContents(params, {enabled: !validationError});
    const visibleItems = filters.hideWatched
        ? contents.items.filter(({id}) => !watched.hasItem(params.category, id))
        : contents.items;

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <DiscoverHeading
                    query={params.query}
                    onQueryChange={filters.changeQuery}
                    category={params.category}
                    onCategoryChange={filters.changeCategory}
                    totalResults={filters.hideWatched ? visibleItems.length : contents.totalResults}
                    countOnPage={filters.hideWatched}
                    contentLabel={
                        params.category === 'series' ? 'dizi' : 'film'
                    }
                    loading={contents.loading}
                    error={validationError || contents.error}
                />
                <DiscoverControls
                    filters={filters}
                    searching={searching}
                    watchedStatus={watched.status}
                    view={view}
                    onViewChange={filters.changeView}
                />
                <DiscoverResults
                    filters={params}
                    contents={{...contents, items: visibleItems}}
                    hideWatched={filters.hideWatched}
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
