import DetailSection from './DetailSection';
import PreviewTiles from './PreviewTiles';

export default function SimilarContentPreview({items}) {
    return (
        <DetailSection id="detail-similar" title="Benzer İçerikler">
            <PreviewTiles items={items} variant="similar" />
        </DetailSection>
    );
}
