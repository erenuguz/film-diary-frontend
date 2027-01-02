import {useContext, useEffect, useState} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {getModerationAccess} from '../api/commentsApi';

export function useModerationAccess() {
    const {user} = useContext(AuthContext);
    const userId = user?.id;
    const [access, setAccess] = useState(null);

    useEffect(() => {
        if (!userId) return;
        const controller = new AbortController();
        getModerationAccess(controller.signal).then(
            ({allowed}) => { if (!controller.signal.aborted) setAccess({userId, allowed}); },
            () => { if (!controller.signal.aborted) setAccess({userId, allowed: false}); },
        );

        return () => controller.abort();
    }, [userId]);

    return Boolean(userId && access?.userId === userId && access.allowed);
}
