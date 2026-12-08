import {getJson} from '@/api/httpClient';

export function getMovieDetails(tmdbId) {
    return getJson(`/api/catalog/tmdb/movies/${tmdbId}`);
}

export function getPopularMovies(page = 1) {
    return getJson(`/api/catalog/tmdb/movies/popular?page=${page}`);
}
export function searchMovies(query, page = 1) {
    const params = new URLSearchParams({
        query,
        page: String(page),
    });

    return getJson(`/api/catalog/tmdb/movies/search?${params}`);
}
export function getSeriesDetails(tmdbId) {
    return getJson(`/api/catalog/tmdb/series/${tmdbId}`);
}
export function searchSeries(query, page = 1) {
    const params = new URLSearchParams({
        query,
        page: String(page),
    });

    return getJson(`/api/catalog/tmdb/series/search?${params}`);
}
export function getPopularSeries(page = 1) {
    return getJson(`/api/catalog/tmdb/series/popular?page=${page}`);
}
export function getMovieGenres() {
    return getJson('/api/catalog/tmdb/movies/genres');
}

export function getSeriesGenres() {
    return getJson('/api/catalog/tmdb/series/genres');
}
export function discoverMovies(
    page = 1,
    genreIds = [],
    yearFrom = '',
    yearTo = '',
    sort = 'popular',
    minRating = '',
    maxRating = ''
) {
    const params = new URLSearchParams({
        page: String(page),
        sort,
    });

    if (genreIds.length > 0) {
        params.set('genreIds', genreIds.join(','));
    }

    if (yearFrom !== '') {
        params.set('yearFrom', String(yearFrom));
    }

    if (yearTo !== '') {
        params.set('yearTo', String(yearTo));
    }

    if (minRating !== '') {
        params.set('minRating', String(Number(minRating)));
    }

    if (maxRating !== '') {
        params.set('maxRating', String(Number(maxRating)));
    }

    return getJson(`/api/catalog/tmdb/movies/discover?${params}`);
}

export function discoverSeries(
    page = 1,
    genreIds = [],
    yearFrom = '',
    yearTo = '',
    sort = 'popular',
    minRating = '',
    maxRating = ''
) {
    const params = new URLSearchParams({
        page: String(page),
        sort,
    });

    if (genreIds.length > 0) {
        params.set('genreIds', genreIds.join(','));
    }

    if (yearFrom !== '') {
        params.set('yearFrom', String(yearFrom));
    }

    if (yearTo !== '') {
        params.set('yearTo', String(yearTo));
    }

    if (minRating !== '') {
        params.set('minRating', String(Number(minRating)));
    }

    if (maxRating !== '') {
        params.set('maxRating', String(Number(maxRating)));
    }

    return getJson(`/api/catalog/tmdb/series/discover?${params}`);
}
