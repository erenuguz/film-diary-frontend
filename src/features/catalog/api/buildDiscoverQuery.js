export function buildDiscoverQuery({
    page = 1,
    genreIds = [],
    yearFrom = '',
    yearTo = '',
    sort = 'popular',
    minRating = '',
    maxRating = '',
    duration = 'all',
    originalLanguage = '',
    providerIds = [],
} = {}) {
    const params = new URLSearchParams({page: String(page), sort});

    if (genreIds.length > 0) params.set('genreIds', genreIds.join(','));
    if (yearFrom !== '') params.set('yearFrom', String(yearFrom));
    if (yearTo !== '') params.set('yearTo', String(yearTo));
    if (minRating !== '') params.set('minRating', String(Number(minRating)));
    if (maxRating !== '') params.set('maxRating', String(Number(maxRating)));

    if (duration !== 'all') params.set('duration', duration);
    if (originalLanguage) params.set('originalLanguage', originalLanguage);
    if (providerIds.length) params.set('providerIds', providerIds.join(','));

    return params.toString();
}
