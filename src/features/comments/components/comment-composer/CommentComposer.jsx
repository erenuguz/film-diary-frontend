import {useId} from 'react';
import Button from '@/components/ui/button/Button';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import './CommentComposer.css';

export default function CommentComposer({authorName}) {
    const inputId = useId();
    const hintId = useId();

    return (
        <div className="comment-composer">
            <label className="comment-composer__label" htmlFor={inputId}>
                {authorName && <ProfileAvatar displayName={authorName} />}
                Yorum yaz
            </label>
            <textarea
                id={inputId}
                className="comment-composer__field"
                aria-describedby={hintId}
                placeholder="Film veya dizi önerini paylaş…"
                rows={4}
                maxLength={1000}
            />
            <div className="comment-composer__footer">
                <p id={hintId}>Yorum gönderme henüz açık değil.</p>
                <Button size="small" disabled>Yorumu gönder</Button>
            </div>
        </div>
    );
}
