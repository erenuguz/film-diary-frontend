import {useId} from 'react';
import './SettingsSection.css';

export default function SettingsSection({title, children}) {
    const id = useId();

    return (
        <section className="settings-section" aria-labelledby={id}>
            <h1 id={id}>{title}</h1>
            {children}
        </section>
    );
}
