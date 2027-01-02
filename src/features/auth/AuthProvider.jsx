import {useEffect, useState} from 'react';
import {AuthContext} from './AuthContext';
import {getCurrentUser, loginUser, logoutUser} from './api/authApi';

export default function AuthProvider({children}) {
    const [session, setSession] = useState(null);
    const user = session?.user ?? null;
    const [status, setStatus] = useState('loading');

    useEffect(() => {
        const controller = new AbortController();

        async function loadUser() {
            try {
                const account = await getCurrentUser({
                    signal: controller.signal,
                });
                if (controller.signal.aborted) return;

                setSession(account ? {user: account, key: {}} : null);
                setStatus('ready');
            } catch {
                if (!controller.signal.aborted) {
                    setStatus('error');
                }
            }
        }

        loadUser();

        return () => controller.abort();
    }, []);

    async function signIn(email, password) {
        await loginUser(email, password);

        const account = await getCurrentUser();
        if (!account) {
            throw new Error('Oturum açılamadı. Lütfen tekrar dene.');
        }

        setSession(account ? {user: account, key: {}} : null);
        setStatus('ready');
    }
    async function signOut() {
        await logoutUser();
        clearSession();
    }

    function clearSession() {
        setSession(null);
        setStatus('ready');
    }

    function syncProfile(profile) {
        setSession((current) => current?.user.id === profile.id
            ? {...current, user: {...current.user, ...profile}}
            : current);
    }

    return (
        <AuthContext.Provider value={{user, sessionKey: session?.key, status, signIn, signOut, clearSession, syncProfile}}>
            {children}
        </AuthContext.Provider>
    );
}
