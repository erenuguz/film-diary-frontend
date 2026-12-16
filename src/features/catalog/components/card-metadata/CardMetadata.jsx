import './CardMetadata.css';

export default function CardMetadata({items}) {
    const values = items.filter(Boolean);

    return (
        <p className="content-card-metadata" title={values.join(' · ')}>
            {values.map((value, index) => <span key={`${index}-${value}`}>{value}</span>)}
        </p>
    );
}
