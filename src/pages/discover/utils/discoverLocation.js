import catalogSortGroups from '../../../features/catalog/data/catalogSortGroups.js';
import {durationOptions, providerOptions} from '../data/discoverOptions.js';

const sorts = catalogSortGroups.flatMap(({options}) => options.map(({value}) => value));
const durations = durationOptions.map(({value}) => value);
const providers = new Set(providerOptions.map(({id}) => id));

function parseIds(value) {
    return [...new Set((value ?? '').split(',').map(Number)
        .filter((id) => Number.isInteger(id) && id > 0 && id <= 2_147_483_647))];
}

export function readDiscoverLocation(params) {
    const page = Number(params.get('page'));
    const sort = params.get('sort');
    const duration = params.get('duration');
    const language = params.get('originalLanguage') ?? '';
    return {
        category: params.get('category') === 'series' ? 'series' : 'movie',
        query: (params.get('q') ?? '').slice(0, 150),
        genreIds: parseIds(params.get('genreIds')),
        yearRange: {from: params.get('yearFrom') ?? '', to: params.get('yearTo') ?? ''},
        ratingRange: {from: params.get('minRating') ?? '', to: params.get('maxRating') ?? ''},
        duration: durations.includes(duration) ? duration : 'all',
        originalLanguage: /^[a-z]{2}$/.test(language) ? language : '',
        hideWatched: params.get('hideWatched') === '1',
        providerIds: parseIds(params.get('providerIds')).filter((id) => providers.has(id)),
        sort: sorts.includes(sort) ? sort : 'popular',
        page: Number.isInteger(page) && page > 0 && page <= 500 ? page : 1,
        view: ['grid', 'list'].includes(params.get('view')) ? params.get('view') : null,
    };
}

export function writeDiscoverLocation(state) {
    const fields = {
        category: state.category === 'series' ? 'series' : '',
        q: state.query,
        genreIds: state.genreIds.join(','),
        yearFrom: state.yearRange.from,
        yearTo: state.yearRange.to,
        minRating: state.ratingRange.from,
        maxRating: state.ratingRange.to,
        duration: state.duration === 'all' ? '' : state.duration,
        originalLanguage: state.originalLanguage,
        hideWatched: state.hideWatched ? '1' : '',
        providerIds: state.providerIds.join(','),
        sort: state.sort === 'popular' ? '' : state.sort,
        page: state.page === 1 ? '' : String(state.page),
        view: state.view,
    };

    return new URLSearchParams(Object.entries(fields).filter(([, value]) => value));
}
