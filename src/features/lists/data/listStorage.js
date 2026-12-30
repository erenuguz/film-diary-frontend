const emptyLists = [];

export function listStorageKey(userId) {
    return `film-diary:user-lists:v1:${userId}`;
}

export function readListSnapshot(key) {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

export function parseLists(snapshot) {
    try {
        const lists = JSON.parse(snapshot);
        return Array.isArray(lists) ? lists : emptyLists;
    } catch {
        return emptyLists;
    }
}

export function writeLists(key, lists) {
    try {
        window.localStorage.setItem(key, JSON.stringify(lists));
    } catch {
        throw new Error('Listeler tarayıcıya kaydedilemedi. Tekrar dene.');
    }
}

export function isSameListItem(first, second) {
    return first.mediaType === second.mediaType && first.tmdbId === second.tmdbId;
}
