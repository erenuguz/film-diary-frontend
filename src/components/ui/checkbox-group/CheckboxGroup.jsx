import {useId} from 'react';
import './CheckboxGroup.css';

export default function CheckboxGroup({label, options, defaultValues = []}) {
    const groupName = useId();

    return (
        <fieldset className="checkbox-group">
            <legend className="checkbox-group__label">{label}</legend>

            <div className="checkbox-group__options">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className="checkbox-group__option"
                    >
                        <input
                            type="checkbox"
                            name={groupName}
                            value={option.value}
                            defaultChecked={defaultValues.includes(
                                option.value
                            )}
                        />

                        <span>{option.label}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
