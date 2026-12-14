import DetailSection from './DetailSection';
import PreviewImage from './PreviewImage';
import './SeasonsPreview.css';

export default function SeasonsPreview({series}) {
    return (
        <DetailSection id="detail-seasons" title="Sezonlar ve Bölümler">
            <div className="detail-seasons">
                <div className="detail-seasons__progress">
                    <span>İzleme ilerlemesi</span>
                    <strong>{series.watched} / {series.total}</strong>
                    <progress aria-label="Örnek izleme ilerlemesi" value={series.watched} max={series.total} />
                </div>
                <ul className="detail-seasons__tabs" aria-label="Örnek sezonlar">
                    {Array.from({length: series.count}, (_, i) => (
                        <li key={i} data-active={i === 0}>{i + 1}. Sezon</li>
                    ))}
                </ul>
                <ol className="detail-seasons__episodes">
                    {series.episodes.map(({title, code, minutes, image, watched}) => (
                        <li key={code}>
                            <PreviewImage src={image} />
                            <div><strong>{title}</strong><span>{code} · {minutes} dk</span></div>
                            <span className="detail-seasons__status">{watched ? '✓ İzlendi' : 'İzlenmedi'}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </DetailSection>
    );
}
