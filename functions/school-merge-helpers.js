// Merging two names of one school (e.g. "אריק אינשטיין" / "אריק איינשטיין"): which class, grade and
// school documents belong to the merged name, and which kept-name document each one moves into.
// Ids: class "city~~school~~grade~~classNum", grade "city~~school~~grade", school "city~~school".
const { nameKey } = require('./school-directory');

const idPart = s => (s || '').trim().replace(/\s+/g, ' ').replace(/\//g, '-').replace(/~/g, '');

// The kept-name id for a document of the merged name in that city, or null when it isn't one
function movedId(id, city, merge, keep) {
  const parts = String(id || '').split('~~');
  if (parts.length < 2 || nameKey(parts[0]) !== nameKey(city) || nameKey(parts[1]) !== nameKey(merge)) return null;
  const to = [idPart(city), idPart(keep), ...parts.slice(2)].join('~~');
  return to === id ? null : to;
}

// Two school names that differ by a letter or two, or one inside the other ("בית ספר X" / "X")
function namesAlike(a, b) {
  const n = s => nameKey(s).replace(/^(בית ספר|בי"ס|ביה"ס|בית הספר)\s*/, '').replace(/[\s"'-]/g, '');
  const x = n(a), y = n(b);
  if (!x || !y || x === y) return !!x && x === y;
  if (x.includes(y) || y.includes(x)) return Math.min(x.length, y.length) >= 3;
  if (Math.abs(x.length - y.length) > 2) return false;
  let prev = Array.from({ length: y.length + 1 }, (_, i) => i);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[y.length] <= 2;
}

// Pairs of names in one city that look like the same school, from class ids → [{ a, b }]
// (each name: its classes and kids), the name with more kids first
function findDuplicates(classes, city, official = []) {
  const byName = new Map();
  classes.forEach(({ id, kids }) => {
    const p = String(id).split('~~');
    if (p.length < 2 || !p[1] || nameKey(p[0]) !== nameKey(city)) return;
    const k = nameKey(p[1]);
    const e = byName.get(k) || { name: p[1], classes: 0, kids: 0 };
    e.classes++; e.kids += kids || 0;
    byName.set(k, e);
  });
  const offKeys = new Set(official.map(nameKey));
  const names = [...byName.values()].map(e => ({ ...e, official: offKeys.has(nameKey(e.name)) }));
  const pairs = [];
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
    if (!namesAlike(names[i].name, names[j].name)) continue;
    const [a, b] = [names[i], names[j]].sort((x, y) => (y.official - x.official) || (y.kids - x.kids));
    pairs.push({ keep: a, merge: b });
  }
  return pairs;
}

module.exports = { idPart, movedId, namesAlike, findDuplicates };
