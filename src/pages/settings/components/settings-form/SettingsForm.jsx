import Button from '@/components/ui/button/Button';
import './SettingsForm.css';

export default function SettingsForm({children, onSave, action, submitLabel}) {
    function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = new FormData(form);
        action.run(() => onSave(fields, form), 'Değişiklik kaydedildi.');
    }

    return (
        <form className="settings-form" onSubmit={submit}>
            <fieldset disabled={action.pending}>
                {children}
                <Button type="submit">{action.pending ? 'Kaydediliyor…' : submitLabel}</Button>
            </fieldset>
            {action.error && <p role="alert">{action.error}</p>}
            {action.notice && <p role="status">{action.notice}</p>}
        </form>
    );
}
