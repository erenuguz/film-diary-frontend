import {useId, cloneElement} from 'react';
import './FormField.css';

export default function FormField({label, hint, error, children}) {
    const generatedId = useId();
    const id = children.props.id ?? generatedId;
    const describedBy = [children.props['aria-describedby'], hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ');
    return <div className="form-field">
        <label htmlFor={id}>{label}</label>
        {cloneElement(children, {id, 'aria-invalid': error ? true : children.props['aria-invalid'], 'aria-describedby': describedBy || undefined})}
        {hint && <small id={id + '-hint'}>{hint}</small>}
        {error && <p id={id + '-error'} role="alert">{error}</p>}
    </div>;
}
