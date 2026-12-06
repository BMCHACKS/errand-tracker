import test from 'node:test';
import assert from 'node:assert/strict';
import { Errand } from '../../src/errand.js';


test('a new errand is open and shows an empty box', () => {
    const errand = new Errand(7, 'Fix the tap.');
    assert.equal(errand.isDone(), false);
    assert.equal(errand.toLine(), '#7 [ ] Fix the tap.');
});