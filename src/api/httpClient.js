export async function getJson(url) {
    const response = await fetch(url, {
        headers: {
            Accept: 'application/json, application/problem+json',
        },
    });

    if (!response.ok) {
        throw new Error(`İstek başarısız: HTTP ${response.status}`);
    }

    return response.json();
}
