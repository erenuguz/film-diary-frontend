import './FilterGroup.css';

export default function FilterGroup({title, caption, children, disabled = false}) {
    return (
        <fieldset className="discover-filter-group" disabled={disabled}>
            <legend className="discover-filter-group__title">
                {title}
                {caption && <span className="discover-filter-group__caption">{caption}</span>}
            </legend>
            <div className="discover-filter-group__body">{children}</div>
        </fieldset>
    );
}
