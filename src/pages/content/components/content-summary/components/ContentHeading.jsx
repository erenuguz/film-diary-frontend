import './ContentHeading.css';

export default function ContentHeading({title, originalTitle, typeLabel}) {
    return (
        <header className="content-heading">
            <span className="content-heading__type">{typeLabel}</span>

            <h1 id="content-title" className="content-heading__title">
                {title}
            </h1>

            {originalTitle && originalTitle !== title && (
                <p className="content-heading__original-title">
                    {originalTitle}
                </p>
            )}
        </header>
    );
}
