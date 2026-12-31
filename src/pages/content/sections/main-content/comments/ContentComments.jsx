import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import CommentComposer from '@/features/comments/components/comment-composer/CommentComposer';
import CommentsEmptyState from '@/features/comments/components/comments-empty-state/CommentsEmptyState';
import './ContentComments.css';

export default function ContentComments({contentType}) {
    const {user} = useContext(AuthContext);
    const contentLabel = contentType === 'series' ? 'dizi' : 'film';

    return (
        <section className="content-comments" aria-labelledby="content-comments-title">
            <h2 id="content-comments-title">Yorumlar</h2>
            <CommentComposer
                authorName={user?.displayName}
                placeholder={`Bu ${contentLabel} hakkında ne düşünüyorsun?`}
            />
            <CommentsEmptyState />
        </section>
    );
}
