import {getJson, requestJson} from '@/api/httpClient';

const root = '/api/settings';

function update(path, method, json, messages, signal) {
    return requestJson(root + path, {
        method, json, messages, signal, csrf: true,
        fallback: 'Ayar kaydedilemedi. Lütfen tekrar dene.',
    });
}

export function getAppearance(signal) {
    return getJson(root + '/appearance', {signal});
}

export function updateAppearance(changes, signal) {
    return update('/appearance', 'PATCH', changes, {}, signal);
}

export function updateProfile(fields) {
    return update('/profile', 'PUT', fields, {
        400: 'Görünen ad ve kullanıcı adını kontrol et.',
        409: 'Bu kullanıcı adı zaten kullanılıyor.',
    });
}

export function updatePassword(fields) {
    return update('/password', 'PUT', fields, {
        400: 'Yeni şifreyi kontrol et.',
        409: 'Şifre başka bir işlemde değişti. Tekrar dene.',
        422: 'Mevcut şifre hatalı.',
    });
}

export function getAccountExport() {
    return getJson(root + '/export');
}

export function deleteAccount(password) {
    return update('/account/delete', 'POST', {password, confirmed:true}, {
        422:'Mevcut parola hatalı.', 409:'Hesap bilgileri değişti. Tekrar dene.',
    });
}

export function revokeOtherSessions() {
    return update('/sessions/revoke-others', 'POST');
}

export function getEmailStatus(signal) {return getJson(root+'/email',{signal});}
export function requestEmailVerification(fields) {
    return update('/email/request','POST',fields,{422:'Mevcut parola hatalı.',429:'Yeni bağlantı istemek için bir dakika bekle.',503:'E-posta doğrulama şu anda kullanılamıyor.'});
}
export function confirmEmailVerification(token) {
    return update('/email/confirm','POST',{token},{400:'Bağlantı geçersiz veya süresi dolmuş.',409:'Bu e-posta adresi kullanılıyor.',401:'Bağlantıyı isteyen hesabınla giriş yap.'});
}
