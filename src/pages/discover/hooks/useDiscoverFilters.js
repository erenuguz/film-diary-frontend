import {useState} from 'react';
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

export function useDiscoverFilters() {
    const [state, setState] = useState({
        category: 'movie',
        query: '',
        selectedGenres: [],
        yearRange: emptyRange(),
        ratingRange: emptyRange(),
        sort: 'popular',
        page: 1,
    });

    const {
        category, query, selectedGenres, yearRange, ratingRange, sort, page,
    } = state;
    const genreIds = selectedGenres.map((genre) => genre.id);
    const yearError = getYearRangeError(yearRange.from, yearRange.to);
    const ratingError = getRatingRangeError(ratingRange.from, ratingRange.to);
    const yearLabel = yearError ? '' : getYearLabel(yearRange);
    const ratingLabel = ratingError ? '' : getRatingLabel(ratingRange);
    const canClear = Boolean(
        query.trim() || selectedGenres.length ||
        yearRange.from || yearRange.to || ratingRange.from || ratingRange.to
    );
    const params = {
        category, page, query, genreIds, sort,
        yearFrom: yearRange.from,
        yearTo: yearRange.to,
        minRating: ratingRange.from,
        maxRating: ratingRange.to,
    };

    function changeCategory(nextCategory) {
        setState((current) => current.category === nextCategory ? current : {
            ...current,
            category: nextCategory,
            selectedGenres: [],
            page: 1,
        });
    }

    function changeQuery(value) {
        setState((current) => ({
            ...current,
            query: value,
            page: 1,
            ...(value.trim() ? {
                selectedGenres: [],
                yearRange: emptyRange(),
                ratingRange: emptyRange(),
            } : {}),
        }));
    }

    function toggleGenre(genre) {
        setState((current) => ({
            ...current,
            query: '',
            page: 1,
            selectedGenres: current.selectedGenres.some((item) => item.id === genre.id)
                ? current.selectedGenres.filter((item) => item.id !== genre.id)
                : [...current.selectedGenres, genre].sort((a, b) => a.id - b.id),
        }));
    }

    function removeGenre(genreId) {
        setState((current) => ({
            ...current,
            page: 1,
            selectedGenres: current.selectedGenres.filter((genre) => genre.id !== genreId),
        }));
    }

    function changeYear(field, value) {
        setState((current) => ({
            ...current, query: '', page: 1,
            yearRange: {...current.yearRange, [field]: value},
        }));
    }

    function clearYears() {
        setState((current) => ({...current, yearRange: emptyRange(), page: 1}));
    }

    function changeRating(field, value) {
        setState((current) => ({
            ...current, query: '', page: 1,
            ratingRange: {...current.ratingRange, [field]: value},
        }));
    }

    function clearRatings() {
        setState((current) => ({...current, ratingRange: emptyRange(), page: 1}));
    }

    function changeSort(value) {
        setState((current) => ({...current, sort: value, page: 1}));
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
            page: 1,
        }));
    }

    return {
        params, selectedGenres, yearError, ratingError, yearLabel, ratingLabel, canClear,
        changeCategory, changeQuery, toggleGenre, removeGenre,
        changeYear, clearYears, changeRating, clearRatings,
        changeSort, changePage, clearFilters,
    };
}
