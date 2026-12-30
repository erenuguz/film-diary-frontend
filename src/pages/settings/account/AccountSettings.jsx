import {useContext} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';
import SettingsOptions from '../components/settings-options/SettingsOptions';
import SettingsSection from '../components/settings-section/SettingsSection';

const profileOptions = [
    {label: 'Profil fotoğrafı', description: 'Profilinin yanında görünen fotoğrafı değiştir.', action: 'Değiştir'},
    {label: 'Profil bilgileri', description: 'Görünen adını ve kullanıcı adını düzenle.', action: 'Düzenle'},
    {label: 'E-posta adresi', description: 'Hesabına bağlı e-posta adresini güncelle.', action: 'Güncelle'},
];

export default function AccountSettings() {
    const {user: {displayName, username, email}} = useContext(AuthContext);

    return (
        <SettingsSection title="Hesap Ayarları">
            <dl className="settings-section__rows">
                <div className="settings-section__row">
                    <dt>Görünen ad</dt>
                    <dd>{displayName}</dd>
                </div>
                <div className="settings-section__row">
                    <dt>Kullanıcı adı</dt>
                    <dd>@{username}</dd>
                </div>
                <div className="settings-section__row">
                    <dt>E-posta</dt>
                    <dd>{email}</dd>
                </div>
            </dl>
            <p className="settings-section__note">Profil bilgilerini düzenleme seçenekleri henüz kullanıma açık değil.</p>
            <SettingsOptions title="Profili düzenle" options={profileOptions} />
        </SettingsSection>
    );
}
