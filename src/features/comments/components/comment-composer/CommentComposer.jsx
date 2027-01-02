import {useEffect, useId, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import './CommentComposer.css';

const maximumLength = 1000;

export default function CommentComposer({user, placeholder, submit, onPosted, initialComment, onCancel}) {
    const inputId = useId();
    const request = useRef(null);
    const [body, setBody] = useState(initialComment?.body ?? '');
    const [spoiler, setSpoiler] = useState(Boolean(initialComment?.spoiler));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => () => request.current?.abort(), []);

    async function send(event) {
        event.preventDefault();
        if (request.current || !body.trim()) return;

        const controller = new AbortController();
        request.current = controller;
        setSaving(true);
        setError('');

        try {
            const comment = await submit({body: body.trim(), spoiler}, controller.signal);
            if (controller.signal.aborted) return;
            setBody('');
            setSpoiler(false);
            onPosted(comment);
        } catch (failure) {
            if (!controller.signal.aborted) setError(failure.message || 'Yorum gönderilemedi.');
        } finally {
            request.current = null;
            if (!controller.signal.aborted) setSaving(false);
        }
    }

    if (!user) {
        return (
            <div className="comment-composer comment-composer--guest">
                <p>Yorum yazmak için giriş yap.</p>
                <Button size="small" popoverTarget="header-login-popover">Giriş Yap</Button>
            </div>
        );
    }

    return (
        <form className={initialComment ? "comment-composer comment-composer--inline" : "comment-composer"} onSubmit={send}>
            <label className="comment-composer__label" htmlFor={inputId}>
                {!initialComment && <ProfileAvatar displayName={user.displayName} />}
                {initialComment ? 'Yorumu düzenle' : 'Yorum yaz'}
            </label>
            <textarea
                id={inputId}
                className="comment-composer__field"
                placeholder={placeholder}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={4}
                maxLength={maximumLength}
                disabled={saving}
                required
            />
            <label className="comment-composer__spoiler">
                <input type="checkbox" checked={spoiler} disabled={saving}
                    onChange={(event) => setSpoiler(event.target.checked)} />
                Spoiler içeriyor
            </label>
            {error && <p role="alert">{error}</p>}
            <div className="comment-composer__footer">
                <p>{body.length} / {maximumLength}</p>
                <div className="comment-composer__buttons">
                    {onCancel && <Button size="small" variant="secondary" onClick={onCancel} disabled={saving}>Vazgeç</Button>}
                    <Button type="submit" size="small" disabled={saving || !body.trim()}>
                        {saving ? 'Kaydediliyor…' : initialComment ? 'Değişiklikleri kaydet' : 'Yorumu gönder'}
                    </Button>
                </div>
            </div>
        </form>
    );
}
