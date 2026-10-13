import {useId} from 'react';
import './Select.css';

export default function Select({label, options, id, className = '', ...rest}) {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    const classes = ['select-field', className].filter(Boolean).join(' ');

    return (
        <div className={classes}>
            <label htmlFor={selectId} className="select-field__label">
                {label}
            </label>

            <select {...rest} id={selectId} className="select-field__control">
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
