import {Link} from 'react-router';

export default function VerticalCardInfo({title, href, metadata, status}) {
    return (
        <div className="content-card-info">
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                {metadata}
                {status}
            </div>
        </div>
    );
}
