export function episodeAnchor(season, episode) {
    return `episode-${season}-${episode}`;
}

export function episodeHref(seriesId, {season, episode}) {
    return `/series/${seriesId}?season=${season}#${episodeAnchor(season, episode)}`;
}
