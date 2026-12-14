import assert from 'node:assert/strict';
import {test} from 'node:test';
import {getJson} from '../src/api/httpClient.js';

test('returns JSON and preserves caller cancellation', async (t) => {
    const controller = new AbortController();
    t.mock.method(globalThis, 'fetch', async (_url, {signal}) => {
        assert.equal(signal.aborted, false);
        controller.abort();
        assert.equal(signal.aborted, true);
        throw signal.reason;
    });

    await assert.rejects(getJson('/api/catalog', {signal: controller.signal}), {name: 'AbortError'});
});

test('exposes the HTTP status and a safe problem message', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => Response.json(
        {detail: 'Katalog şu anda kullanılamıyor.'},
        {status: 503, headers: {'content-type': 'application/problem+json'}},
    ));

    await assert.rejects(getJson('/api/catalog'), {
        status: 503,
        message: 'Katalog şu anda kullanılamıyor.',
    });
});
