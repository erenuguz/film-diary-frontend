import './ContentPoster.css';

export default function ContentPoster({posterUrl, title}) {
    if (!posterUrl) {
        return <div className="content-poster content-poster--empty">Afiş yok</div>;
    }

    return (
        <img
            className="content-poster"
            src={posterUrl}
            alt={`${title} afişi`}
            decoding="async"
        />
    );
}
