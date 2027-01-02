import {useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {getRatings, updateRating} from './api/ratingsApi';
import {ratingKey, RatingsContext} from './RatingsContext';

export default function RatingsProvider({children}) {
    const {user} = useContext(AuthContext);
    const [snapshot, setSnapshot] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const requests = useRef(new Set());
    const current = user && snapshot?.userId === user.id && snapshot.attempt === attempt ? snapshot : null;
    const status = user ? current?.status ?? 'loading' : 'guest';

    useEffect(() => {
        if (!user?.id) return;

        const userId = user.id;
        const controller = new AbortController();
        const {signal} = controller;

        getRatings({signal}).then(
            (items) => {
                if (signal.aborted) return;
                const scores = new Map(items.map(({mediaType, tmdbId, score}) => [ratingKey(mediaType, tmdbId), score]));
                setSnapshot({userId, attempt, status: 'ready', scores});
            },
            () => {
                if (!signal.aborted) setSnapshot({userId, attempt, status: 'error'});
            },
        );
        return () => controller.abort();
    }, [user?.id, attempt]);

    async function save(mediaType, tmdbId, score) {
        if (status !== 'ready') return false;
        const key = ratingKey(mediaType, tmdbId);
        const requestKey = `${current.userId}:${key}`;
        if (requests.current.has(requestKey)) return false;
        requests.current.add(requestKey);

        try {
            await updateRating(mediaType, tmdbId, score);
            setSnapshot((previous) => {
                if (previous?.userId !== current.userId || previous.attempt !== current.attempt || previous.status !== 'ready') {
                    return previous;
                }

                const scores = new Map(previous.scores);
                if (score === null) scores.delete(key);
                else scores.set(key, score);
                return {...previous, scores};
            });
            return true;
        } finally {
            requests.current.delete(requestKey);
        }
    }

    return (
        <RatingsContext.Provider value={{
            scores: current?.scores, status, save, retry: () => setAttempt((value) => value + 1),
        }}>
            {children}
        </RatingsContext.Provider>
    );
}
