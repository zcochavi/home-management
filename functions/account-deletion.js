'use strict';
// Deleting a family or a joined member's account, with everything stored about them outside the
// family document too. Used by deleteOwnAccount, deleteOwnFamily and adminDeleteFamily.
// Tested against the Firestore emulator: rules-tests/account-deletion.test.js
const memberDevices = require('./member-devices-helpers');

const _n = s => (s || '').trim().replace(/\s+/g, ' ').replace(/\//g, '-').replace(/~/g, '');
// Same ids the app builds in classIdFor / gradeIdFor / schoolIdFor / classMemberId
const classIdFor  = s => (s?.city?.trim() && s.grade) ? [_n(s.city), _n(s.name), s.grade, _n(s.classNum)].join('~~') : null;
const gradeIdFor  = s => (s?.city?.trim() && s.grade) ? [_n(s.city), _n(s.name), s.grade].join('~~') : null;
const schoolIdFor = s => (s?.city?.trim() && s.name?.trim()) ? [_n(s.city), _n(s.name)].join('~~') : null;
const classMemberDocId = (familyUid, kidName) => familyUid + '__' + kidName.replace(/[^a-z0-9א-תA-Z\u0590-\u05FF]/gi, '_');

class DeletionError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

// firestore: the admin.firestore namespace (FieldValue, FieldPath). fetch: for revoking Google tokens.
function createDeletion({ db, auth, firestore, fetch }) {
  const { FieldValue, FieldPath } = firestore;

  const commit = async (refs, apply) => {
    for (let i = 0; i < refs.length; i += 400) {
      const batch = db.batch();
      refs.slice(i, i + 400).forEach(r => apply(batch, r));
      await batch.commit();
    }
  };
  const deleteWhere = async (col, field, value) => {
    const snap = await (typeof col === 'string' ? db.collection(col) : col).where(field, '==', value).get();
    await commit(snap.docs.map(d => d.ref), (b, ref) => b.delete(ref));
    return snap.docs;
  };
  const ignoreMissing = e => { if (e.code !== 'auth/user-not-found') throw e; };

  async function deleteInviteAccount(code) {
    const user = await auth.getUserByEmail((code + memberDevices.INVITE_DOMAIN).toLowerCase())
      .catch(e => { ignoreMissing(e); return null; });
    if (!user) return;
    await db.collection('uidToFamily').doc(user.uid).delete();
    await auth.deleteUser(user.uid).catch(ignoreMissing);
  }

  // What is stored per sign-in account rather than per family: calendar connections (also
  // revoked at Google), Claude connections, and messages sent to the admin.
  async function deleteAccountRecords(uid) {
    const cal = await db.collection('gcalTokens').orderBy(FieldPath.documentId())
      .startAt(uid + '__').endAt(uid + '__\uf8ff').get();
    for (const d of cal.docs) {
      const token = d.data().refreshToken;
      if (token) {
        await fetch('https://oauth2.googleapis.com/revoke', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ token }).toString(),
        }).catch(e => console.warn('revoke calendar token:', e.message));
      }
      await d.ref.delete();
    }
    const tokens = await deleteWhere('mcpTokens', 'uid', uid);
    const grants = [...new Set(tokens.map(d => d.data().grantId).filter(Boolean))];
    await commit(grants.map(g => db.collection('mcpGrants').doc(g)), (b, ref) => b.delete(ref));
    await deleteWhere('mcpAuthCodes', 'uid', uid);
    await deleteWhere('adminMessages', 'familyUid', uid); // holds the sender's sign-in uid
  }

  // The family's traces in its kids' current classes, grades and schools. Other families keep
  // the class's shared events and homework, without this family's name on them; birthday events
  // (a kid's own details) and events still waiting for approval go.
  async function cleanCommunity(familyUid, members) {
    const kids = members.filter(m => m.role === 'kid' && m.school);
    const scopes = new Map();
    for (const k of kids) {
      const add = (col, id) => { if (id) scopes.set(col + '/' + id, db.collection(col).doc(id)); };
      add('schoolClasses', classIdFor(k.school));
      add('schoolGrades', gradeIdFor(k.school));
      add('schools', schoolIdFor(k.school));
    }
    for (const [path, ref] of scopes) {
      const events = await ref.collection('events').get();
      for (const d of events.docs) {
        const e = d.data();
        const mine = e.postedBy?.familyUid === familyUid;
        if (mine && e.type === 'birthday') { await d.ref.delete(); continue; }
        const up = {};
        if (mine) up.postedBy = FieldValue.delete();
        if ((e.celebrants || []).some(c => c.familyUid === familyUid)) up.celebrants = e.celebrants.filter(c => c.familyUid !== familyUid);
        for (const f of ['attendees', 'likedBy']) if ((e[f] || []).includes(familyUid)) up[f] = FieldValue.arrayRemove(familyUid);
        for (const [k, uids] of Object.entries(e.reactions || {})) {
          if (Array.isArray(uids) && uids.includes(familyUid)) up['reactions.' + k] = FieldValue.arrayRemove(familyUid);
        }
        if (Object.keys(up).length) await d.ref.update(up);
      }
      if (!path.startsWith('schoolClasses/')) continue;
      if ((await ref.get()).data()?.schedule?.updatedBy?.familyUid === familyUid) await ref.update({ 'schedule.updatedBy': FieldValue.delete() });
      await deleteWhere(ref.collection('pendingEvents'), 'postedBy.familyUid', familyUid);
      await deleteWhere(ref.collection('members'), 'familyUid', familyUid);
      const hw = await ref.collection('homework').where('createdBy.familyUid', '==', familyUid).get();
      await commit(hw.docs.map(d => d.ref), (b, r) => b.update(r, { createdBy: FieldValue.delete() }));
      // Done marks are keyed by family and kid name
      for (const k of kids) {
        const key = classMemberDocId(familyUid, k.name);
        for (const col of ['homework', 'syncedHomework']) {
          const done = await ref.collection(col).where(new FieldPath('doneBy', key), '==', true).get();
          await commit(done.docs.map(d => d.ref), (b, r) => b.update(r,
            new FieldPath('doneBy', key), FieldValue.delete(), new FieldPath('doneAtBy', key), FieldValue.delete()));
        }
      }
    }
  }

  // School requests: the family is taken off them; a request nobody else is waiting for goes.
  async function cleanSchoolRequests(familyUid, members) {
    const own = await db.collection('pendingSchools').where('requestedBy.familyUid', '==', familyUid).get();
    const refs = new Map(own.docs.map(d => [d.id, d.ref]));
    members.forEach(m => { if (m.schoolPending) refs.set(m.schoolPending, db.collection('pendingSchools').doc(m.schoolPending)); });
    for (const ref of refs.values()) {
      const snap = await ref.get();
      if (!snap.exists) continue;
      const r = snap.data();
      const others = (r.pendingFamilies || []).filter(f => f.familyUid !== familyUid);
      if (!others.length) { await ref.delete(); continue; }
      await ref.update({ pendingFamilies: others, ...(r.requestedBy?.familyUid === familyUid ? { requestedBy: FieldValue.delete() } : {}) });
    }
  }

  // Returns the family name, or null when the family doesn't exist. The family document goes
  // near the end, so a run that failed half way can simply be repeated.
  async function deleteFamily(familyUid, { deleteOwnerAuth }) {
    const famRef  = db.collection('families').doc(familyUid);
    const famSnap = await famRef.get();
    if (!famSnap.exists) return null;
    const fam = famSnap.data();
    const members = fam.members || [];

    await cleanCommunity(familyUid, members);
    await cleanSchoolRequests(familyUid, members);

    // Join codes (current and older) and the accounts that sign in with them
    const issued = await db.collection('joinCodes').where('ownerUid', '==', familyUid).get();
    const codes = new Set([fam.familyCode, ...members.map(m => m.joinCode), ...issued.docs.map(d => d.id)].filter(Boolean));
    for (const code of codes) {
      await db.collection('joinCodes').doc(code).delete();
      await deleteInviteAccount(code);
    }

    // Everyone signed in to the family. Personal accounts of joined members stay (they are
    // theirs), without the connections they made as members of this family.
    const maps = await db.collection('uidToFamily').where('familyUid', '==', familyUid).get();
    for (const d of maps.docs) { await deleteAccountRecords(d.id); await d.ref.delete(); }
    await deleteAccountRecords(familyUid);

    const shares = await db.collection('publicShares').where('familyUid', '==', familyUid).get();
    for (const d of shares.docs) await db.recursiveDelete(d.ref); // with its queued guest edits

    await deleteWhere('presence', 'familyUid', familyUid);
    await deleteWhere('sessions', 'familyUid', familyUid);
    await deleteWhere('webtopPendingLogins', 'familyId', familyUid);
    await deleteWhere('committeeApplications', 'applicantUid', familyUid);
    const log = await db.collection('adminLog').where('submittedBy.familyUid', '==', familyUid).get();
    await commit(log.docs.map(d => d.ref), (b, r) => b.update(r, { submittedBy: {} }));

    await db.recursiveDelete(famRef); // lists, notifications, push tokens, ...
    if (deleteOwnerAuth) await auth.deleteUser(familyUid).catch(ignoreMissing);
    return fam.familyName || familyUid;
  }

  // A parent who joined someone else's family leaves for good: their profile, codes, devices and
  // sign-in account go. The family's shared data belongs to the family and stays.
  async function deleteJoinedMember(uid, familyUid, memberName) {
    const famRef = db.collection('families').doc(familyUid);
    let target = null;
    await db.runTransaction(async tx => {
      const snap = await tx.get(famRef);
      const members = snap.exists ? (snap.data().members || []) : [];
      target = members.find(m => m.name === memberName) || null;
      if (target?.role === 'kid') throw new DeletionError('permission-denied', 'kid');
      if (target) tx.update(famRef, { members: members.filter(m => m !== target) });
    });

    const codes = new Set([target?.joinCode].filter(Boolean));
    (await db.collection('joinCodes').where('ownerUid', '==', familyUid).where('memberName', '==', memberName).get())
      .docs.forEach(d => codes.add(d.id));
    for (const code of codes) {
      await db.collection('joinCodes').doc(code).delete();
      await deleteInviteAccount(code);
    }
    await deleteWhere(famRef.collection('fcmTokens'), 'memberName', memberName);
    for (const col of ['presence', 'sessions']) {
      const snap = await db.collection(col).where('familyUid', '==', familyUid).where('memberName', '==', memberName).get();
      await commit(snap.docs.map(d => d.ref), (b, r) => b.delete(r));
    }
    const apps = await db.collection('committeeApplications')
      .where('applicantUid', '==', familyUid).where('applicantMemberName', '==', memberName).get();
    await commit(apps.docs.map(d => d.ref), (b, r) => b.delete(r));
  }

  // The signed-in person deletes their own account. Safe to repeat after a failure.
  // Returns { kind: 'family' | 'member' | 'account' }.
  async function deleteAccount(uid) {
    if ((await db.collection('families').doc(uid).get()).exists) {
      await deleteFamily(uid, { deleteOwnerAuth: true });
      return { kind: 'family' };
    }
    const mapRef = db.collection('uidToFamily').doc(uid);
    const map = await mapRef.get();
    let kind = 'account';
    if (map.exists) {
      const authUser = await auth.getUser(uid);
      const code = memberDevices.codeOfInviteEmail(authUser.email);
      const codeDoc = code ? (await db.collection('joinCodes').doc(code).get()).data() || null : null;
      const memberName = memberDevices.memberOfAccount({ mapData: map.data(), authUser, codeDoc });
      if (memberName) { await deleteJoinedMember(uid, map.data().familyUid, memberName); kind = 'member'; }
    }
    await deleteAccountRecords(uid);
    await mapRef.delete();
    await auth.deleteUser(uid).catch(ignoreMissing);
    return { kind };
  }

  return { deleteFamily, deleteAccount };
}

module.exports = { createDeletion, DeletionError, classMemberDocId };
