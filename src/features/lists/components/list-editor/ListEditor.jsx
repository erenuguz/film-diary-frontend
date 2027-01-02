import {useState} from 'react';
import Modal from '@/components/ui/modal/Modal';
import Textarea from '@/components/ui/input/Textarea';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import './ListEditor.css';

export default function ListEditor({list, submitLabel = 'Oluştur', onSave, onClose}) {
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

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
        } catch (failure) {
            setError(failure.message);
        } finally {
            setSaving(false);
        }
    }

    return (
        <Modal title={list ? 'Listeyi düzenle' : 'Yeni liste oluştur'} onClose={onClose} pending={saving} className="list-editor">
            <form onSubmit={handleSubmit}>
                <label>
                    Liste adı
                    <Input name="name" defaultValue={list?.name} required maxLength={60} autoFocus />
                </label>
                <label>
                    Açıklama (isteğe bağlı)
                    <Textarea name="description" rows={3} defaultValue={list?.description} maxLength={280} />
                </label>
                {error && <p role="alert">{error}</p>}
                <div className="list-editor__actions">
                    <Button variant="secondary" onClick={onClose} disabled={saving}>Vazgeç</Button>
                    <Button type="submit" loading={saving} loadingLabel="Kaydediliyor…">{submitLabel}</Button>
                </div>
            </form>
        </Modal>
    );
}
