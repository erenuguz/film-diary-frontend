import {getJson, requestJson} from '@/api/httpClient';

export function registerUser(user) {
    return requestJson('/api/auth/register', {
        method: 'POST', csrf: true, json: user,
        messages: {
            400: 'Kayıt bilgilerini kontrol edip tekrar dene.',
            409: 'Bu kullanıcı adı veya e-posta zaten kullanılıyor.',
        },
        fallback: 'Hesap oluşturulamadı. Lütfen tekrar dene.',
    });
}

export function loginUser(email, password) {
    return requestJson('/api/auth/login', {
        method: 'POST', csrf: true, body: new URLSearchParams({email, password}),
        messages: {401: 'E-posta veya parola hatalı.'},
        fallback: 'Giriş yapılamadı. Lütfen tekrar dene.',
    });
}

export async function getCurrentUser({signal} = {}) {
    try {
        return await getJson('/api/auth/me', {signal, fallback: 'Oturum bilgisi alınamadı.'});
    } catch (error) {
        if (error.status === 401) return null;
        throw error;
    }
}

export function logoutUser() {
    return requestJson('/api/auth/logout', {
        method: 'POST', csrf: true, fallback: 'Çıkış yapılamadı. Lütfen tekrar dene.',
    });
}

function sendPasswordReset(path, fields) {
    return requestJson(`/api/auth/password-reset${path}`, {
        method: 'POST', csrf: true, json: fields,
        messages: {
            ...(!path && {400: 'Bağlantı geçersiz veya süresi dolmuş. Yeni bağlantı iste.'}),
            503: 'Parola sıfırlama şu anda kullanılamıyor. Biraz sonra tekrar dene.',
        },
        fallback: 'Parola sıfırlama işlemi tamamlanamadı. Tekrar dene.',
    });
}

export function requestPasswordReset(email) {
    return sendPasswordReset('/request', {email});
}

export function resetPassword(token, password) {
    return sendPasswordReset('', {token, password});
}
