import './ResultsSummary.css';

export default function ResultsSummary({count, contentLabel, loading, error, onPage}) {
    return (
        <p className="discover-summary" aria-live="polite">
            {loading ? (
                'İçerikler yükleniyor...'
            ) : error ? (
                'İçerikler yüklenemedi.'
            ) : (
                <>
                    {onPage && 'Bu sayfada '}
                    <strong>{count.toLocaleString('tr-TR')}</strong>{' '}
                    {contentLabel} {onPage ? 'gösteriliyor' : 'bulundu'}
                </>
            )}
        </p>
    );
}
