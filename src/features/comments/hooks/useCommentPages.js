import {useEffect, useRef, useState} from 'react';

export function useCommentPages(loadPage, viewerId) {
    const [attempt, setAttempt] = useState(0);
    const [snapshot, setSnapshot] = useState(null);
    const pending = useRef(new WeakSet());
    const current = snapshot?.loadPage === loadPage
        && snapshot.attempt === attempt
        && snapshot.viewerId === viewerId
        ? snapshot : null;

    useEffect(() => {
        const controller = new AbortController();
        const {signal} = controller;

        loadPage({signal}).then(
            (page) => {
                if (!signal.aborted) {
                    setSnapshot({...page, loadPage, attempt, viewerId, signal, status: 'ready'});
                }
            },
            () => {
                if (!signal.aborted) setSnapshot({loadPage, attempt, viewerId, status: 'error'});
            },
        );

        return () => controller.abort();
    }, [loadPage, attempt, viewerId]);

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
                ? {...previous, items: [...previous.items, ...page.items.filter(
                    ({id}) => !previous.items.some((item) => item.id === id),
                )], nextCursor: page.nextCursor}
                : previous);
        } catch {
            update({moreError: true});
        } finally {
            pending.current.delete(signal);
            update({loadingMore: false});
        }
    }

    function replaceComment(id, comment) {
        setSnapshot((previous) => {
            if (!current?.signal || previous?.signal !== current.signal || current.signal.aborted) return previous;

            return {
                ...previous,
                items: previous.items.flatMap((item) => item.id !== id ? [item] : comment ? [comment] : []),
                target: previous.target?.id === id ? comment : previous.target,
                totalCount: !comment && previous.totalCount != null
                    ? Math.max(0, previous.totalCount - 1)
                    : previous.totalCount,
            };
        });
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
        totalCount: current?.totalCount ?? null,
        replaceComment,
    };
}
