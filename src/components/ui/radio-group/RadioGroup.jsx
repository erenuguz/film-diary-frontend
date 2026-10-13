import {useId} from 'react';
import './RadioGroup.css';

export default function RadioGroup({
    label,
    options,
    defaultValue,
    value,
    onChange,
}) {
    const groupName = useId();

    return (
        <fieldset className="radio-group">
            <legend className="radio-group__label">{label}</legend>

            <div className="radio-group__options">
                {options.map((option) => (
                    <label key={option.value} className="radio-group__option">
                        <input
                            type="radio"
                            name={groupName}
                            value={option.value}
                            checked={
                                value !== undefined
                                    ? value === option.value
                                    : undefined
                            }
                            defaultChecked={
                                value === undefined
                                    ? option.value === defaultValue
                                    : undefined
                            }
                            onChange={
                                onChange
                                    ? () => onChange(option.value)
                                    : undefined
                            }
                        />

                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
