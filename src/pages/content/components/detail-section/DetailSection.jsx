import './DetailSection.css';

export default function DetailSection({id, title, action, children}) {
    return (
        <section className="detail-section" id={id} aria-labelledby={`${id}-title`}>
            <header className="detail-section__header">
                <h2 id={`${id}-title`}>{title}</h2>
                {action}
            </header>
            {children}
        </section>
    );
}
