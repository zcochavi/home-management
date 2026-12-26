// Firestore rules tests (family membership, join codes, connector state). Run: npm install && npm test
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { readFileSync } from 'fs';
import { doc, getDoc, setDoc, deleteDoc, getDocs, collection, updateDoc, addDoc, collectionGroup, query, where, orderBy } from 'firebase/firestore';
const env = await initializeTestEnvironment({ projectId: 'demo-fh', firestore: { host: '127.0.0.1', port: 8089, rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') } });
let pass = 0, fail = 0;
const check = async (name, p) => { try { await p; pass++; console.log('ok   ', name); } catch (e) { fail++; console.log('FAIL ', name, '-', String(e.message).slice(0, 140)); } };
const seed = async () => { await env.clearFirestore(); await env.withSecurityRulesDisabled(async c => { const d = c.firestore();
  await setDoc(doc(d, 'families/victim'), { familyName: 'V', members: [] });
  await setDoc(doc(d, 'families/victim/lists/l1'), { name: 'secret' });
  await setDoc(doc(d, 'families/other'), { familyName: 'O' });
  await setDoc(doc(d, 'joinCodes/FAMV23'), { ownerUid: 'victim' });
  await setDoc(doc(d, 'joinCodes/KIDV23'), { ownerUid: 'victim', memberName: 'kid' });
  await setDoc(doc(d, 'joinCodes/OTHER2'), { ownerUid: 'other' });
  await setDoc(doc(d, 'uidToFamily/joined'), { familyUid: 'victim', memberName: 'mom' });
  await setDoc(doc(d, 'uidToFamily/legacyInvite'), { familyUid: 'victim' });
  await setDoc(doc(d, 'mcpTokens/t'), { x: 1 });
}); };
const as = (uid, email) => env.authenticatedContext(uid, email ? { email } : {}).firestore();
await seed();

// ── The hole ──
const att = as('attacker', 'a@evil.com');
await check('attacker cannot map self to a family (old exploit)', assertFails(setDoc(doc(att, 'uidToFamily/attacker'), { familyUid: 'victim' })));
await check('…nor with merge', assertFails(setDoc(doc(att, 'uidToFamily/attacker'), { familyUid: 'victim' }, { merge: true })));
await check('…nor with a made-up code', assertFails(setDoc(doc(att, 'uidToFamily/attacker'), { familyUid: 'victim', memberName: null, joinCode: 'NOPE22' })));
await check('…nor with another family\'s code', assertFails(setDoc(doc(att, 'uidToFamily/attacker'), { familyUid: 'victim', memberName: null, joinCode: 'OTHER2' })));
await check('…nor a path-shaped code', assertFails(setDoc(doc(att, 'uidToFamily/attacker'), { familyUid: 'victim', memberName: null, joinCode: 'FAMV23/x' })));
await check('attacker cannot write someone else\'s mapping', assertFails(setDoc(doc(att, 'uidToFamily/joined'), { familyUid: 'other' })));
await check('attacker cannot read someone else\'s mapping', assertFails(getDoc(doc(att, 'uidToFamily/joined'))));
await check('attacker cannot list mappings', assertFails(getDocs(collection(att, 'uidToFamily'))));
await check('attacker still cannot read victim family', assertFails(getDoc(doc(att, 'families/victim'))));
await check('attacker cannot forge a join code for victim', assertFails(setDoc(doc(att, 'joinCodes/EVIL22'), { ownerUid: 'victim' })));
await check('attacker cannot re-point an existing code', assertFails(setDoc(doc(att, 'joinCodes/FAMV23'), { ownerUid: 'attacker' })));
await check('attacker cannot strip a kid code\'s member', assertFails(setDoc(doc(att, 'joinCodes/KIDV23'), { ownerUid: 'victim' })));
await check('attacker cannot delete a code', assertFails(deleteDoc(doc(att, 'joinCodes/FAMV23'))));
await check('nobody can list join codes', assertFails(getDocs(collection(att, 'joinCodes'))));
await check('no nested docs under joinCodes', assertFails(setDoc(doc(att, 'joinCodes/A/b/c'), { ownerUid: 'victim' })));
await check('signed-out user cannot read a code', assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'joinCodes/FAMV23'))));
// own-family attacker with own code can't jump families
await check('attacker with own invite account cannot map to victim', assertFails(setDoc(doc(as('inv2', 'other2@fh.familyhub'), 'uidToFamily/inv2'), { familyUid: 'victim' }, { merge: true })));
await check('self-made invite account with no code record gets nothing', assertFails(setDoc(doc(as('inv3', 'zzzzzz@fh.familyhub'), 'uidToFamily/inv3'), { familyUid: 'victim' }, { merge: true })));

// ── Legit flows keep working ──
await check('anyone signed in can read a code they know', assertSucceeds(getDoc(doc(att, 'joinCodes/FAMV23'))));
const g = as('google1', 'g@gmail.com');
await check('personal account joins with family code', assertSucceeds(setDoc(doc(g, 'uidToFamily/google1'), { familyUid: 'victim', memberName: null, joinCode: 'FAMV23' })));
await check('…and can then read the family', assertSucceeds(getDoc(doc(g, 'families/victim/lists/l1'))));
await check('…and its own mapping', assertSucceeds(getDoc(doc(g, 'uidToFamily/google1'))));
await check('…login re-write (merge) passes', assertSucceeds(setDoc(doc(g, 'uidToFamily/google1'), { familyUid: 'victim' }, { merge: true })));
await check('…cannot hop to another family without its code', assertFails(setDoc(doc(g, 'uidToFamily/google1'), { familyUid: 'other' }, { merge: true })));
await check('…cannot rename self to another member', assertFails(setDoc(doc(g, 'uidToFamily/google1'), { memberName: 'mom' }, { merge: true })));
await check('…can move to another family with its code', assertSucceeds(setDoc(doc(g, 'uidToFamily/google1'), { familyUid: 'other', memberName: null, joinCode: 'OTHER2' })));
await check('…cannot delete own mapping', assertFails(deleteDoc(doc(g, 'uidToFamily/google1'))));
const k = as('google2', 'kid@gmail.com');
await check('kid code: must join as that kid', assertSucceeds(setDoc(doc(k, 'uidToFamily/google2'), { familyUid: 'victim', memberName: 'kid', joinCode: 'KIDV23' })));
await check('kid code cannot be used to join as a parent', assertFails(setDoc(doc(as('google3', 'k2@gmail.com'), 'uidToFamily/google3'), { familyUid: 'victim', memberName: 'mom', joinCode: 'KIDV23' })));
await check('kid code cannot be used to join with no member', assertFails(setDoc(doc(as('google3', 'k2@gmail.com'), 'uidToFamily/google3'), { familyUid: 'victim', memberName: null, joinCode: 'KIDV23' })));
await check('extra fields are refused', assertFails(setDoc(doc(as('google3', 'k2@gmail.com'), 'uidToFamily/google3'), { familyUid: 'victim', memberName: 'kid', joinCode: 'KIDV23', admin: true })));
const inv = as('inviteFam', 'famv23@fh.familyhub');
await check('family-code invite account maps on login (current + old app)', assertSucceeds(setDoc(doc(inv, 'uidToFamily/inviteFam'), { familyUid: 'victim' }, { merge: true })));
await check('…then reads the family', assertSucceeds(getDoc(doc(inv, 'families/victim'))));
const kinv = as('inviteKid', 'kidv23@fh.familyhub');
await check('kid-code invite account maps on login', assertSucceeds(setDoc(doc(kinv, 'uidToFamily/inviteKid'), { familyUid: 'victim' }, { merge: true })));
await check('kid-code invite account cannot claim to be a parent', assertFails(setDoc(doc(kinv, 'uidToFamily/inviteKid'), { familyUid: 'victim', memberName: 'mom' }, { merge: true })));
await check('invite account cannot present a different code', assertFails(setDoc(doc(kinv, 'uidToFamily/inviteKid'), { familyUid: 'other', memberName: null, joinCode: 'OTHER2' })));
await check('existing member whose code was removed keeps re-writing fine', assertSucceeds(setDoc(doc(as('legacyInvite', 'gone22@fh.familyhub'), 'uidToFamily/legacyInvite'), { familyUid: 'victim' }, { merge: true })));
await check('existing joined member re-write keeps member', assertSucceeds(setDoc(doc(as('joined', 'm@gmail.com'), 'uidToFamily/joined'), { familyUid: 'victim' }, { merge: true })));
// codes issued by the family
const owner = as('victim', 'owner@gmail.com');
await check('owner issues a member code', assertSucceeds(setDoc(doc(owner, 'joinCodes/NEWC23'), { ownerUid: 'victim', memberName: 'dad' })));
await check('owner issues a family code at signup (no family doc yet)', assertSucceeds(setDoc(doc(as('brandnew', 'n@gmail.com'), 'joinCodes/NEWF23'), { ownerUid: 'brandnew' })));
await check('joined member issues a code for their family', assertSucceeds(setDoc(doc(as('joined', 'm@gmail.com'), 'joinCodes/NEWC24'), { ownerUid: 'victim', memberName: 'x' })));
await check('owner cannot issue a code for another family', assertFails(setDoc(doc(owner, 'joinCodes/NEWC25'), { ownerUid: 'other' })));
await check('code collision cannot take over another family\'s code', assertFails(setDoc(doc(owner, 'joinCodes/OTHER2'), { ownerUid: 'victim' })));
await check('owner deletes own code', assertSucceeds(deleteDoc(doc(owner, 'joinCodes/NEWC23'))));
// unchanged areas
await check('owner reads own family', assertSucceeds(getDoc(doc(owner, 'families/victim'))));
await check('connector tokens stay locked', assertFails(getDoc(doc(owner, 'mcpTokens/t'))));
await check('connector tokens cannot be forged', assertFails(setDoc(doc(owner, 'mcpTokens/forged'), { kind: 'access' })));
// replacing a member's code (regenMemberCode deletes the old joinCodes doc)
await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'joinCodes/OLDK23'), { ownerUid: 'victim', memberName: 'kid' }); });
const oldDevice = as('oldKidDevice', 'oldk23@fh.familyhub');
await check('kid device joins with its code', assertSucceeds(setDoc(doc(oldDevice, 'uidToFamily/oldKidDevice'), { familyUid: 'victim', memberName: 'kid' }, { merge: true })));
await check('family member deletes the replaced code', assertSucceeds(deleteDoc(doc(owner, 'joinCodes/OLDK23'))));
await check('a new device cannot join with the replaced code', assertFails(setDoc(doc(as('newKidDevice', 'oldk23@fh.familyhub'), 'uidToFamily/newKidDevice'), { familyUid: 'victim', memberName: 'kid' }, { merge: true })));
await check('the already-joined device keeps its mapping', assertSucceeds(setDoc(doc(oldDevice, 'uidToFamily/oldKidDevice'), { familyUid: 'victim', memberName: 'kid' }, { merge: true })));
// guest edit requests on shared list links
await env.withSecurityRulesDisabled(async c => { const d = c.firestore();
  await setDoc(doc(d, 'publicShares/tokEdit'), { familyUid: 'victim', listId: 'l1', mode: 'claim', allowEdits: true, items: [] });
  await setDoc(doc(d, 'publicShares/tokNoEdit'), { familyUid: 'victim', listId: 'l1', mode: 'claim', items: [] });
  await setDoc(doc(d, 'publicShares/tokView'), { familyUid: 'victim', listId: 'l1', mode: 'readonly', allowEdits: true, items: [] });
});
const guest = as('anonGuest');
await check('guest queues an add on a link that allows edits', assertSucceeds(addDoc(collection(guest, 'publicShares/tokEdit/edits'), { op: 'add', name: 'חלב', by: 'דנה' })));
await check('guest queues a rename / delete by item id', assertSucceeds(addDoc(collection(guest, 'publicShares/tokEdit/edits'), { op: 'delete', itemId: 1700000000000 })));
await check('no edits on a link without allowEdits', assertFails(addDoc(collection(guest, 'publicShares/tokNoEdit/edits'), { op: 'add', name: 'x' })));
await check('no edits on a view-only link', assertFails(addDoc(collection(guest, 'publicShares/tokView/edits'), { op: 'add', name: 'x' })));
await check('edit requests only take known ops', assertFails(addDoc(collection(guest, 'publicShares/tokEdit/edits'), { op: 'wipe' })));
await check('edit requests only take known fields', assertFails(addDoc(collection(guest, 'publicShares/tokEdit/edits'), { op: 'add', name: 'x', familyUid: 'other' })));
await check('edit request names are capped', assertFails(addDoc(collection(guest, 'publicShares/tokEdit/edits'), { op: 'add', name: 'x'.repeat(121) })));
await check('signed-out visitors cannot queue edits', assertFails(addDoc(collection(env.unauthenticatedContext().firestore(), 'publicShares/tokEdit/edits'), { op: 'add', name: 'x' })));
await check('edit requests cannot be read back', assertFails(getDocs(collection(guest, 'publicShares/tokEdit/edits'))));

// ── School community: only families with a kid in the class ──
const _n = s => (s || '').trim().replace(/\s+/g, ' ').replace(/\//g, '-').replace(/~/g, ''); // as classIdFor in app.js
const ids = s => ({ c: [_n(s.city), _n(s.name), s.grade, _n(s.classNum)].join('~~'), g: [_n(s.city), _n(s.name), s.grade].join('~~'), s: [_n(s.city), _n(s.name)].join('~~') });
const ADMIN = 'TirsqoPeWHfpB3kIULJh4UM3e2r1';
const A = { city: 'תל  אביב/יפו ', name: 'ע״ש "רבין"\u00a0~ג', grade: 'ב', classNum: '1' }, B = { city: 'חיפה', name: 'אלון', grade: 'ב', classNum: '' };
const many = Array.from({ length: 12 }, (_, i) => ({ name: 'k' + i, role: 'kid', school: { ...A, grade: i > 6 ? 'ב' : 'ה', classNum: '9' } })); many[11] = { name: 'last', role: 'kid', school: B };
const a = ids(A), bb = ids(B);
await env.withSecurityRulesDisabled(async c => { const d = c.firestore();
  const fam = (id, members, x = {}) => setDoc(doc(d, 'families', id), { familyName: id, members, ...x });
  await fam('famA', [{ name: 'mom', role: 'parent' }, { name: 'dad', role: 'parent', school: null }, { name: 'baby', role: 'kid', school: { city: 'x', name: null } }, { name: 'גל', role: 'kid', school: A }]);
  await fam('famB', [{ name: 'mom', role: 'parent' }, { name: 'kid', role: 'kid', school: B }]);
  await fam('famMany', many); await fam('famNone', []);
  await fam('famComm', [], { committeeClasses: [a.c] }); await fam(ADMIN, [{ name: 'z', role: 'parent' }]);
  await setDoc(doc(d, 'uidToFamily/spouseA'), { familyUid: 'famA', memberName: 'dad' });
  await setDoc(doc(d, 'uidToFamily/orphan'), { familyUid: 'gone' });
  for (const x of [a, bb]) {
    await setDoc(doc(d, 'schoolClasses', x.c), { grade: 'ב' });
    await setDoc(doc(d, 'schoolClasses', x.c, 'members', 'zzz__k'), { familyUid: 'zzz', kidName: 'k', dob: '2018-01-01' });
    for (const sub of ['events', 'homework', 'syncedHomework', 'pendingEvents']) await setDoc(doc(d, 'schoolClasses', x.c, sub, '1'), { date: '2026-12-30', createdAt: 1 });
    await setDoc(doc(d, 'schoolGrades', x.g, 'events', '1'), { date: 'x' }); await setDoc(doc(d, 'schools', x.s, 'events', '1'), { date: 'x' });
  }
  await setDoc(doc(d, 'committeeApplications/ap'), { applicantUid: 'famB', classId: bb.c, status: 'pending', votes: [] });
  for (const p of ['adminMessages/1', 'presence/1', 'adminLog/1', 'pendingSchools/1', 'webtopClasses/1', 'mcpGrants/1', 'chainPrices/1', 'sessions/s0', 'somethingNew/1'])
    await setDoc(doc(d, p), { status: 'pending', familyUid: 'famB', actionAt: 1 });
  await setDoc(doc(d, 'appConfig/featureFlags'), { x: 1 }); await setDoc(doc(d, 'schoolIndex/cities_list'), { cities: [] });
});
const parentA = as('famA'), spouse = as('spouseA'), parentB = as('famB'), big = as('famMany'), none = as('famNone'), adm = as(ADMIN), comm = as('famComm');
const readAll = (db, x) => Promise.all([getDoc(doc(db, 'schoolClasses', x.c)), getDocs(collection(db, 'schoolClasses', x.c, 'members')),
  getDocs(query(collection(db, 'schoolClasses', x.c, 'events'), orderBy('date'))), getDocs(query(collection(db, 'schoolClasses', x.c, 'homework'), orderBy('createdAt'))),
  getDocs(query(collection(db, 'schoolClasses', x.c, 'syncedHomework'), where('date', '>=', '2026-01-01'))),
  getDocs(query(collection(db, 'schoolGrades', x.g, 'events'), orderBy('date'))), getDocs(query(collection(db, 'schools', x.s, 'events'), orderBy('date')))]);
for (const [who, db, x] of [['owner', parentA, a], ['joined spouse', spouse, a], ['class with no number', parentB, bb], ['12th member', big, bb], ['admin', adm, a]]) await check(`class data: ${who} reads all of it`, assertSucceeds(readAll(db, x)));
const denyAll = async (who, db, x) => {
  for (const sub of ['members', 'events', 'homework', 'syncedHomework', 'pendingEvents']) await check(`class ${sub}: ${who} is refused`, assertFails(getDocs(collection(db, 'schoolClasses', x.c, sub))));
  await check(`class: ${who} is refused`, assertFails(getDoc(doc(db, 'schoolClasses', x.c))));
  await check(`grade: ${who} is refused`, assertFails(getDocs(collection(db, 'schoolGrades', x.g, 'events'))));
  await check(`school: ${who} is refused`, assertFails(getDocs(collection(db, 'schools', x.s, 'events'))));
};
await denyAll('a family from another class', parentB, a); await denyAll('a family with no kids', none, a);
await denyAll('a guest', guest, a); await denyAll('an account whose family is gone', as('orphan'), a); await denyAll('signed out', env.unauthenticatedContext().firestore(), a);
await check('same school and grade, other class: refused', assertFails(getDocs(collection(big, 'schoolClasses', a.c, 'members'))));
await check('…but sees the grade', assertSucceeds(getDocs(collection(big, 'schoolGrades', a.g, 'events'))));
await check('nobody lists the classes', assertFails(getDocs(collection(parentA, 'schoolClasses'))));
await check('nobody lists class members across classes', assertFails(getDocs(collectionGroup(parentA, 'members'))));
// writes the app makes
const memA = { familyUid: 'famA', kidName: 'גל' };
await check('parent registers their kid', assertSucceeds(Promise.all([setDoc(doc(spouse, 'schoolClasses', a.c), { city: 'x' }, { merge: true }), setDoc(doc(spouse, 'schoolClasses', a.c, 'members', 'famA__גל'), memA)])));
await check('…not in another class', assertFails(setDoc(doc(parentA, 'schoolClasses', bb.c, 'members', 'famA__גל'), memA)));
await check('…not for another family', assertFails(setDoc(doc(parentA, 'schoolClasses', a.c, 'members', 'zzz__k'), { familyUid: 'zzz' })));
await check('…cannot remove another family\'s kid', assertFails(deleteDoc(doc(parentA, 'schoolClasses', a.c, 'members', 'zzz__k'))));
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'schoolClasses', bb.c, 'members', 'famA__גל'), memA));
await check('…leaves a class the kid moved out of', assertSucceeds(deleteDoc(doc(parentA, 'schoolClasses', bb.c, 'members', 'famA__גל'))));
await check('parent posts, reacts, adds homework, sends for approval', assertSucceeds(Promise.all([addDoc(collection(parentA, 'schoolClasses', a.c, 'events'), { title: 'x' }),
  updateDoc(doc(parentA, 'schoolClasses', a.c, 'events', '1'), { attendees: ['famA'] }), addDoc(collection(parentA, 'schoolClasses', a.c, 'homework'), { desc: 'x' }),
  addDoc(collection(parentA, 'schoolClasses', a.c, 'pendingEvents'), { title: 'x' }), addDoc(collection(parentA, 'schoolGrades', a.g, 'events'), { title: 'x' })])));
// Near the rules' expression limit: 12 members, five of them in the same grade, the right one last
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'families/famBig'), { members: Array.from({ length: 12 }, (_, i) => ({ name: 'k' + i, role: 'kid', school: { ...A, grade: i > 6 ? 'ב' : 'ה', classNum: i === 11 ? '1' : '9' } })) }));
await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'uidToFamily/spouseBig'), { familyUid: 'famBig' }));
const sb = as('spouseBig');
await check('12-member family reads', assertSucceeds(readAll(sb, a)));
await check('…registers', assertSucceeds(setDoc(doc(sb, 'schoolClasses', a.c, 'members', 'famBig__k11'), { familyUid: 'famBig' })));
await check('…registers again', assertSucceeds(setDoc(doc(sb, 'schoolClasses', a.c, 'members', 'famBig__k11'), { familyUid: 'famBig', dob: 'x' })));
await check('…updates the class', assertSucceeds(setDoc(doc(sb, 'schoolClasses', a.c), { schedule: 1 }, { merge: true })));
await check('…posts and reacts', assertSucceeds((async () => { const r = await addDoc(collection(sb, 'schoolClasses', a.c, 'events'), { t: 1 }); await updateDoc(r, { t: 2 }); await deleteDoc(r); })()));
await check('…reads pending events', assertSucceeds(getDocs(collection(sb, 'schoolClasses', a.c, 'pendingEvents'))));
await check('…not in another class', assertFails(addDoc(collection(parentA, 'schoolClasses', bb.c, 'events'), { title: 'x' })));
await check('synced homework is written by the server only', assertFails(setDoc(doc(parentA, 'schoolClasses', a.c, 'syncedHomework', '2'), { a: 1 })));
await check('committee parent sees their class\'s pending events', assertSucceeds(getDocs(collection(comm, 'schoolClasses', a.c, 'pendingEvents'))));
await check('…not another class\'s', assertFails(getDocs(collection(comm, 'schoolClasses', bb.c, 'pendingEvents'))));
await check('admin sees all pending events', assertSucceeds(getDocs(collectionGroup(adm, 'pendingEvents'))));
await check('…a parent doesn\'t', assertFails(getDocs(collectionGroup(comm, 'pendingEvents'))));
// committee applications
const apQ = db => getDocs(query(collection(db, 'committeeApplications'), where('classId', '==', bb.c), where('status', '==', 'pending')));
await check('applications: a parent reads', assertSucceeds(apQ(parentB)));
await check('applications: a guest doesn\'t', assertFails(apQ(guest)));
await check('applications: a parent applies, votes and cancels', assertSucceeds((async () => {
  const r = await addDoc(collection(parentA, 'committeeApplications'), { applicantUid: 'famA', classId: a.c, votes: [] });
  await updateDoc(doc(big, 'committeeApplications/ap'), { votes: ['famMany'] }); await deleteDoc(r); })()));
await check('applications: not in another family\'s name', assertFails(addDoc(collection(parentA, 'committeeApplications'), { applicantUid: 'famB', classId: a.c })));
await check('applications: no vote from outside the class', assertFails(updateDoc(doc(parentA, 'committeeApplications/ap'), { votes: ['famA'] })));
await check('applications: can\'t remove someone else\'s', assertFails(deleteDoc(doc(parentA, 'committeeApplications/ap'))));
// the rest
for (const col of ['adminMessages', 'presence', 'adminLog', 'pendingSchools', 'webtopClasses', 'mcpGrants', 'chainPrices', 'sessions', 'somethingNew']) {
  await check(`${col}: a parent can't read`, assertFails(getDocs(collection(parentA, col))));
  await check(`${col}: a parent can't change`, assertFails(setDoc(doc(parentA, col, col === 'sessions' ? 's0' : '1'), { a: 1 }, { merge: true })));
}
await check('admin panel reads its lists', assertSucceeds(Promise.all([getDocs(query(collection(adm, 'pendingSchools'), where('status', '==', 'pending'))), getDocs(query(collection(adm, 'adminLog'), orderBy('actionAt', 'desc'))), apQ(adm)])));
await check('a device writes its own session', assertSucceeds((async () => { const r = doc(collection(spouse, 'sessions')); await setDoc(r, { familyUid: 'famA' }); await updateDoc(r, { durationMs: 1 }); })()));
await check('…not another family\'s', assertFails(setDoc(doc(parentA, 'sessions/zz'), { familyUid: 'famB' })));
await check('settings: everyone signed in reads', assertSucceeds(getDoc(doc(guest, 'appConfig/featureFlags'))));
await check('settings: only the admin edits', assertFails(setDoc(doc(parentA, 'appConfig/featureFlags'), { x: 2 }, { merge: true })));
await check('…and can', assertSucceeds(setDoc(doc(adm, 'appConfig/featureFlags'), { x: 2 }, { merge: true })));
await check('school names: a parent adds one', assertSucceeds(setDoc(doc(parentA, 'schoolIndex/cities_list'), { cities: ['x'] }, { merge: true })));
await check('school names: a guest can\'t', assertFails(setDoc(doc(guest, 'schoolIndex/cities_list'), { cities: [] })));

// ── Share links: parents make and manage them; a kid's account only passes on list changes ──
await env.withSecurityRulesDisabled(async c => { const d = c.firestore();
  const fill = Array.from({ length: 10 }, (_, i) => ({ name: 'm' + i, role: 'parent' }));
  await setDoc(doc(d, 'families/famS'), { members: [...fill, { name: 'אבא', role: 'parent' }, { name: 'נועה', role: 'kid' }] });
  for (const [u, memberName] of [['kidS', 'נועה'], ['dadS', 'אבא']]) await setDoc(doc(d, 'uidToFamily', u), { familyUid: 'famS', memberName });
  for (const [u, code, memberName] of [['kidCode', 'KIDCD', 'נועה'], ['dadCode', 'DADCD', 'אבא'], ['anyCode', 'ANYCD', null]]) {
    await setDoc(doc(d, 'uidToFamily', u), { familyUid: 'famS' });
    await setDoc(doc(d, 'joinCodes', code), { ownerUid: 'famS', ...(memberName ? { memberName } : {}) });
  }
});
const viaCode = (uid, code) => env.authenticatedContext(uid, { email: code.toLowerCase() + '@fh.familyhub' }).firestore();
const share = { familyUid: 'famS', listId: 'l', mode: 'claim', name: 'x', items: [] };
for (const [who, db, kid] of [['owner', as('famS')], ['joined parent', as('dadS')], ['parent on a code', viaCode('dadCode', 'DADCD')], ['general family code', viaCode('anyCode', 'ANYCD')], ['kid', as('kidS'), true], ['kid on a code', viaCode('kidCode', 'KIDCD'), true]]) {
  const ok = kid ? assertFails : assertSucceeds, may = kid ? 'may not' : 'may';
  const id = 'sh-' + who;
  await check(`share link: ${who} ${may} create`, ok(setDoc(doc(db, 'publicShares', id + '-new'), share)));
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'publicShares', id), share));
  await check(`share link: ${who} ${may} let guests edit`, ok(updateDoc(doc(db, 'publicShares', id), { allowEdits: true })));
  await check(`share link: ${who} passes on list changes`, assertSucceeds(updateDoc(doc(db, 'publicShares', id), { items: [{ id: 1 }], name: 'y', meta: {}, steps: [], updatedAt: 1 })));
  await check(`share link: ${who} ${may} remove`, ok(deleteDoc(doc(db, 'publicShares', id))));
}
await check('share link: another family can\'t create one here', assertFails(setDoc(doc(as('famA'), 'publicShares/x1'), share)));
await check('share link: a guest still marks items', assertSucceeds((async () => { await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'publicShares/g1'), { ...share, items: [{ id: 1 }] })); await updateDoc(doc(guest, 'publicShares/g1'), { items: [{ id: 1, done: true }], updatedAt: 2 }); })()));
console.log(`\n${pass} passed, ${fail} failed`);
await env.cleanup(); process.exit(fail ? 1 : 0);
