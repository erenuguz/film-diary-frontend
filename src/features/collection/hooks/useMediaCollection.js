import {useContext, useEffect, useMemo, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';

function itemKey(mediaType, tmdbId) {
    return mediaType + ':' + tmdbId;
}

export function useMediaCollection(loadItems, updateItem) {
    const {sessionKey} = useContext(AuthContext);
    const [snapshot, setSnapshot] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const requestsByLoad = useRef(new WeakMap());
    const current = sessionKey && snapshot?.sessionKey === sessionKey && snapshot.attempt === attempt ? snapshot : null;
    const status = sessionKey ? (current?.status ?? 'loading') : 'guest';
    const keys = current?.keys;
    const items = useMemo(() => keys ? Array.from(keys, (key) => {
        const [mediaType, tmdbId] = key.split(':');
        return {mediaType, tmdbId: Number(tmdbId)};
    }) : [], [keys]);

    useEffect(() => {
        if (!sessionKey) return;

        const controller = new AbortController();
        const {signal} = controller;

        async function load() {
            try {
                const entries = await loadItems({signal});
                if (signal.aborted) return;

                const keys = new Set(entries.map(({mediaType, tmdbId}) =>
                    itemKey(mediaType, tmdbId),
                ));
                setSnapshot({sessionKey, attempt, signal, status: 'ready', keys, pending: new Set()});
            } catch {
                if (!signal.aborted) {
                    setSnapshot({sessionKey, attempt, signal, status: 'error', keys: new Set(), pending: new Set()});
                }
            }
        }

        load();
        return () => controller.abort();
    }, [sessionKey, loadItems, attempt]);

    function hasItem(mediaType, tmdbId) {
        return keys?.has(itemKey(mediaType, tmdbId)) ?? false;
    }

    function isPending(mediaType, tmdbId) {
        return current?.pending.has(itemKey(mediaType, tmdbId)) ?? false;
    }

    function updateCache(key, saved) {
        setSnapshot((previous) => {
            if (previous?.signal !== current?.signal || !current || current.signal.aborted || saved === previous.keys.has(key)) return previous;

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
        let requests = requestsByLoad.current.get(current.signal);
        if (!requests) {
            requests = new Set();
            requestsByLoad.current.set(current.signal, requests);
        }
        if (requests.has(key)) return false;
        requests.add(key);

        setSnapshot((previous) =>
            previous?.signal === current.signal && !current.signal.aborted
                ? {...previous, pending: new Set([...previous.pending, key])}
                : previous,
        );

        try {
            await updateItem(mediaType, tmdbId, saved, current.signal);
            if (current.signal.aborted) return false;

            updateCache(key, saved);
            return true;
        } finally {
            requests.delete(key);
            setSnapshot((previous) => {
                if (previous?.signal !== current?.signal || !current || current.signal.aborted) return previous;

                const pending = new Set(previous.pending);
                pending.delete(key);
                return {...previous, pending};
            });
        }
    }

    return {items, status, retry: () => setAttempt((value) => value + 1), hasItem, isPending, setItem, removeFromCache};
}
