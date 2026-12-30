import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import SettingsOptions from '../components/settings-options/SettingsOptions';

const securityOptions = [
    {label: 'İki adımlı doğrulama', description: 'Giriş sırasında şifrene ek bir doğrulama adımı kullan.'},
    {label: 'Yeni cihaz uyarısı', description: 'Hesabına yeni bir cihazdan giriş yapıldığında e-posta al.'},
];

export default function SecuritySettings() {
    return (
        <section className="settings-section" aria-labelledby="security-settings-title">
            <h1 id="security-settings-title">Güvenlik</h1>
            <p className="settings-section__note">Bu güvenlik seçenekleri henüz kullanıma açık değil.</p>
            <div className="settings-section__password">
                <h2 id="password-settings-title">Şifreyi güncelle</h2>
                <fieldset disabled aria-labelledby="password-settings-title">
                    <label>
                        Mevcut şifre
                        <Input type="password" autoComplete="current-password" />
                    </label>
                    <label>
                        Yeni şifre
                        <Input type="password" autoComplete="new-password" />
                    </label>
                    <label>
                        Yeni şifreyi tekrar gir
                        <Input type="password" autoComplete="new-password" />
                    </label>
                    <Button variant="secondary" disabled>Şifreyi güncelle</Button>
                </fieldset>
            </div>
            <SettingsOptions title="Giriş güvenliği" options={securityOptions} />
        </section>
    );
}
