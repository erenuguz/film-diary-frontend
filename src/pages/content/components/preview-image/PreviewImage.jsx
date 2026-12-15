import './PreviewImage.css';

export default function PreviewImage({src, className = ''}) {
    return (
        <span className={`detail-preview-image ${className}`} aria-hidden="true">
            <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                onError={(event) => { event.currentTarget.hidden = true; }}
            />
        </span>
    );
}
