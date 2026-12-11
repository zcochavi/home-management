'use strict';
const test = require('node:test');
const assert = require('node:assert');
const m = require('../school-merge-helpers');

test('movedId: class, grade and school ids of the merged name → the kept name', () => {
  assert.strictEqual(m.movedId('פתח תקווה~~אריק אינשטיין~~ה~~2', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), 'פתח תקווה~~אריק איינשטיין~~ה~~2');
  assert.strictEqual(m.movedId('פתח תקווה~~אריק אינשטיין~~ה', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), 'פתח תקווה~~אריק איינשטיין~~ה');
  assert.strictEqual(m.movedId('פתח תקווה~~אריק אינשטיין', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), 'פתח תקווה~~אריק איינשטיין');
  // another spelling of the merged name (quotes) is the merged name too
  assert.strictEqual(m.movedId('חיפה~~ע״ש רבין~~ג~~1', 'חיפה', 'ע"ש רבין', 'רבין'), 'חיפה~~רבין~~ג~~1');
});
test('movedId: other schools, other cities, and the kept name itself → null', () => {
  assert.strictEqual(m.movedId('פתח תקווה~~הדר~~ה~~2', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), null);
  assert.strictEqual(m.movedId('חולון~~אריק אינשטיין~~ה~~2', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), null);
  assert.strictEqual(m.movedId('פתח תקווה~~אריק איינשטיין~~ה~~2', 'פתח תקווה', 'אריק אינשטיין', 'אריק איינשטיין'), null);
});
test('namesAlike', () => {
  assert.ok(m.namesAlike('אריק אינשטיין', 'אריק איינשטיין'));
  assert.ok(m.namesAlike('בית ספר הדר', 'הדר'));
  assert.ok(m.namesAlike('ע"ש רבין', 'ע״ש רבין'));
  assert.ok(!m.namesAlike('הדר', 'גורדון'));
  assert.ok(!m.namesAlike('אורט', 'אורט בנימינה ע"ש פלוני'.slice(0, 2)), 'too short to say');
});
test('findDuplicates: alike names in the city, the official / bigger first', () => {
  const pairs = m.findDuplicates([
    { id: 'פתח תקווה~~אריק אינשטיין~~ה~~2', kids: 3 }, { id: 'פתח תקווה~~אריק אינשטיין~~ה~~1', kids: 2 },
    { id: 'פתח תקווה~~אריק איינשטיין~~ה~~2', kids: 1 }, { id: 'פתח תקווה~~הדר~~ג~~1', kids: 4 },
    { id: 'חולון~~אריק אינשטיין~~ה~~2', kids: 9 },
  ], 'פתח תקווה', ['אריק איינשטיין']);
  assert.strictEqual(pairs.length, 1);
  assert.strictEqual(pairs[0].keep.name, 'אריק איינשטיין');
  assert.deepStrictEqual([pairs[0].merge.name, pairs[0].merge.classes, pairs[0].merge.kids], ['אריק אינשטיין', 2, 5]);
});
