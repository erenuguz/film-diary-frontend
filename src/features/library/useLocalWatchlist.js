import {useSyncExternalStore} from 'react';

const storageKey = 'film-diary-watchlist';
const listeners = new Set();

function readItems() {
    try {
        const value = JSON.parse(localStorage.getItem(storageKey));
        return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch {
        return {};
    }
}

let items = readItems();

function notify() {
    for (const listener of listeners) listener();
}

function subscribe(listener) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener('storage', handleStorage);
    return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener('storage', handleStorage);
    };
}

function handleStorage(event) {
    if (event.key === storageKey || event.key === null) {
        items = readItems();
        notify();
    }
}

export function useLocalWatchlist(type, id) {
    const key = `${type}:${id}`;
    const favorite = useSyncExternalStore(subscribe, () => Boolean(items[key]?.favorite), () => false);
    const listed = useSyncExternalStore(subscribe, () => Boolean(items[key]?.listed), () => false);

    function toggle(field) {
        const entry = {...items[key], [field]: !items[key]?.[field]};
        items = {...items};
        if (entry.favorite || entry.listed) items[key] = entry;
        else delete items[key];
        try {
            localStorage.setItem(storageKey, JSON.stringify(items));
        } catch {
            notify();
            return;
        }
        notify();
    }

    return {favorite, listed, onFavoriteToggle: () => toggle('favorite'), onListToggle: () => toggle('listed')};
}
