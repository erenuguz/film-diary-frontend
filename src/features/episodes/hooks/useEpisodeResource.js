import {useContext, useEffect, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';

export function useEpisodeResource(load) {
    const {user, sessionKey, status: authStatus} = useContext(AuthContext);
    const userId = user?.id;
    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);
    const current = sessionKey && snapshot?.sessionKey === sessionKey && snapshot?.userId === userId && snapshot?.load === load && snapshot?.attempt === attempt
        ? snapshot : null;

    useEffect(() => {
        if (!userId) return;
        const controller = new AbortController();
        const {signal} = controller;
        load(signal).then(
            (data) => {
                if (!signal.aborted) setSnapshot({userId, sessionKey, load, attempt, signal, data, status: 'ready'});
            },
            () => {
                if (!signal.aborted) setSnapshot({userId, sessionKey, load, attempt, signal, status: 'error'});
            },
        );
        return () => controller.abort();
    }, [userId, sessionKey, load, attempt]);

    useEffect(() => {
        if (!userId) return;
        const refresh = () => setAttempt(value => value + 1);
        window.addEventListener('film-diary:episode-progress', refresh);
        return () => window.removeEventListener('film-diary:episode-progress', refresh);
    }, [userId]);

    return {
        data: current?.data,
        signal: current?.signal,
        status: userId ? (current?.status ?? 'loading') : authStatus === 'loading' ? 'loading' : 'guest',
        reload: () => setAttempt((previous) => previous + 1),
    };
}
