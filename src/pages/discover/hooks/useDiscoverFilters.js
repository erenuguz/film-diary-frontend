import {useRef} from 'react';
import {useSearchParams} from 'react-router';
import {readDiscoverLocation, writeDiscoverLocation} from '../utils/discoverLocation';
import {useDiscoverGenres} from './useDiscoverGenres';
import {getActiveFilters} from '../utils/getActiveFilters';
import {getRatingRangeError} from '../utils/getRatingRangeError';
import {getYearRangeError} from '../utils/getYearRangeError';

function emptyRange() {
    return {from: '', to: ''};
}

function getYearLabel({from, to}) {
    if (from && to) return `${from}–${to}`;
    if (from) return `${from} ve sonrası`;
    if (to) return `${to} ve öncesi`;
    return '';
}

function getRatingLabel({from, to}) {
    if (from === '' && to === '') return '';
    const format = (value) => Number(value).toLocaleString('tr-TR');
    return `Puan: ${format(from || '0')}–${format(to || '10')}`;
}

export function useDiscoverFilters(canHideWatched = false) {
    const [location, setLocation] = useSearchParams();
    const state = readDiscoverLocation(location);
    const previousCategories = useRef(new Map());
    const genreOptions = useDiscoverGenres(state.category);

    function setState(update, replace = true) {
        const next = writeDiscoverLocation(update(state));
        if (next.toString() !== location.toString()) {
            setLocation(next, {replace, preventScrollReset: true});
        }
    }

    const {
        category, query, genreIds, yearRange, ratingRange, sort, page,
        duration, originalLanguage, providerIds,
    } = state;
    const selectedGenres = genreIds.map((id) =>
        genreOptions.genres.find((genre) => genre.id === id) ?? {id, name: `Tür #${id}`},
    );
    const yearError = getYearRangeError(yearRange.from, yearRange.to);
    const ratingError = getRatingRangeError(ratingRange.from, ratingRange.to);
    const yearLabel = yearError ? '' : getYearLabel(yearRange);
    const ratingLabel = ratingError ? '' : getRatingLabel(ratingRange);
    const hideWatched = canHideWatched && state.hideWatched;
    const hasCatalogFilters = Boolean(
        query.trim() ||
        selectedGenres.length ||
        yearRange.from ||
        yearRange.to ||
        ratingRange.from ||
        ratingRange.to ||
        duration !== 'all' ||
        originalLanguage ||
        providerIds.length
    );
    const params = {
        category,
        page,
        query,
        genreIds,
        duration,
        originalLanguage,
        providerIds,
        sort: sort === 'popular-week' && hasCatalogFilters ? 'popular' : sort,
        yearFrom: yearRange.from,
        yearTo: yearRange.to,
        minRating: ratingRange.from,
        maxRating: ratingRange.to,
    };

    function changeCategory(nextCategory) {
        if (state.category === nextCategory) return;
        previousCategories.current.set(state.category,state);
        const saved=previousCategories.current.get(nextCategory);
        setState(current=>saved ? {...saved,query:current.query,view:current.view,page:1} : {...current,category:nextCategory,genreIds:[],duration:'all',page:1},false);
    }

    function changeQuery(value) {
        setState((current) => ({
            ...current,
            query: value,
            page: 1,
        }));
    }

    function toggleGenre(genre) {
        setState((current) => ({
            ...current,
            page: 1,
            genreIds: current.genreIds.includes(genre.id)
                ? current.genreIds.filter((id) => id !== genre.id)
                : [...current.genreIds, genre.id].sort((a, b) => a - b),
        }));
    }

    function removeGenre(genreId) {
        setState((current) => ({
            ...current,
            page: 1,
            genreIds: current.genreIds.filter((id) => id !== genreId),
        }));
    }

    function changeYear(field, value) {
        setState((current) => ({
            ...current,
            page: 1,
            yearRange: {...current.yearRange, [field]: value},
        }));
    }

    function clearYears() {
        setState((current) => ({...current, yearRange: emptyRange(), page: 1}));
    }

    function changeRating(field, value) {
        setState((current) => ({
            ...current,
            page: 1,
            ratingRange: {...current.ratingRange, [field]: value},
        }));
    }

    function clearRatings() {
        setState((current) => ({
            ...current,
            ratingRange: emptyRange(),
            page: 1,
        }));
    }

    function changeDuration(value) {
        setState((current) => ({
            ...current,
            duration: value,
            page: 1,
        }));
    }

    function changeLanguage(value) {
        setState((current) => ({
            ...current,
            originalLanguage: value,
            page: 1,
        }));
    }

    function toggleProvider(id) {
        setState((current) => ({
            ...current,
            page: 1,
            providerIds: current.providerIds.includes(id)
                ? current.providerIds.filter((value) => value !== id)
                : [...current.providerIds, id].sort((a, b) => a - b),
        }));
    }

    function changeSort(value) {
        setState((current) => ({...current, sort: value, page: 1}));
    }

    function changeHideWatched(value) {
        setState((current) => ({...current, hideWatched: value, page: 1}));
    }

    function changePage(value, replace = false) {
        setState((current) => ({...current, page: value}), replace);
    }

    function changeView(view) {
        setState((current) => ({...current, view}));
    }

    function clearFilters() {
        setState((current) => ({
            ...current,
            query: '',
            genreIds: [],
            sort: 'popular',
            yearRange: emptyRange(),
            ratingRange: emptyRange(),
            duration: 'all',
            originalLanguage: '',
            hideWatched: false,
            providerIds: [],
            page: 1,
        }));
    }

    const activeFilters = getActiveFilters(
        {query, selectedGenres, yearLabel, ratingLabel, duration, originalLanguage, providerIds, hideWatched},
        {changeQuery, removeGenre, clearYears, clearRatings, changeDuration, changeLanguage, toggleProvider, changeHideWatched},
    );

    return {
        params,
        genreOptions,
        view: state.view,
        changeView,
        activeFilters,
        selectedGenres,
        yearError,
        ratingError,
        yearLabel,
        ratingLabel,
        canClear: hasCatalogFilters || hideWatched,
        weeklyAvailable: !hasCatalogFilters,
        sortAdjusted: sort === 'popular-week' && hasCatalogFilters,
        hideWatched,
        changeHideWatched,
        changeCategory,
        changeQuery,
        toggleGenre,
        removeGenre,
        changeYear,
        clearYears,
        changeRating,
        clearRatings,
        changeSort,
        changePage,
        clearFilters,
        changeDuration,
        changeLanguage,
        toggleProvider,
    };
}
