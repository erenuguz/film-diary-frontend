export function buildDiscoverQuery({
    page = 1,
    genreIds = [],
    yearFrom = '',
    yearTo = '',
    sort = 'popular',
    minRating = '',
    maxRating = '',
} = {}) {
    const params = new URLSearchParams({page: String(page), sort});

    if (genreIds.length > 0) params.set('genreIds', genreIds.join(','));
    if (yearFrom !== '') params.set('yearFrom', String(yearFrom));
    if (yearTo !== '') params.set('yearTo', String(yearTo));
    if (minRating !== '') params.set('minRating', String(Number(minRating)));
    if (maxRating !== '') params.set('maxRating', String(Number(maxRating)));

    return params.toString();
}
