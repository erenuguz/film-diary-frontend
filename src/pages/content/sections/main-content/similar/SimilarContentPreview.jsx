import Button from '@/components/ui/button/Button';
import PreviewTiles from './preview-tiles/PreviewTiles';
import './SimilarContentPreview.css';

export default function SimilarContentPreview({contentType, data: items, loading, error, retry}) {
    return (
        <section className="detail-similar-section" id="detail-similar" aria-labelledby="detail-similar-title">
            <header>
                <h2 id="detail-similar-title">Benzer İçerikler</h2>
            </header>
            {loading && <p role="status">Benzer içerikler yükleniyor…</p>}
            {error && (
                <div>
                    <p role="status">Benzer içerikler şu anda getirilemedi.</p>
                    <Button onClick={retry} variant="secondary" size="small">Tekrar dene</Button>
                </div>
            )}
            {items?.length === 0 && <p>Benzer içerik bulunamadı.</p>}
            {items?.length > 0 && <PreviewTiles items={items} contentType={contentType} />}
        </section>
    );
}
