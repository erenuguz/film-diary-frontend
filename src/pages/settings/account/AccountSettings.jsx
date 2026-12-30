import {useOutletContext} from 'react-router';

export default function AccountSettings() {
    const {displayName, username, email} = useOutletContext();

    return (
        <section className="settings-section" aria-labelledby="account-settings-title">
            <h2 id="account-settings-title">Hesap Ayarları</h2>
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
        </section>
    );
}
