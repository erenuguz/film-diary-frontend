import './ContentMetadata.css';

export default function ContentMetadata({items = []}) {
    if (items.length === 0) {
        return null;
    }

    return (
        <ul className="content-metadata" aria-label="İçerik bilgileri">
            {items.map((item) => (
                <li className="content-metadata__item" key={item}>
                    {item}
                </li>
            ))}
        </ul>
    );
}
