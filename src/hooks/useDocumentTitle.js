import {useEffect} from 'react';

export function useDocumentTitle(title) {
    useEffect(() => {
        if (!title) return;
        document.title = `${title} · Film Diary`;
        return () => { document.title = 'Film Diary'; };
    }, [title]);
}
