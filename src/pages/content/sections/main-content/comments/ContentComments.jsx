import {useCallback, useContext, useEffect} from 'react';
import {useLocation} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import {getContentComments, postComment} from '@/features/comments/api/commentsApi';
import CommentCard from '@/features/comments/components/comment-card/CommentCard';
import CommentComposer from '@/features/comments/components/comment-composer/CommentComposer';
import CommentList from '@/features/comments/components/comment-list/CommentList';
import {useCommentPages} from '@/features/comments/hooks/useCommentPages';
import {commentAnchor, readCommentHash} from '@/features/comments/utils/commentLinks';
import './ContentComments.css';

export default function ContentComments({contentType, contentId}) {
    const {user, status} = useContext(AuthContext);
    const {hash} = useLocation();
    const targetId = readCommentHash(hash);
    const contentLabel = contentType === 'series' ? 'dizi' : 'film';
    const loadPage = useCallback(
        (options) => getContentComments(contentType, contentId, {...options, focus: options.before ? null : targetId}),
        [contentType, contentId, targetId],
    );
    const page = useCommentPages(loadPage);
    const includesTarget = page.items.some(({id}) => id === targetId);
    const items = page.target && !includesTarget ? [page.target, ...page.items] : page.items;
    const targetVisible = Boolean(page.target || includesTarget);

    useEffect(() => {
        if (!targetId || !targetVisible) return;

        const frame = requestAnimationFrame(() => {
            const entry = document.getElementById(commentAnchor(targetId));
            entry?.focus({preventScroll: true});
            entry?.scrollIntoView({block: 'start'});
        });

        return () => cancelAnimationFrame(frame);
    }, [targetId, targetVisible]);

    return (
        <section className="content-comments" aria-labelledby="content-comments-title">
            <h2 id="content-comments-title">Yorumlar</h2>
            {status === 'ready' && (
                <CommentComposer
                    key={user?.id ?? 'guest'}
                    user={user}
                    placeholder={`Bu ${contentLabel} hakkında ne düşünüyorsun?`}
                    submit={(body, signal) => postComment(contentType, contentId, body, signal)}
                    onPosted={page.prepend}
                />
            )}
            {targetId && page.status === 'ready' && !targetVisible && (
                <p role="status">Bağlantıdaki yorum bulunamadı.</p>
            )}
            <CommentList
                page={page}
                items={items}
                renderItem={(comment) => <CommentCard comment={comment} highlighted={comment.id === targetId} />}
            />
        </section>
    );
}
