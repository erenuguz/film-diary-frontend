import './ContentPoster.css';

export default function ContentPoster({posterUrl, title}) {
    if (!posterUrl) {
        return null;
    }

    return (
        <img
            className="content-poster"
            src={posterUrl}
            alt={`${title} afişi`}
        />
    );
}
