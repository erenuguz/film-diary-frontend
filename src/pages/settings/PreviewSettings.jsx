import SettingsOptions from './components/settings-options/SettingsOptions';

export default function PreviewSettings({title, groups}) {
    return (
        <section className="settings-section" aria-labelledby="preview-settings-title">
            <h1 id="preview-settings-title">{title}</h1>
            <p className="settings-section__note">Bu seçenekler henüz kullanıma açık değil.</p>
            {groups.map(({title, options}) => (
                <SettingsOptions key={title} title={title} options={options} />
            ))}
        </section>
    );
}
