import {getJson} from '@/api/httpClient';
import {getCsrfHeaders} from '@/features/auth/api/authApi';

const root = '/api/settings';

async function update(path, method, fields, messages, signal) {
    const timeout = AbortSignal.timeout(25_000);
    const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
    const response = await fetch(root + path, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(await getCsrfHeaders({signal: requestSignal})),
        },
        signal: requestSignal,
        body: JSON.stringify(fields),
    });

    if (!response.ok) {
        throw new Error(messages[response.status] ?? 'Ayar kaydedilemedi. Lütfen tekrar dene.');
    }

    return response.status === 204 ? undefined : response.json();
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
