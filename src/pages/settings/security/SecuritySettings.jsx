import PasswordInput from '@/components/ui/input/PasswordInput';
import {passwordMax, passwordMin} from '@/features/auth/data/accountRules';
import {updatePassword} from '@/features/settings/api/settingsApi';
import SettingsForm from '../components/settings-form/SettingsForm';
import SettingsSection from '../components/settings-section/SettingsSection';
import {useSettingsAction} from '../hooks/useSettingsAction';

export default function SecuritySettings() {
    const action = useSettingsAction();

    async function save(fields, form) {
        const currentPassword = fields.get('currentPassword');
        const newPassword = fields.get('newPassword');

        if (newPassword !== fields.get('confirmPassword')) {
            throw new Error('Yeni şifreler eşleşmiyor.');
        }
        if (newPassword === currentPassword) {
            throw new Error('Yeni şifre mevcut şifreden farklı olmalı.');
        }

        await updatePassword({currentPassword, newPassword});
        form.reset();
    }

    return (
        <SettingsSection title="Güvenlik">
            <h2>Şifre değişikliği</h2>
            <SettingsForm onSave={save} action={action} submitLabel="Şifreyi güncelle">
                <label>
                    Mevcut şifre
                    <PasswordInput name="currentPassword" type="password" autoComplete="current-password" maxLength={passwordMax} required />
                </label>
                <label>
                    Yeni şifre
                    <PasswordInput name="newPassword" type="password" autoComplete="new-password" minLength={passwordMin} maxLength={passwordMax} required />
                </label>
                <label>
                    Yeni şifreyi tekrar gir
                    <PasswordInput name="confirmPassword" type="password" autoComplete="new-password" maxLength={passwordMax} required />
                </label>
                <p className="settings-section__note">En az {passwordMin} karakter kullan.</p>
            </SettingsForm>
        </SettingsSection>
    );
}
