import {useState} from 'react';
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

export function useDiscoverFilters(initialCategory = 'movie', canHideWatched = false) {
    const [state, setState] = useState({
        category: initialCategory,
        query: '',
        selectedGenres: [],
        yearRange: emptyRange(),
        ratingRange: emptyRange(),
        duration: 'all',
        originalLanguage: '',
        hideWatched: false,
        providerIds: [],
        sort: 'popular',
        page: 1,
    });

    const {
        category,
        query,
        selectedGenres,
        yearRange,
        ratingRange,
        sort,
        page,
        duration,
        originalLanguage,
        providerIds,
    } = state;
    const genreIds = selectedGenres.map((genre) => genre.id);
    const yearError = getYearRangeError(yearRange.from, yearRange.to);
    const ratingError = getRatingRangeError(ratingRange.from, ratingRange.to);
    const yearLabel = yearError ? '' : getYearLabel(yearRange);
    const ratingLabel = ratingError ? '' : getRatingLabel(ratingRange);
    const hideWatched = canHideWatched && !query.trim() && state.hideWatched;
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
        setState((current) =>
            current.category === nextCategory
                ? current
                : {
                      ...current,
                      category: nextCategory,
                      selectedGenres: [],
                      page: 1,
                  }
        );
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
            query: '',
            page: 1,
            selectedGenres: current.selectedGenres.some(
                (item) => item.id === genre.id
            )
                ? current.selectedGenres.filter((item) => item.id !== genre.id)
                : [...current.selectedGenres, genre].sort(
                      (a, b) => a.id - b.id
                  ),
        }));
    }

    function removeGenre(genreId) {
        setState((current) => ({
            ...current,
            page: 1,
            selectedGenres: current.selectedGenres.filter(
                (genre) => genre.id !== genreId
            ),
        }));
    }

    function changeYear(field, value) {
        setState((current) => ({
            ...current,
            query: '',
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
            query: '',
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
            query: '',
            page: 1,
        }));
    }

    function changeLanguage(value) {
        setState((current) => ({
            ...current,
            originalLanguage: value,
            query: '',
            page: 1,
        }));
    }

    function toggleProvider(id) {
        setState((current) => ({
            ...current,
            query: '',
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

    function changePage(value) {
        setState((current) => ({...current, page: value}));
    }

    function clearFilters() {
        setState((current) => ({
            ...current,
            query: '',
            selectedGenres: [],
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
        activeFilters,
        selectedGenres,
        yearError,
        ratingError,
        yearLabel,
        ratingLabel,
        canClear: hasCatalogFilters || hideWatched,
        weeklyAvailable: !hasCatalogFilters,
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
