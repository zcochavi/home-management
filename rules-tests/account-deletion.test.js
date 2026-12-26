// functions/account-deletion.js against the Firestore emulator, with a fake Auth. Run: npm test
'use strict';
const assert = require('node:assert');
const test = require('node:test');
const { createRequire } = require('node:module');
const req = createRequire(require('node:path').join(__dirname, '../functions/index.js'));
const admin = req('firebase-admin');
const { createDeletion, classMemberDocId } = req('./account-deletion.js');

process.env.FIRESTORE_EMULATOR_HOST ||= '127.0.0.1:8089';
admin.initializeApp({ projectId: 'demo-del' });
const db = admin.firestore();
const school = { city: 'חיפה', name: 'אלון', grade: 'ב', classNum: '1' };
const CLS = 'schoolClasses/חיפה~~אלון~~ב~~1', GRADE = 'schoolGrades/חיפה~~אלון~~ב', SCHOOL = 'schools/חיפה~~אלון';
const kidKey = classMemberDocId('own', 'נועה בר'), otherKey = classMemberDocId('other', 'גל');

const USERS = {
  own: 'own@x.com', dad: 'dad@x.com', kidacc: 'kid@x.com', stranger: 's@x.com',
  invDad: 'dadc22@fh.familyhub', invKid: 'kidc22@fh.familyhub', invOld: 'oldc22@fh.familyhub', other: 'o@x.com',
};
let users, revoked, failDelete;
const missing = () => Object.assign(new Error('none'), { code: 'auth/user-not-found' });
const auth = {
  getUser: async uid => { if (!users[uid]) throw missing(); return { uid, email: users[uid], displayName: '' }; },
  getUserByEmail: async e => { const uid = Object.keys(users).find(u => users[u] === e); if (!uid) throw missing(); return { uid, email: e }; },
  deleteUser: async uid => { if (failDelete === uid) { failDelete = null; throw new Error('boom'); } if (!users[uid]) throw missing(); delete users[uid]; },
};
const del = createDeletion({ db, auth, firestore: admin.firestore, fetch: async (u, o) => { revoked.push(new URLSearchParams(o.body).get('token')); } });
const get = async p => (await db.doc(p).get()).data();
const has = async p => (await db.doc(p).get()).exists;

async function seed() {
  users = { ...USERS }; revoked = []; failDelete = null;
  for (const c of await db.listCollections()) await db.recursiveDelete(c);
  const docs = {
    'families/own': { familyName: 'בר', familyCode: 'FAMC22', members: [
      { name: 'אמא', role: 'parent' }, { name: 'אבא', role: 'parent', joinCode: 'DADC22' },
      { name: 'נועה בר', role: 'kid', joinCode: 'KIDC22', school, schoolPending: 'ps2' }] },
    'families/own/lists/l1': { name: 'x' }, 'families/own/lists/l1/deep/d': { a: 1 },
    'families/own/fcmTokens/t1': { memberName: 'אבא' }, 'families/own/fcmTokens/t2': { memberName: 'אמא' },
    'families/other': { familyName: 'אחר', members: [{ name: 'גל', role: 'kid', school }] },
    'joinCodes/DADC22': { ownerUid: 'own', memberName: 'אבא' }, 'joinCodes/KIDC22': { ownerUid: 'own', memberName: 'נועה בר' },
    'joinCodes/OLDC22': { ownerUid: 'own', memberName: 'אמא' }, 'joinCodes/OTHER2': { ownerUid: 'other' },
    'uidToFamily/dad': { familyUid: 'own', memberName: 'אבא' }, 'uidToFamily/kidacc': { familyUid: 'own', memberName: 'נועה בר' },
    'uidToFamily/invDad': { familyUid: 'own' }, 'uidToFamily/invKid': { familyUid: 'own' }, 'uidToFamily/invOld': { familyUid: 'own' },
    'uidToFamily/x': { familyUid: 'other' },
    ['gcalTokens/own__' + encodeURIComponent('אמא')]: { refreshToken: 'R1' }, 'gcalTokens/dad__d': { refreshToken: 'R2' },
    'gcalTokens/other__o': { refreshToken: 'R3' }, 'gcalTokens/own2__o': { refreshToken: 'R4' },
    'mcpTokens/a': { uid: 'own', familyUid: 'own', grantId: 'g1' }, 'mcpGrants/g1': { uid: 'own' }, 'mcpAuthCodes/c': { uid: 'own' },
    'mcpTokens/b': { uid: 'dad', familyUid: 'own', grantId: 'g2' }, 'mcpGrants/g2': { uid: 'dad' }, 'mcpTokens/o': { uid: 'other', grantId: 'g3' }, 'mcpGrants/g3': {},
    'adminMessages/m1': { familyUid: 'own' }, 'adminMessages/m2': { familyUid: 'dad' }, 'adminMessages/m3': { familyUid: 'other' },
    'publicShares/s1': { familyUid: 'own' }, 'publicShares/s1/edits/e': { op: 'add' }, 'publicShares/s2': { familyUid: 'other' },
    'presence/own_אמא': { familyUid: 'own', memberName: 'אמא' }, 'presence/own_אבא': { familyUid: 'own', memberName: 'אבא' }, 'presence/other_z': { familyUid: 'other' },
    'sessions/1': { familyUid: 'own', memberName: 'אמא' }, 'sessions/2': { familyUid: 'own', memberName: 'אבא' }, 'sessions/3': { familyUid: 'other' },
    'committeeApplications/a1': { applicantUid: 'own', applicantMemberName: 'אבא' }, 'committeeApplications/a2': { applicantUid: 'other' },
    'adminLog/l': { action: 'approved', submittedBy: { familyUid: 'own', firstName: 'אמא' } },
    'webtopPendingLogins/w': { familyId: 'own', email: 'z' },
    'pendingSchools/ps1': { requestedBy: { familyUid: 'own' }, pendingFamilies: [{ familyUid: 'own' }] },
    'pendingSchools/ps2': { requestedBy: { familyUid: 'other' }, pendingFamilies: [{ familyUid: 'other' }, { familyUid: 'own', kidName: 'נועה בר' }] },
    [CLS]: { grade: 'ב', schedule: { rows: 1, updatedBy: { familyUid: 'own', firstName: 'אמא' } } }, [`${CLS}/members/${kidKey}`]: { familyUid: 'own', kidName: 'נועה בר' }, [`${CLS}/members/${otherKey}`]: { familyUid: 'other' },
    [`${CLS}/events/trip`]: { type: 'trip', title: 'טיול', postedBy: { familyUid: 'own', firstName: 'אמא' }, attendees: ['own', 'other'], reactions: { heart: ['own', 'other'] }, likedBy: ['own'] },
    [`${CLS}/events/bday`]: { type: 'birthday', postedBy: { familyUid: 'own' } },
    [`${CLS}/events/obday`]: { type: 'birthday', postedBy: { familyUid: 'other' }, celebrants: [{ familyUid: 'own', kidName: 'נועה בר' }, { familyUid: 'other', kidName: 'גל' }] },
    [`${CLS}/pendingEvents/p1`]: { postedBy: { familyUid: 'own' } }, [`${CLS}/pendingEvents/p2`]: { postedBy: { familyUid: 'other' } },
    [`${CLS}/homework/h1`]: { desc: 'עמ 4', createdBy: { familyUid: 'own', name: 'אמא' }, doneBy: { [kidKey]: true, [otherKey]: true }, doneAtBy: { [kidKey]: 1, [otherKey]: 2 } },
    [`${CLS}/syncedHomework/s1`]: { desc: 'y', doneBy: { [kidKey]: true }, doneAtBy: { [kidKey]: 1 } },
    [`${GRADE}/events/g`]: { type: 'party', postedBy: { familyUid: 'own' } }, [`${SCHOOL}/events/s`]: { type: 'party', postedBy: { familyUid: 'other' }, attendees: ['own'] },
  };
  for (const [p, d] of Object.entries(docs)) await db.doc(p).set(d);
}
async function dump() {
  const out = {};
  const walk = async col => { for (const ref of await col.listDocuments()) { const s = await ref.get(); if (s.exists) out[ref.path] = s.data(); for (const c of await ref.listCollections()) await walk(c); } };
  for (const c of await db.listCollections()) await walk(c);
  return out;
}

test('owner: the family and every trace of it go; other families are untouched', async () => {
  await seed();
  const before = await dump();
  assert.deepEqual(await del.deleteAccount('own'), { kind: 'family' });
  const after = await dump();
  const left = JSON.stringify(after);
  assert.ok(!/"own"|own__|נועה|אמא|אבא/.test(left), 'a trace is left: ' + Object.keys(after).filter(k => /"own"|own__|נועה|אמא|אבא/.test(JSON.stringify([k, after[k]]))));
  assert.ok(!Object.keys(after).some(k => /own(\/|_|$)/.test(k)));
  // others
  for (const p of ['families/other', 'joinCodes/OTHER2', 'uidToFamily/x', 'gcalTokens/other__o', 'gcalTokens/own2__o', 'mcpTokens/o', 'mcpGrants/g3', 'adminMessages/m3',
    'publicShares/s2', 'presence/other_z', 'sessions/3', 'committeeApplications/a2', `${CLS}/members/${otherKey}`, `${CLS}/pendingEvents/p2`]) assert.deepEqual(after[p], before[p], p);
  assert.deepEqual(after[`${CLS}/events/trip`], { type: 'trip', title: 'טיול', attendees: ['other'], reactions: { heart: ['other'] }, likedBy: [] });
  assert.deepEqual(after[`${CLS}/events/obday`].celebrants, [{ familyUid: 'other', kidName: 'גל' }]);
  assert.deepEqual(after[`${CLS}/homework/h1`], { desc: 'עמ 4', doneBy: { [otherKey]: true }, doneAtBy: { [otherKey]: 2 } });
  assert.deepEqual(after[CLS], { grade: 'ב', schedule: { rows: 1 } });
  assert.equal(after['pendingSchools/ps1'], undefined);
  assert.equal(after['pendingSchools/ps2'].pendingFamilies.length, 1);
  assert.deepEqual(revoked.sort(), ['R1', 'R2']);
  assert.deepEqual(Object.keys(users).sort(), ['dad', 'kidacc', 'other', 'stranger']); // personal accounts of members stay
});

test('owner: a failed run can be repeated', async () => {
  await seed(); failDelete = 'own';
  await assert.rejects(del.deleteAccount('own'), /boom/);
  assert.deepEqual(await del.deleteAccount('own'), { kind: 'account' });
  assert.ok(!users.own);
});

test('delete own family to join another keeps the sign-in account', async () => {
  await seed();
  assert.equal(await del.deleteFamily('own', { deleteOwnerAuth: false }), 'בר');
  assert.ok(users.own);
  assert.equal(await del.deleteFamily('nope', { deleteOwnerAuth: true }), null);
});

test('joined parent: only they go, the family stays', async () => {
  await seed();
  assert.deepEqual(await del.deleteAccount('dad'), { kind: 'member' });
  assert.deepEqual((await get('families/own')).members.map(m => m.name), ['אמא', 'נועה בר']);
  for (const p of ['uidToFamily/dad', 'uidToFamily/invDad', 'joinCodes/DADC22', 'families/own/fcmTokens/t1', 'gcalTokens/dad__d', 'mcpTokens/b', 'mcpGrants/g2', 'adminMessages/m2', 'presence/own_אבא', 'sessions/2', 'committeeApplications/a1'])
    assert.ok(!await has(p), p);
  for (const p of ['families/own/lists/l1', 'families/own/fcmTokens/t2', 'joinCodes/KIDC22', 'uidToFamily/invKid', 'mcpTokens/a', 'sessions/1', `${CLS}/events/bday`]) assert.ok(await has(p), p);
  assert.ok(!users.dad && !users.invDad && users.own && users.invKid);
  assert.deepEqual(revoked, ['R2']);
});

test('joined parent signed in with a code only', async () => {
  await seed();
  assert.deepEqual(await del.deleteAccount('invDad'), { kind: 'member' });
  assert.ok(!users.invDad && users.own);
});

test('a kid sign-in is refused and nothing changes', async () => {
  await seed();
  const before = await dump();
  for (const uid of ['kidacc', 'invKid']) await assert.rejects(del.deleteAccount(uid), e => e.code === 'permission-denied');
  assert.deepEqual(await dump(), before);
  assert.deepEqual(users, USERS);
});

test('an account with no family', async () => {
  await seed();
  assert.deepEqual(await del.deleteAccount('stranger'), { kind: 'account' });
  assert.ok(!users.stranger);
});
