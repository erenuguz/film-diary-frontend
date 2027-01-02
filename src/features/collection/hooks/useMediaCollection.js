import {useContext, useEffect, useMemo, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';

function itemKey(mediaType, tmdbId) {
    return mediaType + ':' + tmdbId;
}

export function useMediaCollection(loadItems, updateItem) {
    const {user} = useContext(AuthContext);
    const [snapshot, setSnapshot] = useState(null);
    const requestsByUser = useRef(new WeakMap());
    const current = user && snapshot?.user === user ? snapshot : null;
    const status = user ? (current?.status ?? 'loading') : 'guest';
    const keys = current?.keys;
    const items = useMemo(() => keys ? Array.from(keys, (key) => {
        const [mediaType, tmdbId] = key.split(':');
        return {mediaType, tmdbId: Number(tmdbId)};
    }) : [], [keys]);

    useEffect(() => {
        if (!user) return;

        const controller = new AbortController();
        const {signal} = controller;

        async function load() {
            try {
                const entries = await loadItems({signal});
                if (signal.aborted) return;

                const keys = new Set(entries.map(({mediaType, tmdbId}) =>
                    itemKey(mediaType, tmdbId),
                ));
                setSnapshot({user, status: 'ready', keys, pending: new Set()});
            } catch {
                if (!signal.aborted) {
                    setSnapshot({user, status: 'error', keys: new Set(), pending: new Set()});
                }
            }
        }

        load();
        return () => controller.abort();
    }, [user, loadItems]);

    function hasItem(mediaType, tmdbId) {
        return keys?.has(itemKey(mediaType, tmdbId)) ?? false;
    }

    function isPending(mediaType, tmdbId) {
        return current?.pending.has(itemKey(mediaType, tmdbId)) ?? false;
    }

    function updateCache(key, saved) {
        setSnapshot((previous) => {
            if (previous?.user !== user || saved === previous.keys.has(key)) return previous;

            const next = saved ? new Set([key, ...previous.keys]) : new Set(previous.keys);
            if (!saved) next.delete(key);

            return {...previous, keys: next};
        });
    }

    function removeFromCache(mediaType, tmdbId) {
        updateCache(itemKey(mediaType, tmdbId), false);
    }

    async function setItem(mediaType, tmdbId, saved) {
        if (status !== 'ready') return false;

        const key = itemKey(mediaType, tmdbId);
        let requests = requestsByUser.current.get(user);
        if (!requests) {
            requests = new Set();
            requestsByUser.current.set(user, requests);
        }
        if (requests.has(key)) return false;
        requests.add(key);

        setSnapshot((previous) =>
            previous?.user === user
                ? {...previous, pending: new Set([...previous.pending, key])}
                : previous,
        );

        try {
            await updateItem(mediaType, tmdbId, saved);

            updateCache(key, saved);
            return true;
        } finally {
            requests.delete(key);
            setSnapshot((previous) => {
                if (previous?.user !== user) return previous;

                const pending = new Set(previous.pending);
                pending.delete(key);
                return {...previous, pending};
            });
        }
    }

    return {items, status, hasItem, isPending, setItem, removeFromCache};
}
