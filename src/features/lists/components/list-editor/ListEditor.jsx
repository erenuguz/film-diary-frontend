import {useEffect, useId, useRef, useState} from 'react';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import './ListEditor.css';

export default function ListEditor({list, submitLabel = 'Oluştur', onSave, onClose}) {
    const dialogRef = useRef(null);
    const titleId = useId();
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        dialogRef.current.showModal();
    }, []);

    function closeEditor() {
        dialogRef.current.close();
        onClose();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (saving) return;
        const form = new FormData(event.currentTarget);
        const name = form.get('name').trim();
        const description = form.get('description').trim();

        if (!name) {
            setError('Liste adı boş bırakılamaz.');
            return;
        }

        setError('');
        setSaving(true);
        try {
            await onSave({name, description});
            dialogRef.current?.close();
        } catch (failure) {
            setError(failure.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="list-editor"
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                if (!saving) closeEditor();
            }}
        >
            <form onSubmit={handleSubmit}>
                <h2 id={titleId}>{list ? 'Listeyi düzenle' : 'Yeni liste oluştur'}</h2>
                <label>
                    Liste adı
                    <Input name="name" defaultValue={list?.name} required maxLength={60} autoFocus />
                </label>
                <label>
                    Açıklama (isteğe bağlı)
                    <textarea name="description" rows={3} defaultValue={list?.description} maxLength={280} />
                </label>
                {error && <p role="alert">{error}</p>}
                <div className="list-editor__actions">
                    <Button variant="secondary" onClick={closeEditor} disabled={saving}>Vazgeç</Button>
                    <Button type="submit" disabled={saving}>{saving ? 'Kaydediliyor…' : submitLabel}</Button>
                </div>
            </form>
        </dialog>
    );
}
