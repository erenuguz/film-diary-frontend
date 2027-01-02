export default function AppearanceChoices({label, name, options, value, onChoose}) {
    return (
        <fieldset className="settings-section__choice">
            <legend>{label}</legend>
            <div className="settings-section__theme-options">
                {options.map((option) => (
                    <label key={option.value}>
                        {option.label}
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChoose(name, option.value)}
                        />
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
