import {Link} from 'react-router';
import CardMetadata from '../../card-metadata/CardMetadata';

export default function VerticalCardInfo({content, href, contentType}) {
    const {title} = content;
    return (
        <div className="content-card-info">
            <h3 className="content-card-info__title">
                <Link to={href} title={title}>{title}</Link>
            </h3>
            <div className="content-card-info__metadata">
                <CardMetadata content={content} contentType={contentType} />
            </div>
        </div>
    );
}
