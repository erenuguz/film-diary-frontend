import {useId} from 'react';
import Button from '@/components/ui/button/Button';
import './SettingsOptions.css';

export default function SettingsOptions({title, options}) {
    const id = useId();

    return (
        <div className="settings-options" role="group" aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            <ul>
                {options.map(({label, description, action}) => (
                    <li key={label} className="settings-options__item">
                        <div>
                            <p>{label}</p>
                            <p className="settings-options__description">{description}</p>
                        </div>
                        {action ? (
                            <Button
                                variant="secondary"
                                size="small"
                                aria-label={`${label}: ${action}`}
                                disabled
                            >
                                {action}
                            </Button>
                        ) : (
                            <input
                                type="checkbox"
                                className="settings-options__switch"
                                role="switch"
                                aria-label={label}
                                disabled
                            />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
