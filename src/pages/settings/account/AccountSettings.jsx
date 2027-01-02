import {useContext} from 'react';
import Input from '@/components/ui/input/Input';
import {AuthContext} from '@/features/auth/AuthContext';
import {displayNameMax, usernameHint, usernamePattern} from '@/features/auth/data/accountRules';
import {updateProfile} from '@/features/settings/api/settingsApi';
import SettingsForm from '../components/settings-form/SettingsForm';
import SettingsOptions from '../components/settings-options/SettingsOptions';
import SettingsSection from '../components/settings-section/SettingsSection';
import {useSettingsAction} from '../hooks/useSettingsAction';

const profileOptions = [
    {label: 'Profil fotoğrafı', description: 'Profilinin yanında görünen fotoğrafı değiştir.', action: 'Değiştir'},
    {label: 'E-posta adresi', description: 'Hesabına bağlı e-posta adresini güncelle.', action: 'Güncelle'},
];

export default function AccountSettings() {
    const {user: {displayName, username, email}, syncProfile} = useContext(AuthContext);
    const action = useSettingsAction();

    async function save(fields) {
        const name = fields.get('displayName').trim();
        if (!name) throw new Error('Görünen ad boş bırakılamaz.');

        const profile = await updateProfile({displayName: name, username: fields.get('username')});
        syncProfile(profile);
    }

    return (
        <SettingsSection title="Hesap Ayarları">
            <SettingsForm key={`${username}:${displayName}`} onSave={save} action={action} submitLabel="Profili kaydet">
                <label>
                    Görünen ad
                    <Input name="displayName" defaultValue={displayName} autoComplete="nickname" maxLength={displayNameMax} required />
                </label>
                <label>
                    Kullanıcı adı
                    <Input name="username" defaultValue={username} autoComplete="username" pattern={usernamePattern} title={usernameHint} required />
                </label>
                <label>
                    E-posta
                    <Input type="email" value={email} readOnly />
                </label>
            </SettingsForm>
            <p className="settings-section__note">Fotoğraf ve e-posta değişikliği henüz kullanıma açık değil.</p>
            <SettingsOptions title="Diğer profil seçenekleri" options={profileOptions} />
        </SettingsSection>
    );
}
