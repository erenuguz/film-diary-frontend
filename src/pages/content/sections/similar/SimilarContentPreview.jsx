import DetailSection from '../../components/detail-section/DetailSection';
import PreviewTiles from './components/preview-tiles/PreviewTiles';

export default function SimilarContentPreview({items}) {
    return (
        <DetailSection id="detail-similar" title="Benzer İçerikler">
            <PreviewTiles items={items} />
        </DetailSection>
    );
}
