import './SectionHeader.css';
import {Link} from 'react-router';

export default function SectionHeader({
    title,
    titleId,
    description,
    linkLabel,
    linkHref,
    as: Heading = 'h2',
}) {
    return (
        <header className="section-header">
            <div className="section-header__text">
                <Heading id={titleId} className="section-header__title">
                    {title}
                </Heading>

                {description && (
                    <p className="section-header__description">{description}</p>
                )}
            </div>

            {linkLabel && linkHref && (
                <Link to={linkHref} className="section-header__link">
                    {linkLabel}
                </Link>
            )}
        </header>
    );
}
