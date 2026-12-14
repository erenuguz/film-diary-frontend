import './ContentBackdrop.css';

export default function ContentBackdrop({url}) {
    if (!url) return null;

    return (
        <img
            className="content-backdrop"
            src={url}
            alt=""
            fetchPriority="high"
            decoding="async"
        />
    );
}
