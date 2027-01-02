export function isSameListItem(first, second) {
    return first.mediaType === second.mediaType && first.tmdbId === second.tmdbId;
}
