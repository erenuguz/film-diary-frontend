export default function SmallCardImage({image}) {
    return (
        <span className="small-card__image" aria-hidden="true">
            {image && (
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                />
            )}
        </span>
    );
}
