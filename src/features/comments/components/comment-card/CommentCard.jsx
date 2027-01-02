import {Link} from 'react-router';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import {commentAnchor} from '../../utils/commentLinks';
import './CommentCard.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {dateStyle: 'medium', timeStyle: 'short'});

export default function CommentCard({comment, href, highlighted}) {
    const details = (
        <>
            <header className="comment-card__header">
                <ProfileAvatar displayName={comment.displayName} />
                <div className="comment-card__identity">
                    <span>{comment.displayName}</span>
                    <small>@{comment.username}</small>
                </div>
                <time dateTime={comment.createdAt}>{dateFormat.format(new Date(comment.createdAt))}</time>
            </header>
            {href && <h2 className="comment-card__title">{comment.contentTitle}</h2>}
            <p className="comment-card__body">{comment.body}</p>
            {href && <span className="comment-card__link-label">Yoruma git <span aria-hidden="true">↗</span></span>}
        </>
    );

    if (href) {
        return <Link className="comment-card comment-card--link" to={href}>{details}</Link>;
    }

    return (
        <article
            className="comment-card"
            id={commentAnchor(comment.id)}
            data-highlighted={highlighted}
            tabIndex={-1}
        >
            {details}
        </article>
    );
}
