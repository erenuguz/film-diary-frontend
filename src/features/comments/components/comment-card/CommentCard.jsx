import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router';
import {profileHref} from '@/features/profiles/api/profilesApi';
import Button from '@/components/ui/button/Button';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import {deleteComment, updateComment, voteOnComment} from '../../api/commentsApi';
import {commentAnchor} from '../../utils/commentLinks';
import CommentComposer from '../comment-composer/CommentComposer';
import CommentOwnerActions from '../comment-owner-actions/CommentOwnerActions';
import CommentReport from '../comment-report/CommentReport';
import CommentVotes from '../comment-votes/CommentVotes';
import './CommentCard.css';

const dateFormat = new Intl.DateTimeFormat('tr-TR', {dateStyle: 'medium', timeStyle: 'short'});

export default function CommentCard({comment, href, highlighted, user, onChange, onVote = onChange}) {
    const [editing, setEditing] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const [revealed, setRevealed] = useState(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const request = useRef(null);
    const owner = user?.username === comment.username;

    useEffect(() => () => request.current?.abort(), []);

    async function run(action, onSuccess) {
        if (request.current) return;
        const controller = new AbortController();
        request.current = controller;
        setPending(true);
        setError('');
        try {
            const result = await action(controller.signal);
            if (!controller.signal.aborted) onSuccess(result);
        } catch (failure) {
            if (!controller.signal.aborted) setError(failure.message || 'İşlem tamamlanamadı.');
        } finally {
            request.current = null;
            if (!controller.signal.aborted) setPending(false);
        }
    }

    function openEditor() {
        setError('');
        setEditing(true);
    }

    return (
        <article className="comment-card" id={href ? undefined : commentAnchor(comment.id)}
            data-highlighted={highlighted} tabIndex={href ? undefined : -1}>
            <header className="comment-card__header">
                <ProfileAvatar displayName={comment.displayName} />
                <div className="comment-card__identity">
                    <Link to={profileHref(comment.username)}>{comment.displayName}</Link>
                    <small>@{comment.username}</small>
                </div>
                <div className="comment-card__dates">
                    <time dateTime={comment.createdAt}>{dateFormat.format(new Date(comment.createdAt))}</time>
                    {comment.updatedAt && (
                        <time dateTime={comment.updatedAt} title={dateFormat.format(new Date(comment.updatedAt))}>
                            Düzenlendi
                        </time>
                    )}
                </div>
            </header>
            {href && <h2 className="comment-card__title"><Link to={href}>{comment.contentTitle}</Link></h2>}
            {editing ? (
                <CommentComposer user={user} initialComment={comment}
                    onCancel={() => setEditing(false)}
                    submit={(fields, signal) => updateComment(comment.id, fields, signal)}
                    onPosted={(updated) => {
                        setEditing(false);
                        setRevealed(false);
                        onChange(updated);
                    }} />
            ) : (
                <>
                    {comment.spoiler && (
                        <div className="comment-card__actions">
                            <span>Spoiler içeriyor</span>
                            <Button size="small" variant="secondary" aria-expanded={revealed}
                                aria-controls={`spoiler-${comment.id}`}
                                onClick={() => setRevealed((current) => !current)}>
                                {revealed ? 'Yorumu gizle' : 'Yorumu göster'}
                            </Button>
                        </div>
                    )}
                    <div id={`spoiler-${comment.id}`} hidden={comment.spoiler && !revealed}>
                        <p className="comment-card__body">{comment.body}</p>
                    </div>
                    <footer className="comment-card__footer">
                        <CommentVotes comment={comment} canVote={Boolean(user)} disabled={pending || confirming}
                            onVote={(value) => run((signal) => voteOnComment(comment.id, value, signal), onVote)} />
                        {user && !owner && <CommentReport key={user.id} id={comment.id} />}
                        {owner && (
                            <CommentOwnerActions confirming={confirming} disabled={pending}
                                onEdit={openEditor}
                                onDelete={() => {
                                    setError('');
                                    setConfirming(true);
                                }}
                                onCancel={() => setConfirming(false)}
                                onConfirm={() => run(
                                    (signal) => deleteComment(comment.id, signal),
                                    () => onChange(null),
                                )} />
                        )}
                    </footer>
                    {error && <p role="alert">{error}</p>}
                </>
            )}
            {href && <Link className="comment-card__link-label" to={href}>Yoruma git <span aria-hidden="true">↗</span></Link>}
        </article>
    );
}
