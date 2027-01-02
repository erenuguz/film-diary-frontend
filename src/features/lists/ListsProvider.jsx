import {useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import * as listsApi from './api/listsApi';
import {ListsContext} from './ListsContext';
import {isSameListItem} from './data/listItem';
import {migrateLocalLists} from './data/listStorage';

const emptyLists = [];

export default function ListsProvider({children}) {
    const {user, sessionKey} = useContext(AuthContext);
    const userId = user?.id;
    const [snapshot, setSnapshot] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const itemRequests = useRef(new WeakMap());
    const current = sessionKey && snapshot?.sessionKey === sessionKey && snapshot.attempt === attempt ? snapshot : null;
    const lists = current?.lists ?? emptyLists;
    const status = sessionKey ? current?.status ?? 'loading' : 'guest';

    useEffect(() => {
        if (!sessionKey) return;

        const controller = new AbortController();
        const {signal} = controller;

        async function load() {
            try {
                await migrateLocalLists(userId, signal);
                const lists = await listsApi.getLists(signal);
                if (!signal.aborted) {
                    setSnapshot({sessionKey, attempt, signal, lists, status: 'ready', pending: new Set()});
                }
            } catch {
                if (!signal.aborted) setSnapshot({sessionKey, attempt, status: 'error'});
            }
        }

        load();
        return () => controller.abort();
    }, [userId, sessionKey, attempt]);

    function retry() {
        setAttempt((value) => value + 1);
    }

    function requireSignal() {
        if (status !== 'ready') throw new Error('Listeler henüz yüklenmedi.');
        current.signal.throwIfAborted();
        return current.signal;
    }

    function updateSnapshot(signal, update) {
        setSnapshot((previous) => previous?.signal === signal && !signal.aborted ? update(previous) : previous);
    }

    function updateLists(signal, update) {
        updateSnapshot(signal, (previous) => ({...previous, lists: update(previous.lists)}));
    }

    async function createList(fields, firstItem) {
        const signal = requireSignal();
        const list = await listsApi.createList(fields, firstItem, signal);
        signal.throwIfAborted();
        updateLists(signal, (previous) => [list, ...previous]);
        return list.id;
    }

    async function editList(id, fields) {
        const signal = requireSignal();
        await listsApi.editList(id, fields, signal);
        updateLists(signal, (previous) => previous.map((list) => list.id === id ? {...list, ...fields} : list));
    }

    async function deleteList(id) {
        const signal = requireSignal();
        await listsApi.deleteList(id, signal);
        updateLists(signal, (previous) => previous.filter((list) => list.id !== id));
    }

    function itemKey(id, {mediaType, tmdbId}) {
        return `${id}:${mediaType}:${tmdbId}`;
    }

    function isItemPending(id, item) {
        return current?.pending?.has(itemKey(id, item)) ?? false;
    }

    async function setListItem(id, item, included) {
        const signal = requireSignal();
        const key = itemKey(id, item);
        let pending = itemRequests.current.get(signal);
        if (!pending) {
            pending = new Set();
            itemRequests.current.set(signal, pending);
        }
        if (pending.has(key)) return;

        pending.add(key);
        updateSnapshot(signal, (previous) => ({...previous, pending: new Set(previous.pending).add(key)}));
        try {
            await listsApi.setListItem(id, item, included, signal);
            updateLists(signal, (previous) => previous.map((list) => {
                if (list.id !== id) return list;

                const alreadyIncluded = list.items.some((entry) => isSameListItem(entry, item));
                if (alreadyIncluded === included) return list;

                const items = included
                    ? [item, ...list.items]
                    : list.items.filter((entry) => !isSameListItem(entry, item));
                return {...list, items};
            }));
        } finally {
            pending.delete(key);
            updateSnapshot(signal, (previous) => {
                const updated = new Set(previous.pending);
                updated.delete(key);
                return {...previous, pending: updated};
            });
        }
    }

    return (
        <ListsContext.Provider value={{lists, status, retry, createList, editList, deleteList, setListItem, isItemPending}}>
            {children}
        </ListsContext.Provider>
    );
}
