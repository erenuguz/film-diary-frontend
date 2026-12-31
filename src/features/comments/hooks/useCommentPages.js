import {useEffect, useRef, useState} from 'react';

export function useCommentPages(loadPage) {
    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);
    const pending = useRef(new WeakSet());
    const current = snapshot?.loadPage === loadPage && snapshot.attempt === attempt ? snapshot : null;

    useEffect(() => {
        const controller = new AbortController();
        const {signal} = controller;

        loadPage({signal}).then(
            (page) => {
                if (!signal.aborted) {
                    setSnapshot({...page, loadPage, attempt, signal, status: 'ready'});
                }
            },
            () => {
                if (!signal.aborted) setSnapshot({loadPage, attempt, status: 'error'});
            },
        );

        return () => controller.abort();
    }, [loadPage, attempt]);

    function reload() {
        setAttempt((value) => value + 1);
    }

    async function loadMore() {
        if (!current?.nextCursor || current.signal.aborted || pending.current.has(current.signal)) return;
        const {signal, nextCursor} = current;
        pending.current.add(signal);

        function update(fields) {
            setSnapshot((previous) => previous?.signal === signal && !signal.aborted
                ? {...previous, ...fields}
                : previous);
        }

        update({loadingMore: true, moreError: false});
        try {
            const page = await loadPage({before: nextCursor, signal});
            setSnapshot((previous) => previous?.signal === signal && !signal.aborted
                ? {...previous, items: [...previous.items, ...page.items], nextCursor: page.nextCursor}
                : previous);
        } catch {
            update({moreError: true});
        } finally {
            pending.current.delete(signal);
            update({loadingMore: false});
        }
    }

    function prepend(comment) {
        if (current?.status !== 'ready') {
            reload();
            return;
        }

        setSnapshot((previous) => previous?.signal === current.signal && !current.signal.aborted
            ? {...previous, items: [comment, ...previous.items.filter(({id}) => id !== comment.id)]}
            : previous);
    }

    return {
        items: current?.items ?? [],
        target: current?.target ?? null,
        status: current?.status ?? 'loading',
        hasMore: Boolean(current?.nextCursor),
        loadingMore: current?.loadingMore ?? false,
        moreError: current?.moreError ?? false,
        reload,
        loadMore,
        prepend,
    };
}
