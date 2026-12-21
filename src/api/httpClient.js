const REQUEST_TIMEOUT_MS = 25_000;

export async function getJson(url, {signal} = {}) {
    const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;

    try {
        const response = await fetch(url, {
            signal: requestSignal,
            headers: {Accept: 'application/json, application/problem+json'},
        });

        if (!response.ok) {
            let message = `İstek başarısız: HTTP ${response.status}`;

            if (response.headers.get('content-type')?.includes('json')) {
                const problem = await response.json().catch(() => null);
                const detail = problem?.detail || problem?.message;

                if (typeof detail === 'string' && detail.trim()) {
                    message = detail;
                }
            }

            const error = new Error(message);
            error.status = response.status;
            throw error;
        }

        return await response.json();
    } catch (error) {
        if (signal?.aborted) throw signal.reason;

        if (timeout.aborted) {
            throw new Error('Katalog isteği zaman aşımına uğradı.', {cause: error});
        }

        throw error;
    }
}
