import './FilterGroup.css';

export default function FilterGroup({title, children, disabled = false}) {
    return (
        <fieldset className="discover-filter-group" disabled={disabled}>
            <legend className="discover-filter-group__title">{title}</legend>
            <div className="discover-filter-group__body">{children}</div>
        </fieldset>
    );
}
