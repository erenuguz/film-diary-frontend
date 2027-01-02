import {importLists} from '../api/listsApi';

function getLegacySnapshot(key) {
    try {
        const raw = window.localStorage.getItem(key);
        const lists = JSON.parse(raw);
        return Array.isArray(lists) && lists.length ? {raw, lists} : null;
    } catch {
        return null;
    }
}

export async function migrateLocalLists(userId, signal) {
    const key = `film-diary:user-lists:v1:${userId}`;
    const snapshot = getLegacySnapshot(key);
    if (!snapshot) return;

    await importLists(snapshot.lists, signal);
    if (signal.aborted) return;

    try {
        if (window.localStorage.getItem(key) === snapshot.raw) {
            window.localStorage.removeItem(key);
        }
    } catch {
        // The server already has these lists. A later retry can use the same IDs.
    }
}
