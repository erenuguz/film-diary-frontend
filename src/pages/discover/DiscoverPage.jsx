import {useDocumentTitle} from '@/hooks/useDocumentTitle';
import {useAppearance} from '@/features/settings/appearance/AppearanceContext';
import {useContext, useEffect, useMemo, useState} from 'react';
import {useNavigationType} from 'react-router';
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
    const navigation = useNavigationType();
    const [target, setTarget] = useState(null);
    const excludedIds = useMemo(() => filters.hideWatched
        ? new Set(watched.items.filter(({mediaType}) => mediaType === params.category).map(({tmdbId}) => tmdbId))
        : undefined, [filters.hideWatched, watched.items, params.category]);
    const direction = navigation === 'PUSH' && target?.page === params.page ? target.direction : 1;
    const contents = useDiscoverContents(params, {enabled: !validationError, excludedIds, direction});
    const currentPage = contents.page ?? params.page;
    const {changePage} = filters;

    useEffect(() => {
        if (currentPage !== params.page) changePage(currentPage, true);
    }, [currentPage, params.page, changePage]);

    function paginate(page) {
        setTarget({page, direction: Math.sign(page - currentPage)});
        changePage(page);
        document.querySelector('.discover-results')?.scrollIntoView({block:'start'});
    }

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <DiscoverHeading
                    query={params.query}
                    onQueryChange={filters.changeQuery}
                    category={params.category}
                    onCategoryChange={filters.changeCategory}
                    totalResults={filters.hideWatched ? contents.items.length : contents.totalResults}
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
                    filters={{...params, page: currentPage}}
                    contents={contents}
                    hideWatched={filters.hideWatched}
                    view={view}
                    validationError={validationError}
                    canClear={filters.canClear}
                    onClear={filters.clearFilters}
                    onPageChange={paginate}
                />
            </div>
        </section>
    );
}
