export default function CollectionPlaceholder({title}) {
    return (
        <section className="collection-page" aria-labelledby="collection-page-title">
            <h1 id="collection-page-title">{title}</h1>
            <p>Bu bölüm henüz kullanıma hazır değil.</p>
        </section>
    );
}
