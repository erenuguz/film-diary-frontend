import {useCallback, useState} from 'react';
import {getSimilarContent} from '@/features/catalog/api/contentApi';
import {useVisibleCatalogResource} from '@/features/catalog/hooks/useVisibleCatalogResource';
import Button from '@/components/ui/button/Button';
import PreviewTiles from './preview-tiles/PreviewTiles';
import './SimilarContentPreview.css';

export default function SimilarContentPreview({contentType, contentId}) {
    const [attempt, setAttempt] = useState(0);
    const loadSimilar = useCallback(
        (signal) => getSimilarContent(contentType, contentId, signal),
        [contentType, contentId]
    );
    const {
        ref,
        data: items,
        loading,
        failed,
    } = useVisibleCatalogResource(
        `similar:${contentType}:${contentId}:${attempt}`,
        loadSimilar
    );

    return (
        <section
            ref={ref}
            className="detail-similar-section"
            id="detail-similar"
            aria-labelledby="detail-similar-title"
        >
            <header>
                <h2 id="detail-similar-title">Benzer İçerikler</h2>
            </header>
            {loading && <p role="status">Benzer içerikler yükleniyor…</p>}
            {failed && (
                <div>
                    <p role="alert">Benzer içerikler şu anda getirilemedi.</p>
                    <Button
                        onClick={() => setAttempt((current) => current + 1)}
                        variant="secondary"
                        size="small"
                    >
                        Tekrar dene
                    </Button>
                </div>
            )}
            {items?.length === 0 && <p>Benzer içerik bulunamadı.</p>}
            {items?.length > 0 && (
                <PreviewTiles
                    key={`${contentType}:${contentId}`}
                    items={items}
                    contentType={contentType}
                />
            )}
        </section>
    );
}
