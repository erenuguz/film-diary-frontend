import {useContext, useEffect, useMemo, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {FavoritesContext} from './FavoritesContext';
import {getFavorites, updateFavorite} from './api/favoritesApi';

export default function FavoritesProvider({children}) {
    const {user} = useContext(AuthContext);
    const [snapshot, setSnapshot] = useState(null);
    const current = user && snapshot?.user === user ? snapshot : null;
    const status = user ? (current?.status ?? 'loading') : 'guest';
    const favorites = useMemo(() => current ? Array.from(current.keys, (key) => {
        const [mediaType, tmdbId] = key.split(':');
        return {mediaType, tmdbId: Number(tmdbId)};
    }) : [], [current]);

    useEffect(() => {
        if (!user) return;

        const controller = new AbortController();

        getFavorites({signal: controller.signal})
            .then((items) => {
                if (controller.signal.aborted) return;

                const keys = new Set(
                    items.map(({mediaType, tmdbId}) => `${mediaType}:${tmdbId}`)
                );

                setSnapshot({user, status: 'ready', keys});
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setSnapshot({user, status: 'error', keys: new Set()});
                }
            });

        return () => controller.abort();
    }, [user]);

    function isFavorite(mediaType, tmdbId) {
        return current?.keys.has(`${mediaType}:${tmdbId}`) ?? false;
    }

    async function setFavorite(mediaType, tmdbId, favorite) {
        if (status !== 'ready') return;

        await updateFavorite(mediaType, tmdbId, favorite);

        setSnapshot((previous) => {
            if (previous?.user !== user) return previous;

            const key = mediaType + ':' + tmdbId;
            if (favorite === previous.keys.has(key)) return previous;

            const keys = favorite ? new Set([key, ...previous.keys]) : new Set(previous.keys);
            if (!favorite) keys.delete(key);

            return {...previous, keys};
        });
    }

    return (
        <FavoritesContext.Provider value={{favorites, status, isFavorite, setFavorite}}>
            {children}
        </FavoritesContext.Provider>
    );
}
