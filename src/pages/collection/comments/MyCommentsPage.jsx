import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import {getMyComments} from '@/features/comments/api/commentsApi';
import CommentCard from '@/features/comments/components/comment-card/CommentCard';
import CommentList from '@/features/comments/components/comment-list/CommentList';
import {useCommentPages} from '@/features/comments/hooks/useCommentPages';
import {commentHref} from '@/features/comments/utils/commentLinks';
import './MyCommentsPage.css';

export default function MyCommentsPage() {
    const {user} = useContext(AuthContext);
    const page = useCommentPages(getMyComments, user?.id);

    return (
        <section className="collection-page my-comments" aria-labelledby="my-comments-title">
            <h1 id="my-comments-title">Yorumlarım</h1>
            <CommentList
                page={page}
                emptyTitle="Henüz yorum yazmadın"
                renderItem={(comment) => (
                    <CommentCard comment={comment} href={commentHref(comment)} user={user}
                        onChange={(updated) => page.replaceComment(comment.id, updated)} />
                )}
            />
        </section>
    );
}
