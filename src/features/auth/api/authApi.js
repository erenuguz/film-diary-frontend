export async function registerUser(user) {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...(await getCsrfHeaders()),
        },
        body: JSON.stringify(user),
    });

    if (response.status === 409) {
        throw new Error('Bu kullanıcı adı veya e-posta zaten kullanılıyor.');
    }

    if (response.status === 400) {
        throw new Error('Kayıt bilgilerini kontrol edip tekrar dene.');
    }

    if (response.status !== 201) {
        throw new Error('Hesap oluşturulamadı. Lütfen tekrar dene.');
    }
}
export async function getCsrfHeaders({signal} = {}) {
    const response = await fetch('/api/auth/csrf', {signal});

    if (!response.ok) {
        throw new Error('İstek doğrulanamadı. Lütfen tekrar dene.');
    }

    const {headerName, token} = await response.json();
    return {[headerName]: token};
}
export async function loginUser(email, password) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: await getCsrfHeaders(),
        body: new URLSearchParams({email, password}),
    });

    if (response.status === 401) {
        throw new Error('E-posta veya parola hatalı.');
    }

    if (response.status !== 204) {
        throw new Error('Giriş yapılamadı. Lütfen tekrar dene.');
    }
}
export async function getCurrentUser({signal} = {}) {
    const response = await fetch('/api/auth/me', {signal});

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error('Oturum bilgisi alınamadı.');
    }

    return response.json();
}
export async function logoutUser() {
    const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: await getCsrfHeaders(),
    });

    if (response.status !== 204) {
        throw new Error('Çıkış yapılamadı. Lütfen tekrar dene.');
    }
}

async function sendPasswordReset(path, fields, expectedStatus) {
    const response = await fetch(`/api/auth/password-reset${path}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', ...(await getCsrfHeaders())},
        body: JSON.stringify(fields),
    });

    if (response.status === expectedStatus) return;
    if (response.status === 503) throw new Error('Parola sıfırlama şu anda kullanılamıyor. Biraz sonra tekrar dene.');
    if (response.status === 400 && !path) throw new Error('Bağlantı geçersiz veya süresi dolmuş. Yeni bağlantı iste.');
    throw new Error('Parola sıfırlama işlemi tamamlanamadı. Tekrar dene.');
}

export function requestPasswordReset(email) {
    return sendPasswordReset('/request', {email}, 202);
}

export function resetPassword(token, password) {
    return sendPasswordReset('', {token, password}, 204);
}
