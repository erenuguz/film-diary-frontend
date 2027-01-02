import {useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {getAppearance, updateAppearance} from '../api/settingsApi';
import {AppearanceContext} from './AppearanceContext';

const defaults = {theme: 'system', posterSize: 'medium', discoverView: 'grid', hideEpisodeSpoilers:true};

export default function AppearanceProvider({children}) {
    const {user, sessionKey, status: authStatus} = useContext(AuthContext);
    const userId = user?.id;
    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);
    const writes = useRef(new WeakSet());
    const current = sessionKey && snapshot?.sessionKey === sessionKey && snapshot?.userId === userId && snapshot.attempt === attempt ? snapshot : null;
    const status = userId ? current?.status ?? 'loading' : authStatus === 'loading' ? 'loading' : 'guest';

    useEffect(() => {
        if (!userId) return;

        const controller = new AbortController();
        const {signal} = controller;

        async function load() {
            try {
                const settings = await getAppearance(signal);
                if (!signal.aborted) {
                    setSnapshot({userId, sessionKey, attempt, signal, status: 'ready', settings});
                }
            } catch {
                if (!signal.aborted) setSnapshot({userId, sessionKey, attempt, status: 'error'});
            }
        }

        load();
        return () => controller.abort();
    }, [userId, sessionKey, attempt]);

    function retry() {
        setAttempt((value) => value + 1);
    }

    function updateSnapshot(signal, fields) {
        setSnapshot((previous) => previous?.signal === signal && !signal.aborted
            ? {...previous, ...fields}
            : previous);
    }

    async function save(changes) {
        if (status !== 'ready') return;
        const {signal} = current;
        if (signal.aborted || writes.current.has(signal)) return;

        writes.current.add(signal);
        updateSnapshot(signal, {saving: true, error: ''});

        try {
            const settings = await updateAppearance(changes, signal);
            updateSnapshot(signal, {settings});
        } catch (failure) {
            updateSnapshot(signal, {
                error: failure instanceof TypeError ? 'Sunucuya ulaşılamadı.' : 'Tercih kaydedilemedi. Tekrar dene.',
            });
        } finally {
            writes.current.delete(signal);
            updateSnapshot(signal, {saving: false});
        }
    }

    return (
        <AppearanceContext.Provider value={{
            settings: {...defaults,...current?.settings},
            status,
            saving: current?.saving ?? false,
            error: current?.error ?? '',
            save,
            retry,
        }}>
            {children}
        </AppearanceContext.Provider>
    );
}
