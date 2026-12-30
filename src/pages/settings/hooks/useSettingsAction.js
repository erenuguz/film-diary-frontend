import {useState} from 'react';

export function useSettingsAction() {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');

    async function run(action, successMessage) {
        if (pending) return;

        setPending(true);
        setError('');
        setNotice('');

        try {
            await action();
            setNotice(successMessage);
        } catch (failure) {
            setError(failure instanceof TypeError ? 'Sunucuya ulaşılamadı.' : failure.message);
        } finally {
            setPending(false);
        }
    }

    return {pending, error, notice, run};
}
