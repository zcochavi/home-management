# FamilyHub — Manual Test Checklist

Run through this before any significant deploy (major refactor, new feature, Cloud Function changes).

---

## Auth & Join

- [ ] **Sign up** — create a new family with at least one parent and one kid; verify family doc appears in Firestore
- [ ] **Sign in** — sign out and back in with email/password
- [ ] **Google sign-in (existing family)** — "המשך עם Google" with the owner's Google account; verify it lands in the family
- [ ] **Google sign-in (new account)** — verify it goes to family setup with email locked and no password field; after creating, verify family doc exists and refresh works. Backing out returns to sign-in and signs out
- [ ] **Join via family code** — on a second device/browser, join with the family code; verify login screen shows all members
- [ ] **Join via kid code** — join with a kid's personal code; verify auto-login as that kid with no member switcher shown
- [ ] **Join with Google (spouse)** — generate a personal code for a parent in the management screen; on a second browser enter it in "הצטרף" and tap "הצטרף עם חשבון Google"; verify auto-login as that parent. Sign out, then "המשך עם Google" on the sign-in tab (no code) lands in the same family as the same member
- [ ] **Join with Google (account that owns a family)** — with a Google account that already owns a family, verify a danger prompt names that family and its member count. Cancel → nothing deleted, back on the join tab signed out. Confirm → the old family doc, its subcollections and join codes are gone, and the account lands in the joined family
- [ ] **Join with email/password (new account)** — on the join tab enter a code, open "הצטרף עם אימייל וסיסמה", use a new email; verify it lands in the family, and that after sign-out a normal email sign-in returns there. A wrong code creates no account
- [ ] **Join with email/password (account that owns a family)** — same, with an existing owner's email and password; verify the same deletion prompt, and that cancel deletes nothing
- [ ] **Invite link while signed in** — signed in as an email or Google owner, open a `?join=CODE` link of another family; verify the join prompt, then the deletion prompt; declining either stays in the current family and the `join` param is removed from the URL
- [ ] **Sign-in on a fresh device as a joined account** — clear site data, sign in with a joined email or Google account; verify it lands in the joined family (not signed out)
- [ ] **Connect Google later** — join with a personal parent code only (no Google); open the hamburger menu → "חבר חשבון Google"; verify the page reloads into the same family as the same member, and that after sign-out "המשך עם Google" returns there. The menu item is hidden for the owner, for kids, and once connected
- [ ] **Admin delete family** — (shares code with the above) delete a test family from the admin panel; verify doc, lists, join codes and owner Auth account are removed
- [ ] **Delete account (owner)** — automated: `cd rules-tests && npm test`. By hand, with a test family: Settings → "מחיקת חשבון"; a wrong word deletes nothing; confirming returns to the welcome screen, a second signed-in device is signed out, and the same email can sign up again. The card is hidden for the admin account
- [ ] **Delete account (joined parent)** — the hint and prompt say only you are deleted; afterwards the family still has its lists and other members, and your profile is gone
- [ ] **Class data is only for the class** — automated: `cd rules-tests && npm test`. By hand after a rules deploy: the community and homework tabs load for a parent, a joined parent and a kid; adding a kid to a class shows the class; a committee parent sees requests waiting for approval; the admin panel's lists load
- [ ] **Class notice** — adding a kid, editing a kid, and the "update school" card from Webtop / Mashov each say what the class's other families will see; the link opens the privacy policy
- [ ] **Share links are the parents'** — a list's menu has "שתף" for a parent and not for a kid; a kid can still tick and edit items on a list that is shared, and guests see it
- [ ] **New school request** — give a kid a school that isn't listed; the admin gets the request (one per school, however many families ask)
- [ ] **Membership can't be forged** — automated: `cd rules-tests && npm install && npm test` (needs Java). By hand: signed in with an unrelated account, `firebase.firestore().collection('uidToFamily').doc(firebase.auth().currentUser.uid).set({familyUid:'<another family uid>'})` in the console is denied, and so is listing `joinCodes`
- [ ] **Refresh after join** — refresh the page after joining; verify it loads correctly (no infinite spinner, no blank page)
- [ ] **Sign out** — sign out; verify auth screen appears

---

## Member Navigation & Roles

- [ ] **Kid restriction** — logged in as a kid, verify no "החלף משתמש" option in hamburger menu
- [ ] **Parent restriction** — logged in as a parent, open member switcher; verify other parents are NOT listed, only self + kids
- [ ] **Role badge** — verify correct badge shown in header (🔑 מנהל / ועד / הורה / ילד/ה)
- [ ] **Login screen badges** — verify role badges appear on member cards on login screen

---

## Community & Events

- [ ] **Submit event as regular parent** — verify it goes to pending, not published directly
- [ ] **New event form** — tapping the FAB opens the form and hides the FAB; cancel or publish brings it back. "✋ אישורי הגעה" is checked only when the type is יום הולדת and flips when the type changes. The note is a multi-line textarea and its line breaks show on the card
- [ ] **Birthday celebrant picker** — names show in a grid (2 columns on phones, 3 on wider screens) that scrolls inside a box. "בנים בלבד" shows only boys and "בנות בלבד" only girls (kids with no gender set show under both); switching hides and unchecks kids that no longer fit. Choosing grade or school scope hides the picker and saves no celebrants
- [ ] **Link a list to an event** — pick a list in "🔗 קישור לרשימה" — only active (not archived) "תכנון אירוע" lists appear; a list without a "🙋 מי מביא מה" link gets one, a list that has one reuses it. The card shows a button that opens the guest view of that list
- [ ] **Google Play build** — Actions → Build Android app → Run workflow with "release" ticked; the menu shows the version number with no update link
- [ ] **Share links in the Android app** — in the app, create a list share link, share a family/kid/spouse invite, and open an event's linked list; every link starts with https://zcochavi.github.io/home-management/ (never localhost)
- [ ] **Pending notification** — committee/admin receives notification (not the submitter)
- [ ] **Approve event** — committee member approves; event appears in community; submitter receives approval notification
- [ ] **Reject event** — committee member rejects; event disappears from pending
- [ ] **Admin panel** — opens from hamburger menu (admin only); shows pending events, applications, schools, log, settings
- [ ] **Publish directly as committee** — committee member publishes event; appears immediately without pending

---

## Claude Connector (MCP)

Automated: `cd functions && npm test` (sign-in flow, tokens, both tools). Manual, after a deploy:

- [ ] **Discovery** — `https://familyhub-7fdd5.firebaseapp.com/.well-known/oauth-authorization-server` returns JSON; a plain GET of `/mcp` returns 401
- [ ] **Connected apps screen** — hamburger menu → "אפליקציות מחוברות" shows Google Calendar (connect / reconnect / disconnect work, and match the bar on the calendar tab) and, for parents, Claude with the connector address and a working copy button; a kid sees only Google Calendar
- [ ] **Connect** — in Claude: Settings → Connectors → add custom connector with `https://familyhub-7fdd5.firebaseapp.com/mcp`; the browser opens FamilyHub on the Connected apps screen with the request card (no separate sign-in when already signed in); approve; Claude shows the connector as connected with 5 tools, recorded under the member who approved
- [ ] **Connect while signed out** — the normal sign-in appears first, then the request card after picking a member
- [ ] **Decline / expiry** — declining returns to Claude without connecting; a request older than 15 minutes shows "פג תוקף"
- [ ] **Refused accounts** — logged in as a kid, the request is not offered for approval; a kid's personal code cannot approve
- [ ] **Disconnect** — "נתק" on the Claude card ends the connection; Claude's next tool call asks to reconnect
- [ ] **Create recipe** — ask Claude to save a recipe; it appears in Lists → recipes with ingredients, amounts, steps and a "למתכון המקורי" link when a source link was given
- [ ] **Create homework** — ask Claude to add homework from a teacher's message; it is added for the whole class (Homework tab → class section, classmates notified) with the subject, and the due date only if the message gave one. With several kids Claude asks which one. "Just for my kid" adds it as personal. While the Webtop feature flag is on, Claude asks before adding it as personal
- [ ] **Homework order** — class and personal homework are listed by target day, soonest first: the due date, or for undated homework the subject's next lesson in the class schedule after it was added (3 days after it was added when the class has no schedule or the subject isn't in it). E.g. English homework added today with an English lesson tomorrow ranks with things due tomorrow. Overdue items lead
- [ ] **Homework added date** — each class and personal item shows the date it was added, in light gray under its subject badge
- [ ] **No duplicate homework** — ask Claude to add the same teacher message twice (and from a second parent's account): the second time it reports the homework already exists and nothing is added; the same text with a different due date is added
- [ ] **Create event as regular parent** — goes to pending; committee is notified
- [ ] **Create event as committee** — published immediately; class parents are notified
- [ ] **Locked collections** — from the browser console of a signed-in app session, reading `mcpTokens`, `mcpAuthCodes` or `mcpClients` is denied

---

## Mashov Sync

Turn on the **חיבור משו״ב** feature flag first (Admin → feature flags; it is off by default).

- [ ] **Settings card** — parents see a "📘 חיבור משו״ב" card under the Webtop card; kids don't. With the flag off the card is hidden
- [ ] **Chrome extension** — install the updated extension (1.4.0), link the family code, log into web.mashov.info with a parent account. The popup's 📘 row lists the kids; "סנכרן עכשיו" syncs Mashov (and Webtop if it has params) and reports a count
- [ ] **Android app** — Settings → משו״ב → התחברות: log in (password or Ministry of Education), tap סיום. The card shows the kids and a sync time; "סנכרן עכשיו" works; reopening the app later syncs again (at most every 3h); "ניתוק" clears it on this device
- [ ] **Kid mapping** — each Mashov child is auto-matched to the kid with the same first name (or the only kid in that grade); the dropdown can change it
- [ ] **Homework tab** — a kid mapped to Mashov sees only their own Mashov homework, under "📘 משו״ב — שיעורי בית מסונכרנים", with the lesson topic and "📎 קובץ מצורף" when the teacher attached a file. A double lesson with the same homework shows once. Checking an item marks it done; a sibling on Webtop still sees their Webtop list
- [ ] **Home** — undone Mashov items appear in the homework summary with a 📘 icon
- [ ] **Class homework by hand** — for a kid mapped to Mashov (Webtop flag off), the "for the whole class" option is gone and Claude's create_homework asks before adding it as personal
- [ ] **Teacher edits** — after a teacher changes or deletes homework in Mashov, the next sync updates / removes it

## School & City Approval

- [ ] **New school request** — enter an unknown school name for a kid; verify pending badge appears and admin gets notification
- [ ] **Approve school** — admin approves; kid is registered in class, pending badge removed
- [ ] **Deny school** — admin denies; school data cleared from kid's profile

---

## Committee Applications

- [ ] **Apply for committee** — regular parent applies; admin + class members notified
- [ ] **Vote** — another parent votes; progress bar updates
- [ ] **Admin approve** — admin approves application; applicant role becomes committee, notified
- [ ] **Auto-deny** — (requires waiting or adjusting expiryDays to 0 in settings) expired application gets denied

---

## Kid Codes Migration (one-time)

- [ ] **Migration button** — open admin panel → Maintenance → run "הפק קודים חסרים"; verify all existing kids get codes
- [ ] **Code visible** — open management screen; verify each kid shows their personal code with share button

---

## Notifications (Chrome)

- [ ] **Permission granted** — FCM registers successfully (`[FCM] registered on chrome` in console)
- [ ] **Foreground toast** — trigger a notification while the app is open; verify toast appears
- [ ] **Background notification** — trigger a notification while app is closed/backgrounded; verify system notification appears

---

## General UI

- [ ] **Home screen upcoming events** — next 5 events from calendar + class events shown
- [ ] **Community search** — search box filters classmates correctly
- [ ] **Past announcements hidden** — events with past dates don't appear
- [ ] **Gender filter** — birthday event marked boys-only is not shown to girl members

---

## After a File Split / Refactor

- [ ] **Page loads** — no 404 errors in Network tab for CSS/JS files
- [ ] **No console errors** — browser console is clean on load
- [ ] **All tabs render** — click through every tab; verify no blank/broken sections
