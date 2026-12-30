const titles = new Intl.Collator('tr', {sensitivity: 'base'});

export function getFavoriteKey({mediaType, tmdbId}) {
    return mediaType + ':' + tmdbId;
}

function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i');
}

export function getFavoriteGenres(items) {
    return [...new Set(items.flatMap(({content}) => content?.genres ?? []))]
        .sort(titles.compare);
}

export function getFavoriteResults(items, {mediaType, query, genre, sort}) {
    const search = normalizeSearch(query.trim());
    const results = items.filter(({mediaType: type, content}) =>
        (mediaType === 'all' || type === mediaType) &&
        (!search || [content?.title, content?.originalTitle].some(
            (title) => title && normalizeSearch(title).includes(search),
        )) &&
        (!genre || content?.genres.includes(genre)),
    );

    switch (sort) {
        case 'oldest':
            return results.reverse();
        case 'title':
            return results.sort((first, second) => {
                if (!first.content || !second.content) {
                    return Number(Boolean(second.content)) - Number(Boolean(first.content));
                }

                return titles.compare(first.content.title, second.content.title);
            });
        case 'rating':
            return results.sort((first, second) =>
                (second.content?.rating ?? -1) - (first.content?.rating ?? -1),
            );
        default:
            return results;
    }
}
