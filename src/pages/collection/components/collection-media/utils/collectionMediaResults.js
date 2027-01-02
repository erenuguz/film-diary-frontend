const titles = new Intl.Collator('tr', {sensitivity: 'base'});

export function getCollectionItemKey({mediaType, tmdbId}) {
    return mediaType + ':' + tmdbId;
}

function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i');
}

export function getCollectionGenres(items, selectedGenres) {
    const names = items.flatMap(({content}) => content?.genres ?? []);
    return [...new Set([...names, ...selectedGenres])]
        .sort(titles.compare)
        .map((name) => ({id: name, name}));
}

function compareReleaseDates(first, second, direction) {
    const firstDate = first.content?.releaseDate || first.content?.firstAirDate;
    const secondDate = second.content?.releaseDate || second.content?.firstAirDate;

    if (!firstDate || !secondDate) {
        return Number(Boolean(secondDate)) - Number(Boolean(firstDate));
    }

    return direction * firstDate.localeCompare(secondDate);
}

export function getCollectionResults(items, {query, genres, sort}) {
    const search = normalizeSearch(query.trim());
    const results = items.filter(({content}) =>
        (!search || [content?.title, content?.originalTitle].some(
            (title) => title && normalizeSearch(title).includes(search),
        )) &&
        genres.every((genre) => content?.genres?.includes(genre)),
    );

    switch (sort) {
        case 'added-oldest':
            return results.reverse();
        case 'oldest':
            return results.sort((first, second) => compareReleaseDates(first, second, 1));
        case 'newest':
            return results.sort((first, second) => compareReleaseDates(first, second, -1));
        case 'personal-rating-asc':
            return results.sort((first, second) =>
                (first.personalScore ?? 11) - (second.personalScore ?? 11),
            );
        case 'personal-rating':
            return results.sort((first, second) =>
                (second.personalScore ?? 0) - (first.personalScore ?? 0),
            );
        case 'rating-asc':
            return results.sort((first, second) =>
                (first.content?.rating ?? Infinity) - (second.content?.rating ?? Infinity),
            );
        case 'rating':
            return results.sort((first, second) =>
                (second.content?.rating ?? -1) - (first.content?.rating ?? -1),
            );
        default:
            return results;
    }
}
