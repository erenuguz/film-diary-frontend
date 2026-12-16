import './ContentMetadata.css';

export default function ContentMetadata({items = [], genres = []}) {
    if (items.length === 0 && genres.length === 0) return null;

    return (
        <ul className="content-metadata" aria-label="İçerik bilgileri">
            {items.map((item) => (
                <li className="content-metadata__item" key={item}>{item}</li>
            ))}
            {genres.map((genre) => (
                <li className="content-metadata__item content-metadata__item--genre" key={genre}>
                    {genre}
                </li>
            ))}
        </ul>
    );
}
