export async function getJson(url, {signal} = {}) {
    const response = await fetch(url, {
        signal,
        headers: {
            Accept: 'application/json, application/problem+json',
        },
    });

    if (!response.ok) {
        let message = `İstek başarısız: HTTP ${response.status}`;

        if (response.headers.get('content-type')?.includes('json')) {
            try {
                const problem = await response.json();
                const detail = problem.detail || problem.message;
                if (typeof detail === 'string' && detail.trim()) {
                    message = detail;
                }
            } catch (error) {
                if (error.name === 'AbortError') throw error;
            }
        }

        throw new Error(message);
    }

    return response.json();
}
