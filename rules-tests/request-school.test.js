// The requestSchool function against the Firestore emulator. Run: npm test
'use strict';
const assert = require('node:assert');
const test = require('node:test');
const path = require('node:path');
process.env.FIRESTORE_EMULATOR_HOST ||= '127.0.0.1:8089';
process.env.GCLOUD_PROJECT = 'demo-school';
const fns = require(path.join(__dirname, '../functions/index.js'));
const db = require(path.join(__dirname, '../functions/node_modules/firebase-admin')).firestore();
const call = (uid, data) => fns.requestSchool.run(data, { auth: uid ? { uid } : null });
const school = { city: ' חיפה ', name: 'חדש', grade: 'א', classNum: '1' };

test('requestSchool: one request per school, only for your own kids', async () => {
  for (const c of await db.listCollections()) await db.recursiveDelete(c);
  await db.doc('families/f1').set({ familyName: 'כהן', members: [{ name: 'גל', role: 'kid' }, { name: 'אמא', role: 'parent' }] });
  await db.doc('families/f2').set({ familyName: 'לוי', members: [{ name: 'דן', role: 'kid' }] });
  await db.doc('uidToFamily/spouse').set({ familyUid: 'f2' });
  const a = await call('f1', { type: 'city', kidName: 'גל', school, memberName: 'אמא' });
  const b = await call('spouse', { type: 'city', kidName: 'דן', school });
  assert.equal(a.id, b.id);
  const r = (await db.doc('pendingSchools/' + a.id).get()).data();
  assert.deepEqual([r.type, r.city, r.schoolName, r.status, r.cityStatus, r.requestedBy.familyName], ['city', 'חיפה', 'חדש', 'pending', 'pending', 'כהן']);
  assert.deepEqual(r.pendingFamilies.map(f => [f.familyUid, f.kidName, f.school.grade]), [['f1', 'גל', 'א'], ['f2', 'דן', 'א']]);
  for (const [uid, kidName] of [['f1', 'דן'], ['f1', 'אמא'], ['guest', 'גל']]) await assert.rejects(call(uid, { type: 'school', kidName, school }), e => e.code === 'permission-denied');
  await assert.rejects(call(null, { type: 'school', kidName: 'גל', school }), e => e.code === 'unauthenticated');
});
