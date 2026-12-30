import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import CommentComposer from '@/features/comments/components/comment-composer/CommentComposer';
import CommentsEmptyState from '@/features/comments/components/comments-empty-state/CommentsEmptyState';
import './DiscoverComments.css';

export default function DiscoverComments() {
    const {user} = useContext(AuthContext);

    return (
        <section className="discover-comments" aria-labelledby="discover-comments-title">
            <h2 id="discover-comments-title">Yorumlar</h2>
            <CommentComposer authorName={user?.displayName} />
            <CommentsEmptyState />
        </section>
    );
}
