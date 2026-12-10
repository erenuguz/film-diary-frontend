import './ResultsSummary.css';

export default function ResultsSummary({count, contentLabel, loading, error}) {
    return (
        <p className="discover-summary" aria-live="polite">
            {loading ? (
                'İçerikler yükleniyor...'
            ) : error ? (
                'İçerikler yüklenemedi.'
            ) : (
                <>
                    <strong>{count.toLocaleString('tr-TR')}</strong>{' '}
                    {contentLabel} bulundu
                </>
            )}
        </p>
    );
}
