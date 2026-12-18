import Button from '@/components/ui/button/Button';
import {useSimilarContent} from '@/features/catalog/hooks/useSimilarContent';
import DetailSection from '@/pages/content/components/detail-section/DetailSection';
import PreviewTiles from './preview-tiles/PreviewTiles';

export default function SimilarContentPreview({contentType, contentId}) {
    const {data: items, loading, error, retry} = useSimilarContent(contentType, contentId);

    return (
        <DetailSection id="detail-similar" title="Benzer İçerikler">
            {loading && <p role="status">Benzer içerikler yükleniyor…</p>}
            {error && (
                <div>
                    <p role="status">Benzer içerikler şu anda getirilemedi.</p>
                    <Button onClick={retry} variant="secondary" size="small">Tekrar dene</Button>
                </div>
            )}
            {items?.length === 0 && <p>Benzer içerik bulunamadı.</p>}
            {items?.length > 0 && <PreviewTiles items={items} contentType={contentType} />}
        </DetailSection>
    );
}
