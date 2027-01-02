export function commentAnchor(id) {
    return `comment-${id}`;
}

export function readCommentHash(hash) {
    const id = /^#comment-([1-9]\d{0,18})$/.exec(hash)?.[1];
    return id && BigInt(id) <= 9223372036854775807n ? id : null;
}

export function commentHref({mediaType, tmdbId, id}) {
    return `/${mediaType === 'series' ? 'series' : 'movies'}/${tmdbId}#${commentAnchor(id)}`;
}
