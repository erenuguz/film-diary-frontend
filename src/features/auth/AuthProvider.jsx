import {useEffect, useState} from 'react';
import {AuthContext} from './AuthContext';
import {getCurrentUser, loginUser, logoutUser} from './api/authApi';

export default function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState('loading');

    useEffect(() => {
        const controller = new AbortController();

        async function loadUser() {
            try {
                const account = await getCurrentUser({
                    signal: controller.signal,
                });
                if (controller.signal.aborted) return;

                setUser(account);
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

        setUser(account);
        setStatus('ready');
    }
    async function signOut() {
        await logoutUser();
        clearSession();
    }

    function clearSession() {
        setUser(null);
        setStatus('ready');
    }

    function syncProfile(profile) {
        setUser((current) => current?.id === profile.id ? {...current, ...profile} : current);
    }

    return (
        <AuthContext.Provider value={{user, status, signIn, signOut, clearSession, syncProfile}}>
            {children}
        </AuthContext.Provider>
    );
}
