import {useCallback, useContext, useMemo, useSyncExternalStore} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {ListsContext} from './ListsContext';
import {isSameListItem, listStorageKey, parseLists, readListSnapshot, writeLists} from './data/listStorage';

const listsChanged = 'film-diary:lists-changed';

export default function ListsProvider({children}) {
    const {user} = useContext(AuthContext);
    const storageKey = user ? listStorageKey(user.id) : null;

    const subscribe = useCallback((notify) => {
        if (!storageKey) return () => {};

        function onStorage(event) {
            if (event.key === storageKey || event.key === null) notify();
        }

        window.addEventListener('storage', onStorage);
        window.addEventListener(listsChanged, onStorage);
        return () => {
            window.removeEventListener('storage', onStorage);
            window.removeEventListener(listsChanged, onStorage);
        };
    }, [storageKey]);
    const getSnapshot = useCallback(() => storageKey ? readListSnapshot(storageKey) : null, [storageKey]);
    const snapshot = useSyncExternalStore(subscribe, getSnapshot);
    const lists = useMemo(() => parseLists(snapshot), [snapshot]);

    function updateLists(update) {
        if (!storageKey) throw new Error('Listelerini değiştirmek için giriş yap.');

        writeLists(storageKey, update(parseLists(readListSnapshot(storageKey))));
        window.dispatchEvent(new StorageEvent(listsChanged, {key: storageKey}));
    }

    function createList(fields, firstItem) {
        const id = window.crypto.randomUUID();
        const list = {...fields, id, items: firstItem ? [firstItem] : []};
        updateLists((previous) => [list, ...previous]);
        return id;
    }

    function editList(id, fields) {
        updateLists((previous) => previous.map((list) => list.id === id ? {...list, ...fields} : list));
    }

    function deleteList(id) {
        updateLists((previous) => previous.filter((list) => list.id !== id));
    }

    function setListItem(id, item, included) {
        updateLists((previous) => previous.map((list) => {
            if (list.id !== id) return list;

            const alreadyIncluded = list.items.some((entry) => isSameListItem(entry, item));
            if (alreadyIncluded === included) return list;

            const items = included
                ? [item, ...list.items]
                : list.items.filter((entry) => !isSameListItem(entry, item));
            return {...list, items};
        }));
    }

    return (
        <ListsContext.Provider value={{lists, createList, editList, deleteList, setListItem}}>
            {children}
        </ListsContext.Provider>
    );
}
