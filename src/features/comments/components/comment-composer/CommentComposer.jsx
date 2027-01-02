import {useEffect, useId, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import ProfileAvatar from '@/features/auth/components/profile-avatar/ProfileAvatar';
import './CommentComposer.css';

const maximumLength = 1000;

export default function CommentComposer({user, placeholder, submit, onPosted}) {
    const inputId = useId();
    const request = useRef(null);
    const [body, setBody] = useState('');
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
            const comment = await submit(body.trim(), controller.signal);
            if (controller.signal.aborted) return;
            setBody('');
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
        <form className="comment-composer" onSubmit={send}>
            <label className="comment-composer__label" htmlFor={inputId}>
                <ProfileAvatar displayName={user.displayName} />
                Yorum yaz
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
            {error && <p role="alert">{error}</p>}
            <div className="comment-composer__footer">
                <p>{body.length} / {maximumLength}</p>
                <Button type="submit" size="small" disabled={saving || !body.trim()}>
                    {saving ? 'Gönderiliyor…' : 'Yorumu gönder'}
                </Button>
            </div>
        </form>
    );
}
