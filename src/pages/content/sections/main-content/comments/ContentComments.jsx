import {useCallback, useContext, useEffect, useState} from 'react';
import {useLocation} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import {getContentComments, postComment} from '@/features/comments/api/commentsApi';
import CommentCard from '@/features/comments/components/comment-card/CommentCard';
import CommentComposer from '@/features/comments/components/comment-composer/CommentComposer';
import CommentList from '@/features/comments/components/comment-list/CommentList';
import CommentSort from '@/features/comments/components/comment-sort/CommentSort';
import {useCommentPages} from '@/features/comments/hooks/useCommentPages';
import {commentAnchor, readCommentHash} from '@/features/comments/utils/commentLinks';
import './ContentComments.css';

export default function ContentComments({contentType, contentId}) {
    const {user, status} = useContext(AuthContext);
    const {hash} = useLocation();
    const [sort, setSort] = useState('latest');
    const targetId = readCommentHash(hash);
    const contentLabel = contentType === 'series' ? 'dizi' : 'film';
    const loadPage = useCallback(
        (options) => getContentComments(contentType, contentId, {
            ...options, sort, focus: options.before ? null : targetId,
        }),
        [contentType, contentId, targetId, sort],
    );
    const page = useCommentPages(loadPage, user?.id);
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
            <div className="content-comments__heading">
                <h2 id="content-comments-title">
                    Yorumlar{page.totalCount != null && <small> {page.totalCount}</small>}
                </h2>
                <CommentSort value={sort} onChange={setSort} />
            </div>
            {status === 'ready' && (
                <CommentComposer
                    key={user?.id ?? 'guest'}
                    user={user}
                    placeholder={`Bu ${contentLabel} hakkında ne düşünüyorsun?`}
                    submit={(fields, signal) => postComment(contentType, contentId, fields, signal)}
                    onPosted={page.reload}
                />
            )}
            {targetId && page.status === 'ready' && !targetVisible && (
                <p role="status">Bağlantıdaki yorum bulunamadı.</p>
            )}
            <CommentList
                page={page}
                items={items}
                renderItem={(comment) => (
                    <CommentCard comment={comment} user={user} highlighted={comment.id === targetId}
                        onChange={(updated) => page.replaceComment(comment.id, updated)}
                        onVote={(updated) => sort === 'popular' && updated.likeCount !== comment.likeCount
                            ? page.reload()
                            : page.replaceComment(comment.id, updated)} />
                )}
            />
        </section>
    );
}
