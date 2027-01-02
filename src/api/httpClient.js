const REQUEST_TIMEOUT_MS = 25_000;

export async function requestJson(url, {
    signal, method = 'GET', json, body, csrf = false, messages = {}, fallback,
} = {}) {
    const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;

    try {
        const headers = {Accept: 'application/json, application/problem+json'};
        if (csrf) {
            const {headerName, token} = await getJson('/api/auth/csrf', {
                signal: requestSignal,
                fallback: 'İstek doğrulanamadı. Lütfen tekrar dene.',
            });
            headers[headerName] = token;
        }
        if (json !== undefined) headers['Content-Type'] = 'application/json';

        const response = await fetch(url, {
            method,
            signal: requestSignal,
            headers,
            body: json === undefined ? body : JSON.stringify(json),
        });
        const isJson = response.headers.get('content-type')?.includes('json');
        if (!response.ok) {
            const problem = isJson ? await response.json().catch(() => null) : null;
            const detail = problem?.detail || problem?.message;
            const message = messages[response.status] ?? fallback
                ?? (typeof detail === 'string' && detail.trim() ? detail : `İstek başarısız: HTTP ${response.status}`);
            const error = new Error(message);
            error.status = response.status;
            throw error;
        }

        return response.status === 204 || (!isJson && method !== 'GET') ? undefined : await response.json();
    } catch (error) {
        if (signal?.aborted) throw signal.reason;
        if (timeout.aborted) throw new Error('İstek zaman aşımına uğradı. Tekrar dene.', {cause: error});
        throw error;
    }
}

export function getJson(url, options) {
    return requestJson(url, options);
}
