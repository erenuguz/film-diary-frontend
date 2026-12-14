import './ContentFacts.css';

export default function ContentFacts({facts}) {
    return (
        <section className="content-facts" aria-labelledby="detail-facts-title">
            <h3 id="detail-facts-title">İçerik bilgileri</h3>
            <dl>
                {facts.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
