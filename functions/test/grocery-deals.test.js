// Deals across products ("2 for ₪12" on any mix): the app's own functions, taken out of app.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path'), vm = require('vm');

const src = fs.readFileSync(path.join(__dirname, '../../app.js'), 'utf8');
const cut = (from, to) => { const a = src.indexOf(from), b = src.indexOf(to, a); assert.ok(a > 0 && b > a, from); return src.slice(a, b); };
const load = clubs => vm.runInNewContext(`const _gpClubs = () => ${JSON.stringify(clubs)};
  ${cut('function _gpPromoCost(', 'function _gpLines(')}; _gpGroupDeals`, {});
const group = (entries, clubs = []) => JSON.parse(JSON.stringify(load(clubs)(entries, 'c')));

const beans = { id: '7', desc: 'קטניות 2 ב 12', deal: ['x', 2, 12, 0, 0] };
const line = (price, qty, ...promos) => ({ pr: { price, promos }, qty, units: true });
const totals = out => out.map(o => Math.round(o.total * 100) / 100);

test('two different products reach a 2-for-12 together', () => {
  const out = group([line(8, 1, beans), line(8, 1, beans)]);
  assert.deepStrictEqual(totals(out), [6, 6]);
  assert.ok(out.every(o => o.deal.applied && o.regular === 8));
  assert.deepStrictEqual([out[0].shared.units, out[0].shared.total, out[0].shared.regular], [2, 12, 16]);
});
test('a third one pays full price and is told one more is missing', () => {
  const out = group([line(8, 1, beans), line(8, 1, beans), line(8, 1, beans)]);
  assert.deepStrictEqual(totals(out), [6, 6, 8]);
  assert.deepStrictEqual([out[2].deal.applied, out[2].deal.short], [false, 1]);
});
test('a product on its own works as before', () => {
  assert.deepStrictEqual(totals(group([line(8, 2, beans)])), [12]);
  const one = group([line(8, 1, beans)])[0];
  assert.deepStrictEqual([one.total, one.deal.applied, one.deal.short], [8, false, 1]);
  assert.deepStrictEqual(totals(group([line(8, 3, beans), line(8, 1, beans)])), [20 - 2, 6]);
});
test('different promotions, weighed items and unpriced lines are not mixed', () => {
  assert.deepStrictEqual(totals(group([line(8, 1, beans), line(8, 1, { ...beans, id: '8' })])), [8, 8]);
  assert.deepStrictEqual(totals(group([line(8, 1, beans), { ...line(8, 1, beans), units: false }])), [8, 8]);
  assert.strictEqual(group([null, line(8, 1, beans)])[0], null);
});
test('a club deal is pooled only for members', () => {
  const club = { ...beans, club: true };
  assert.deepStrictEqual(totals(group([line(8, 1, club), line(8, 1, club)])), [8, 8]);
  assert.deepStrictEqual(totals(group([line(8, 1, club), line(8, 1, club)], ['c'])), [6, 6]);
});
test('a better deal of its own is kept', () => {
  const own = { id: '9', desc: 'ב-3', deal: ['x', 1, 3, 0, 0] };
  assert.deepStrictEqual(totals(group([line(8, 1, beans, own), line(8, 1, beans), line(8, 1, beans)])), [3, 6, 6]);
});
test('a share off: the cheapest in the bundle is the one discounted', () => {
  const free = { id: '5', desc: '1+1', deal: ['x', 2, 0, 100, 0] };
  assert.strictEqual(totals(group([line(10, 1, free), line(6, 1, free)])).reduce((a, b) => a + b), 10);
});
