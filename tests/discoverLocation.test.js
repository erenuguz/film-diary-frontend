import assert from 'node:assert/strict';
import test from 'node:test';
import {readDiscoverLocation, writeDiscoverLocation} from '../src/pages/discover/utils/discoverLocation.js';

test('restores a Discover URL including the current view, page and paused catalog filters', () => {
    const url = new URLSearchParams(
        'category=series&q=Örnek+dizi&genreIds=18,80&yearFrom=2000&minRating=7&sort=rating&hideWatched=1&page=3&view=list',
    );
    const saved = readDiscoverLocation(url);
    assert.equal(saved.category, 'series');
    assert.equal(saved.query, 'Örnek dizi');
    assert.deepEqual(saved.genreIds, [18, 80]);
    assert.equal(saved.yearRange.from, '2000');
    assert.equal(saved.ratingRange.from, '7');
    assert.ok(saved.hideWatched);
    assert.equal(saved.page, 3);
    assert.equal(saved.view, 'list');
    assert.deepEqual(readDiscoverLocation(writeDiscoverLocation(saved)), saved);
});

test('ignores invalid shared filter values', () => {
    const url = new URLSearchParams('category=other&genreIds=1,1,-2,nope&sort=nope&duration=bad&page=501');
    const saved = readDiscoverLocation(url);
    assert.equal(saved.category, 'movie');
    assert.deepEqual(saved.genreIds, [1]);
    assert.equal(saved.sort, 'popular');
    assert.equal(saved.duration, 'all');
    assert.equal(saved.page, 1);
});
