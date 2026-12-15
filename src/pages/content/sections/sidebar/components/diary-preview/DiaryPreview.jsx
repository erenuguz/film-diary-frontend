import Button from '@/components/ui/button/Button';
import SidebarPanel from '../sidebar-panel/SidebarPanel';
import './DiaryPreview.css';

export default function DiaryPreview({diary}) {
    return (
        <SidebarPanel id="content-diary-title" title="Günlüğüm" preview>
            <p className="detail-diary__status"><span aria-hidden="true">✓</span> {diary.status}</p>
            <dl className="detail-diary">
                <div><dt>Puanım</dt><dd>{diary.score} / 10</dd></div>
                <div><dt>İzleme tarihi</dt><dd>12 Ara 2026</dd></div>
                <div><dt>Notum</dt><dd className="detail-diary__note">{diary.note}</dd></div>
            </dl>
            <Button variant="secondary" size="small" fullWidth disabled>Günlüğe not ekle</Button>
        </SidebarPanel>
    );
}
