import {useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {getRatings, updateRating} from './api/ratingsApi';
import {ratingKey, RatingsContext} from './RatingsContext';

export default function RatingsProvider({children}) {
    const {sessionKey} = useContext(AuthContext);
    const [snapshot, setSnapshot] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const requests = useRef(new WeakMap());
    const current = sessionKey && snapshot?.sessionKey === sessionKey && snapshot.attempt === attempt ? snapshot : null;
    const status = sessionKey ? current?.status ?? 'loading' : 'guest';

    useEffect(() => {
        if (!sessionKey) return;
        const controller = new AbortController();
        const {signal} = controller;

        getRatings({signal}).then(
            (items) => {
                if (signal.aborted) return;
                const scores = new Map(items.map(({mediaType, tmdbId, score}) => [ratingKey(mediaType, tmdbId), score]));
                setSnapshot({sessionKey, signal, attempt, status: 'ready', scores});
            },
            () => {
                if (!signal.aborted) setSnapshot({sessionKey, signal, attempt, status: 'error'});
            },
        );
        return () => controller.abort();
    }, [sessionKey, attempt]);

    async function save(mediaType, tmdbId, score) {
        if (status !== 'ready') return false;
        const key = ratingKey(mediaType, tmdbId);
        const {signal} = current;
        let pending = requests.current.get(signal);
        if (!pending) {
            pending = new Set();
            requests.current.set(signal, pending);
        }
        if (pending.has(key)) return false;
        pending.add(key);

        try {
            await updateRating(mediaType, tmdbId, score, signal);
            if (signal.aborted) return false;
            setSnapshot((previous) => {
                if (previous?.signal !== signal || signal.aborted) {
                    return previous;
                }

                const scores = new Map(previous.scores);
                if (score === null) scores.delete(key);
                else scores.set(key, score);
                return {...previous, scores};
            });
            return true;
        } finally {
            pending.delete(key);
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
