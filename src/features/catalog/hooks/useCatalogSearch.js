import {useEffect, useMemo, useState} from 'react';
import {searchMovies, searchSeries} from '../api/catalogApi';
import {toMovie} from '../mappers/movieMapper';
import {toSeries} from '../mappers/seriesMapper';

export function useCatalogSearch(query) {
    const [attempt, setAttempt] = useState(0);
    const searchTerm = query.trim();
    const request = useMemo(() => ({query: searchTerm, attempt}), [searchTerm, attempt]);
    const [state, setState] = useState({
        request: null,
        movies: null,
        series: null,
    });

    useEffect(() => {
        if (!request.query) return;

        const controller = new AbortController();
        const timer = setTimeout(() => {
            const options = {signal: controller.signal};

            function settle(category, result) {
                if (controller.signal.aborted) return;

                setState((current) => ({
                    ...(current.request === request
                        ? current
                        : {request, movies: null, series: null}),
                    [category]: result,
                }));
            }

            searchMovies(request.query, 1, options)
                .then((data) => data.items.map(toMovie))
                .then(
                    (items) => settle('movies', {items, failed: false}),
                    () => settle('movies', {items: [], failed: true}),
                );

            searchSeries(request.query, 1, options)
                .then((data) => data.items.map(toSeries))
                .then(
                    (items) => settle('series', {items, failed: false}),
                    () => settle('series', {items: [], failed: true}),
                );
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [request]);

    const current = state.request === request ? state : null;
    const movies = current?.movies;
    const series = current?.series;
    const loading = Boolean(searchTerm) && (!movies || !series);
    const allFailed = movies?.failed && series?.failed;
    const warnings = [];

    if (!allFailed && movies?.failed) warnings.push('Film sonuçları şu anda alınamıyor.');
    if (!allFailed && series?.failed) warnings.push('Dizi sonuçları şu anda alınamıyor.');

    return {
        movies: searchTerm ? movies?.items ?? [] : [],
        series: searchTerm ? series?.items ?? [] : [],
        warnings: searchTerm ? warnings : [],
        error: searchTerm && allFailed ? 'Arama şu anda yapılamıyor.' : null,
        loading,
        retry: () => setAttempt((current) => current + 1),
    };
}
