import {Link} from 'react-router';

export default function HorizontalCardMetadata({title, href, metadata, status}) {
    return (
        <>
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                {metadata}
                {status}
            </div>
        </>
    );
}
