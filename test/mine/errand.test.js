import test from 'node:test';
import assert from 'node:assert/strict';
import { Errand } from '../../src/errand.js';
import { ErrandStore } from '../../src/store.js';


test('a new errand is open and shows an empty box', () => {
    const errand = new Errand(7, 'Fix the tap.');
    assert.equal(errand.isDone(), false);
    assert.equal(errand.toLine(), '#7 [ ] Fix the tap.');
});

test('an errand with only spaces is refused', () => {
    assert.throws(
        () => new Errand(1, '   '),
        /Errand text cannot be empty\./
    );
});

test('marking an errand done twice is refused', () => {
    const errand = new Errand(7, 'Fix the tap.');
    errand.markDone();

    assert.throws(
        () => errand.markDone(),
        /#7 is already done\./
    );
});

test('a refused add leaves the store with the same errands', () => {
    const store = new ErrandStore(':memory:');
    store.add('Buy a notebook');

    assert.throws(() => store.add('   '));

    assert.equal(store.all().length, 1);
    store.close();
});