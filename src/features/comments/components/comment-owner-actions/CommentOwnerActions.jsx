import InlineConfirmation from '@/components/ui/inline-confirmation/InlineConfirmation';
import Button from '@/components/ui/button/Button';

export default function CommentOwnerActions({confirming, disabled, onEdit, onDelete, onConfirm, onCancel}) {
    if (confirming) {
        return (
            <InlineConfirmation pending={disabled} onConfirm={onConfirm} onCancel={onCancel}
                confirmLabel="Yorumu sil">
                Bu yorum silinsin mi?
            </InlineConfirmation>
        );
    }

    return (
        <div className="comment-card__actions" role="group" aria-label="Yorum işlemleri">
            <Button size="small" variant="secondary" onClick={onEdit} disabled={disabled}>Düzenle</Button>
            <Button size="small" variant="secondary" onClick={onDelete} disabled={disabled}>Sil</Button>
        </div>
    );
}
