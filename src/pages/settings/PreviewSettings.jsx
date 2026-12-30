import SettingsOptions from './components/settings-options/SettingsOptions';
import SettingsSection from './components/settings-section/SettingsSection';

export default function PreviewSettings({title, groups}) {
    return (
        <SettingsSection title={title}>
            <p className="settings-section__note">Bu seçenekler henüz kullanıma açık değil.</p>
            {groups.map(({title, options}) => (
                <SettingsOptions key={title} title={title} options={options} />
            ))}
        </SettingsSection>
    );
}
