import DetailSection from '@/pages/content/components/detail-section/DetailSection';
import CastList from './cast-list/CastList';
import './CastSection.css';

export default function CastSection({cast, failed}) {
    return (
        <DetailSection id="detail-cast" title="Oyuncular">
            {cast?.length ? (
                <CastList cast={cast} />
            ) : (
                <p className="detail-cast__message" role="status">
                    {failed ? 'Oyuncu bilgileri alınamadı.' : cast ? 'Oyuncu bilgisi bulunamadı.' : 'Oyuncular yükleniyor…'}
                </p>
            )}
        </DetailSection>
    );
}
