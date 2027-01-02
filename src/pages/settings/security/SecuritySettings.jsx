import Input from '@/components/ui/input/Input';
import {passwordMax, passwordMin} from '@/features/auth/data/accountRules';
import {updatePassword} from '@/features/settings/api/settingsApi';
import SettingsForm from '../components/settings-form/SettingsForm';
import SettingsOptions from '../components/settings-options/SettingsOptions';
import SettingsSection from '../components/settings-section/SettingsSection';
import {useSettingsAction} from '../hooks/useSettingsAction';

const securityOptions = [
    {label: 'İki adımlı doğrulama', description: 'Giriş sırasında şifrene ek bir doğrulama adımı kullan.'},
    {label: 'Yeni cihaz uyarısı', description: 'Hesabına yeni bir cihazdan giriş yapıldığında e-posta al.'},
];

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
                    <Input name="currentPassword" type="password" autoComplete="current-password" maxLength={passwordMax} required />
                </label>
                <label>
                    Yeni şifre
                    <Input name="newPassword" type="password" autoComplete="new-password" minLength={passwordMin} maxLength={passwordMax} required />
                </label>
                <label>
                    Yeni şifreyi tekrar gir
                    <Input name="confirmPassword" type="password" autoComplete="new-password" maxLength={passwordMax} required />
                </label>
                <p className="settings-section__note">En az {passwordMin} karakter kullan.</p>
            </SettingsForm>
            <p className="settings-section__note">Ek giriş güvenliği seçenekleri henüz kullanıma açık değil.</p>
            <SettingsOptions title="Giriş güvenliği" options={securityOptions} />
        </SettingsSection>
    );
}
