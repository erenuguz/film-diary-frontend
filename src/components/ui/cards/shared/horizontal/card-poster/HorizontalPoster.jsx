import HorizontalPosterImage from './card-image/HorizontalPosterImage';

export default function HorizontalPoster({title, posterUrl, href}) {
    return (
        <div className="content-card-poster">
            <HorizontalPosterImage
                title={title}
                posterUrl={posterUrl}
                href={href}
            />
        </div>
    );
}
