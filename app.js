// ════════════════════════════════════════
//  FIREBASE CONFIG
//  → Replace placeholder values with your Firebase project config
//  → Get from: Firebase Console → Project Settings → Your apps → Web app
// ════════════════════════════════════════
const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyAlaDotuWTCk3GDqpgY-tEaNkpDrbOKM6M",
  authDomain:        "familyhub-7fdd5.firebaseapp.com",
  projectId:         "familyhub-7fdd5",
  storageBucket:     "familyhub-7fdd5.firebasestorage.app",
  messagingSenderId: "655474126170",
  appId:             "1:655474126170:web:65ffc8203c863bd47b9763",
};

const FB_CONFIGURED = !FIREBASE_CONFIG.apiKey.startsWith('YOUR_');
const VAPID_KEY  = 'BD6LTj6Mp9N1QdCD59_QrRWic6s7uBQV-qJFkUaH8oRCXhTuPrHhIy4WEi158caziOmGm9D1WQq4bhJVidRFPVI';
// Paste your Firebase UID here — this account gets admin privileges (see Settings → avatar for your UID)
const ADMIN_UID  = 'TirsqoPeWHfpB3kIULJh4UM3e2r1';
let fbAuth, fbDb, fbMessaging = null, fbFunctions = null;
if (FB_CONFIGURED) {
  firebase.initializeApp(FIREBASE_CONFIG);
  fbAuth = firebase.auth();
  fbDb   = firebase.firestore();
  fbFunctions = firebase.functions();
}

// ════════════════════════════════════════
//  GOOGLE CALENDAR CONFIG
// ════════════════════════════════════════
const GOOGLE_CLIENT_ID = '34982320669-4sg8h4qmppd7v9jdtflqmoqretjsnffa.apps.googleusercontent.com';
const GCAL_SCOPE       = 'https://www.googleapis.com/auth/calendar.events';

// ════════════════════════════════════════
//  STRINGS (i18n)
// ════════════════════════════════════════
const STRINGS = {
  he: {
    dir:'rtl', locale:'he-IL',
    loginSub:'מי אתה?',
    parentRole:'הורה', kidRole:'ילד/ה', roleAdmin:'🔑 מנהל', roleParent:'הורה', roleKid:'ילד/ה',
    greetMorning:'בוקר טוב', greetAfternoon:'צהריים טובים', greetEvening:'ערב טוב',
    switchUser:'החלף משתמש', langToggle:'EN',
    tabs:['בית','משימות','סופרמרקט','שיעורים','לוח שנה','קהילה','רשימות','דשבורד'],
    all:'כולם',
    todayChores:'⚡ משימות היום',
    personChores: n => `⚡ משימות של ${n}`,
    starChart:'⭐ לוח כוכבים',
    hwDueSoon:'📋 שיעורי בית',
    allDone:'🎉 הכל גמור! כל הכבוד!',
    noPendingHw:'📭 אין שיעורים ממתינים!',
    hwHistory:'📋 שיעורים שהסתיימו', hwHistoryEmpty:'אין שיעורים שהושלמו עדיין', hwHistorySearch:'חיפוש בהיסטוריה...',
    wbHi: n => `שלום ${n}!`,
    wbStars: n => `יש לך ${n} ⭐ כוכבים השבוע`,
    addChoreTitle:'➕ הוסף משימה', chorePlaceholder:'מה צריך לעשות...',
    noChores:'זה זמן טוב להוסיף משהו קטן 🙂',
    choreHistory:'📋 היסטוריה', choreHistoryEmpty:'אין משימות שהושלמו עדיין', choreHistorySearch:'חיפוש בהיסטוריה...',
    high:'גבוהה', medium:'בינונית', low:'נמוכה',
    youLabel:'(את/ה)', add:'הוסף',
    superPoolTitle:'🏪 מאגר', superListTitle:'🛒 רשימת קניות', superCartTitle:'🧺 בעגלה',
    poolAddPlaceholder:'שם הפריט...',
    poolEmpty:'אין פריטים במאגר — הוסף את הפריטים שאתם קונים בדרך כלל',
    shoppingListEmpty:'הרשימה ריקה — הוסף פריטים מהמאגר',
    cartEmpty:'הסל ריק',
    startShopping:'🛒 התחל קנייה',
    doneShopping:'✓ סיימתי לקנות',
    shoppingHistoryTitle:'📋 היסטוריה', shoppingHistoryEmpty:'אין היסטוריית קניות עדיין',
    historyBought:'קנה', historyMissed:'לא הביא',
    addToList:'+ רשימה', inList:'✓ ברשימה',
    toCart:'לעגלה ←', returnToList:'↩ חזור',
    stillNeed:'עוד לקחת', inCartLabel:'בעגלה',
    doneShoppingConfirm: (bought, missed) => {
      const n = c => c === 1 ? 'פריט אחד' : `${c} פריטים`;
      return missed ? `קנית ${n(bought)}.\nלא הבאת ${n(missed)} — להמשיך?` : `קנית ${n(bought)}. לסיים?`;
    },
    doneShoppingMsg: (name, bought, missedNames) => missedNames.length ? `${name} סיים לקנות — לא הביא: ${missedNames.join(', ')}` : `${name} סיים לקנות (${bought} פריטים)`,
    shoppingList:'🛒 רשימת קניות', addItemPlaceholder:'הוסף פריט...',
    clearChecked:'🗑 נקה מסומנים', groceryEmpty:'🛒 הרשימה ריקה!',
    cats:{ 'Fruit & Veg':'פירות וירקות','Dairy & Eggs':'חלב וביצים','Pantry':'מזווה','Meat & Fish':'בשר ודגים','פירות וירקות':'פירות וירקות','חלב וביצים':'חלב וביצים','מזווה':'מזווה','בשר ודגים':'בשר ודגים','כללי':'כללי' },
    hwTitle: n => n ? `📖 שיעורים אישיים של ${n}` : '📖 שיעורים אישיים',
    hwPlaceholder:'תיאור המשימה...', noHw:'🎉 אין שיעורים!',
    hwDueLabel: d => `📅 להגשה: ${d}`,
    subjects:{ Maths:'מתמטיקה', English:'אנגלית', Science:'מדעים', History:'היסטוריה', Art:'אמנות' },
    addEventTitle:'➕ הוסף אירוע', eventPlaceholder:'כותרת האירוע...',
    everyone:'כולם', allDay:'כל היום', noEvents:'אין אירועים', todayLabel:'היום',
    gcalSync:'סנכרון עם Google Calendar',
    gcalConnected:'✓ Google Calendar מחובר',
    gcalLoading:'...טוען',
    gcalSyncing:'🔄 מסנכרן...',
    gcalConnect:'התחבר', gcalDisconnect:'התנתק', gcalRefresh:'↻', gcalReconnect:'התחבר מחדש',
    gcalWasConnected:'📅 Google Calendar — לחץ להתחבר מחדש',
    gcalSetup:'⚠ הדבק Client ID בקוד כדי לאפשר סנכרון',
    dows:['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'],
    months:['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'],
    gcalSource:'· Google Calendar',
    gcalSyncOption:'📅 גם ב-Google Calendar',
    noKids:'אין ילדים במשפחה',
    commNoSchool:'יש לשייך ילדים לבית ספר',
    commNoSchoolHint:'הגדרות ← ניהול משפחה',
    commClassEvents:'אירועי כיתה',
    commNoEvents:'אין אירועים קרובים',
    commPast:'עברו',
    commClassmates:'חברי כיתה ב-FamilyHub',
    commSchedule:'🗓️ מערכת שעות',
    commScheduleEdit:'עריכה',
    commScheduleSave:'שמירה',
    commScheduleCancel:'ביטול',
    commScheduleEmpty:'עדיין לא הוזנה מערכת שעות לכיתה',
    commScheduleUpdatedBy: name => `עודכן ע"י ${name}`,
    commScheduleAddPeriod:'+ הוסף שיעור',
    commScheduleRemovePeriod:'− הסר שיעור',
    commSchedulePrint:'🖨️ להדפסה',
    commSchedulePrintTitle: name => `מערכת השעות של ${name}`,
    commSchedulePopupBlocked:'יש לאפשר חלונות קופצים כדי להדפיס את מערכת השעות',
    scheduleTodayTitle:'מערכת שעות - היום',
    scheduleDayTitle: day => `מערכת שעות - יום ${day}`,
    scheduleLesson: n => `שיעור ${n}`,
    scheduleNoLessons:'אין שיעורים ביום זה',
    commAddEvent:'➕ הוסף אירוע לכיתה',
    commNewEvent:'אירוע חדש',
    commPost:'פרסם',
    commEventTitle:'כותרת האירוע...',
    commEventNote:'הערה (אופציונלי)',
    commEventPaybox:'קישור Paybox (אופציונלי)',
    commEventLink:'🔗 קישור (Paybox, Docs...)',
    commEventPhoto:'📷 הוספת תמונה (אופציונלי)',
    commEventPhotoRemove:'הסר תמונה',
    commEventPhotoError:'לא ניתן לטעון את התמונה',
    commLinkOpen:'פתח קישור',
    commEventListLink:'קישור לרשימה (אופציונלי)',
    commEventListOpen:'פתח רשימה',
    commPayNow:'💳 שלם עכשיו',
    commPayboxGift:'🎁 לתשלום ב-Paybox',
    commWhosCelebrating:'🎂 מי חוגגים?',
    commCelebrantsNone:'אין ילדים מתאימים בכיתה',
    commCelebrantsPickerLabel:'🎂 מי חוגגים? (ניתן לסמן עד 3)',
    commWhosAttending:'מי מגיע?',
    commAttendingCount:'מגיעים',
    commAttendHint:'לחצו לסמן הגעה (רק מי שמגיע)',
    commImAttending:'אני מגיע/ה',
    commNavigate:'נווט במפה',
    commScopeClass:'כיתה', commScopeGrade:'שכבה', commScopeSchool:'בית ספר',
    commScopeLabel:'רמת האירוע',
    commTomorrow:'מחר',
    commInDays: n => `בעוד ${n} ימים`,
    commDaysAgo: n => `לפני ${n} ימים`,
    evBirthday:'יום הולדת', evTrip:'טיול', evParty:'מסיבה', evAnnouncement:'הודעה', evOther:'אחר',
    pendingSection:'⏳ ממתינים לאישור',
    pendingApprove:'✓ אשר',
    pendingReject:'✕ דחה',
    pendingSubmitted:'הבקשה נשלחה לוועד ההורים לאישור',
    roleCommittee:'ועד',
    grantCommittee:'הוסף לועד',
    revokeCommittee:'הסר מהועד',
    commApplyCommittee:'הגש מועמדות לוועד ההורים',
    commApplicationsTitle:'מועמדויות לוועד',
    commApplicationVote:'👍 אני תומך',
    commApplicationVoted:'✓ הצבעת',
    commApplicationApprove:'✓ אשר',
    commApplicationDeny:'✕ דחה',
    commMyApplication:'המועמדות שלך',
    commApplicationApprovedMsg:'המועמדות שלך לוועד אושרה',
    commApplicationDeniedMsg:'המועמדות שלך לוועד נדחתה',
    commApplicationExpires: d => `פג תוקף: ${d}`,
    commCancelApplication:'בטל מועמדות',
    commLeaveCommittee:'עזוב ועד',
  },
  en: {
    dir:'ltr', locale:'en-US',
    loginSub:"Who's there?",
    parentRole:'Parent', kidRole:'Kid', roleAdmin:'🔑 Admin', roleParent:'Parent', roleKid:'Kid',
    greetMorning:'Good morning', greetAfternoon:'Good afternoon', greetEvening:'Good evening',
    switchUser:'Switch user', langToggle:'עב',
    tabs:['Home','Chores','Supermarket','Homework','Calendar','Community','Dashboard'],
    all:'All',
    todayChores:"⚡ Today's Chores",
    personChores: n => `⚡ ${n}'s Chores`,
    starChart:'⭐ Star Chart',
    hwDueSoon:'📋 Homework',
    allDone:'🎉 All done! Great job!',
    noPendingHw:'📭 No pending homework!',
    hwHistory:'📋 History', hwHistoryEmpty:'No completed homework yet', hwHistorySearch:'Search history…',
    wbHi: n => `Hi ${n}!`,
    wbStars: n => `You have ${n} ⭐ star${n!==1?'s':''} this week`,
    addChoreTitle:'➕ Add Chore', chorePlaceholder:'What needs doing…',
    noChores:'A good time to add something small 🙂',
    choreHistory:'📋 History', choreHistoryEmpty:'No completed chores yet', choreHistorySearch:'Search history…',
    high:'high', medium:'medium', low:'low',
    youLabel:'(you)', add:'Add',
    superPoolTitle:'🏪 Pool', superListTitle:'🛒 Shopping List', superCartTitle:'🧺 In Cart',
    poolAddPlaceholder:'Item name...',
    poolEmpty:"No items in pool — add items your family usually buys",
    shoppingListEmpty:'List is empty — add items from the pool',
    cartEmpty:'Cart is empty',
    startShopping:'🛒 Start Shopping',
    doneShopping:'✓ Done Shopping',
    shoppingHistoryTitle:'📋 History', shoppingHistoryEmpty:'No shopping history yet',
    historyBought:'Bought', historyMissed:'Missed',
    addToList:'+ List', inList:'✓ In List',
    toCart:'→ Cart', returnToList:'↩ Return',
    stillNeed:'Still need', inCartLabel:'In cart',
    doneShoppingConfirm: (bought, missed) => missed ? `Bought ${bought} items.\nMissed ${missed} items — finish?` : `Bought ${bought} items. Finish?`,
    doneShoppingMsg: (name, bought, missedNames) => missedNames.length ? `${name} is done shopping — missed: ${missedNames.join(', ')}` : `${name} is done shopping (${bought} items)`,
    shoppingList:'🛒 Shopping List', addItemPlaceholder:'Add item…',
    clearChecked:'🗑 Clear checked', groceryEmpty:'🛒 List is empty!',
    cats:{ 'Fruit & Veg':'Fruit & Veg','Dairy & Eggs':'Dairy & Eggs','Pantry':'Pantry','Meat & Fish':'Meat & Fish' },
    hwTitle: n => n ? `📖 ${n}'s Personal Homework` : '📖 Personal Homework',
    hwPlaceholder:'Assignment description…', noHw:'🎉 No homework!',
    hwDueLabel: d => `📅 Due: ${d}`,
    subjects:{ Maths:'Maths', English:'English', Science:'Science', History:'History', Art:'Art' },
    addEventTitle:'➕ Add Event', eventPlaceholder:'Event title…',
    everyone:'Everyone', allDay:'All day', noEvents:'No events', todayLabel:'Today',
    gcalSync:'Sync with Google Calendar',
    gcalConnected:'✓ Google Calendar connected',
    gcalLoading:'Loading Google APIs…',
    gcalSyncing:'🔄 Syncing…',
    gcalConnect:'Connect', gcalDisconnect:'Disconnect', gcalRefresh:'↻', gcalReconnect:'Reconnect',
    gcalWasConnected:'📅 Google Calendar — tap to reconnect',
    gcalSetup:'⚠ Paste your Client ID in the script to enable sync',
    dows:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    months:['January','February','March','April','May','June','July','August','September','October','November','December'],
    gcalSource:'· Google Calendar',
    gcalSyncOption:'📅 Also add to Google Calendar',
    noKids:'No kids in this family',
    commNoSchool:'Associate kids with a school',
    commNoSchoolHint:'Settings → Family management',
    commClassEvents:'Class Events',
    commNoEvents:'No upcoming events',
    commPast:'Past',
    commClassmates:'Classmates on FamilyHub',
    commSchedule:'🗓️ Class Schedule',
    commScheduleEdit:'Edit',
    commScheduleSave:'Save',
    commScheduleCancel:'Cancel',
    commScheduleEmpty:'No schedule entered for this class yet',
    commScheduleUpdatedBy: name => `Updated by ${name}`,
    commScheduleAddPeriod:'+ Add period',
    commScheduleRemovePeriod:'− Remove period',
    commSchedulePrint:'🖨️ Print',
    commSchedulePrintTitle: name => `${name}'s Class Schedule`,
    commSchedulePopupBlocked:'Please allow pop-ups to print the schedule',
    scheduleTodayTitle:'Schedule - Today',
    scheduleDayTitle: day => `Schedule - ${day}`,
    scheduleLesson: n => `Period ${n}`,
    scheduleNoLessons:'No lessons this day',
    commAddEvent:'➕ Add class event',
    commNewEvent:'New Event',
    commPost:'Post',
    commEventTitle:'Event title...',
    commEventNote:'Note (optional)',
    commEventPaybox:'Paybox link (optional)',
    commEventLink:'🔗 Link (Paybox, Docs...)',
    commEventPhoto:'📷 Add a photo (optional)',
    commEventPhotoRemove:'Remove photo',
    commEventPhotoError:"Couldn't load that photo",
    commLinkOpen:'Open link',
    commEventListLink:'Link a list (optional)',
    commEventListOpen:'Open list',
    commPayNow:'💳 Pay now',
    commPayboxGift:'🎁 Pay via Paybox',
    commWhosCelebrating:'🎂 Who\'s celebrating?',
    commCelebrantsNone:'No matching kids in the class',
    commCelebrantsPickerLabel:'🎂 Who\'s celebrating? (up to 3)',
    commWhosAttending:'Who\'s coming?',
    commAttendingCount:'coming',
    commAttendHint:'Tap to mark you\'re coming (only if you\'re actually going)',
    commImAttending:'I\'m attending',
    commNavigate:'Navigate',
    commScopeClass:'Class', commScopeGrade:'Grade', commScopeSchool:'School',
    commScopeLabel:'Audience',
    commTomorrow:'Tomorrow',
    commInDays: n => `In ${n} days`,
    commDaysAgo: n => `${n} days ago`,
    evBirthday:'Birthday', evTrip:'Trip', evParty:'Party', evAnnouncement:'Announcement', evOther:'Other',
    pendingSection:'⏳ Pending Approval',
    pendingApprove:'✓ Approve',
    pendingReject:'✕ Reject',
    pendingSubmitted:'Your request was sent to the committee for approval',
    roleCommittee:'Committee',
    grantCommittee:'Make Committee',
    revokeCommittee:'Remove from Committee',
    commApplyCommittee:'Apply for Parents Committee',
    commApplicationsTitle:'Committee Applications',
    commApplicationVote:'👍 Support',
    commApplicationVoted:'✓ Voted',
    commApplicationApprove:'✓ Approve',
    commApplicationDeny:'✕ Deny',
    commMyApplication:'Your Application',
    commApplicationApprovedMsg:'Your committee application was approved',
    commApplicationDeniedMsg:'Your committee application was denied',
    commApplicationExpires: d => `Expires: ${d}`,
    commCancelApplication:'Cancel Application',
    commLeaveCommittee:'Leave Committee',
  },
};

// ════════════════════════════════════════
//  i18n HELPERS
// ════════════════════════════════════════
function getLang() {
  if (!S || !S.uid || !S.user) return 'he';
  return localStorage.getItem('familyhub_lang_' + S.uid + '_' + S.user) || 'he';
}
function setLang(l) {
  if (!S.uid || !S.user) return;
  localStorage.setItem('familyhub_lang_' + S.uid + '_' + S.user, l);
  applyDir(); renderAll();
}
function toggleLang() { setLang(getLang() === 'he' ? 'en' : 'he'); }
function applyDir() {
  const l = getLang();
  document.documentElement.lang = l;
  document.documentElement.dir  = STRINGS[l].dir;
}
function t(key, ...args) {
  const s = STRINGS[getLang()] || STRINGS.he;
  const v = s[key] !== undefined ? s[key] : (STRINGS.he[key] || key);
  return typeof v === 'function' ? v(...args) : v;
}

// ════════════════════════════════════════
//  DYNAMIC MEMBER HELPERS
// ════════════════════════════════════════
let familyData = null;

// "Start cooking" button text, gendered by the current member (female → feminine, else masculine)
function _cookBtnLabel() {
  const m = getMembers().find(x => x.name === S.user);
  return (m?.gender === 'female' || m?.gender === 'girl') ? 'התחילי להכין' : 'התחל להכין';
}
function getMembers()        { return familyData?.members || []; }
function getKids()           { return getMembers().filter(m => m.role === 'kid').map(m => m.name); }
function getParents()        { return getMembers().filter(m => m.role === 'parent').map(m => m.name); }
function getAllMemberNames()  { return getMembers().map(m => m.name); }
function getEmoji(name)      { return getMembers().find(m => m.name === name)?.emoji || '👤'; }
// Phosphor-style person SVG per role (matches tab icon style)
function _memberPersonSVG(role, gender) {
  if (role === 'kid') {
    if (gender === 'girl') {
      // girl: face + two pigtails
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">
        <circle cx="12" cy="13" r="8"/>
        <path d="M7 5.5C7 3.5 8.5 2 10.5 2S12 3 12 3s-.5-1 1.5-1S17 3.5 17 5.5" stroke-width="1.8"/>
        <path d="M7 5.5C5 6 4 7.5 4 9" stroke-width="1.8"/>
        <path d="M17 5.5C19 6 20 7.5 20 9" stroke-width="1.8"/>
        <circle cx="9.5" cy="12" r="1" fill="currentColor" stroke="none"/>
        <circle cx="14.5" cy="12" r="1" fill="currentColor" stroke="none"/>
        <path d="M9.5 16.5c.6.8 1.4 1.2 2.5 1.2s1.9-.4 2.5-1.2"/>
      </svg>`;
    }
    // boy: smiley face in circle
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="9" cy="10.5" r="1" fill="currentColor" stroke="none"/>
      <circle cx="15" cy="10.5" r="1" fill="currentColor" stroke="none"/>
      <path d="M9.5 15.5c.6.8 1.4 1.2 2.5 1.2s1.9-.4 2.5-1.2"/>
    </svg>`;
  }
  if (gender === 'female') {
    // female adult: bust + shoulder curves suggesting hair
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">
      <circle cx="12" cy="7" r="4"/>
      <path d="M3 21c0-4.4 4-8 9-8s9 3.6 9 8"/>
      <path d="M8 4C8 2.5 10 1.5 12 1.5S16 2.5 16 4" stroke-width="1.6"/>
    </svg>`;
  }
  // male / default adult
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">
    <circle cx="12" cy="7" r="4"/>
    <path d="M3 21c0-4.4 4-8 9-8s9 3.6 9 8"/>
  </svg>`;
}
// Returns <img> if member has a photo, else an SVG person icon.
// sizePx = explicit px for standalone use; omit to fill container (width/height 100%).
function getAvatar(name, sizePx) {
  const member = getMembers().find(m => m.name === name);
  if (member?.photo) {
    const s = sizePx != null ? `width:${sizePx}px;height:${sizePx}px` : 'width:100%;height:100%';
    return `<img src="${esc(member.photo)}" style="${s};object-fit:cover;border-radius:50%;display:block">`;
  }
  const color = getPersonColor(name);
  const role = member?.role || 'parent';
  const dim = sizePx != null ? `${sizePx}px` : '100%';
  const bg = sizePx != null ? `background:${color}1a;` : '';
  const gender = member?.gender || null;
  return `<span style="display:flex;align-items:center;justify-content:center;width:${dim};height:${dim};border-radius:50%;${bg}color:${color};"><span style="width:62%;height:62%;display:flex;">${_memberPersonSVG(role, gender)}</span></span>`;
}

const COLOR_PALETTE  = ['#c471ed','#4facfe','#fa709a','#43e97b','#f9d423','#f5576c','#667eea','#48bb78'];
const KID_GRADIENTS  = ['#f093fb,#f5576c','#43e97b,#38f9d7','#fda085,#f6d365','#a18cd1,#fbc2eb','#667eea,#764ba2'];

function getPersonColor(name) {
  if (name === 'All') return '#a0aec0';
  const idx = getAllMemberNames().indexOf(name);
  return COLOR_PALETTE[Math.max(0, idx) % COLOR_PALETTE.length];
}
function getKidGradient(name) {
  const idx = getKids().indexOf(name);
  return KID_GRADIENTS[Math.max(0, idx) % KID_GRADIENTS.length];
}

// ════════════════════════════════════════
//  CONSTANTS
// ════════════════════════════════════════
const DEFAULT_GROCERY_CATS = [
  { name:'כללי', emoji:'🛒' },
  { name:'פירות וירקות', emoji:'🥦' },
  { name:'חלב וביצים', emoji:'🥛' },
  { name:'מזווה', emoji:'🥫' },
  { name:'בשר ודגים', emoji:'🥩' },
];
// Starter bank of common supermarket items seeded into every NEW family's pool
// on sign-up (see doSignUp). Existing families' pools are never touched.
const DEFAULT_GROCERY_POOL = [
  // פירות וירקות
  'עגבניות','מלפפונים','בצל','תפוחי אדמה','גזר','פלפל אדום','פלפל צהוב','חסה','כרוב',
  'קישואים','חציל','שום','תפוחים','בננות','תפוזים','לימון','אבוקדו','ענבים','אבטיח',
  'מלון','ברוקולי','כרובית',
].map(name => ({ name, category: 'פירות וירקות' }))
.concat([
  // חלב וביצים
  'חלב','ביצים','גבינה צהובה','גבינה לבנה 5%','קוטג\'','יוגורט','שמנת מתוקה',
  'שמנת חמוצה','חמאה','גבינת שמנת','לבן','גבינה בולגרית','גבינת פטה',
].map(name => ({ name, category: 'חלב וביצים' })))
.concat([
  // מזווה
  'אורז','פסטה','קמח לבן','סוכר','שמן זית','שמן קנולה','מלח','פלפל שחור גרוס',
  'רוטב עגבניות','טונה בקופסה','תירס בקופסה','שעועית בקופסה','חומוס קופסה',
  'טחינה גולמית','ריבה','דבש','קורנפלקס','גרנולה','עדשים','קינואה','קמח תופח',
  'אבקת אפייה','שמרים יבשים','חרדל','מיונז','קטשופ','חומץ בלסמי','אבקת מרק עוף',
  'קפה נמס','תה',
].map(name => ({ name, category: 'מזווה' })))
.concat([
  // בשר ודגים
  'חזה עוף','שניצל עוף','כנפי עוף','בשר טחון בקר','סטייק אנטריקוט','קבב',
  'נקניקיות','המבורגר','פילה סלמון','דג אמנון','טונה טרייה','קציצות דגים',
].map(name => ({ name, category: 'בשר ודגים' })))
.concat([
  // כללי (מאפים, משקאות, חטיפים, קפואים, ניקיון וטיפוח)
  'לחם פרוס','פיתות','חלה','בגט','מים מינרליים','מיץ תפוזים','קולה','סודה',
  'בירה','יין אדום','ביסלי','במבה','עוגיות שוקולד צ\'יפס','וופלים','גלידה',
  'פיצה קפואה','ירקות קפואים','שקיות זבל','נייר טואלט','מגבות נייר',
  'סבון כלים','אבקת כביסה','מרכך כביסה','אקונומיקה','שמפו','משחת שיניים','דאודורנט',
].map(name => ({ name, category: 'כללי' })))
.map((item, i) => ({ id: i + 1, ...item }));
const DEFAULT_SUBJECTS = [
  { name:'Maths',   nameHe:'מתמטיקה', bg:'#f0f4ff', color:'#4a65cc' },
  { name:'English', nameHe:'אנגלית',  bg:'#fdf2f8', color:'#9d174d' },
  { name:'Science', nameHe:'מדעים',   bg:'#ecfdf5', color:'#065f46' },
  { name:'History', nameHe:'היסטוריה',bg:'#fff7ed', color:'#9a3412' },
  { name:'Art',     nameHe:'אמנות',   bg:'#fef9c3', color:'#854d0e' },
];
const SUBJECT_COLOR_POOL = [
  { bg:'#f0f4ff', color:'#4a65cc' },
  { bg:'#fdf2f8', color:'#9d174d' },
  { bg:'#ecfdf5', color:'#065f46' },
  { bg:'#fff7ed', color:'#9a3412' },
  { bg:'#fef9c3', color:'#854d0e' },
  { bg:'#f0fdfa', color:'#0f766e' },
  { bg:'#faf5ff', color:'#7e22ce' },
  { bg:'#fff1f2', color:'#9f1239' },
];

// Keyword → emoji suggestions for grocery category names
const CAT_EMOJI_HINTS = [
  { emoji:'🥦', keys:['fruit','veg','produce','salad','leaf','green','herb','mushroom','ירק','פרי','ירקות','פירות','סלט','פטריה','עשב'] },
  { emoji:'🥛', keys:['dairy','milk','cream','butter','cheese','yogurt','egg','חלב','ביצ','גבינ','יוגורט','חמאה','שמנת','קוטג','מחלבה'] },
  { emoji:'🍗', keys:['chicken','poultry','turkey','duck','wing','עוף','פרגית','הודו','ברווז','כנף'] },
  { emoji:'🥩', keys:['meat','beef','lamb','steak','pork','veal','butcher','בשר','סטייק','טלה','כבש','עגל','נקניק','קצב'] },
  { emoji:'🐟', keys:['fish','seafood','tuna','salmon','shrimp','prawn','דג','טונה','סלמון','שרימפס','פירות ים','קרפיון'] },
  { emoji:'🥖', keys:['bread','bak','pastry','roll','bun','pita','toast','bagel','challah','לחם','אפייה','מאפה','פיתה','טוסט','בגל','חלה'] },
  { emoji:'☕', keys:['coffee','tea','espresso','cappuccino','latte','קפה','תה','אספרסו','קפוצ'] },
  { emoji:'🍷', keys:['wine','beer','alcohol','spirits','whisky','vodka','יין','בירה','אלכוהול','וויסקי','וודקה','ליקר'] },
  { emoji:'🥤', keys:['drink','juice','soda','water','beverage','lemonade','משקה','מיץ','מים','סודה','לימונדה','קולה'] },
  { emoji:'🍫', keys:['snack','chocolate','candy','sweet','chip','crisp','cookie','wafer','חטיף','שוקולד','ממתק','עוגיה','צ\'יפס','ופל'] },
  { emoji:'🧊', keys:['frozen','freeze','ice','קפוא','גלידה','קרח','מוקפא'] },
  { emoji:'🥫', keys:['pantry','canned','can','tin','preserve','מזווה','קופסא','שימור'] },
  { emoji:'🍝', keys:['pasta','noodle','spaghetti','rice','grain','פסטה','אטריה','ספגטי','אורז'] },
  { emoji:'🧂', keys:['spice','seasoning','salt','pepper','condiment','תבלין','מלח','פלפל','חומץ','חרדל'] },
  { emoji:'🫙', keys:['jam','spread','honey','tahini','peanut','jelly','hummus','ריבה','דבש','טחינה','חמאת','ממרח','חומוס'] },
  { emoji:'🌾', keys:['flour','cereal','oat','grain','muesli','granola','קמח','שיבולת','גרנולה','דגני','קורנפלקס'] },
  { emoji:'🥣', keys:['breakfast','בוקר'] },
  { emoji:'🫒', keys:['oil','olive','שמן','זית'] },
  { emoji:'🍳', keys:['kitchen','cook','cookware','מטבח','בישול','כלי'] },
  { emoji:'🧹', keys:['clean','detergent','laundry','bleach','mop','scrub','wash','ניקוי','ניקיון','כביסה','אקונומיקה','שטיפה','מגב','נקי'] },
  { emoji:'🧻', keys:['paper','tissue','toilet','napkin','disposable','towel','נייר','טישו','מגבת','חד פעמי','מפית','נייר אסלה'] },
  { emoji:'🧴', keys:['personal','hygiene','shampoo','lotion','deodorant','cosmetic','beauty','shower','soap','סבון','שמפו','קרם','דאודורנט','קוסמטיקה','טיפוח','רחצה'] },
  { emoji:'💊', keys:['health','pharmacy','vitamin','medicine','supplement','pill','pharma','בריאות','ויטמין','תרופה','תוסף','כדור','פארמ','רפואה'] },
  { emoji:'👶', keys:['baby','infant','diaper','formula','nappy','תינוק','חיתול','פורמולה'] },
  { emoji:'🐾', keys:['pet','dog','cat','animal','kibble','חיות','כלב','חתול','מחמד','פט'] },
  { emoji:'🌸', keys:['flower','plant','garden','floral','פרח','צמח','גינה','פרחים'] },
  { emoji:'📦', keys:['misc','other','general','misc','שונות','כללי','אחר'] },
];
function suggestCatEmoji(name) {
  if (!name) return '';
  const lower = name.toLowerCase();
  for (const hint of CAT_EMOJI_HINTS) {
    if (hint.keys.some(k => lower.includes(k.toLowerCase()))) return hint.emoji;
  }
  return '';
}
function autoSuggestCatEmoji(val, emojiInputId) {
  const emojiEl = el(emojiInputId || 'mgmtNewCatEmoji');
  if (!emojiEl || emojiEl.dataset.manual) return;
  const suggested = suggestCatEmoji(val);
  emojiEl.value = suggested;
  emojiEl.placeholder = suggested || '🛒';
}

function getGroceryCats() {
  return (familyData?.groceryCategories?.length) ? familyData.groceryCategories : DEFAULT_GROCERY_CATS;
}
function getCatEmoji(name) {
  return getGroceryCats().find(c => c.name === name)?.emoji || '🛒';
}
function getSubjects() {
  return (familyData?.subjects?.length) ? familyData.subjects : DEFAULT_SUBJECTS;
}
function subjectBadgeStyle(name) {
  const s = getSubjects().find(s => s.name === name);
  if (s) return `background:${s.bg};color:${s.color}`;
  return 'background:#f3f4f6;color:#6b7280';
}
function webtopSubjectStyle(name) {
  if (!name) return 'background:#f3f4f6;color:#6b7280';
  const s = getSubjects().find(s => s.name === name || s.nameHe === name);
  if (s) return `background:${s.bg};color:${s.color}`;
  const palette = [
    {bg:'#dbeafe',color:'#1e40af'},{bg:'#dcfce7',color:'#166534'},
    {bg:'#fce7f3',color:'#9d174d'},{bg:'#ede9fe',color:'#5b21b6'},
    {bg:'#ffedd5',color:'#9a3412'},{bg:'#cffafe',color:'#155e75'},
    {bg:'#fef9c3',color:'#854d0e'},{bg:'#f0fdf4',color:'#14532d'},
    {bg:'#fdf4ff',color:'#6b21a8'},{bg:'#fff7ed',color:'#7c2d12'},
  ];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) & 0xffff;
  const {bg, color} = palette[h % palette.length];
  return `background:${bg};color:${color}`;
}
function subjectLabel(name) {
  const s = getSubjects().find(s => s.name === name);
  if (getLang() === 'he') return s?.nameHe || s?.name || name;
  return s?.name || name;
}

// A date as YYYY-MM-DD on the phone's own calendar (toISOString is UTC: in Israel, before 2–3 AM
// it still says yesterday)
function _ymd(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const _dayShift = (n) => { const d = new Date(); return _ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
const _now       = new Date();
let today        = _ymd(_now);
let tomorrow     = _dayShift(1);
let yesterday    = _dayShift(-1);
// The app can stay open past midnight (Android keeps it running): move "today" along. The
// calendar's selected day follows if it was on today.
function _refreshToday() {
  const t = _ymd(new Date());
  if (t === today) return;
  const was = today;
  today = t; tomorrow = _dayShift(1); yesterday = _dayShift(-1);
  if (typeof S !== 'undefined') {
    if (S.calSelected === was) {
      const d = new Date(); S.calSelected = today; S.calYear = d.getFullYear(); S.calMonth = d.getMonth();
    }
    try { if (S.user) renderAll(); } catch (e) { console.warn('[today]', e); }
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') _refreshToday(); });
setInterval(_refreshToday, 60 * 1000);

function _choreWhen(id) {
  const d = _ymd(new Date(id));
  if (d === today)     return 'היום';
  if (d === yesterday) return 'אתמול';
  return fmtDate(d);
}
function _choreDueLabel(due) {
  if (!due) return null;
  const isHe = getLang() === 'he';
  if (due < today)      return isHe ? `עבר: ${fmtDate(due)}`  : `overdue: ${fmtDate(due)}`;
  if (due === today)    return isHe ? 'היום'  : 'Today';
  if (due === tomorrow) return isHe ? 'מחר'   : 'Tomorrow';
  return fmtDate(due);
}

// Chore sort score: combines priority + due-date urgency.
// Priority penalty (days): high=0, medium=5, low=12.
// Due-date days: negative if overdue (urgent bonus), 0=today, N=N days out, no-due=30.
// Lower score → appears first.
const _CHORE_PRI_PENALTY = { high: 0, medium: 5, low: 12 };
function _choreSortScore(c) {
  const pri = _CHORE_PRI_PENALTY[c.priority] ?? 5;
  let dueDays;
  if (c.due) {
    const msPerDay = 864e5;
    dueDays = Math.round((new Date(c.due + 'T00:00:00') - new Date(today + 'T00:00:00')) / msPerDay);
  } else {
    dueDays = 30; // no due date: treated as ~a month out
  }
  return pri + dueDays;
}

// ════════════════════════════════════════
//  STATE
// ════════════════════════════════════════
let S = {
  user:null, uid:null, tab:'home', filter:'All', child:null,
  chores:[], grocery:[], homework:[], stars:{}, events:[], lists:[],
  groceryPool:[], shoppingList:[], inCart:[], shoppingHistory:[],
  calYear:_now.getFullYear(), calMonth:_now.getMonth(), calSelected:today,
  lockedMember: null,
};
let gcal = { gapiReady:true, gisReady:false, tokenClient:null, accessToken:null, events:[], syncing:false };
let fbUnsubscribe       = null;
let _presenceInterval   = null;
let _notifUnsubscribe   = null;
let _webtopHomework     = []; // [{subject, text, date, studentId, studentName}]
let _webtopUpdatedAt    = null;
let _mashovHomework     = []; // [{subject, text, context, date, classCode:'mashov_<childGuid>', files?}]
let _mashovUpdatedAt    = null;
let _featureFlags       = {}; // loaded from appConfig/featureFlags
let _ffServerKnown      = {}; // last server-confirmed values — used only for diffing, untouched by local optimistic updates
let _ffUnsubscribe      = null;
let _ffFirstLoad        = true; // suppress toast for the initial snapshot on (re)subscribe

// Feature switch values (appConfig/featureFlags): missing/true = on for everyone,
// false = off, 'web' = on in the browser only (beta on the website, hidden in the
// Android app until it's flipped to on).
const _isNativeApp = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
// Base URL for links people share (invites, list shares). The Android app is served from
// https://localhost, which means nothing to whoever receives the link — use the public site there.
const PUBLIC_APP_URL = 'https://zcochavi.github.io/home-management/';
const _publicAppUrl = () => _isNativeApp() ? PUBLIC_APP_URL : location.origin + location.pathname;
const _ffState  = (v) => v === false ? 'off' : v === 'web' ? 'web' : 'on';
// A switch's stored value, or — if never set — its default: on, unless its definition
// says defaultOff (for things that must not appear until deliberately enabled).
const _ffRaw = (key, src = _featureFlags) => {
  const v = src[key];
  if (v === undefined && FEATURE_FLAGS_DEF.find(f => f.key === key)?.defaultOff) return false;
  return v;
};
const featureOn = (key) => {
  const st = _ffState(_ffRaw(key));
  return st === 'web' ? !_isNativeApp() : st === 'on';
};

const FEATURE_FLAGS_DEF = [
  { key: 'webtopConnection', icon: '📡', labelHe: 'חיבור Webtop', descHe: 'כרטיס חיבור Webtop בהגדרות, שיעורי בית מסונכרנים ועדכון קהילה' },
  { key: 'mashovConnection', icon: '📘', labelHe: 'חיבור משו״ב', descHe: 'כרטיס חיבור משו״ב בהגדרות ושיעורי בית מסונכרנים ממשו״ב, לכל ילד/ה שמשויך/ת לילד/ה במשו״ב', defaultOff: true },
  { key: 'androidBeta', icon: '📱', labelHe: 'הזמנה לבודקי אנדרואיד', descHe: 'כרטיס בבית שמזמין הורים לבדוק את האפליקציה — באתר, באנדרואיד, כשיש קישור', defaultOff: true, urlField: 'androidBetaUrl' },
  // appOnly: exists only in the Android app, so the switch is just off / on
  { key: 'groceryPrices', icon: '💰', labelHe: 'מחירים ברשימת הקניות', descHe: 'מחיר ליד כל פריט וסה"כ משוער לקנייה, מהסניף שהמשפחה בוחרת (חצי חינם). כבוי = הסופר בדיוק כמו קודם', defaultOff: true },
  { key: 'pushTestCard', icon: '🔔', labelHe: 'כרטיס בדיקת התראות', descHe: 'כרטיס "בדיקת התראות" בהגדרות המשפחה — באפליקציית אנדרואיד בלבד', appOnly: true },
];

function subscribeToFeatureFlags() {
  if (_ffUnsubscribe) { _ffUnsubscribe(); _ffUnsubscribe = null; }
  _ffFirstLoad = true;
  _ffUnsubscribe = fbDb.collection('appConfig').doc('featureFlags')
    .onSnapshot(snap => {
      const next = snap.exists ? snap.data() : {};
      // Notify everyone (including the admin who made the change) when a flag flips —
      // this is the only place that shows the toast, so all connected clients see it.
      // Diffed against _ffServerKnown (not _featureFlags), since saveFeatureFlag mutates
      // _featureFlags optimistically before this snapshot arrives — comparing against that
      // would always see "no change" for the client that made the edit.
      if (!_ffFirstLoad) {
        const verb = { on: 'הופעל', off: 'כובה', web: 'הופעל באתר בלבד' };
        FEATURE_FLAGS_DEF.forEach(f => {
          const was = _ffState(_ffRaw(f.key, _ffServerKnown));
          const now = _ffState(_ffRaw(f.key, next));
          if (was !== now) showToast(`${f.labelHe} ${verb[now]} ✓`, 'success');
        });
      }
      _featureFlags = next;
      _ffServerKnown = {...next}; // independent copy — _featureFlags gets mutated in place by saveFeatureFlag
      _ffFirstLoad = false;
      // Re-render affected areas immediately
      if (S.tab === 'homework') renderHomework();
      renderMgmtWebtop && renderMgmtWebtop();
      if (el('adminSyncIntervals')?.offsetParent) renderAdminSyncIntervals();
      if (el('adminUndatedPosts')?.offsetParent) renderAdminUndatedPosts();
      if (S.tab === 'community') renderCommunity();
      if (el('mgmtScreen') && !el('mgmtScreen').classList.contains('hidden')) renderPushTestCard();
      if (S.tab === 'home') renderHome();
    }, () => { _featureFlags = {}; _ffServerKnown = {}; });
}

const isParent    = () => getParents().includes(S.user);
const isKid       = () => getKids().includes(S.user);
const isAdmin     = () => !!ADMIN_UID && S.uid === ADMIN_UID && _isOwner();

// Committee helpers — per-member (not per-family)
const _myMember = () => getMembers().find(m => m.name === S.user);
const _memberCommitteeClasses = (m) => {
  // Per-member data takes precedence
  if (m?.committeeClasses !== undefined) return m.committeeClasses;
  // Fall back to family-level ONLY if no member has per-member data yet (legacy migration)
  // Once any member has explicit committeeClasses, unlisted members get none
  const anyPerMember = getMembers().some(x => x.committeeClasses !== undefined);
  if (anyPerMember) return [];
  // Family-level committeeClasses only apply to the account owner, not joined members
  if (!_isOwner()) return [];
  return familyData?.committeeClasses || [];
};
const _isOwner       = () => fbAuth.currentUser?.uid === S.uid;

// Joined members (family-code or kid-code accounts) authenticate with their own Firebase Auth
// UID, distinct from the family document's id. Firestore rules can't see localStorage, so they
// need a server-side record of "this auth UID belongs to this family" to grant access — this
// lazily (self-)writes that mapping on every login, which also backfills it for members who
// joined before this mapping existed, the first time they log in again. Firestore rules accept
// it only for the family this account already belongs to, or (for a join code's invite
// account) the family that code was issued by.
async function _ensureUidFamilyMapping(familyUid) {
  const authUid = fbAuth.currentUser?.uid;
  if (!authUid || authUid === familyUid || !fbDb) return;
  try {
    await fbDb.collection('uidToFamily').doc(authUid).set({ familyUid }, { merge: true });
  } catch(e) { console.warn('[uidToFamily] mapping write failed:', e.message); }
}
const isCommittee    = () => isAdmin() || _memberCommitteeClasses(_myMember()).length > 0 || (_isOwner() && familyData?.role === 'committee');
const isCommitteeFor = (cid) => {
  if (isAdmin() || (_isOwner() && familyData?.role === 'committee')) return true;
  const cls = _memberCommitteeClasses(_myMember());
  return cls.includes(cid) || cls.includes('*');
};

// Returns 'all' | 'some' | 'none' — how many of the family's kid-classes this member is committee for.
function parentCommitteeStatus() {
  if (_isOwner() && familyData?.role === 'committee') return 'all';
  const commClasses = _memberCommitteeClasses(_myMember());
  if (commClasses.includes('*')) return 'all';
  if (!commClasses.length) return 'none';

  const kidClassIds = getKids()
    .map(name => getMembers().find(m => m.name === name))
    .filter(m => m?.school?.city && m?.school?.grade)
    .map(m => classIdFor(m.school))
    .filter(Boolean);

  if (!kidClassIds.length) return commClasses.length > 0 ? 'all' : 'none';
  const matching = kidClassIds.filter(cid => commClasses.includes(cid));
  if (matching.length === 0)            return 'none';
  if (matching.length === kidClassIds.length) return 'all';
  return 'some';
}

function _committeeBadge(status) {
  if (status === 'all')  return `<span class="role-badge role-badge-committee">${t('roleCommittee')}</span>`;
  if (status === 'some') return `<span class="role-badge role-badge-committee" style="opacity:0.75">${t('roleCommittee')} / ${t('roleParent')}</span>`;
  return null;
}

function roleBadgeHtml(memberRole, familyUidForAdmin) {
  // memberRole: 'parent' | 'kid'
  // familyUidForAdmin: optional, to check if this member's family is admin
  const isThisAdmin = familyUidForAdmin && ADMIN_UID && familyUidForAdmin === ADMIN_UID;
  if (memberRole === 'kid')
    return `<span class="role-badge role-badge-kid">${t('roleKid')}</span>`;
  if (isThisAdmin)
    return `<span class="role-badge role-badge-admin">${t('roleAdmin')}</span>`;
  const commBadge = _committeeBadge(parentCommitteeStatus());
  if (commBadge) return commBadge;
  return `<span class="role-badge role-badge-parent">${t('roleParent')}</span>`;
}

function currentUserRoleBadge() {
  if (isKid())   return `<span class="role-badge role-badge-kid">${t('roleKid')}</span>`;
  if (isAdmin()) return `<span class="role-badge role-badge-admin">${t('roleAdmin')}</span>`;
  const commBadge = _committeeBadge(parentCommitteeStatus());
  if (commBadge) return commBadge;
  return `<span class="role-badge role-badge-parent">${t('roleParent')}</span>`;
}
// Returns "firstName familyName" from a person-reference object {firstName?, familyName}
function personFullName(obj) {
  if (!obj) return '';
  const first = obj.firstName || '';
  const last  = obj.familyName || '';
  return (first && last) ? first + ' ' + last : last || first;
}
// My own full display name (current logged-in member)
const myFullName = () => (S.user && familyData?.familyName) ? S.user + ' ' + familyData.familyName : S.user || familyData?.familyName || '';

// Committee members and admin publish immediately; regular parents need approval
const canPublishDirectly = (cid) => isParent() && isCommitteeFor(cid);
// The Android app connects through the phone's browser (connectGCalNative) and never uses
// Google's sign-in library (gis), which doesn't run inside an app WebView — so only the website waits for it.
const gcalReady   = () => gcal.gapiReady && (gcal.gisReady || _isNativeApp()) && !GOOGLE_CLIENT_ID.includes('YOUR_CLIENT_ID');
const gcalConnected = () => !!gcal.accessToken;

// ════════════════════════════════════════
//  AUTH SCREEN
// ════════════════════════════════════════
const JOIN_DOMAIN = 'fh.familyhub';
let _registering = false;
let _joining = false;
let _googleFlow = false;   // true while a Google sign-in is being resolved (suppresses onAuthStateChanged)
let _googlePending = null; // Google user with no family yet, mid-way through family creation

const EMOJI_OPTIONS = ['👩','👨','👧','👦','🧒','👶','🧑','👵','👴','🧔','🧑‍🍼','👱'];
const GRADE_OPTIONS = ['','א','ב','ג','ד','ה','ו','ז','ח','ט','י','י"א','י"ב'];
let _draftMembers   = [];
let _draftSelfAdded = false;
let _mbRole   = 'parent';
let _mbEmoji  = EMOJI_OPTIONS[0];
let _mbGender = null;
let _mbPGender = null; // parent gender: 'female' | 'male'
let _mbDob    = '';

function _enterSu2SelfMode() {
  el('su2Title').textContent         = 'קודם כל, הפרטים שלך';
  el('su2Subtitle').style.display    = '';
  el('su2RoleRow').style.display     = 'none';
  el('mbName').placeholder           = 'השם שלך';
  el('su2AddBtn').className          = 'auth-btn-main su2-self-btn';
  el('su2AddBtn').innerHTML          = '<span>הוסף את עצמי</span>' + BTN_ARROW;
  el('su2MoreDivider').style.display = 'none';
  el('su2CreateRow').style.display   = 'none';
  el('su2BackLink').style.display    = '';
  if (el('mbKidExtras')) el('mbKidExtras').style.display = 'none';
}

function _enterSu2MoreMode() {
  el('su2Title').textContent         = 'הוסף בני משפחה נוספים';
  el('su2Subtitle').style.display    = 'none';
  el('su2RoleRow').style.display     = '';
  el('mbName').placeholder           = 'שם';
  el('su2AddBtn').className          = 'auth-btn-add';
  el('su2AddBtn').textContent        = '+ הוסף';
  el('su2MoreDivider').style.display = '';
  el('su2CreateRow').style.display   = '';
  el('su2BackLink').style.display    = 'none';
}

function generateFamilyCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

async function createMemberCode(ownerUid, memberName) {
  const code = generateFamilyCode();
  const inviteEmail = code + '@' + JOIN_DOMAIN;
  const app2 = firebase.initializeApp(FIREBASE_CONFIG, 'inv_' + Date.now());
  try {
    const uc = await app2.auth().createUserWithEmailAndPassword(inviteEmail, code);
    // Store ownerUid|memberName in displayName so doJoin() can read it without Firestore rules
    await uc.user.updateProfile({ displayName: ownerUid + '|' + (memberName || '') });
  } finally {
    await app2.delete();
  }
  // Also write to Firestore as a fallback / audit trail
  await fbDb.collection('joinCodes').doc(code).set({ ownerUid, memberName: memberName || null });
  return code;
}
// Keep old name as alias for existing callers
const createKidCode = (ownerUid, kidName) => createMemberCode(ownerUid, kidName);

function initEmojiRow() {
  el('emojiRow').innerHTML = EMOJI_OPTIONS.map(e =>
    `<span class="emoji-opt ${e===_mbEmoji?'selected':''}" onclick="selectMbEmoji('${e}',this)">${e}</span>`
  ).join('');
}
function selectMbEmoji(emoji, target) {
  _mbEmoji = emoji;
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  target.classList.add('selected');
}
function setMbRole(role) {
  _mbRole = role;
  el('mbRoleParent').classList.toggle('active', role==='parent');
  el('mbRoleKid').classList.toggle('active',    role==='kid');
  const extras = el('mbKidExtras');
  if (extras) extras.style.display = role === 'kid' ? '' : 'none';
  const pExtras = el('mbParentExtras');
  if (pExtras) pExtras.style.display = role === 'kid' ? 'none' : '';
  if (role !== 'kid') { _mbGender = null; _mbDob = ''; } else { _mbPGender = null; }
}
function setMbPGender(g) {
  _mbPGender = g;
  el('mbPGenderFemale')?.classList.toggle('active', g === 'female');
  el('mbPGenderMale')  ?.classList.toggle('active', g === 'male');
}
function setMbGender(g) {
  _mbGender = g;
  el('mbGenderBoy') .classList.toggle('active', g === 'boy');
  el('mbGenderGirl').classList.toggle('active', g === 'girl');
}
function addDraftMember() {
  const name = el('mbName').value.trim();
  if (!name) { el('mbName').focus(); return; }
  // Phase 1 (self): always parent — role toggle is hidden
  const role  = _draftSelfAdded ? _mbRole : 'parent';
  const entry = { name, emoji: _mbEmoji, role };
  if (role === 'kid') {
    if (_mbGender) entry.gender = _mbGender;
    const dob = el('mbDob')?.value;
    if (dob) entry.dob = dob;
  } else if (_mbPGender) {
    entry.gender = _mbPGender;
  }
  _draftMembers.push(entry);
  el('mbName').value = '';
  if (el('mbDob')) el('mbDob').value = '';
  _mbGender = null;
  _mbPGender = null;
  _mbRole = 'parent';
  el('mbPGenderFemale')?.classList.remove('active');
  el('mbPGenderMale')  ?.classList.remove('active');
  el('mbGenderBoy') ?.classList.remove('active');
  el('mbGenderGirl')?.classList.remove('active');
  el('mbRoleParent')?.classList.add('active');
  el('mbRoleKid')   ?.classList.remove('active');
  if (el('mbKidExtras')) el('mbKidExtras').style.display = 'none';
  renderMemberPreview();
  if (!_draftSelfAdded) {
    _draftSelfAdded = true;
    _enterSu2MoreMode();
    initEmojiRow();
    setTimeout(() => el('mbName')?.focus(), 50);
  }
}
function removeDraftMember(i) {
  _draftMembers.splice(i, 1);
  renderMemberPreview();
}
function renderMemberPreview() {
  el('memberPreview').innerHTML = _draftMembers.map((m, i) => {
    const genderLabel = m.gender === 'boy' ? ' · 👦' : m.gender === 'girl' ? ' · 👧' : '';
    const dobLabel    = m.dob ? ' · ' + m.dob.split('-').reverse().join('/') : '';
    const isSelf      = i === 0 && _draftSelfAdded;
    return `<div class="member-chip${isSelf ? ' member-chip-first' : ''}">
      <span class="member-chip-emoji">${m.emoji}</span>
      <span class="member-chip-name">${esc(m.name)}${genderLabel}${dobLabel}</span>
      ${isSelf ? '<span class="member-chip-self">אני</span>' : ''}
      <span class="member-chip-role">${m.role==='parent'?'הורה':'ילד/ה'}</span>
      ${isSelf ? '' : `<button class="member-chip-del" onclick="removeDraftMember(${i})">×</button>`}
    </div>`;
  }).join('');
}

// Forward arrow for buttons (an icon, so it sits in the middle of the line — the ← character
// sits low in Hebrew fonts). Points left: forward in right-to-left.
const BTN_ARROW = '<svg class="btn-arr" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Signed-out screens: 'welcome' (three choices: sign in / join / new family) or one of the forms
const AUTH_TITLES = { signin: '🔑 כניסה', join: '🤝 הצטרפות למשפחה קיימת', signup: '✨ יצירת משפחה חדשה' };
function setAuthMode(mode) {
  if (_googlePending && mode !== 'signup') _cancelGoogleSignup();
  const welcome = mode === 'welcome';
  el('authWelcome').style.display  = welcome ? '' : 'none';
  el('authFormWrap').style.display = welcome ? 'none' : '';
  el('authScreen').classList.toggle('auth-at-welcome', welcome);
  if (!welcome) {
    el('authCardTitle').textContent = AUTH_TITLES[mode] || '';
    const wrap = el('authFormWrap');
    wrap.classList.remove('auth-form-in'); void wrap.offsetWidth; wrap.classList.add('auth-form-in');
  }
  el('signinPanel').style.display   = mode==='signin' ? '' : 'none';
  el('signupPanel1').style.display  = mode==='signup' ? '' : 'none';
  el('signupPanel2').style.display  = 'none';
  el('joinPanel').style.display     = mode==='join'   ? '' : 'none';
  el('signupVerifyPanel').style.display = 'none';
  el('authCardHead').style.display = '';
  // Only clear errors for panels being hidden — never wipe the active panel's error
  if (mode !== 'join') { const e=el('joinError'); if(e) e.textContent=''; }
  if (mode !== 'signin' && mode !== 'signup') {
    ['siError','su1Error','su2Error'].forEach(id => { const e=el(id); if(e) { e.textContent=''; e.style.color=''; } });
  }
}

// ── New-family password: rules, strength meter, typed twice ──
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function _pwdRules(p) {
  return { len: p.length >= 8, mix: /[A-Za-z֐-׿]/.test(p) && /\d/.test(p) };
}
// 0–4: length, upper+lower, digit, symbol, 12+ chars
function _pwdScore(p) {
  if (!p) return 0;
  let sc = 0;
  if (p.length >= 8) sc++;
  if (p.length >= 12) sc++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) sc++;
  if (/\d/.test(p) && /[^A-Za-z0-9]/.test(p)) sc++;
  return Math.max(1, Math.min(4, sc));
}
// showMismatch: say "don't match" even while the second field is still being typed
function _suPwdCheck(showMismatch) {
  const p = el('suPwd').value, p2 = el('suPwd2').value;
  if (!showMismatch) el('su1Error').textContent = ''; // an old error is out of date once they type
  const r = _pwdRules(p);
  const rule = (id, ok, txt) => { const e = el(id); e.textContent = (ok ? '✓ ' : '○ ') + txt; e.classList.toggle('ok', ok); };
  rule('suRuleLen', r.len, 'לפחות 8 תווים');
  rule('suRuleMix', r.mix, 'אות ומספר');
  const sc = _pwdScore(p), bar = el('suPwdMeter');
  bar.dataset.score = p ? sc : 0;
  bar.title = ['', 'חלשה', 'בינונית', 'טובה', 'חזקה'][p ? sc : 0];
  const m = el('suPwdMatch');
  if (!p2) { m.textContent = ''; m.className = 'pwd-match'; return; }
  const same = p === p2;
  const typing = !showMismatch && !same && p.startsWith(p2);
  m.textContent = same ? '✓ הסיסמאות תואמות' : (typing ? '' : '✗ הסיסמאות לא תואמות');
  m.className = 'pwd-match' + (same ? ' ok' : (typing ? '' : ' bad'));
}
function _suPwdToggle() {
  const show = el('suPwd').type === 'password';
  el('suPwd').type = el('suPwd2').type = show ? 'text' : 'password';
  el('suPwdEye').textContent = show ? '🙈' : '👁️';
  el('suPwdEye').setAttribute('aria-label', show ? 'הסתר סיסמה' : 'הצג סיסמה');
}

function signupNext() {
  const familyName = el('suFamily').value.trim();
  const email      = el('suEmail').value.trim();
  const pwd        = el('suPwd').value;
  el('su1Error').textContent = '';
  if (!familyName) { el('su1Error').textContent = 'נדרש שם משפחה'; return; }
  if (!email)      { el('su1Error').textContent = 'נדרש אימייל';   return; }
  if (!EMAIL_RE.test(email)) { el('su1Error').textContent = 'כתובת האימייל לא נראית תקינה — בדוק/י שוב'; return; }
  if (!_googlePending) {
    const pc = _pwdRules(pwd);
    if (!pc.len) { el('su1Error').textContent = 'הסיסמה חייבת להיות לפחות 8 תווים'; return; }
    if (!pc.mix) { el('su1Error').textContent = 'הסיסמה צריכה לכלול לפחות אות אחת ומספר אחד'; return; }
    if (pwd !== el('suPwd2').value) { el('su1Error').textContent = 'הסיסמאות לא תואמות — הקלד/י את אותה סיסמה פעמיים'; _suPwdCheck(true); return; }
  }
  el('signupPanel1').style.display = 'none';
  el('signupPanel2').style.display = '';
  _draftMembers   = [];
  _draftSelfAdded = false;
  _mbRole   = 'parent';
  _mbGender = null;
  _mbPGender = null;
  el('mbPGenderFemale')?.classList.remove('active');
  el('mbPGenderMale')  ?.classList.remove('active');
  renderMemberPreview();
  initEmojiRow();
  _enterSu2SelfMode();
  setTimeout(() => el('mbName')?.focus(), 50);
}
function signupBack() {
  el('signupPanel2').style.display = 'none';
  el('signupPanel1').style.display = '';
  _draftSelfAdded = false;
  _draftMembers   = [];
}

async function doSignIn() {
  if (!FB_CONFIGURED) return;
  const email = el('siEmail').value.trim();
  const pwd   = el('siPwd').value;
  el('siError').textContent = '';
  el('siError').style.color = '';
  if (!email || !pwd) { el('siError').textContent = 'נדרשים אימייל וסיסמה'; return; }
  setAuthLoading(true);
  try {
    await fbAuth.signInWithEmailAndPassword(email, pwd);
  } catch(e) {
    setAuthLoading(false);
    el('siError').textContent = getAuthError(e.code);
    const isPwdErr = e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential' || e.code === 'auth/invalid-login-credentials';
    const isEmailErr = e.code === 'auth/user-not-found' || e.code === 'auth/invalid-email';
    const pwdEl   = el('siPwd');
    const emailEl = el('siEmail');
    if (isPwdErr) {
      pwdEl.classList.add('input-error');
      pwdEl.select();
      pwdEl.addEventListener('input', () => pwdEl.classList.remove('input-error'), { once: true });
    } else if (isEmailErr) {
      emailEl.classList.add('input-error');
      emailEl.select();
      emailEl.addEventListener('input', () => emailEl.classList.remove('input-error'), { once: true });
    }
  }
}

// Google sign-in. In a browser: the usual popup. Inside the FamilyHub Android app
// (Capacitor), Google blocks its web sign-in, so ask Android's native account
// picker for a Google ID token and sign the web Firebase SDK in with it — the
// result is the same Firebase user either way. Returns a UserCredential with
// `.credential` set (one caller re-uses it on the main auth instance).
async function _googleSignIn(auth) {
  if (!_isNativeApp()) return auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  const FA = window.Capacitor.Plugins?.FirebaseAuthentication || window.Capacitor.registerPlugin('FirebaseAuthentication');
  let res;
  try {
    res = await FA.signInWithGoogle();
  } catch (e) {
    const msg = String(e?.message || e?.code || e || '');
    const err = new Error(msg || 'Google sign-in failed');
    // Backing out of the account picker behaves like closing the popup (silent).
    err.code = /cancel/i.test(msg) ? 'auth/popup-closed-by-user' : 'auth/native-google-failed';
    throw err;
  }
  const idToken = res?.credential?.idToken;
  if (!idToken) { const err = new Error('No Google ID token returned'); err.code = 'auth/native-google-failed'; throw err; }
  const credential = firebase.auth.GoogleAuthProvider.credential(idToken, res?.credential?.accessToken || null);
  const uc = await auth.signInWithCredential(credential);
  if (!uc.credential) uc.credential = credential;
  return uc;
}

// from: 'signup' when started from the "new family" form (errors show there)
async function doGoogleSignIn(from) {
  if (!FB_CONFIGURED) return;
  const errId = from === 'signup' ? 'su1Error' : 'siError';
  el(errId).textContent = '';
  el(errId).style.color = '';
  _googleFlow = true;
  setAuthLoading(true);
  try {
    const cred = await _googleSignIn(fbAuth);
    const user = cred.user;
    // Existing family owner, or a joined member already mapped to a family?
    const [own, mapped] = await Promise.all([
      fbDb.collection('families').doc(user.uid).get(),
      fbDb.collection('uidToFamily').doc(user.uid).get(),
    ]);
    if (own.exists || mapped.exists) {
      // A member who joined with Google (doJoinWithGoogle): _enterApp resolves the family from
      // localStorage, which is empty on a new device or after sign-out — restore it from the mapping.
      if (!own.exists) {
        const d = mapped.data() || {};
        if (d.familyUid)  localStorage.setItem('familyhub_family_uid_' + user.uid, d.familyUid);
        if (d.memberName) localStorage.setItem('familyhub_locked_member_' + user.uid, d.memberName);
      }
      _googleFlow = false;
      if (from === 'signup') showToast('לחשבון הזה כבר יש משפחה — נכנסים אליה');
      await _enterApp(user);
      return;
    }
    // Brand-new Google account: collect family name + members, then create the family
    _googlePending = user;
    setAuthLoading(false);
    setAuthMode('signup');
    el('suEmail').value    = user.email || '';
    el('suEmail').readOnly = true;
    el('suPwdBox').style.display = 'none';
    el('suGoogleBox').style.display = 'none'; // already signed in with Google
    el('suFamily').focus();
  } catch(e) {
    _googleFlow = false;
    setAuthLoading(false);
    if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
    el(errId).textContent = e.code === 'auth/popup-blocked'
      ? 'הדפדפן חסם את חלון ההתחברות — אפשר חלונות קופצים ונסה שוב'
      : getAuthError(e.code);
  }
}

function _cancelGoogleSignup() {
  _googlePending = null;
  _googleFlow = false;
  el('suEmail').readOnly = false;
  el('suEmail').value = '';
  el('suPwdBox').style.display = '';
  el('suGoogleBox').style.display = '';
  fbAuth.signOut().catch(() => {});
}

async function doForgotPassword() {
  if (!FB_CONFIGURED) return;
  const email = el('siEmail').value.trim();
  el('siError').textContent = '';
  if (!email) {
    el('siError').textContent = 'יש להזין כתובת אימייל תחילה';
    el('siEmail').classList.add('input-error');
    el('siEmail').focus();
    el('siEmail').addEventListener('input', () => el('siEmail').classList.remove('input-error'), { once: true });
    return;
  }
  setAuthLoading(true);
  try {
    // Hebrew email, and a "continue" button back to FamilyHub after the new password is saved
    try { fbAuth.languageCode = 'he'; } catch (e) {}
    try { await fbAuth.sendPasswordResetEmail(email, { url: PUBLIC_APP_URL }); }
    catch (e) {
      if (e.code !== 'auth/unauthorized-continue-uri' && e.code !== 'auth/invalid-continue-uri') throw e;
      await fbAuth.sendPasswordResetEmail(email); // the continue address isn't allowed — plain link
    }
    setAuthLoading(false);
    el('siError').style.color = 'var(--success, #4CAF84)';
    el('siError').textContent = 'נשלח! בדוק את תיבת הדואר שלך לקישור לאיפוס סיסמה';
    el('siError').addEventListener('animationend', () => {}, { once: true });
  } catch(e) {
    setAuthLoading(false);
    el('siError').style.color = '';
    el('siError').textContent = getAuthError(e.code);
    const emailEl = el('siEmail');
    emailEl.classList.add('input-error');
    emailEl.select();
    emailEl.addEventListener('input', () => emailEl.classList.remove('input-error'), { once: true });
  }
}

async function doSignUp() {
  if (!FB_CONFIGURED) return;
  el('su2Error').textContent = '';
  const validMembers = _draftMembers.filter(m => m.name.trim());
  if (validMembers.length === 0) { el('su2Error').textContent = 'יש להוסיף לפחות איש משפחה אחד'; return; }
  const members = validMembers.map(m => {
    const entry = { name: m.name.trim(), emoji: m.emoji, role: m.role };
    if (m.role === 'kid') {
      if (m.gender) entry.gender = m.gender;
      if (m.dob)    entry.dob    = m.dob;
    } else if (m.gender) {
      entry.gender = m.gender;
    }
    return entry;
  });
  const familyName = el('suFamily').value.trim();
  const email      = _googlePending ? _googlePending.email : el('suEmail').value.trim();
  const pwd        = el('suPwd').value;
  setAuthLoading(true);
  _registering = true;
  if (_googlePending) return _createFamily(_googlePending.uid, familyName, email, members);
  // Email + password: create the account, then the email must be verified (Firebase link)
  // before the family is created. The draft is kept on this device in case the page reloads.
  try {
    const user = (await fbAuth.createUserWithEmailAndPassword(email, pwd)).user;
    _svSaveDraft(user.uid, { familyName, email, members });
    await _svSend(user);
    _svShow(user);
  } catch(e) {
    _registering = false;
    setAuthLoading(false);
    el('su2Error').textContent = getAuthError(e.code);
  }
}

// Writes the new family (the owner account exists and is signed in)
async function _createFamily(ownerUid, familyName, email, members) {
  setAuthLoading(true);
  _registering = true;
  try {
    // 2. Write the family doc. (No general family code any more — each member gets a personal one.)
    await fbDb.collection('families').doc(ownerUid).set({
      familyName, email, members,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      chores: [], grocery: [], homework: [], events: [], stars: {},
      groceryPool: DEFAULT_GROCERY_POOL, shoppingList: [], inCart: [], shoppingHistory: [],
    });
    // Generate personal codes for each kid
    const updatedMembers = [...members];
    for (let i = 0; i < updatedMembers.length; i++) {
      if (updatedMembers[i].role === 'kid') {
        updatedMembers[i] = { ...updatedMembers[i], joinCode: await createKidCode(ownerUid, updatedMembers[i].name) };
      }
    }
    if (updatedMembers.some(m => m.joinCode)) {
      await fbDb.collection('families').doc(ownerUid).update({ members: updatedMembers });
    }
    _registering = false;
    _googlePending = null; _googleFlow = false;
    _svClearDraft(ownerUid);
    // 4. Manually kick off subscription (onAuthStateChanged was suppressed)
    S.uid = ownerUid;
    el('authScreen').classList.add('hidden');
    subscribeToFeatureFlags();
    subscribeToFamily(ownerUid);
  } catch(e) {
    _registering = false;
    setAuthLoading(false);
    const err = getAuthError(e.code);
    if (_backOpen('signupVerifyPanel')) el('svError').textContent = err; else el('su2Error').textContent = err;
  }
}

// ── New family: verify the email before the family is created ──
// Firebase emails a verification link; this screen checks every few seconds (and on
// "I verified") whether it was clicked, then creates the family. Only sign-ups started on
// this device are held here — existing accounts (verified or not) sign in as before.
const _svKey = uid => 'familyhub_pending_signup_' + uid;
let _svTimer = null, _svResentAt = 0;
function _svSaveDraft(uid, d) { try { localStorage.setItem(_svKey(uid), JSON.stringify(d)); } catch (e) {} }
function _svDraft(uid) { try { return JSON.parse(localStorage.getItem(_svKey(uid)) || 'null'); } catch (e) { return null; } }
function _svClearDraft(uid) { try { localStorage.removeItem(_svKey(uid)); } catch (e) {} }
async function _svSend(user) {
  try { fbAuth.languageCode = 'he'; } catch (e) {}
  try { await user.sendEmailVerification({ url: PUBLIC_APP_URL }); }
  catch (e) {
    if (e.code === 'auth/too-many-requests') throw e;
    await user.sendEmailVerification(); // e.g. the continue address isn't allowed — send a plain link
  }
}
function _svShow(user) {
  setAuthLoading(false);
  el('authScreen').classList.remove('hidden');
  el('loadingScreen').classList.add('hidden');
  el('authWelcome').style.display = 'none';
  el('authFormWrap').style.display = '';
  ['signinPanel','signupPanel1','signupPanel2','joinPanel'].forEach(id => el(id).style.display = 'none');
  el('authCardHead').style.display = 'none';
  el('signupVerifyPanel').style.display = '';
  el('svEmail').textContent = user.email || '';
  el('svError').textContent = '';
  _svResentAt = Date.now(); // the first email was just sent
  clearInterval(_svTimer);
  _svTimer = setInterval(() => _svPoll(false), 4000);
}
async function _svPoll(manual) {
  const user = fbAuth.currentUser;
  if (!user) { clearInterval(_svTimer); return; }
  try { await user.reload(); } catch (e) { return; }
  if (!fbAuth.currentUser?.emailVerified) {
    if (manual) el('svError').textContent = 'עדיין לא רואים אימות — לחצו על הקישור במייל ונסו שוב';
    return;
  }
  clearInterval(_svTimer);
  const d = _svDraft(user.uid);
  if (!d) { _registering = false; return _enterApp(user); }
  showToast('✓ האימייל אומת');
  await _createFamily(user.uid, d.familyName, d.email, d.members);
}
function _svCheckNow() { el('svError').textContent = ''; return _svPoll(true); }
async function _svResend() {
  const user = fbAuth.currentUser;
  if (!user) return;
  if (Date.now() - _svResentAt < 30000) { el('svError').textContent = 'רגע… אפשר לשלוח שוב בעוד חצי דקה'; return; }
  _svResentAt = Date.now();
  try { await _svSend(user); el('svError').textContent = ''; showToast('📬 שלחנו שוב'); }
  catch (e) { el('svError').textContent = getAuthError(e.code); }
}
// Wrong email: remove the unverified account and go back to the form (details kept)
async function _svCancel() {
  clearInterval(_svTimer);
  const user = fbAuth.currentUser;
  const d = user ? _svDraft(user.uid) : null;
  if (user) { _svClearDraft(user.uid); await user.delete().catch(() => {}); }
  await fbAuth.signOut().catch(() => {});
  setTimeout(() => { _registering = false; }, 300); // after Firebase's sign-out callback
  setAuthMode('signup');
  if (d) { el('suFamily').value = d.familyName || ''; el('suEmail').value = d.email || ''; }
  el('suPwd').value = ''; el('suPwd2').value = ''; _suPwdCheck();
  el('suEmail').focus();
}

async function doJoin() {
  if (!FB_CONFIGURED) return;
  const code = el('joinCode').value.trim().toUpperCase();
  el('joinError').textContent = '';
  if (code.length < 4) return _joinNeedCode(false);
  setAuthLoading(true);
  _joining = true;

  // Sign out the invite account (if any) while keeping _joining=true so onAuthStateChanged
  // is suppressed throughout — prevents the race where Firebase re-emits auth state and
  // triggers subscribeToFamily with the invite UID before we've stored the ownerUid mapping.
  const _failJoin = async (msg) => {
    _joining = true;
    await fbAuth.signOut().catch(() => {});
    // Keep _joining=true while we paint the error, so any deferred onAuthStateChanged(null)
    // callback (which calls setAuthMode → clears joinError) is suppressed.
    setAuthLoading(false);
    el('authScreen').classList.remove('hidden');
    setAuthMode('join');
    el('joinCode').value = code;
    el('joinError').textContent = msg;
    // Release the flag after one macrotask — all deferred Firebase callbacks will have fired
    setTimeout(() => { _joining = false; }, 300);
  };

  try {
    // Clear any stale Firebase Auth session before signing in with the invite code
    if (fbAuth.currentUser) { _joining = true; await fbAuth.signOut().catch(() => {}); }
    _joining = true;
    el('joinError').textContent = '⏳ מתחבר...';
    const inviteEmail = code + '@' + JOIN_DOMAIN;
    const signInPromise = fbAuth.signInWithEmailAndPassword(inviteEmail, code);
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(Object.assign(new Error('timeout'), { code: 'auth/timeout' })), 15000)
    );
    const cred = await Promise.race([signInPromise, timeoutPromise]);

    el('joinError').textContent = '⏳ בודק קוד...';
    let ownerUid = null, memberName = null;

    // Primary: read ownerUid|memberName from Firebase Auth displayName (no Firestore rules needed)
    const profile = cred.user.displayName || '';
    if (profile.includes('|')) {
      const pipeIdx = profile.indexOf('|');
      ownerUid   = profile.slice(0, pipeIdx) || null;
      memberName = profile.slice(pipeIdx + 1) || null;
    }
    // Fallback: Firestore joinCodes (for codes created before the displayName fix)
    if (!ownerUid) {
      try {
        const snap = await fbDb.collection('joinCodes').doc(code).get();
        if (snap.exists) {
          ownerUid   = snap.data().ownerUid || null;
          memberName = snap.data().memberName || null;
        }
      } catch (_) {}
    }

    if (!ownerUid) {
      await _failJoin('קוד לא נמצא או פג תוקפו. בקש קוד חדש ממי שהזמין אותך.');
      return;
    }
    if (!memberName) { await _failJoin(RETIRED_FAMILY_CODE_MSG); return; }
    // A replaced code's joinCodes doc is deleted (regenMemberCode); without it the rules won't
    // map this device to the family, so say so now instead of failing on the data load later
    try {
      const codeSnap = await fbDb.collection('joinCodes').doc(code).get();
      if (!codeSnap.exists) {
        await _failJoin('הקוד הזה הוחלף בקוד חדש. בקש את הקוד העדכני ממי שהזמין אותך.');
        return;
      }
    } catch (_) {} // can't check (offline): carry on as before

    localStorage.setItem('familyhub_family_uid_' + cred.user.uid, ownerUid);
    if (memberName) localStorage.setItem('familyhub_locked_member_' + cred.user.uid, memberName);
    S.uid = ownerUid;
    S.lockedMember = memberName || null;
    _joining = false;
    setAuthLoading(false);
    el('joinError').textContent = '';
    el('authScreen').classList.add('hidden');
    el('loadingScreen').classList.remove('hidden');
    el('loadingScreen').querySelector('.loading-txt').textContent = '⏳ טוען נתוני משפחה...';
    const loadTimeout = setTimeout(() => {
      el('loadingScreen').classList.add('hidden');
      el('authScreen').classList.remove('hidden');
      el('joinError').textContent = 'הגישה לנתוני המשפחה נכשלה. ייתכן בעיית הרשאות ב-Firestore.';
    }, 15000);
    await _ensureUidFamilyMapping(ownerUid);
    subscribeToFeatureFlags();
    subscribeToFamily(ownerUid);
    fbDb.collection('families').doc(ownerUid).get()
      .then(() => clearTimeout(loadTimeout))
      .catch(() => clearTimeout(loadTimeout));
  } catch(e) {
    const msgs = {
      'auth/user-not-found':     'קוד לא קיים — בקש קוד חדש.',
      'auth/wrong-password':     'קוד שגוי — בדוק שהעתקת נכון.',
      'auth/invalid-credential': 'קוד לא קיים — בקש קוד חדש.',
      'auth/too-many-requests':  'יותר מדי ניסיונות — נסה שוב עוד כמה דקות.',
      'auth/network-request-failed': 'בעיית רשת — בדוק חיבור לאינטרנט.',
      'auth/timeout':            'פסק זמן — בדוק חיבור לאינטרנט ונסה שוב.',
    };
    await _failJoin(msgs[e.code] || 'שגיאה [' + (e.code || e.message) + ']');
  }
}

// Resolves a join code to the family (and member) it belongs to, without signing the main
// auth instance in as the code's invite account.
// The general family code (one code for the whole family, not tied to a person) is retired:
// joining needs a member's personal code, so the app knows who joined.
const RETIRED_FAMILY_CODE_MSG = 'זה קוד משפחתי כללי, שכבר לא בשימוש. בקשו מההורה את הקוד האישי שלכם — הוא מופיע בהגדרות, ליד השם שלכם ברשימת בני המשפחה.';

async function _resolveJoinCode(code) {
  try {
    const snap = await fbDb.collection('joinCodes').doc(code).get();
    if (snap.exists && snap.data().ownerUid) {
      return { code, ownerUid: snap.data().ownerUid, memberName: snap.data().memberName || null };
    }
  } catch (_) {}
  // Fallback: ownerUid|memberName stored on the invite account's displayName
  const app2 = firebase.initializeApp(FIREBASE_CONFIG, 'join_' + Date.now());
  try {
    const cred = await app2.auth().signInWithEmailAndPassword(code + '@' + JOIN_DOMAIN, code);
    const profile = cred.user.displayName || '';
    const pipeIdx = profile.indexOf('|');
    if (pipeIdx > 0) return { code, ownerUid: profile.slice(0, pipeIdx), memberName: profile.slice(pipeIdx + 1) || null };
    const snap = await app2.firestore().collection('joinCodes').doc(code).get();
    if (snap.exists && snap.data().ownerUid) {
      return { code, ownerUid: snap.data().ownerUid, memberName: snap.data().memberName || null };
    }
  } catch (_) {
  } finally {
    await app2.auth().signOut().catch(() => {});
    await app2.delete().catch(() => {});
  }
  return null;
}

// Maps a signed-in personal account (Google or email/password) to a family as a joined member.
// `app` is the Firebase app instance that user is signed in on. An account either owns a family or is a member of one,
// never both — so if this account owns a family, the user must confirm deleting it first.
// The join code is the proof of invitation: Firestore rules only accept the mapping when it
// matches the code's own record (family and member), so that record — not anything the client
// worked out earlier — decides what is written. Read before anything is deleted.
// Returns { familyUid, memberName }, or false if the user backed out.
async function _linkAccountToFamily(app, user, code) {
  const db = app.firestore();
  const codeSnap = await db.collection('joinCodes').doc(code).get();
  const familyUid = codeSnap.exists ? codeSnap.data().ownerUid : null;
  if (!familyUid) throw new Error('join code not found');
  const memberName = codeSnap.data().memberName || null;
  const own = await db.collection('families').doc(user.uid).get();
  if (own.exists) {
    const d = own.data() || {};
    const count = (d.members || []).length;
    const ok = await _confirm(
      `<b>⚠️ לחשבון ${esc(user.email || '')} כבר יש משפחה משלו: "${esc(d.familyName || '')}"</b><br><br>` +
      `אי אפשר גם לנהל משפחה וגם להצטרף למשפחה אחרת. כדי להצטרף, המשפחה הקיימת <b>תימחק לצמיתות</b> — ` +
      `${count} בני המשפחה שבה, וכל המטלות, הרשימות, האירועים והנתונים שלה. קודי ההצטרפות שלה יפסיקו לעבוד.<br><br>` +
      `לא ניתן לשחזר את המחיקה. להמשיך?`,
      { danger: true, okLabel: 'מחק והצטרף' }
    );
    if (!ok) return false;
    await app.functions().httpsCallable('deleteOwnFamily')();
  }
  await db.collection('uidToFamily').doc(user.uid).set({ familyUid, memberName, joinCode: code });
  return { familyUid, memberName };
}

// True when this device is signed in with a join code's shared invite account (not a personal one)
const _isInviteSession = () => (fbAuth?.currentUser?.email || '').toLowerCase().endsWith('@' + JOIN_DOMAIN);

// A member who joined with a code only can connect their Google account at any later time.
// The Google sign-in happens on a secondary app instance so the current session is untouched
// unless everything succeeds; then this device switches over to the Google account.
async function connectGoogleAccount() {
  if (!FB_CONFIGURED || !_isInviteSession() || !S.uid) return;
  // This session is signed in as a join code's invite account — the code is in its email
  const code = fbAuth.currentUser.email.split('@')[0].toUpperCase();
  const app2 = firebase.initializeApp(FIREBASE_CONFIG, 'link_' + Date.now());
  let linked = false;
  try {
    const cred = await _googleSignIn(app2.auth());
    const user = cred.user;
    if (user.uid === S.uid) { await _alert('זהו החשבון של מנהל/ת המשפחה — היכנס/י איתו ישירות במסך הכניסה.'); return; }
    const link = await _linkAccountToFamily(app2, user, code);
    if (!link) return;
    linked = true;
    localStorage.setItem('familyhub_family_uid_' + user.uid, link.familyUid);
    if (link.memberName) localStorage.setItem('familyhub_locked_member_' + user.uid, link.memberName);
    // Switch this device to the Google account, then reload into the same family
    _googleFlow = true;
    await fbAuth.signInWithCredential(cred.credential);
    location.reload();
  } catch(e) {
    _googleFlow = false;
    if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
    if (linked) {
      await _alert('✓ חשבון Google חובר. כדי להשתמש בו, צא/י מהחשבון והיכנס/י עם "המשך עם Google".');
    } else {
      await _alert(e.code === 'auth/popup-blocked'
        ? 'הדפדפן חסם את חלון ההתחברות — אפשר חלונות קופצים ונסה שוב'
        : 'חיבור חשבון Google נכשל [' + esc(e.code || e.message) + ']');
    }
  } finally {
    await app2.auth().signOut().catch(() => {});
    await app2.delete().catch(() => {});
  }
}

// Links the signed-in personal account to the join code's family and remembers it on this
// device. Returns false if the user backed out of deleting the family they own.
async function _joinFamilyAs(user, target) {
  if (target.ownerUid === user.uid) return true; // the owner used their own family's code
  const link = await _linkAccountToFamily(firebase.app(), user, target.code);
  if (!link) return false;
  localStorage.setItem('familyhub_family_uid_' + user.uid, link.familyUid);
  if (link.memberName) localStorage.setItem('familyhub_locked_member_' + user.uid, link.memberName);
  else localStorage.removeItem('familyhub_locked_member_' + user.uid);
  return true;
}

// Join a family with a join code as a personal email/password account — an existing one
// (e.g. someone who already created their own family) or a new one created on the spot.
async function doJoinWithEmail() {
  if (!FB_CONFIGURED) return;
  const code  = el('joinCode').value.trim().toUpperCase();
  const email = el('joinEmail').value.trim();
  const pwd   = el('joinPwd').value;
  el('joinError').textContent = '';
  if (code.length < 4) return _joinNeedCode(true);
  if (!email || !pwd)  { el('joinError').textContent = 'נדרשים אימייל וסיסמה'; return; }
  if (pwd.length < 6)  { el('joinError').textContent = 'הסיסמה חייבת להיות לפחות 6 תווים'; return; }
  _googleFlow = true; // suppress onAuthStateChanged while the join is resolved
  setAuthLoading(true);
  let user = null, created = false;
  const _fail = async (msg) => {
    // Don't leave behind a brand-new account that belongs to no family
    if (created && user) await user.delete().catch(() => {});
    await fbAuth.signOut().catch(() => {});
    setAuthLoading(false);
    el('joinError').textContent = msg;
    setTimeout(() => { _googleFlow = false; }, 300);
  };
  try {
    el('joinError').textContent = '⏳ בודק קוד...';
    const target = await _resolveJoinCode(code);
    if (!target) { await _fail('קוד לא נמצא או פג תוקפו. בקש קוד חדש ממי שהזמין אותך.'); return; }
    if (!target.memberName) { await _fail(RETIRED_FAMILY_CODE_MSG); return; }
    try {
      user = (await fbAuth.createUserWithEmailAndPassword(email, pwd)).user;
      created = true;
    } catch(e) {
      if (e.code !== 'auth/email-already-in-use') throw e;
      user = (await fbAuth.signInWithEmailAndPassword(email, pwd)).user;
    }
    if (!await _joinFamilyAs(user, target)) { await _fail(''); return; }
    el('joinError').textContent = '';
    setAuthLoading(false);
    _googleFlow = false;
    await _enterApp(user);
  } catch(e) {
    await _fail(e.code && e.code.startsWith('auth/') ? getAuthError(e.code) : 'ההצטרפות נכשלה [' + (e.code || e.message) + '] — נסה שוב.');
  }
}

// A signed-in personal account opened an invite link (?join=CODE). Offer to join that family
// with this account — the same "own a family or join one, not both" rule applies.
async function _maybeJoinFromLink(user) {
  const params = new URLSearchParams(location.search);
  const code = (params.get('join') || '').toUpperCase();
  if (!code || (user.email || '').toLowerCase().endsWith('@' + JOIN_DOMAIN)) return;
  try {
    const target = await _resolveJoinCode(code);
    const currentFamily = localStorage.getItem('familyhub_family_uid_' + user.uid) || user.uid;
    if (!target || target.ownerUid === currentFamily) return;
    if (!target.memberName) { showToast(RETIRED_FAMILY_CODE_MSG, 'error'); return; }
    el('loadingScreen').classList.add('hidden');
    const ok = await _confirm(
      `קיבלת הזמנה להצטרף למשפחה${target.memberName ? ' בתור ' + esc(target.memberName) : ''}.<br>` +
      `להצטרף עם החשבון ${esc(user.email || '')}?`,
      { okLabel: 'הצטרף' }
    );
    el('loadingScreen').classList.remove('hidden');
    if (ok) await _joinFamilyAs(user, target);
  } catch(e) {
    console.warn('[join link]', e.message);
    el('loadingScreen').classList.remove('hidden');
  } finally {
    params.delete('join');
    const qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }
}

// Join a family with a join code, but as the user's own Google account instead of the code's
// shared invite account. The Google uid is mapped to the family (uidToFamily), so from then on
// "המשך עם Google" on any device lands in this family without the code.
// The join code is always needed: it says which family (and which member) to join.
// A Google / email account is optional on top of it, for signing in later without the code.
function _joinNeedCode(forAccount) {
  el('joinError').textContent = forAccount
    ? 'קודם מזינים את קוד ההצטרפות — דרכו החשבון מתחבר למשפחה'
    : 'הזן קוד הצטרפות תקין';
  const c = el('joinCode');
  c.classList.add('input-error'); c.focus();
  c.addEventListener('input', () => c.classList.remove('input-error'), { once: true });
}

async function doJoinWithGoogle() {
  if (!FB_CONFIGURED) return;
  const code = el('joinCode').value.trim().toUpperCase();
  el('joinError').textContent = '';
  if (code.length < 4) return _joinNeedCode(true);
  _googleFlow = true;
  setAuthLoading(true);

  // Sign the Google user back out and show the error. _googleFlow stays set until the deferred
  // onAuthStateChanged(null) has fired, so it doesn't switch panels and hide the message.
  const _fail = async (msg) => {
    await fbAuth.signOut().catch(() => {});
    setAuthLoading(false);
    el('joinError').textContent = msg;
    setTimeout(() => { _googleFlow = false; }, 300);
  };

  let user;
  try {
    // Popup first — it must open directly from the click, before any other async work
    user = (await _googleSignIn(fbAuth)).user;
  } catch(e) {
    _googleFlow = false;
    setAuthLoading(false);
    if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
    el('joinError').textContent = e.code === 'auth/popup-blocked'
      ? 'הדפדפן חסם את חלון ההתחברות — אפשר חלונות קופצים ונסה שוב'
      : getAuthError(e.code);
    return;
  }

  try {
    el('joinError').textContent = '⏳ בודק קוד...';
    const target = await _resolveJoinCode(code);
    if (!target) {
      await _fail('קוד לא נמצא או פג תוקפו. בקש קוד חדש ממי שהזמין אותך.');
      return;
    }
    if (!target.memberName) { await _fail(RETIRED_FAMILY_CODE_MSG); return; }
    if (!await _joinFamilyAs(user, target)) { await _fail(''); return; }
    el('joinError').textContent = '';
    setAuthLoading(false);
    _googleFlow = false;
    await _enterApp(user);
  } catch(e) {
    await _fail('ההצטרפות נכשלה [' + (e.code || e.message) + '] — נסה שוב.');
  }
}

function setAuthLoading(on) {
  el('authLoadingOverlay').style.display = on ? '' : 'none';
  ['signinPanel','signupPanel1','signupPanel2','joinPanel','signupVerifyPanel'].forEach(id => {
    const e = el(id); if (e) e.style.pointerEvents = on ? 'none' : '';
  });
  // Hide secondary action links while a request is in flight
  document.querySelectorAll('#signinPanel .auth-link-btn').forEach(b => b.style.visibility = on ? 'hidden' : '');
}

function getAuthError(code) {
  const m = {
    'auth/user-not-found':             'לא נמצא חשבון עם כתובת אימייל זו — בדוק שהכתבת נכון',
    'auth/wrong-password':             'סיסמה שגויה — בדוק אותיות גדולות/קטנות ונסה שוב',
    'auth/invalid-credential':         'אימייל או סיסמה שגויים — בדוק ונסה שוב',
    'auth/invalid-login-credentials':  'אימייל או סיסמה שגויים — בדוק ונסה שוב',
    'auth/email-already-in-use':   'כתובת האימייל כבר רשומה במערכת',
    'auth/invalid-email':          'כתובת אימייל לא תקינה',
    'auth/weak-password':          'הסיסמה חלשה מדי — נדרשים לפחות 8 תווים, עם אות ומספר',
    'auth/password-does-not-meet-requirements': 'הסיסמה לא עומדת בדרישות — לפחות 8 תווים, עם אות ומספר',
    'auth/network-request-failed': 'בעיית חיבור לרשת — בדוק את האינטרנט ונסה שוב',
    'auth/too-many-requests':      'יותר מדי ניסיונות כושלים — נסה שוב עוד כמה דקות',
    'permission-denied':           'אין הרשאה לגשת למסד הנתונים — יש לעדכן את חוקי האבטחה ב-Firebase Console',
  };
  return m[code] || 'שגיאה: ' + code;
}

let _sessionRef      = null;
let _sessionStartMs  = null;

function _applyAdminUI() {
  const btn = el('pendingReqBtn');
  if (btn) btn.style.display = 'none'; // moved to community tab badge + in-tab banner
  if (isCommittee() && !isKid()) _fetchPendingBadge();
}

// ── Toast (temporary on-screen info, no bell) ────────────────
function _toastWrap() {
  let wrap = el('toastWrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'toastWrap';
    wrap.style.cssText = 'position:fixed;bottom:calc(var(--tab-bar-h,68px) + env(safe-area-inset-bottom,0px) + 12px);right:50%;transform:translateX(50%);z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;width:90%;max-width:360px';
    document.body.appendChild(wrap);
  }
  return wrap;
}
function showToast(msg, type = 'info', duration = 4000) {
  const wrap = _toastWrap();
  const t = document.createElement('div');
  const bg = type === 'error' ? '#c53030' : type === 'success' ? '#4CAF84' : '#4a65cc';
  t.style.cssText = `background:${bg};color:#fff;padding:12px 18px;border-radius:12px;font-size:13px;font-weight:700;box-shadow:0 4px 16px rgba(0,0,0,.18);opacity:0;transition:opacity .25s;text-align:center;pointer-events:none`;
  t.textContent = msg;
  wrap.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = '1'; });
  setTimeout(() => {
    t.style.opacity = '0';
    setTimeout(() => t.remove(), 280);
  }, duration);
}

// ── Notification system (banners + message center) ───────────
let _allNotifs    = []; // cached for message center
let _pendingCount = 0; // pending requests count for committee tab badge
let _pendingSchoolsCache = {}; // { [reqId]: pendingSchools doc data } — lets banners know if a school_pending notif is part of a combined city+school request
let _pendingSchoolsUnsub = null;

function initNotifBanners() {
  if (_notifUnsubscribe) { _notifUnsubscribe(); _notifUnsubscribe = null; }
  if (!S.uid || !fbDb) return;
  _notifUnsubscribe = fbDb
    .collection('families').doc(S.uid)
    .collection('notifications')
    .orderBy('createdAt', 'desc')
    .onSnapshot(snap => {
      _allNotifs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      _refreshNotifBanners();
      if (isAdmin() && !isKid()) _patchMissingReqIds(_allNotifs);
      _updateBellBadge();
      if (!el('messageCenterPanel')?.classList.contains('hidden')) renderMessageCenter();
      if (isCommittee()) _fetchPendingBadge();
      if (!el('messageCenterPanel')?.classList.contains('hidden')) renderMessageCenter();
    }, err => console.error('[notif] onSnapshot error:', err.code, err.message));
  _initPendingSchoolsCache();
}

// "X finished shopping — didn't bring …": for the other parents, not kids and not the one who shopped
const _shoppingDoneForMe = n => n.type !== 'shopping_done' || (!isKid() && !(n.by && n.by === S.user));
function _refreshNotifBanners() {
  // Request-type notifs only show if explicitly addressed to this user (recipientUid match).
  // A kid "viewing as" a profile inside the admin's own family shares S.uid with the admin,
  // so admin-only notif types must also be explicitly excluded for isKid().
  const _visibleNotif = n => !n.dismissed
    && (n.type !== 'admin_message' || (isAdmin() && !isKid()))
    && (n.type !== 'admin_reply'   || n.recipientUid === S.uid)
    && (!['school_pending','event_pending','application_pending'].includes(n.type) ||
        (n.recipientUid === S.uid && n.requestedByUid !== S.uid && !isKid()))
    && _shoppingDoneForMe(n);
  renderNotifBanners(_allNotifs.filter(_visibleNotif).reverse());
}

function _initPendingSchoolsCache() {
  if (_pendingSchoolsUnsub) { _pendingSchoolsUnsub(); _pendingSchoolsUnsub = null; }
  if (!isAdmin() || isKid() || !fbDb) { _pendingSchoolsCache = {}; return; }
  _pendingSchoolsUnsub = fbDb.collection('pendingSchools')
    .where('status', '==', 'pending')
    .onSnapshot(snap => {
      _pendingSchoolsCache = {};
      snap.docs.forEach(d => { _pendingSchoolsCache[d.id] = d.data(); });
      _refreshNotifBanners();
    }, err => console.warn('[pendingSchools cache]', err.code, err.message));
}

async function _patchMissingReqIds(notifs) {
  const needsPatch = notifs.filter(n => n.type === 'school_pending' && !n.reqId && !n.dismissed);
  if (!needsPatch.length) return;
  try {
    const snap = await fbDb.collection('pendingSchools').where('status', '==', 'pending').get();
    for (const n of needsPatch) {
      const match = snap.docs.find(d => {
        const req = d.data();
        const label = req.type === 'city'
          ? `עיר חדשה: ${req.city}`
          : `בית ספר חדש: ${req.schoolName} (${req.city})`;
        return n.message.startsWith(label);
      });
      if (match) {
        fbDb.collection('families').doc(S.uid)
          .collection('notifications').doc(n.id)
          .update({ reqId: match.id }).catch(() => {});
      }
    }
  } catch(e) { console.warn('_patchMissingReqIds:', e); }
}

function stopNotifBanners() {
  if (_notifUnsubscribe) { _notifUnsubscribe(); _notifUnsubscribe = null; }
  if (_pendingSchoolsUnsub) { _pendingSchoolsUnsub(); _pendingSchoolsUnsub = null; }
  _allNotifs = [];
  _pendingSchoolsCache = {};
  const c = el('notifBanners'); if (c) c.innerHTML = '';
  _updateBellBadge();
}

function _updateBellBadge() {
  const badge = el('notifBellBadge');
  if (!badge) return;
  const count = _allNotifs.filter(n => !n.dismissed &&
    !['school_pending','event_pending','application_pending'].includes(n.type) &&
    _shoppingDoneForMe(n)
  ).length;
  badge.textContent = count > 9 ? '9+' : count;
  badge.classList.toggle('hidden', count === 0);
}

function renderNotifBanners(undismissed) {
  const container = el('notifBanners');
  if (!container) return;
  // Only add banners that aren't already in the DOM (avoid re-animating existing ones)
  const existing = new Set([...container.querySelectorAll('.notif-banner')].map(el => el.id));
  // Remove banners for dismissed notifs
  container.querySelectorAll('.notif-banner').forEach(el => {
    const id = el.id.replace('notifBanner_','');
    if (!undismissed.find(n => n.id === id)) {
      el.classList.replace('notif-banner-in','notif-banner-out');
      setTimeout(() => el.remove(), 300);
    }
  });
  // Add new ones
  undismissed.forEach(n => {
    if (existing.has('notifBanner_' + n.id)) return;
    const REQUEST_TYPES = ['school_pending','event_pending','application_pending'];
    const isRequest  = REQUEST_TYPES.includes(n.type);
    const isAdminMsg   = n.type === 'admin_message';
    const isAdminReply = n.type === 'admin_reply';
    const isInfo     = n.type === 'shopping_done';
    const isGood     = n.type?.includes('approved') || n.type === 'member_joined' || n.type === 'class_member_joined';
    const isDenied   = n.type?.includes('denied') || n.type?.includes('rejected');
    const bg     = isDenied ? '#fff5f5' : isAdminMsg ? '#faf5ff' : isAdminReply ? '#f0fff4' : '#ebf8ff';
    const border = isDenied ? '#feb2b2' : isAdminMsg ? '#d6bcfa' : isAdminReply ? '#9ae6b4' : '#90cdf4';
    const color  = isDenied ? '#c53030' : isAdminMsg ? '#6b21a8' : isAdminReply ? '#276749' : '#2b6cb0';
    const icon   = isInfo ? '🛒' : isGood ? '✅' : isDenied ? '❌' : isRequest ? '📋' : (isAdminMsg || isAdminReply) ? '💬' : '🔔';
    const div = document.createElement('div');
    // A kid "viewing as" a profile inside the admin's own family must not get admin
    // approve/deny actions, even though isAdmin() alone can't tell the two apart.
    const realAdmin = isAdmin() && !isKid();
    // Combined city+school requests can't be approved with a single tap (city must
    // land first), so route them straight to the pending panel instead of showing ✓/✗.
    const isCombinedCitySchool = n.type === 'school_pending' && _pendingSchoolsCache[n.reqId]?.type === 'city';
    const openPanelOnTap = isRequest && realAdmin && (!n.reqId || isCombinedCitySchool);
    div.className = 'notif-banner notif-banner-in' + (openPanelOnTap ? ' notif-banner-tappable' : '');
    div.id = 'notifBanner_' + n.id;
    div.style.cssText = `background:${bg};border-color:${border};color:${color}`;
    if (openPanelOnTap) div.onclick = (e) => { if (e.target.closest('button')) return; closeMenu(); openPendingPanel(); };
    let requestActions = '';
    if (isRequest && realAdmin) {
      if (openPanelOnTap) {
        requestActions = `<div class="notif-banner-actions"><button class="notif-banner-act approve" onclick="closeMenu();openPendingPanel()" title="פתח בקשות">📋</button></div>`;
      } else {
        let evExpired = false;
        if (n.type === 'event_pending') {
          const [cid, pendingId] = n.reqId.split('|');
          const cachedEv = _commCache[cid]?.pendingEvents?.find(e => e.id === pendingId);
          evExpired = !!(cachedEv && !isEventUpcoming(cachedEv.date));
        }
        requestActions = evExpired
          ? `<div class="notif-banner-actions"><span style="font-size:11px;color:var(--gray-400);font-weight:600">פג תוקף</span></div>`
          : `<div class="notif-banner-actions">
               <button class="notif-banner-act approve" onclick="quickApproveReq('${n.id}','${n.type}','${n.reqId}',this)" title="אישור">✓</button>
               <button class="notif-banner-act deny"    onclick="quickDenyReq('${n.id}','${n.type}','${n.reqId}',this)"    title="דחייה">✗</button>
             </div>`;
      }
    }
    const adminMsgAction = isAdminMsg
      ? `<div class="notif-banner-actions"><button class="notif-banner-act approve" onclick="_openAdminMsgFromNotif('${n.id}',this)" title="פתח">פתח</button></div>`
      : '';
    div.innerHTML = `<span class="notif-banner-icon">${icon}</span>
      <span class="notif-banner-text">${esc(n.message)}</span>
      ${requestActions}${adminMsgAction}
      ${isRequest ? '' : `<button class="notif-banner-dismiss" onclick="dismissNotifBanner('${n.id}',this)" title="סגור">×</button>`}`;
    container.appendChild(div);
  });
}

async function dismissNotifBanner(id, btn) {
  btn?.closest('.notif-banner')?.classList.replace('notif-banner-in', 'notif-banner-out');
  try {
    await fbDb.collection('families').doc(S.uid)
      .collection('notifications').doc(id)
      .update({ dismissed: true, dismissedAt: firebase.firestore.FieldValue.serverTimestamp() });
  } catch(e) { console.warn('dismissNotifBanner:', e); }
}

async function _dismissNotifById(id) {
  await fbDb.collection('families').doc(S.uid)
    .collection('notifications').doc(id)
    .update({ dismissed: true, dismissedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .catch(() => {});
}

// Resolving a request from the full Pending Requests panel (rather than the quick
// banner ✓/✗) never touched the admin notification that spawned the banner, leaving
// it stuck forever. Call this after a panel-driven approve/deny reaches a terminal state.
async function _dismissNotifsForReq(type, reqId) {
  if (!S.uid || !fbDb) return;
  try {
    const snap = await fbDb.collection('families').doc(S.uid)
      .collection('notifications')
      .where('type', '==', type)
      .where('reqId', '==', reqId)
      .where('dismissed', '==', false)
      .get();
    await Promise.all(snap.docs.map(d =>
      d.ref.update({ dismissed: true, dismissedAt: firebase.firestore.FieldValue.serverTimestamp() })
    ));
  } catch(e) { console.warn('_dismissNotifsForReq:', e); }
}

async function quickApproveReq(notifId, type, reqId, btn) {
  btn.closest('.notif-banner-actions').querySelectorAll('button').forEach(b => b.disabled = true);
  try {
    if (type === 'school_pending') {
      const docSnap = await fbDb.collection('pendingSchools').doc(reqId).get();
      if (!docSnap.exists) return;
      const req = docSnap.data();
      if (req.type === 'city') {
        const cityStatus = req.cityStatus || 'pending';
        if (cityStatus === 'pending') {
          btn.closest('.notif-banner-actions').querySelectorAll('button').forEach(b => b.disabled = false);
          showToast('יש לאשר את העיר תחילה — נפתח לוח הבקשות', 'error');
          closeMenu(); openPendingPanel();
          return;
        }
        // City already approved — approve the school part
        await fbFunctions.httpsCallable('resolveSchoolPart')({ id: reqId, part: 'school', action: 'approved', adminName: myFullName() });
      } else {
        await updateSchoolIndex(req.city, req.schoolName);
        await fbFunctions.httpsCallable('approveSchoolRequest')({ id: reqId, adminName: myFullName() });
      }
    } else if (type === 'event_pending') {
      const parts = reqId.split('|');
      await fbFunctions.httpsCallable('approveEvent')({ cid: parts[0], pendingId: parts[1] });
    } else if (type === 'application_pending') {
      const parts = reqId.split('|');
      await fbFunctions.httpsCallable('adminApproveApplication')({ appId: parts[0] });
    }
    await _dismissNotifById(notifId);
  } catch(e) { console.error('quickApproveReq:', e); showToast('שגיאה: ' + e.message, 'error'); }
}

async function quickDenyReq(notifId, type, reqId, btn) {
  if (type === 'event_pending') {
    const [cid, pendingId] = reqId.split('|');
    const cachedEv = _commCache[cid]?.pendingEvents?.find(e => e.id === pendingId);
    if (cachedEv && !isEventUpcoming(cachedEv.date)) return; // expired — silently ignore
  }
  if (!await _confirm('לדחות את הבקשה?', { danger: true, okLabel: 'דחה' })) return;
  btn.closest('.notif-banner-actions').querySelectorAll('button').forEach(b => b.disabled = true);
  try {
    if (type === 'school_pending') {
      await fbFunctions.httpsCallable('denySchoolRequest')({ id: reqId, adminName: myFullName() });
    } else if (type === 'event_pending') {
      const parts = reqId.split('|');
      await fbFunctions.httpsCallable('rejectEvent')({ cid: parts[0], pendingId: parts[1] });
    } else if (type === 'application_pending') {
      const parts = reqId.split('|');
      await fbFunctions.httpsCallable('adminDenyApplication')({ appId: parts[0] });
    }
    await _dismissNotifById(notifId);
  } catch(e) { console.error('quickDenyReq:', e); showToast('שגיאה: ' + e.message, 'error'); }
}

function _openAdminMsgFromNotif(id, btn) {
  dismissNotifBanner(id, btn?.closest('.notif-banner'));
  openMessageCenter('feedback');
}

// ── Message center ────────────────────────────────────────────
let _mcTab = 'notifs';

function openMessageCenter(tab) {
  const panel = el('messageCenterPanel');
  panel.classList.remove('hidden');
  panel.classList.add('mc-open');
  // Show tab bar only for admin (not kids in admin family)
  const isRealAdmin = isAdmin() && !isKid();
  const tabBar = el('mcTabBar');
  if (tabBar) tabBar.style.display = isRealAdmin ? '' : 'none';
  // Dot on פניות tab if there are unread admin_message notifications
  const dot = el('mcFeedbackUnreadDot');
  if (dot) dot.style.display = isRealAdmin && _allNotifs.some(n => n.type === 'admin_message' && !n.dismissed) ? '' : 'none';
  switchMcTab(tab || _mcTab);
}
function closeMessageCenter() {
  const panel = el('messageCenterPanel');
  panel.classList.add('mc-closing');
  setTimeout(() => { panel.classList.add('hidden'); panel.classList.remove('mc-open','mc-closing'); }, 280);
}
function switchMcTab(tab) {
  _mcTab = tab;
  el('mcTabNotifs')  ?.classList.toggle('mc-tab-active', tab === 'notifs');
  el('mcTabFeedback')?.classList.toggle('mc-tab-active', tab === 'feedback');
  const isNotifs = tab === 'notifs';
  el('messageCenterList').style.display = isNotifs ? '' : 'none';
  el('mcFeedbackList').style.display    = isNotifs ? 'none' : '';
  el('mcSelectAllRow').style.display    = isNotifs ? '' : 'none';
  // Header controls: count + delete-all only shown for notifs tab
  el('mcDeleteAllBtn').style.display    = 'none';
  el('mcCount').textContent             = '';
  if (isNotifs) renderMessageCenter();
  else          renderMcFeedbacks();
}

// ── Pending Requests Panel (admin only) ──────────────────────
function openPendingPanel() {
  const panel = el('pendingPanel');
  panel.classList.remove('hidden');
  panel.classList.add('mc-open');
  renderPendingPanel();
}
function closePendingPanel() {
  const panel = el('pendingPanel');
  panel.classList.add('mc-closing');
  setTimeout(() => { panel.classList.add('hidden'); panel.classList.remove('mc-open','mc-closing'); }, 280);
}
async function renderPendingPanel() {
  const admin = isAdmin() && !isKid();
  // Show/hide admin-only sections
  const adminSec = el('ppAdminSections');
  if (adminSec) adminSec.style.display = admin ? '' : 'none';

  const loading = '<div style="color:#a0aec0;font-size:13px;padding:8px 0">טוען...</div>';
  el('ppEventsList').innerHTML = loading;
  if (admin) {
    el('ppAppsList').innerHTML    = loading;
    el('ppSchoolsList').innerHTML = loading;
  }
  try {
    const fetches = [_getPendingEvents(admin)];
    if (admin) {
      fetches.push(
        fbDb.collection('committeeApplications').where('status','==','pending').get(),
        fbDb.collection('pendingSchools').where('status','==','pending').get(),
      );
    }
    const [pendingSnap, appsSnap, schoolsSnap] = await Promise.all(fetches);

    // Events — admin sees all, committee parent sees only their classes
    const committeeClasses = familyData?.committeeClasses || [];
    const allPending = pendingSnap.docs.map(d => ({ id: d.id, classId: d.ref.parent.parent.id, ...d.data() }));
    const pending = admin ? allPending : allPending.filter(ev => isCommitteeFor(ev.classId));
    const activePending  = pending.filter(ev => !ev.date || isEventUpcoming(ev.date));
    const expiredPending = pending.filter(ev => ev.date && !isEventUpcoming(ev.date));

    const pendingRowHtml = ev => `<div class="pending-event-row">
      <div class="pending-event-info">
        <span class="pending-event-title">${esc(ev.title)}</span>
        <span class="pending-event-meta">${esc(personFullName(ev.postedBy))}${ev.date ? ' · ' + fmtEventDate(ev.date) : ''} · ${esc(classLabelFromId(ev.classId))}</span>
      </div>
      <div class="pending-event-actions">
        <button class="pending-approve-btn" onclick="approveEvent('${ev.classId}','${ev.id}')">${t('pendingApprove')}</button>
        <button class="pending-reject-btn"  onclick="rejectEvent('${ev.classId}','${ev.id}')">${t('pendingReject')}</button>
      </div>
    </div>`;

    el('ppEventsList').innerHTML = activePending.length
      ? activePending.map(pendingRowHtml).join('')
      : '<div style="font-size:13px;color:#a0aec0;padding:6px 0">אין בקשות ממתינות</div>';

    // Committee applications
    const appsList = appsSnap.docs.map(d=>({id:d.id,...d.data()}));
    el('ppAppsList').innerHTML = appsList.length
      ? appsList.map(app => {
          const pct = Math.min(100,Math.round((app.voteCount||0)/15*100));
          return `<div class="application-row">
            <div class="application-info">
              <div class="application-name">👤 ${esc(app.applicantName||'')}</div>
              <div class="application-meta">${app.voteCount||0}/15 תמיכות · ${esc(classLabelFromId(app.classId||''))}</div>
              <div class="application-progress"><div class="application-progress-fill" style="width:${pct}%"></div></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0">
              <button class="pending-approve-btn" onclick="adminApproveApplication('${app.id}','${app.classId||''}')">${t('commApplicationApprove')}</button>
              <button class="pending-reject-btn"  onclick="adminDenyApplication('${app.id}','${app.classId||''}')">${t('commApplicationDeny')}</button>
            </div>
          </div>`;
        }).join('')
      : '<div style="font-size:13px;color:#a0aec0;padding:6px 0">אין מועמדויות ממתינות</div>';

    // Schools
    const schoolsList = schoolsSnap.docs.map(d=>({id:d.id,...d.data()}));
    el('ppSchoolsList').innerHTML = schoolsList.length
      ? schoolsList.map(req => {
          const reqBy = personFullName(req.requestedBy);
          const count = (req.pendingFamilies||[]).length;
          const meta  = `${reqBy ? 'הוגש על ידי: ' + esc(reqBy) + ' · ' : ''}${count} משפחה/ות ממתינות`;
          if (req.type === 'city') {
            const cityStatus   = req.cityStatus   || 'pending';
            const schoolStatus = req.schoolStatus || 'pending';
            const statusBadge = s => s === 'approved'
              ? '<span style="color:#276749;font-size:11px;font-weight:700">✅ אושר</span>'
              : s === 'denied'
              ? '<span style="color:#c53030;font-size:11px;font-weight:700">❌ נדחה</span>'
              : '';
            return `<div class="pending-event-row" style="flex-direction:column;align-items:stretch;gap:8px">
              <div style="font-size:12px;color:#718096;font-weight:700">${meta}</div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="pending-event-title" style="flex:1">🏙️ עיר: ${esc(req.city)}</span>
                ${statusBadge(cityStatus)}
                ${cityStatus==='pending' ? `<button class="pending-approve-btn" onclick="approveSchoolPart('${req.id}','city')">אשר עיר</button>
                <button class="pending-reject-btn" onclick="denySchoolPart('${req.id}','city')">דחה עיר</button>` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="pending-event-title" style="flex:1">🏫 בית ספר: ${esc(req.schoolName)}</span>
                ${statusBadge(schoolStatus)}
                ${schoolStatus==='pending' && cityStatus==='approved' ? `<button class="pending-approve-btn" onclick="approveSchoolPart('${req.id}','school')">אשר ב"ס</button>
                <button class="pending-reject-btn" onclick="denySchoolPart('${req.id}','school')">דחה ב"ס</button>` : ''}
                ${schoolStatus==='pending' && cityStatus==='pending' ? `<button class="pending-approve-btn" disabled title="יש לאשר את העיר תחילה" style="opacity:0.4;cursor:not-allowed">אשר ב"ס</button>` : ''}
                ${schoolStatus==='pending' && cityStatus==='denied'  ? `<button class="pending-reject-btn" onclick="denySchoolPart('${req.id}','school')">דחה ב"ס</button>` : ''}
              </div>
            </div>`;
          }
          return `<div class="pending-event-row">
            <div class="pending-event-info">
              <span class="pending-event-title">🏫 ${esc(req.schoolName)} (${esc(req.city)})</span>
              <span class="pending-event-meta">${meta}</span>
            </div>
            <div class="pending-event-actions">
              <button class="pending-approve-btn" onclick="approveSchool('${req.id}')">${t('pendingApprove')}</button>
              <button class="pending-reject-btn"  onclick="denySchool('${req.id}')">${t('pendingReject')}</button>
            </div>
          </div>`;
        }).join('')
      : '<div style="font-size:13px;color:#a0aec0;padding:6px 0">אין בקשות ממתינות</div>';

    // Update badge
    const adminCount = admin ? ((appsSnap?.docs.length || 0) + (schoolsSnap?.docs.length || 0)) : 0;
    const total = activePending.length + adminCount;
    const badge = el('pendingReqBadge');
    if (badge) { badge.textContent = total || ''; badge.classList.toggle('hidden', !total); }
  } catch(e) {
    console.error('renderPendingPanel:', e);
    const errorMsg = `<div style="color:#c53030;font-size:13px;padding:8px 0">שגיאה בטעינת הבקשות: ${esc(e.message)}</div>`;
    el('ppEventsList').innerHTML = errorMsg;
    if (admin) {
      el('ppAppsList').innerHTML    = errorMsg;
      el('ppSchoolsList').innerHTML = errorMsg;
    }
  }
}
// Events waiting for approval: every class's for the admin, their own classes' for a committee parent
async function _getPendingEvents(admin) {
  if (admin) return fbDb.collectionGroup('pendingEvents').get();
  const cids = new Set([
    ...getMembers().filter(m => m.role === 'kid').map(m => classIdFor(m.school)),
    ...(familyData?.committeeClasses || []), ..._memberCommitteeClasses(_myMember()),
  ].filter(c => c && c !== '*' && isCommitteeFor(c)));
  const snaps = await Promise.all([...cids].map(cid =>
    fbDb.collection('schoolClasses').doc(cid).collection('pendingEvents').get()
      .catch(e => { console.warn('pendingEvents:', cid, e.code); return { docs: [] }; })));
  return { docs: snaps.flatMap(x => x.docs) };
}
async function _fetchPendingBadge() {
  if (!isCommittee() || !fbDb) return;
  try {
    const admin = isAdmin() && !isKid();
    const fetches = [_getPendingEvents(admin)];
    if (admin) {
      fetches.push(
        fbDb.collection('committeeApplications').where('status','==','pending').get(),
        fbDb.collection('pendingSchools').where('status','==','pending').get(),
      );
    }
    const [evSnap, appsSnap, schoolsSnap] = await Promise.all(fetches);
    const activeDocs = evSnap.docs.filter(d => {
      const data = d.data();
      return !data.date || isEventUpcoming(data.date);
    });
    const evCount = admin
      ? activeDocs.length
      : activeDocs.filter(d => isCommitteeFor(d.ref.parent.parent.id)).length;
    const total = evCount + (appsSnap?.size || 0) + (schoolsSnap?.size || 0);
    _pendingCount = total;
    const badge = el('pendingReqBadge');
    if (badge) { badge.textContent = total || ''; badge.classList.toggle('hidden', !total); }
    _updateCommTabBadge();
    // Update community banner if tab is open
    const banner = el('commPendingBanner');
    if (banner) _renderCommPendingBanner(banner);
  } catch(e) {}
}

function _updateCommTabBadge() {
  const btn = document.querySelector('.tab[data-tab="community"]');
  if (!btn) return;
  let dot = btn.querySelector('.tab-comm-badge');
  if (_pendingCount > 0 && isCommittee() && !isKid()) {
    if (!dot) { dot = document.createElement('span'); dot.className = 'tab-comm-badge'; btn.appendChild(dot); }
    dot.textContent = _pendingCount;
  } else if (dot) {
    dot.remove();
  }
}

function _renderCommPendingBanner(el) {
  if (!isCommittee() || isKid()) { el.innerHTML = ''; return; }
  if (_pendingCount > 0) {
    el.innerHTML = `<div class="comm-pending-banner" onclick="openPendingPanel()">
      <span class="comm-pending-icon">📋</span>
      <span class="comm-pending-text">יש <strong>${_pendingCount}</strong> בקשות ממתינות לאישור</span>
      <span class="comm-pending-arrow">←</span>
    </div>`;
  } else {
    el.innerHTML = `<div style="text-align:end;margin-bottom:4px"><button class="comm-history-link" onclick="openAdminPanel(true,true)">📋 היסטוריית בקשות</button></div>`;
  }
}

const _REQUEST_NOTIF_TYPES = ['school_pending','event_pending','application_pending'];

function renderMessageCenter() {
  const list = el('messageCenterList');
  if (!list) return;
  const notifs = _allNotifs.filter(n =>
    n.type !== 'admin_message' &&
    _shoppingDoneForMe(n) &&
    (n.type !== 'admin_reply'   || n.recipientUid === S.uid) &&
    !_REQUEST_NOTIF_TYPES.includes(n.type)
  );
  el('mcCount').textContent = notifs.length ? `${notifs.length} הודעות` : '';
  el('mcDeleteAllBtn').style.display = notifs.length ? '' : 'none';
  const toolbar = el('mcSelectAllRow');
  if (toolbar) toolbar.style.display = notifs.length ? '' : 'none';
  if (!notifs.length) {
    list.innerHTML = '<div style="text-align:center;color:#a0aec0;font-size:13px;font-weight:700;padding:40px 0">אין הודעות</div>';
    return;
  }
  list.innerHTML = notifs.map(n => {
    const isGood = n.type?.includes('approved') || n.type === 'member_joined';
    const isDenied = n.type?.includes('denied') || n.type?.includes('rejected');
    const icon   = n.type === 'shopping_done' ? '🛒' : n.type === 'member_joined' ? '👋' : n.type === 'admin_reply' ? '↩️' : isGood ? '✅' : isDenied ? '❌' : '🔔';
    const dt     = n.createdAt?.toDate ? n.createdAt.toDate().toLocaleString('he-IL', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) : '';
    const dimmed = n.dismissed ? 'opacity:0.55;' : '';
    return `<div class="mc-item" id="mcItem_${n.id}" style="${dimmed}">
      <input type="checkbox" class="mc-checkbox" id="mcChk_${n.id}" onchange="mcOnCheck()">
      <span class="mc-item-icon">${icon}</span>
      <div class="mc-item-body">
        <div class="mc-item-msg">${esc(n.message)}</div>
        <div class="mc-item-date">${dt}</div>
      </div>
    </div>`;
  }).join('');
}

async function renderMcFeedbacks() {
  const wrap = el('mcFeedbackList');
  if (!wrap) return;
  wrap.innerHTML = '<div style="text-align:center;padding:32px 0"><div class="fh-spinner" style="margin:0 auto"></div></div>';
  try {
    const result = await fbFunctions.httpsCallable('getAdminMessages')();
    const msgs = result.data || [];
    // Update unread dot
    const unreadCount = msgs.filter(m => m.read === false).length;
    const dot = el('mcFeedbackUnreadDot');
    if (dot) dot.style.display = unreadCount ? '' : 'none';
    if (!msgs.length) {
      wrap.innerHTML = '<div style="text-align:center;color:var(--gray-400);font-size:13px;font-weight:700;padding:40px 0">אין פניות עדיין</div>';
      return;
    }
    wrap.innerHTML = msgs.map((m, i) => {
      const ts = m.createdAt ? new Date(m.createdAt) : null;
      const dateStr = ts ? ts.toLocaleDateString('he-IL') + ' ' + ts.toLocaleTimeString('he-IL', { hour:'2-digit', minute:'2-digit' }) : '';
      const unread = m.read === false;
      return `<div id="adminMsg_${m.id}" style="padding:14px 0${i < msgs.length-1 ? ';border-bottom:1px solid var(--gray-100)' : ''}${unread ? ';background:var(--primary-50,#eff6ff);margin:0 -16px;padding-inline:16px' : ''}">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          ${unread ? `<span class="adminmsg-dot" style="width:8px;height:8px;border-radius:50%;background:var(--primary-500);flex-shrink:0;display:inline-block"></span>` : ''}
          <span style="font-size:13px;font-weight:900;color:var(--gray-900);flex:1">${esc(m.topicLabel || m.topic || '—')}</span>
          <span style="font-size:11px;color:var(--gray-400)">${dateStr}</span>
          ${unread ? `<button onclick="markAdminMsgRead('${m.id}',this)" style="font-size:11px;border:none;background:none;color:var(--primary-500);cursor:pointer;font-family:inherit;font-weight:700;padding:0;min-width:70px;text-align:end">סמן כנקרא</button>` : ''}
        </div>
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">${esc(m.senderName || '')}${m.familyName ? ' · ' + esc(m.familyName) : ''}</div>
        <div style="font-size:13px;color:var(--gray-700);white-space:pre-wrap;margin-bottom:8px">${esc(m.text || '')}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          <button onclick="createChoreFromFeedback(${JSON.stringify(m.text||'').replace(/"/g,'&quot;')})" style="font-size:11px;border:none;background:var(--gray-100);color:var(--gray-600);cursor:pointer;font-family:inherit;font-weight:700;padding:4px 10px;border-radius:var(--r-pill)">🧹 צור משימה</button>
          ${m.replied
            ? `<span style="font-size:11px;color:#276749;font-weight:700">✅ נענה · ${esc(m.replyText||'')}</span>`
            : `<button id="adminReplyBtn_${m.id}" onclick="openReplyToFeedback('${m.id}')" style="font-size:11px;border:none;background:var(--primary-50,#eff6ff);color:var(--primary-600);cursor:pointer;font-family:inherit;font-weight:700;padding:4px 10px;border-radius:var(--r-pill)">💬 השב</button>`
          }
        </div>
        <div id="adminReplyForm_${m.id}" style="display:none;margin-top:8px">
          <textarea id="adminReplyText_${m.id}" rows="2" placeholder="כתוב תגובה לפונה..." style="width:100%;box-sizing:border-box;font-family:inherit;font-size:13px;border:1px solid var(--gray-200);border-radius:8px;padding:8px;resize:vertical"></textarea>
          <div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;margin-top:4px">
            <div id="adminReplyErr_${m.id}" style="display:none;font-size:12px;color:var(--error);flex:1"></div>
            <button onclick="sendReplyToFeedback('${m.id}',this)" style="font-size:12px;border:none;background:var(--primary-500);color:white;cursor:pointer;font-family:inherit;font-weight:700;padding:5px 14px;border-radius:var(--r-pill)">שלח</button>
          </div>
        </div>
      </div>`;
    }).join('');
  } catch(e) {
    wrap.innerHTML = `<div style="font-size:12px;color:var(--error);padding:8px 0">שגיאה: ${esc(e.message)}</div>`;
  }
}

function mcOnCheck() {
  const any = !!el('messageCenterList')?.querySelector('.mc-checkbox:checked');
  el('mcDeleteSelectedBtn').style.display = any ? '' : 'none';
  const all = [...(el('messageCenterList')?.querySelectorAll('.mc-checkbox') || [])];
  el('mcSelectAll').checked = all.length > 0 && all.every(c => c.checked);
}
function mcToggleSelectAll(cb) {
  el('messageCenterList')?.querySelectorAll('.mc-checkbox').forEach(c => c.checked = cb.checked);
  el('mcDeleteSelectedBtn').style.display = cb.checked ? '' : 'none';
}
async function deleteSelectedNotifs() {
  const checked = [...(el('messageCenterList')?.querySelectorAll('.mc-checkbox:checked') || [])];
  const ids = checked.map(c => c.id.replace('mcChk_',''));
  await Promise.all(ids.map(id =>
    fbDb.collection('families').doc(S.uid).collection('notifications').doc(id).delete().catch(()=>{})
  ));
  el('mcSelectAll').checked = false;
  el('mcDeleteSelectedBtn').style.display = 'none';
}
async function deleteAllNotifs() {
  const REQUEST_TYPES = ['school_pending','event_pending','application_pending'];
  await Promise.all(_allNotifs
    .filter(n => !REQUEST_TYPES.includes(n.type))
    .map(n => fbDb.collection('families').doc(S.uid).collection('notifications').doc(n.id).delete().catch(()=>{}))
  );
}

async function stopPresence() {
  if (_presenceInterval) { clearInterval(_presenceInterval); _presenceInterval = null; }
  // Close open session
  if (_sessionRef && _sessionStartMs && fbDb) {
    const durationMs = Date.now() - _sessionStartMs;
    _sessionRef.update({
      endTime:    firebase.firestore.FieldValue.serverTimestamp(),
      durationMs,
    }).catch(() => {});
    _sessionRef = null; _sessionStartMs = null;
  }
  if (S.uid && S.user && fbFunctions) {
    return fbFunctions.httpsCallable('updatePresence')({
      familyUid: S.uid, memberName: S.user,
      familyName: familyData?.familyName || '',
      role: isParent() ? 'parent' : 'kid',
      online: false,
    }).catch(e => {
      // Suppress known Firebase Messaging SW registration error (harmless — FCM still works via explicit registration)
      if (e.code?.startsWith('messaging/') || e.message?.includes('service-worker')) return;
      console.warn('[presence] stopPresence failed:', e.message);
    });
  }
  return Promise.resolve();
}

async function initPresence() {
  await stopPresence();
  if (!S.uid || !S.user || !fbDb) return;
  const write = () => {
    if (!fbFunctions) return;
    try {
      fbFunctions.httpsCallable('updatePresence')({
        familyUid:  S.uid,
        memberName: S.user,
        familyName: familyData?.familyName || '',
        role:       isParent() ? 'parent' : 'kid',
        online:     true,
      }).catch(e => console.warn('[presence] write FAILED:', e.message, e.code));
    } catch(e) { console.error('[presence] sync error:', e.message); }
  };
  write();
  _presenceInterval = setInterval(write, 2 * 60 * 1000);
  // Force heartbeat when tab becomes visible again (handles browser throttling)
  const onVisible = () => { if (document.visibilityState === 'visible') write(); };
  document.removeEventListener('visibilitychange', onVisible);
  document.addEventListener('visibilitychange', onVisible);
  // Start session
  _sessionStartMs = Date.now();
  _sessionRef = fbDb.collection('sessions').doc();
  _sessionRef.set({
    familyUid:  S.uid,
    memberName: S.user,
    familyName: familyData?.familyName || '',
    role:       isParent() ? 'parent' : 'kid',
    startTime:  firebase.firestore.FieldValue.serverTimestamp(),
  }).catch(e => { console.warn('[session] write failed:', e.code, e.message); _sessionRef = null; _sessionStartMs = null; });
}

async function authSignOut() {
  stopNotifBanners();
  await stopPresence();
  unsubscribeAllComm(); _commCache = {};
  unsubscribeLists();
  if (fbUnsubscribe) { fbUnsubscribe(); fbUnsubscribe = null; }
  _webtopHomework = []; _webtopUpdatedAt = null;
  _mashovHomework = []; _mashovUpdatedAt = null;
  const firebaseUid = fbAuth?.currentUser?.uid;
  if (firebaseUid) localStorage.removeItem('familyhub_family_uid_' + firebaseUid);
  if (firebaseUid) localStorage.removeItem('familyhub_locked_member_' + firebaseUid);
  if (firebaseUid) localStorage.removeItem('familyhub_map_checked_' + firebaseUid);
  S.user = null; S.uid = null; familyData = null;
  if (fbAuth) fbAuth.signOut();
  el('loginScreen').classList.add('hidden');
  el('app').classList.remove('visible');
  el('authScreen').classList.remove('hidden');
  setAuthMode('welcome');
  setAuthLoading(false);
}

function shareInvite() {
  const code = familyData?.familyCode;
  if (!code) return;
  const url  = _publicAppUrl() + '?join=' + code;
  const text = `הצטרפ/י למשפחת ${familyData?.familyName || ''} ב-FamilyHub!\nקוד הצטרפות: ${code}\n${url}`;
  if (navigator.share) {
    navigator.share({ title: 'FamilyHub', text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      const btn = el('shareBtn');
      if (btn) { btn.textContent = '✓ הועתק!'; setTimeout(() => { if(el('shareBtn')) el('shareBtn').textContent = 'שתף'; }, 2200); }
    }).catch(() => prompt('העתק את הקוד:', text));
  }
}

function shareKidCode(name, code) {
  const url  = _publicAppUrl() + '?join=' + code;
  const text = `הצטרפ/י כ-${name} למשפחת ${familyData?.familyName || ''} ב-FamilyHub!\nקוד אישי: ${code}\n${url}`;
  if (navigator.share) {
    navigator.share({ title: 'FamilyHub', text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      _alert('✓ הועתק!');
    }).catch(() => prompt('העתק את הקוד:', text));
  }
}

async function generateSpouseCode(memberName) {
  const btn = document.querySelector(`[data-spouse-gen="${CSS.escape(memberName)}"]`);
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  try {
    const code = await createMemberCode(S.uid, memberName);
    const members = getMembers().map(m => m.name === memberName ? { ...m, joinCode: code } : m);
    if (familyData) familyData.members = members;
    await fbDb.collection('families').doc(S.uid).update({ members });
    renderMgmtMembers();
  } catch(e) {
    if (btn) { btn.disabled = false; btn.textContent = 'צור קוד'; }
    _alert('שגיאה ביצירת קוד: ' + e.message);
  }
}

// Replace a member's personal join code (kids and parents). The old code's joinCodes doc is
// deleted: joining needs it (firestore.rules only map an invite account to a family whose
// code doc exists, and doJoin checks it), so the old code can no longer be used to join.
// Devices that already joined with it stay signed in.
async function regenMemberCode(memberName) {
  const old = getMembers().find(m => m.name === memberName)?.joinCode || null;
  const ok = await _confirm(
    `ליצור קוד כניסה חדש ל-${esc(memberName)}?<br><br>` +
    `<span style="font-size:13px;color:var(--gray-500)">הקוד הנוכחי${old ? ` (${esc(old)})` : ''} יפסיק לעבוד להצטרפות. ` +
    `מכשירים שכבר מחוברים איתו יישארו מחוברים.</span>`,
    { okLabel: 'צור קוד חדש' });
  if (!ok) return;
  const btn = document.querySelector(`[data-code-regen="${CSS.escape(memberName)}"]`);
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  try {
    const code = await createMemberCode(S.uid, memberName);
    const members = getMembers().map(m => m.name === memberName ? { ...m, joinCode: code } : m);
    if (familyData) familyData.members = members;
    await fbDb.collection('families').doc(S.uid).update({ members });
    if (old && old !== code) {
      await fbDb.collection('joinCodes').doc(old).delete()
        .catch(e => console.warn('[codes] old code not revoked:', e.message));
    }
    renderMgmtMembers();
    _showSnackbar(`קוד חדש ל-${memberName}: ${code}`);
  } catch(e) {
    if (btn) { btn.disabled = false; btn.textContent = '🔄'; }
    _alert('שגיאה: ' + e.message);
  }
}
const regenSpouseCode = regenMemberCode; // older name

// Sign out every device connected as this member (server: disconnectMemberDevices). Their
// codes are revoked and a new one is issued, so the parent decides when to let them back in.
async function disconnectMemberDevices(memberName) {
  const ok = await _confirm(
    `לנתק את כל המכשירים של ${esc(memberName)}?<br><br>` +
    `<span style="font-size:13px;color:var(--gray-500)">כל טלפון שמחובר בתור ${esc(memberName)} יאבד גישה מיד. ` +
    `הקודים הקיימים יבוטלו וייווצר קוד חדש — שלחו אותו כשתרצו לחבר מחדש.</span>`,
    { danger: true, okLabel: 'נתק' });
  if (!ok) return;
  const btn = document.querySelector(`[data-disconnect="${CSS.escape(memberName)}"]`);
  if (btn) { btn.disabled = true; btn.textContent = '⏳ מנתק...'; }
  try {
    const { data } = await fbFunctions.httpsCallable('disconnectMemberDevices')({ memberName });
    if (familyData) familyData.members = getMembers().map(m => m.name === memberName ? { ...m, joinCode: data.code } : m);
    renderMgmtMembers();
    const n = data.disconnected || 0;
    await _alert(
      (n ? `נותקו ${n === 1 ? 'מכשיר אחד' : n + ' מכשירים'} של ${esc(memberName)}.` : `לא נמצאו מכשירים מחוברים של ${esc(memberName)}.`) +
      `<br><br>הקוד החדש: <b dir="ltr">${esc(data.code)}</b><br><span style="font-size:13px;color:var(--gray-500)">הקודים הקודמים כבר לא עובדים.</span>`);
  } catch (e) {
    console.error('disconnectMemberDevices:', e);
    if (btn) { btn.disabled = false; btn.textContent = `📵 ניתוק כל המכשירים של ${memberName}`; }
    _alert('הניתוק נכשל: ' + esc(e.message || e.code || ''));
  }
}

function shareSpouseCode(name, code) {
  const url  = _publicAppUrl() + '?join=' + code;
  const text = `הצטרפ/י כ-${name} למשפחת ${familyData?.familyName || ''} ב-FamilyHub!\nקוד כניסה אישי: ${code}\n${url}`;
  if (navigator.share) {
    navigator.share({ title: 'FamilyHub', text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      _alert('✓ הועתק!');
    }).catch(() => prompt('העתק את הקוד:', text));
  }
}

// ════════════════════════════════════════
//  FIRESTORE PERSISTENCE
// ════════════════════════════════════════
async function save() {
  if (!S.uid || !fbDb) return;
  try {
    await fbDb.collection('families').doc(S.uid).update({
      chores: S.chores, grocery: S.grocery, homework: S.homework,
      events: S.events, stars: S.stars,
      groceryPool: S.groceryPool, shoppingList: S.shoppingList, inCart: S.inCart,
    });
  } catch(e) { console.error('Save error:', e); }
}

// ════════════════════════════════════════
//  PUSH NOTIFICATIONS (FCM)
// ════════════════════════════════════════
function vapidKeyToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64  = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw     = atob(base64);
  return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
}

// Saves this device's FCM token under the family (fcmTokens), so the server's
// notifications reach it. Shared by the website (web push) and the Android app.
async function _saveFcmToken(token, platform) {
  const tokenKey = token.slice(0, 20);
  const prevFamily = localStorage.getItem('familyhub_fcm_family_' + tokenKey);
  if (prevFamily && prevFamily !== S.uid) {
    // Token was registered under a different family — remove the stale entry so
    // pushes to that family don't land on this device anymore.
    fbDb.collection('families').doc(prevFamily)
      .collection('fcmTokens').doc(tokenKey)
      .delete().catch(() => {});
  }
  localStorage.setItem('familyhub_fcm_family_' + tokenKey, S.uid);
  await fbDb.collection('families').doc(S.uid)
    .collection('fcmTokens').doc(tokenKey)
    .set({ token, platform, memberName: S.user || '', isOwner: fbAuth.currentUser?.uid === S.uid, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
  console.log('[FCM] registered on', platform);
}

// Android app: native push via @capacitor-firebase/messaging (web push doesn't run
// inside apps). Same fcmTokens records as the website, platform 'android', so every
// notification the server already sends reaches the phone too.
let _nativeFcmListening = false;
let _nativeFcmToken = null; // this phone's FCM token once registered
const _fmPlugin = () => window.Capacitor.Plugins?.FirebaseMessaging || window.Capacitor.registerPlugin('FirebaseMessaging');
async function initNativeFCM() {
  const FM = _fmPlugin();
  try {
    let perm = await FM.checkPermissions();
    if (perm.receive !== 'granted') perm = await FM.requestPermissions(); // Android 13+ asks once
    if (perm.receive !== 'granted') { console.log('[FCM] permission not granted'); return; }
    // The "FamilyHub" category in the phone's notification settings.
    await FM.createChannel({ id: 'familyhub', name: 'FamilyHub', description: 'התראות FamilyHub', importance: 4, visibility: 1 }).catch(() => {});
    const { token } = await FM.getToken();
    if (token) { await _saveFcmToken(token, 'android'); _nativeFcmToken = token; }
    if (!_nativeFcmListening) {
      _nativeFcmListening = true;
      // In the foreground Android doesn't show the notification itself — show the
      // same in-app toast the website shows.
      FM.addListener('notificationReceived', ({ notification }) =>
        showNotifToast(notification?.title || 'FamilyHub', notification?.body || ''));
      FM.addListener('tokenReceived', ({ token: t }) => { if (t && S.uid) { _nativeFcmToken = t; _saveFcmToken(t, 'android').catch(() => {}); } });
    }
  } catch (e) { console.warn('[FCM] native:', e.message); }
}

// Settings card (Android app only): is this phone allowed / registered for
// notifications, plus "send me a test notification" — a real push to this phone only.
async function renderPushTestCard() {
  const card = el('mgmtPushTestCard');
  if (!card) return;
  const show = _isNativeApp() && featureOn('pushTestCard');
  card.style.display = show ? '' : 'none';
  if (!show) return;
  let perm = '';
  try { perm = (await _fmPlugin().checkPermissions()).receive; } catch (e) {}
  const permTxt = perm === 'granted' ? '✅ התראות מותרות במכשיר'
    : perm === 'denied' ? '❌ התראות חסומות — אפשרו בהגדרות הטלפון ← אפליקציות ← FamilyHub ← התראות'
    : '⚪ התראות עוד לא אושרו — הלחיצה תבקש אישור';
  let regTxt = '⚪ המכשיר עוד לא רשום לקבלת התראות';
  if (_nativeFcmToken && S.uid) {
    try {
      const d = await fbDb.collection('families').doc(S.uid).collection('fcmTokens').doc(_nativeFcmToken.slice(0, 20)).get();
      regTxt = d.exists ? '✅ המכשיר רשום לקבלת התראות' : '⚠️ המכשיר לא נמצא ברישום — הלחיצה תרשום אותו';
    } catch (e) {}
  }
  el('pushTestStatus').innerHTML = `${permTxt}<br>${regTxt}`;
}

async function sendTestPush() {
  if (!_isNativeApp()) return;
  const btn = el('pushTestBtn');
  btn.disabled = true;
  try {
    await initNativeFCM(); // asks permission / registers this phone if needed
    await renderPushTestCard();
    if (!_nativeFcmToken) { showToast('לא ניתן לרשום את המכשיר — בדקו שהתראות מותרות', 'error'); return; }
    btn.textContent = '⏳ נשלח בעוד 5 שניות — עברו למסך הבית';
    const res = (await fbFunctions.httpsCallable('sendTestNotification')({ familyUid: S.uid, token: _nativeFcmToken, delaySec: 5 })).data || {};
    if (res.ok) showToast('✓ ההתראה נשלחה — בדקו את שורת ההתראות', 'success');
    else if (res.reason === 'not_registered') showToast('המכשיר לא רשום — נסו שוב', 'error');
    else showToast(`השליחה נכשלה: ${res.code || 'שגיאה'}`, 'error', 8000);
  } catch (e) {
    showToast('שגיאה: ' + (e.message || e), 'error', 8000);
  } finally {
    btn.disabled = false;
    btn.textContent = '🔔 שלח לי התראת בדיקה';
    renderPushTestCard();
  }
}

async function initFCM() {
  if (!FB_CONFIGURED || !fbDb || !S.uid) { console.log('[FCM] skipped: not configured'); return; }
  if (_isNativeApp()) return initNativeFCM();
  if (!('serviceWorker' in navigator) || !('Notification' in window) || !('PushManager' in window)) return;
  if (typeof firebase.messaging.isSupported === 'function' && !firebase.messaging.isSupported()) {
    console.log('[FCM] not supported in this browser'); return;
  }
  const ua       = navigator.userAgent;
  const platform = ua.includes('Firefox') ? 'firefox' : ua.includes('Edg') ? 'edge' : 'chrome';
  try {
    const swReg = await navigator.serviceWorker.register('./firebase-messaging-sw.js');
    // Wait for SW to be fully active — required in Firefox and prevents Firebase
    // from trying to register a default SW at the root (which would 404 in subdirectory deploys)
    await navigator.serviceWorker.ready;

    // Firefox: explicitly manage the push subscription to avoid stale-subscription errors
    if (platform === 'firefox') {
      try {
        const existing = await swReg.pushManager.getSubscription();
        if (existing) {
          // Verify the existing subscription's applicationServerKey matches our VAPID key
          const existingKey = existing.options?.applicationServerKey;
          const newKey = vapidKeyToUint8Array(VAPID_KEY);
          const keyMatches = existingKey && new Uint8Array(existingKey).join() === newKey.join();
          if (!keyMatches) {
            console.log('[FCM] Firefox: stale subscription detected, unsubscribing');
            await existing.unsubscribe();
          }
        }
        // Pre-create the subscription explicitly so Firebase can use it
        const sub = await swReg.pushManager.getSubscription() ||
          await swReg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: vapidKeyToUint8Array(VAPID_KEY) });
        console.log('[FCM] Firefox push subscription ready:', sub.endpoint.slice(0, 40) + '…');
      } catch(e) {
        console.info('[FCM] Firefox push unavailable (network may be blocking Mozilla push service):', e.message);
        return;
      }
    }

    fbMessaging = firebase.messaging();
    // Prevent Firebase from trying to register a default SW at the root domain
    // (which 404s when app is deployed in a subdirectory). Use our explicit registration.
    if (typeof fbMessaging.useServiceWorker === 'function') fbMessaging.useServiceWorker(swReg);
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') { console.log('[FCM] permission not granted'); return; }
    const token = await fbMessaging.getToken({ vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (token) await _saveFcmToken(token, platform);
    fbMessaging.onMessage(payload => {
      showNotifToast(
        payload.notification?.title || 'FamilyHub',
        payload.notification?.body  || ''
      );
    });
  } catch(e) { console.warn('FCM:', e.message); }
}

function showNotifToast(title, body) {
  const t = document.createElement('div');
  t.className = 'notif-toast';
  t.innerHTML = `<div class="notif-toast-title">${esc(title)}</div><div class="notif-toast-body">${esc(body)}</div>`;
  document.body.appendChild(t);
  requestAnimationFrame(() => { requestAnimationFrame(() => t.classList.add('show')); });
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 400);
  }, 4500);
}

function subscribeToFamily(uid) {
  if (!_evtCfgLoaded) { _evtCfgLoaded = true; loadEventTypesCfg(); }
  if (fbUnsubscribe) { fbUnsubscribe(); fbUnsubscribe = null; }
  subscribeLists(uid);
  fbUnsubscribe = fbDb.collection('families').doc(uid).onSnapshot(snap => {
    if (!snap.exists) {
      // Family doc missing — mapping is stale, sign out and return to auth
      console.warn('subscribeToFamily: doc not found for', uid);
      el('loadingScreen').classList.add('hidden');
      authSignOut();
      return;
    }
    const d = snap.data();
    familyData = d;
    S.chores   = d.chores   || [];
    S.grocery      = d.grocery      || [];
    S.homework     = d.homework     || [];
    S.events       = d.events       || [];
    _webtopHomework = d.webtopHomework || [];
    _webtopAppAutoSync();
    _webtopUpdatedAt = d.webtopUpdatedAt?.toDate?.() || null;
    _mashovHomework = d.mashovHomework || [];
    _mashovUpdatedAt = d.mashovUpdatedAt?.toDate?.() || null;
    // Once per family: bump sharedHwVersion so the server shares homework synced before
    // class sharing existed (onFamilySyncedHomework shares everything on a version change)
    // (2: also records classes the family is connected for — see the homework connect wizard)
    if ((d.sharedHwVersion || 0) < 2 && (d.webtopLinkedAt || d.webtopStudents || d.mashovStudents
        || (d.webtopHomework || []).length || (d.mashovHomework || []).length)) {
      fbDb.collection('families').doc(uid).update({ sharedHwVersion: 2 }).catch(() => {});
    }
    _mashovAppAutoSync();
    S.stars        = d.stars        || {};
    S.groceryPool      = d.groceryPool      || [];
    S.shoppingList     = d.shoppingList     || [];
    S.inCart           = d.inCart           || [];
    S.shoppingHistory  = d.shoppingHistory  || [];
    pruneShoppingHistory();
    migrateGroceryIfNeeded();
    _applyWebtopAutoMatch();
    _applyMashovAutoMatch();
    if (el('mgmtWebtopCard')?.offsetParent) renderMgmtWebtop();
    if (el('mgmtMashovCard')?.offsetParent) renderMgmtMashov();
    afterLoad();
  }, err => {
    console.error('Firestore error:', err);
    el('loadingScreen').classList.add('hidden');
    el('authScreen').classList.remove('hidden');
  });
}

function _gradeToNum(g) {
  if (!g) return null;
  const map = {א:1,ב:2,ג:3,ד:4,ה:5,ו:6,ז:7,ח:8,ט:9,י:10,יא:11,יב:12};
  const s = String(g).trim().replace(/['"\u05f3\u05f4]/g,'');
  if (map[s] !== undefined) return map[s];
  const n = parseInt(s, 10);
  return isNaN(n) ? null : n;
}

// Apply grade→classCode auto-match in memory without side effects.
// Called on every Firestore snapshot so webtopClassCode is always set before the first render.
// The async setWebtopKidClass call persists the mapping to Firestore (fire-and-forget).
function _applyWebtopAutoMatch() {
  const webtopStudents = familyData?.webtopStudents;
  if (!webtopStudents) return;
  const kids = getKids();
  const members = getMembers();
  Object.values(webtopStudents).forEach(({ classCode, studentName }) => {
    if (!classCode) return;
    const alreadyMapped = kids.some(k => members.find(m => m.name === k)?.webtopClassCode === classCode);
    if (alreadyMapped) return;
    let matches = kids.filter(k => _gradeToNum(members.find(m => m.name === k)?.school?.grade) === Number(classCode));
    if (matches.length > 1 && studentName) {
      const sn = studentName.toLowerCase();
      const named = matches.filter(k => sn.includes(k.toLowerCase()));
      if (named.length === 1) matches = named;
    }
    if (matches.length === 1) {
      const m = members.find(m => m.name === matches[0]);
      if (m) m.webtopClassCode = classCode; // in-memory so renderHomework sees it immediately
      setTimeout(() => setWebtopKidClass(classCode, matches[0]), 0); // persist async after render
    }
  });
}

// ─── Webtop inside the Android app ────────────────────────────────────────────
// Webtop blocks cloud servers and its CORS rules stop this page from calling it,
// but it accepts requests from the phone itself. In the Android app, the
// WebtopConnect native plugin opens Webtop's real site for the parent to log in
// (capturing each kid's homework params from the site's own requests), then
// fetches homework from the phone; results go to webtopIngest, like the desktop
// extension. None of this runs on the website (_isNativeApp() is false there).
const WT_HW_URL  = 'https://webtopserver.smartschool.co.il/server/api/PupilCard/GetPupilLessonsAndHomework';
const WT_FN_BASE = 'https://us-central1-familyhub-7fdd5.cloudfunctions.net';
// Automatic sync intervals are an admin setting (Settings → admin → sync frequency), one
// for Webtop and one for Mashov, stored on appConfig/featureFlags next to the feature
// switches; the webtopSync function reads the Webtop one too. Never more than every 20 min.
const SYNC_INTERVAL_DEFAULTS = { webtop: 6, mashov: 3 };
const SYNC_INTERVAL_OPTIONS = [{h:0.334,label:'כל 20 דקות'},{h:1,label:'כל שעה'},{h:3,label:'כל 3 שעות'},{h:6,label:'כל 6 שעות'},{h:12,label:'כל 12 שעות'},{h:24,label:'פעם ביום'}];
const _syncIntervalHours = sys => Number(_featureFlags?.[sys + 'SyncIntervalHours']) || SYNC_INTERVAL_DEFAULTS[sys];
const _syncIntervalMs = sys => Math.max(20 * 60 * 1000, _syncIntervalHours(sys) * 3600 * 1000 - 60 * 1000);
const _wtAutoSyncMs = () => _syncIntervalMs('webtop');
const _wtPlugin = () => window.Capacitor.Plugins?.WebtopConnect || window.Capacitor.registerPlugin('WebtopConnect');
const _wtKey  = (k) => `fh_webtop_app_${k}_${S.uid}`;
const _wtLoad = (k, d) => { try { const v = JSON.parse(localStorage.getItem(_wtKey(k))); return v ?? d; } catch { return d; } };
const _wtSave = (k, v) => { try { localStorage.setItem(_wtKey(k), JSON.stringify(v)); } catch {} };
const _wtStudentKey = (p) => `${p.studentName || ''}|${p.classCode}`;
let _wtSyncing = false;

// Webtop's day → hour → schedule structure → homework items (same shape as the
// extension and the server produce).
function _webtopFlatten(json, classCode) {
  const out = [];
  for (const day of Object.values(json?.data || {})) {
    for (const hour of Object.values(day?.hoursData || {})) {
      if (!Array.isArray(hour?.scheduale)) continue;
      for (const s of hour.scheduale) {
        if (s?.homeWork) out.push({ subject: s.subject_name || '', text: s.homeWork, context: s.descClass || '', date: (day.date || '').slice(0, 10), classCode });
      }
    }
  }
  return out;
}

// ── Finding the kids by ourselves (no need to open each kid's homework page) ──
// After login, PupilCard/GetSettingsList returns the parent's children (each with the
// session's encrypted id and class code), the current study year and the year's terms.
// From those we build exactly the body Webtop's own site sends to
// GetPupilLessonsAndHomework (learned from a diagnostic recording of the site, Nov 2026):
// studentName is "<last> <first>", studyYearName the Hebrew year (2027 → תשפ״ז),
// period = the current term, moduleID 11, viewType 0.
const WT_API = 'https://webtopserver.smartschool.co.il/server/api/';
function _hebrewYearName(gregorianStudyYear) {
  let n = (Number(gregorianStudyYear) + 3760) % 1000;
  if (!Number.isFinite(n) || n <= 0) return '';
  const ones = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  let r = '';
  while (n >= 400) { r += 'ת'; n -= 400; }
  for (const [v, l] of [[300, 'ש'], [200, 'ר'], [100, 'ק']]) if (n >= v) { r += l; n -= v; }
  if (n === 15) r += 'טו'; else if (n === 16) r += 'טז'; else r += tens[Math.floor(n / 10)] + ones[n % 10];
  return r.length > 1 ? r.slice(0, -1) + '״' + r.slice(-1) : r + '׳';
}
// Returns homework params for every child of the logged-in parent, or [] if Webtop doesn't
// list children (a student's own login) or the call fails — then the captured params are used.
async function _wtDiscoverStudents() {
  try {
    const r = await _wtPlugin().post({ url: WT_API + 'PupilCard/GetSettingsList', body: '{}' });
    if (r.status !== 200) return [];
    const d = JSON.parse(r.text)?.data || {};
    const kids = (d.children || []).filter(c => c?.id && c.classCode != null);
    if (!kids.length) return [];
    const terms = d.divisionsList || [];
    const term = terms.find(t => t.isCurrent === 1 || t.isCurrent === true) || terms[0] || {};
    const year = d.currentStudyYear;
    return kids.map(c => ({
      weekIndex: 0, viewType: 0,
      studyYear: year, studyYearName: _hebrewYearName(year),
      studentID: c.id, studentName: [c.lastName, c.firstName].filter(Boolean).join(' '),
      classCode: c.classCode,
      periodID: term.division_id, periodName: term.division_name,
      moduleID: 11,
    }));
  } catch (e) { console.warn('[webtop] discover failed:', e); return []; }
}

// The school's Ministry code and each kid's grade / class number, for filling in the kid's
// school details (see _renderHwSchoolSuggest). Webtop lists them on its dashboard.
async function _wtDiscoverSchool() {
  try {
    const r = await _wtPlugin().post({ url: WT_API + 'dashboard/InitDashboard', body: '{}' });
    if (r.status !== 200) return;
    const d = JSON.parse(r.text)?.data || {};
    const semel = (d.shortcuts || []).map(x => x?.institutionCode).find(Boolean);
    const classes = {};
    (d.childrens || d.children || []).forEach(c => { if (c?.classCode != null) classes[c.classCode] = { classNum: c.classNum ?? '' }; });
    _wtSave('school', { semel: semel ? String(semel) : '', classes });
  } catch (e) { console.warn('[webtop] school info failed:', e); }
}

// ── Connecting / syncing a school system: a loader instead of buttons ──
// Back from the Webtop / Mashov login screen, finding the kids, linking and the first sync take a
// few seconds. Meanwhile a loader covers the screen with what's happening, and the card's buttons
// make way for the same loader. The quiet automatic sync shows neither.
const _schoolBusy = { webtop: '', mashov: '' };
function _setSchoolBusy(sys, text) {
  _schoolBusy[sys] = text || '';
  const ov = el('schoolSyncLoader');
  const busy = Object.entries(_schoolBusy).find(([, v]) => v);
  if (ov) {
    ov.classList.toggle('hidden', !busy);
    if (busy) {
      el('schoolSyncLoaderTitle').textContent = busy[0] === 'mashov' ? '📘 משו״ב' : '📡 Webtop';
      el('schoolSyncLoaderText').textContent = busy[1];
    }
  }
  if (sys === 'mashov') renderMashovAppBlock(); else renderWebtopAppBlock();
}
// The card: buttons, or the loader while busy
function _schoolCardBusy(prefix, text) {
  const ld = el(prefix + 'Loader'), row = el(prefix + 'Buttons');
  if (ld) { ld.style.display = text ? '' : 'none'; const tx = ld.querySelector('.school-loader-txt'); if (tx) tx.textContent = text || ''; }
  if (row) row.style.display = text ? 'none' : '';
  if (text) { const dc = el(prefix + 'Disconnect'); if (dc) dc.style.display = 'none'; }
}

async function webtopAppConnect() {
  if (!_isNativeApp()) return;
  let students = [];
  try {
    const res = await _wtPlugin().open();
    _setSchoolBusy('webtop', 'מאתרים את הילדים…');
    // Prefer finding the kids ourselves; fall back to params captured from opened pages
    const found = await _wtDiscoverStudents();
    students = found.length ? found : (res?.students || []);
    await _wtDiscoverSchool();
  } catch (e) {
    _setSchoolBusy('webtop', '');
    showToast('שגיאה בפתיחת Webtop', 'error');
    return;
  }
  if (!students.length) {
    _setSchoolBusy('webtop', '');
    showToast('לא נמצאו ילדים — התחברו שוב ל-Webtop (ואם זה חשבון של תלמיד/ה, פתחו את דף שיעורי הבית)', 'error');
    return;
  }
  try {
  // Params carry a session-bound studentID, so a new login replaces the old set.
  const map = {};
  for (const p of students) map[_wtStudentKey(p)] = p;
  _wtSave('students', map);
  _wtSave('expired', false);
  // webtopIngest only accepts families that went through webtopLink.
  _setSchoolBusy('webtop', `נמצאו ${students.length} ילדים — מחברים את המשפחה…`);
  await fetch(`${WT_FN_BASE}/webtopLink`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ familyId: S.uid }) }).catch(() => {});
  await webtopAppSync({ manual: true });
  } finally { _setSchoolBusy('webtop', ''); }
}

async function webtopAppSync({ manual = false } = {}) {
  if (!_isNativeApp() || _wtSyncing || !S.uid) return;
  const students = Object.values(_wtLoad('students', {}));
  if (!students.length) { if (manual) showToast('יש להתחבר ל-Webtop קודם', 'error'); return; }
  _wtSyncing = true;
  if (manual) _setSchoolBusy('webtop', 'מסנכרנים שיעורי בית…');
  renderWebtopAppBlock();
  const full = _wtLoad('fullSync', {});
  let items = 0, kidsOk = 0, authFail = 0, otherFail = 0;
  try {
    for (const p of students) {
      const key = _wtStudentKey(p);
      const classCode = String(p.classCode ?? p.studentID ?? '');
      const weeks = full[key] ? [0] : [0, -1, -2, -3]; // first sync: ~1 month back
      let hw = [], weeksOk = 0;
      for (const w of weeks) {
        try {
          const r = await _wtPlugin().post({ url: WT_HW_URL, body: JSON.stringify({ ...p, weekIndex: w }) });
          if (r.status === 200) { hw = hw.concat(_webtopFlatten(JSON.parse(r.text), classCode)); weeksOk++; }
          else if ([401, 403, 500].includes(r.status)) authFail++; // Webtop answers 500 to an expired session
          else otherFail++;
        } catch (e) { otherFail++; }
      }
      if (!weeksOk) continue;
      const res = await fetch(`${WT_FN_BASE}/webtopIngest`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ familyId: S.uid, syncParams: p, homework: hw }),
      }).catch(() => null);
      if (!res || !res.ok) { otherFail++; continue; }
      const j = await res.json().catch(() => ({}));
      items += j.homeworkCount || 0;
      kidsOk++;
      if (weeksOk === weeks.length) full[key] = true;
    }
    _wtSave('fullSync', full);
    if (kidsOk) {
      _wtSave('lastSync', Date.now());
      _wtSave('expired', false);
      if (manual) showToast(`✓ סונכרנו ${items} שיעורי בית`, 'success');
    } else if (authFail && !otherFail) {
      _wtSave('expired', true);
      if (manual) showToast('ההתחברות ל-Webtop פגה — התחברו מחדש', 'error');
    } else if (manual) {
      showToast('הסנכרון נכשל — בדקו חיבור ונסו שוב', 'error');
    }
  } finally {
    _wtSyncing = false;
    if (manual) _setSchoolBusy('webtop', '');
    renderMgmtWebtop();
  }
}

async function webtopAppDisconnect() {
  if (!_isNativeApp()) return;
  if (!(await _confirm('לנתק את Webtop במכשיר הזה? שיעורי הבית שכבר סונכרנו יישארו.'))) return;
  try { await _wtPlugin().disconnect(); } catch (e) {}
  ['students', 'fullSync', 'lastSync', 'expired'].forEach(k => { try { localStorage.removeItem(_wtKey(k)); } catch {} });
  renderWebtopAppBlock();
}

// In the app the Webtop card shows the in-app connection instead of the
// extension instructions. On the website it stays exactly as it was.
// The diagnostic recording (assets/fh/webtop-trace.js) served its purpose — finding how Webtop
// lists a parent's kids — and is no longer kept or shown; clear a copy saved by older versions.
function _wtRenderDiag() { try { localStorage.removeItem(_wtKey('trace')); } catch (_) {} }
function renderWebtopAppBlock() {
  const box = el('mgmtWebtopApp');
  if (!box) return;
  const native = _isNativeApp();
  box.style.display = native ? '' : 'none';
  _wtRenderDiag();
  const ext = el('mgmtWebtopExtension');
  if (ext) ext.style.display = native ? 'none' : '';
  if (!native) return;
  const students = Object.values(_wtLoad('students', {}));
  const last = _wtLoad('lastSync', 0);
  const expired = _wtLoad('expired', false);
  const st = el('mgmtWebtopAppStatus');
  if (_wtSyncing) {
    st.textContent = '⏳ מסנכרן…'; st.style.color = '#6366f1';
  } else if (!students.length) {
    st.textContent = 'לא מחובר במכשיר הזה'; st.style.color = '#9ca3af';
  } else if (expired) {
    st.textContent = '⚠️ ההתחברות פגה — התחברו מחדש'; st.style.color = '#d97706';
  } else {
    const names = students.map(p => p.studentName || `כיתה ${p.classCode}`).join(', ');
    const when = last ? new Date(last).toLocaleString(t('locale'), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'טרם';
    st.textContent = `✅ ${names} · סונכרן: ${when}`; st.style.color = '#16a34a';
  }
  el('mgmtWebtopAppConnect').textContent = students.length ? '🔑 התחברות מחדש ל-Webtop' : '🔗 התחברות ל-Webtop';
  el('mgmtWebtopAppSync').style.display = students.length ? '' : 'none';
  el('mgmtWebtopAppSync').disabled = _wtSyncing;
  el('mgmtWebtopAppDisconnect').style.display = students.length ? '' : 'none';
  _schoolCardBusy('mgmtWebtopApp', _schoolBusy.webtop);
}

// Sync quietly when the app opens or comes back to the foreground (at most every 2h).
function _webtopAppAutoSync() {
  if (!_isNativeApp() || !S.uid || !featureOn('webtopConnection')) return;
  if (_wtLoad('expired', false) || !Object.keys(_wtLoad('students', {})).length) return;
  if (Date.now() - _wtLoad('lastSync', 0) >= _wtAutoSyncMs()) webtopAppSync();
}
// When the app opens / returns to the foreground, and every minute while it's open.
// (A closed app doesn't sync — Android would need background work for that.)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') _webtopAppAutoSync(); });
if (_isNativeApp()) setInterval(() => { if (document.visibilityState === 'visible') _webtopAppAutoSync(); }, 60 * 1000);

function renderMgmtWebtop() {
  renderWebtopAppBlock();
  const el2 = el('mgmtWebtopStatus');
  if (!el2) return;
  const students = [...new Set(_webtopHomework.map(h => h.studentName).filter(Boolean))];
  const syncErr = familyData?.webtopSyncError;
  const syncErrAt = familyData?.webtopSyncErrorAt?.toDate?.();
  const errTime = syncErrAt ? syncErrAt.toLocaleString(t('locale'), {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) : '';
  if (syncErr) {
    const msg = syncErr === 'session_expired'
      ? `⚠️ הסשן פג (${errTime}) — פתח Webtop לחידוש`
      : `⚠️ שגיאת סנכרון (${errTime}) — בדוק חיבור`;
    el2.innerHTML = `${msg}${_webtopHomework.length ? `<br><span style="color:#16a34a;font-size:12px">📦 ${_webtopHomework.length} שיעורים שמורים ומוצגים</span>` : ''}`;
    el2.style.color = '#d97706';
  } else if (students.length > 0) {
    el2.textContent = `✅ מחובר — ${students.join(', ')}, ${_webtopHomework.length} שיעורי בית`;
    el2.style.color = '#16a34a';
  } else {
    el2.textContent = 'לא מחובר עדיין';
    el2.style.color = '#9ca3af';
  }
  // Class → kid mapping
  const webtopStudents = familyData?.webtopStudents || {};
  const classEntries = Object.entries(webtopStudents);
  const kids = getKids();
  const members = getMembers();

  // Auto-match: grade number match, with studentName as tiebreaker for siblings in same grade
  classEntries.forEach(([, {classCode, studentName}]) => {
    const cc = classCode;
    if (!cc) return;
    const alreadyMapped = kids.some(k => members.find(m=>m.name===k)?.webtopClassCode === cc);
    if (alreadyMapped) return;
    let matches = kids.filter(k => {
      const m = members.find(m=>m.name===k);
      return _gradeToNum(m?.school?.grade) === Number(cc);
    });
    if (matches.length > 1 && studentName) {
      const sn = studentName.toLowerCase();
      const named = matches.filter(k => sn.includes(k.toLowerCase()));
      if (named.length === 1) matches = named;
    }
    if (matches.length === 1) {
      const kid = matches[0];
      // Optimistic local update so the render below sees the mapping immediately
      const m = members.find(m => m.name === kid);
      if (m) m.webtopClassCode = cc;
      setWebtopKidClass(cc, kid);
    }
  });

  const mappingEl = el('mgmtWebtopMapping');
  if (mappingEl) {
    if (!classEntries.length) { mappingEl.style.display='none'; }
    else {
      mappingEl.style.display='';
      mappingEl.innerHTML = classEntries.map(([safeKey, {studentName, classCode}]) => {
        const cc = classCode || safeKey;
        const assignedKid = kids.find(k => members.find(m=>m.name===k)?.webtopClassCode === cc) || '';
        const autoTag = assignedKid ? '' : '<span style="font-size:10px;color:#9ca3af"> (לא זוהה)</span>';
        return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
          <span style="font-size:12px;color:#4a5568;flex:1">${esc(studentName||cc)}${autoTag}</span>
          <select onchange="setWebtopKidClass('${esc(cc)}',this.value)" style="font-size:12px;border:1.5px solid #e2e8f0;border-radius:8px;padding:3px 6px;background:#fff">
            <option value="">— לא משויך —</option>
            ${kids.map(k=>`<option value="${esc(k)}" ${assignedKid===k?'selected':''}>${esc(k)}</option>`).join('')}
          </select>
        </div>`;
      }).join('');
    }
  }

}

// ─── Synced homework: Webtop + Mashov ─────────────────────────────────────────
// Each kid's school uses one system. A kid is on Mashov when mapped to a Mashov child
// (member.mashovChildId); otherwise Webtop's class mapping (member.webtopClassCode)
// applies. Both feeds share the Webtop item shape; Mashov items carry
// classCode 'mashov_<childGuid>', so the rendering and done-state code
// (webtopHomeworkDone, keyed classCode|date|subject) serve both.
const _MASHOV_PREFIX = 'mashov_';
const _isMashovItem = (h) => h?.source ? h.source === 'mashov' : String(h?.classCode || '').startsWith(_MASHOV_PREFIX);
function _syncedHw() {
  return [
    ...(featureOn('webtopConnection') ? _webtopHomework : []),
    ...(featureOn('mashovConnection') ? _mashovHomework : []),
  ];
}
// ── Class-wide synced homework ──
// Each family's sync is also copied (by the onFamilySyncedHomework function) to the kid's
// class at schoolClasses/{cid}/syncedHomework, so one parent's import serves the whole
// class. Items are keyed by content — _hwSyncId must match syncId in
// functions/shared-homework-helpers.js — so the same homework from several families is one item.
const _hwNorm = v => String(v == null ? '' : v).trim().replace(/\s+/g, ' ');
function _hwFnv(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
function _hwSyncId(h) {
  if (h._syncId) return h._syncId;
  const key = [_hwNorm(h.subject), String(h.date || '').slice(0, 10), _hwNorm(h.text)].join('|');
  return _hwFnv(key, 0x811c9dc5) + _hwFnv(key, 0x01234567);
}
// The class's shared synced items for one kid (only sources whose feature is on)
function _classSyncedForKid(kidName) {
  const m = getMembers().find(x => x.name === kidName);
  const cid = m?.school ? classIdFor(m.school) : null;
  if (!cid) return [];
  return (_commCache[cid]?.syncedHw || [])
    .filter(d => featureOn(d.source === 'mashov' ? 'mashovConnection' : 'webtopConnection') && !_classHwExpired(d))
    .map(d => ({ ...d, classCode: 'class_' + cid, _cid: cid, _syncId: d.id, _shared: true, _kid: kidName }));
}
// The synced items that belong to `child` — this family's own sync plus the class's shared
// copy, without duplicates (own copy wins). No child: the parent's all-kids view.
function _syncedHwForChild(child, list = _syncedHw()) {
  const own = _ownSyncedForChild(child, list);
  const shared = (child ? [child] : getKids()).flatMap(_classSyncedForKid);
  const seen = new Set();
  return [...own, ...shared].filter(h => { const id = _hwSyncId(h); if (seen.has(id)) return false; seen.add(id); return true; });
}
function _ownSyncedForChild(child, list) {
  if (!child) return list;
  const code = _kidSyncCodeByName(child);
  const anyMapped = getKids().some(k => _kidSyncCodeByName(k));
  // Mashov items are per child, so they never fall back to another kid's list
  const webtopOnly = list.filter(h => !_isMashovItem(h));
  if (String(code || '').startsWith(_MASHOV_PREFIX)) return list.filter(h => h.classCode === code);
  // A kid sees only their own items — none if they have none. (A fallback used to show all
  // the family's Webtop items when a kid's code matched nothing, so a kid with no homework
  // showed a sibling's.) Unmapped: everything only in a one-kid family that nobody's mapped in.
  if (code) return list.filter(h => h.classCode === code);
  return (!anyMapped && getKids().length === 1) ? webtopOnly : [];
}
// A synced item's check lives on the checking family's own doc (webtopHomeworkDone), never
// on anything shared — so another family's checks don't affect yours. Keyed by the item's
// content id ("hw:<id>"); checks made before class sharing used classCode|date|subject and
// still count. Value: when it was checked (ms), or true for older checks.
const _syncedDoneKey = h => 'hw:' + _hwSyncId(h);
// The older key of a check: this family's own copy's classCode|date|subject. For the class's shared
// copy it's the key the family's own copy of the same item had (a check made before class sharing
// counts there too — after a class change or school merge the shared copy is all that's shown),
// else the kid's current sync code with the item's day and subject.
function _syncedLegacyKey(h) {
  if (!h._shared) return `${h.classCode}|${h.date}|${h.subject}`;
  const own = (_syncedHw() || []).find(o => !o._shared && _hwSyncId(o) === h._syncId);
  if (own) return `${own.classCode}|${own.date}|${own.subject}`;
  const code = _kidSyncCodeByName(h._kid);
  return code ? `${code}|${h.date}|${h.subject}` : null;
}
// The old-style key holding this item's mark: its exact legacy key, or — for a mark from before the
// class's shared copy, under a class code the kid no longer has (a class change drops the kid's
// Webtop code) — the same date and subject under a code no other kid has now
function _syncedOldKey(h) {
  const done = familyData?.webtopHomeworkDone || {};
  const legacy = _syncedLegacyKey(h);
  if ((legacy && done[legacy]) || !h._shared) return legacy;
  const tail = `|${h.date}|${h.subject}`;
  const others = new Set(getKids().filter(k => k !== h._kid).map(k => _kidSyncCodeByName(k)).filter(Boolean).map(String));
  return Object.keys(done).find(key => done[key] && key.endsWith(tail) && !key.startsWith('hw:')
    && !others.has(key.slice(0, -tail.length))) || legacy;
}
function _syncedDoneVal(h) {
  const done = familyData?.webtopHomeworkDone || {};
  if (done[_syncedDoneKey(h)]) return done[_syncedDoneKey(h)];
  const old = _syncedOldKey(h);
  return old ? done[old] : undefined;
}
// Kids check only their own class's items; parents any
function _canToggleSynced(h) {
  if (isParent()) return true;
  if (!isKid()) return false;
  if (h._shared) return classIdFor(getMembers().find(m => m.name === S.user)?.school) === h._cid;
  return _kidSyncCodeByName(S.user) === h.classCode;
}
const _syncedToggleCall = h => `toggleWebtopDone('${esc(_syncedDoneKey(h))}','${esc(_syncedOldKey(h) || '')}')`;
// This family's checked synced items for `child`, shaped for the "done homework" section
function _syncedDoneForChild(child) {
  return _syncedHwForChild(child).filter(h => _syncedDoneVal(h)).map(h => {
    const v = _syncedDoneVal(h);
    const given = _hwGivenDay(h);
    return { ...h, id: _syncedDoneKey(h), desc: h.text || '', _isSynced: true, _doneKey: _syncedDoneKey(h),
      _doneAt: typeof v === 'number' ? v : null,
      _sortAt: typeof v === 'number' ? v : (given ? new Date(given + 'T12:00:00').getTime() : 0) };
  });
}
// The classCode a kid's synced homework carries (Mashov when mapped there, else Webtop).
function _kidSyncCode(m) {
  if (!m) return null;
  if (m.mashovChildId && featureOn('mashovConnection')) return _MASHOV_PREFIX + m.mashovChildId;
  return m.webtopClassCode || null;
}
const _kidSyncCodeByName = (name) => _kidSyncCode(getMembers().find(m => m.name === name));
const _anySyncEnabled = () => featureOn('webtopConnection') || featureOn('mashovConnection');
// Class homework comes from a sync (so it can't be added for the class by hand) while the
// Webtop feature is on, or when this kid is on Mashov.
const _classHwSynced = (kidName) => featureOn('webtopConnection')
  || (featureOn('mashovConnection') && !!getMembers().find(m => m.name === kidName)?.mashovChildId);

// ─── Mashov: kid mapping ──────────────────────────────────────────────────────
// Auto-map each Mashov child to a kid: same first name, else the only kid in that grade.
function _applyMashovAutoMatch() {
  const students = familyData?.mashovStudents;
  if (!students || !featureOn('mashovConnection')) return;
  const kids = getKids();
  const members = getMembers();
  Object.values(students).forEach(({ childGuid, studentName, className }) => {
    if (!childGuid || kids.some(k => members.find(m => m.name === k)?.mashovChildId === childGuid)) return;
    const unmapped = kids.filter(k => !members.find(m => m.name === k)?.mashovChildId);
    const sn = String(studentName || '').trim();
    let matches = sn ? unmapped.filter(k => k.trim() === sn) : [];
    if (!matches.length && sn) matches = unmapped.filter(k => k.includes(sn) || sn.includes(k));
    if (matches.length !== 1) {
      const grade = _gradeToNum(String(className || '').replace(/\d+$/, ''));
      const byGrade = grade ? unmapped.filter(k => _gradeToNum(members.find(m => m.name === k)?.school?.grade) === grade) : [];
      matches = byGrade.length === 1 ? byGrade : [];
    }
    if (matches.length === 1) {
      const m = members.find(m => m.name === matches[0]);
      if (m) m.mashovChildId = childGuid; // in-memory so the first render sees it
      setTimeout(() => setMashovKidChild(childGuid, matches[0]), 0);
    }
  });
}

async function setMashovKidChild(childGuid, kidName) {
  if (!fbDb || !S.uid) return;
  const members = getMembers().map(m => {
    const next = { ...m };
    if (m.name === kidName) next.mashovChildId = childGuid;
    else if (m.mashovChildId === childGuid) delete next.mashovChildId;
    return next;
  });
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });
  renderMgmtMashov();
  renderHomework();
}

function copyFamilyCode(btn) {
  navigator.clipboard.writeText(S.uid || '').then(() => {
    if (btn) { btn.textContent = '✓'; setTimeout(() => { btn.textContent = '⎘'; }, 1500); }
  }).catch(() => {});
}

// ─── Mashov inside the Android app ────────────────────────────────────────────
// Like Webtop: the MashovConnect native plugin opens Mashov's real site for the parent
// to log in (any login method — password or Ministry of Education), notes the kids
// from the site's own login response and the session's CSRF token, then fetches each
// kid's homework from the phone; results go to mashovIngest. Not used on the website.
const MASHOV_API = 'https://web.mashov.info/api';
const _msPlugin = () => window.Capacitor.Plugins?.MashovConnect || window.Capacitor.registerPlugin('MashovConnect');
const _msKey  = (k) => `fh_mashov_app_${k}_${S.uid}`;
const _msLoad = (k, d) => { try { const v = JSON.parse(localStorage.getItem(_msKey(k))); return v ?? d; } catch { return d; } };
const _msSave = (k, v) => { try { localStorage.setItem(_msKey(k), JSON.stringify(v)); } catch {} };
const _msAutoSyncMs = () => _syncIntervalMs('mashov');
const _isoDaysAgo = (n) => { const d = new Date(Date.now() - n * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const _msChildLabel = (c) => c.privateName || c.studentName || 'ילד/ה';
let _msSyncing = false;

async function mashovAppConnect() {
  if (!_isNativeApp()) return;
  let res;
  try { res = await _msPlugin().open(); } catch (e) { showToast('שגיאה בפתיחת משו״ב', 'error'); return; }
  const children = (res?.children || []).filter(c => c?.childGuid);
  if (!children.length) {
    showToast('לא זוהו ילדים — היכנסו למשו״ב עם פרטי ההורה ונסו שוב', 'error');
    renderMashovAppBlock();
    return;
  }
  try {
  _setSchoolBusy('mashov', `נמצאו ${children.length} ילדים — מחברים את המשפחה…`);
  const map = {};
  for (const c of children) map[c.childGuid.toLowerCase()] = c;
  _msSave('children', map);
  if (res.csrf) _msSave('csrf', res.csrf);
  _msSave('expired', false);
  await fetch(`${WT_FN_BASE}/mashovLink`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ familyId: S.uid }) }).catch(() => {});
  await mashovAppSync({ manual: true });
  } finally { _setSchoolBusy('mashov', ''); }
}

async function mashovAppSync({ manual = false } = {}) {
  if (!_isNativeApp() || _msSyncing || !S.uid) return;
  const children = Object.values(_msLoad('children', {}));
  if (!children.length) { if (manual) showToast('יש להתחבר למשו״ב קודם', 'error'); return; }
  _msSyncing = true;
  if (manual) _setSchoolBusy('mashov', 'מסנכרנים שיעורי בית…');
  renderMashovAppBlock();
  const full = _msLoad('fullSync', {});
  let items = 0, kidsOk = 0, authFail = 0, otherFail = 0;
  try {
    for (const c of children) {
      const guid = c.childGuid.toLowerCase();
      const since = _isoDaysAgo(full[guid] ? 21 : 35); // first sync: ~5 weeks back
      let raw;
      try {
        const r = await _msPlugin().get({ url: `${MASHOV_API}/students/${guid}/homework`, csrf: _msLoad('csrf', '') });
        if (r.csrf) _msSave('csrf', r.csrf);
        if (r.status === 200) raw = JSON.parse(r.text);
        else if ([401, 403].includes(r.status)) { authFail++; continue; }
        else { otherFail++; continue; }
      } catch (e) { otherFail++; continue; }
      const homework = (Array.isArray(raw) ? raw : []).filter(h => String(h?.lessonDate || '').slice(0, 10) >= since);
      const res = await fetch(`${WT_FN_BASE}/mashovIngest`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ familyId: S.uid, child: c, since, homework, source: 'android' }),
      }).catch(() => null);
      if (!res || !res.ok) { otherFail++; continue; }
      const j = await res.json().catch(() => ({}));
      items += j.homeworkCount || 0;
      kidsOk++;
      full[guid] = true;
    }
    _msSave('fullSync', full);
    if (kidsOk) {
      _msSave('lastSync', Date.now());
      _msSave('expired', false);
      if (manual) showToast(`✓ סונכרנו ${items} שיעורי בית ממשו״ב`, 'success');
    } else if (authFail && !otherFail) {
      _msSave('expired', true);
      if (manual) showToast('ההתחברות למשו״ב פגה — התחברו מחדש', 'error');
    } else if (manual) {
      showToast('הסנכרון נכשל — בדקו חיבור ונסו שוב', 'error');
    }
  } finally {
    _msSyncing = false;
    if (manual) _setSchoolBusy('mashov', '');
    renderMgmtMashov();
  }
}

async function mashovAppDisconnect() {
  if (!_isNativeApp()) return;
  if (!(await _confirm('לנתק את משו״ב במכשיר הזה? שיעורי הבית שכבר סונכרנו יישארו.'))) return;
  try { await _msPlugin().disconnect(); } catch (e) {}
  ['children', 'csrf', 'fullSync', 'lastSync', 'expired'].forEach(k => { try { localStorage.removeItem(_msKey(k)); } catch {} });
  renderMashovAppBlock();
}

function renderMashovAppBlock() {
  const box = el('mgmtMashovApp');
  if (!box) return;
  const native = _isNativeApp();
  box.style.display = native ? '' : 'none';
  const ext = el('mgmtMashovExtension');
  if (ext) ext.style.display = native ? 'none' : '';
  if (!native) return;
  const children = Object.values(_msLoad('children', {}));
  const last = _msLoad('lastSync', 0);
  const st = el('mgmtMashovAppStatus');
  if (_msSyncing) {
    st.textContent = '⏳ מסנכרן…'; st.style.color = '#6366f1';
  } else if (!children.length) {
    st.textContent = 'לא מחובר במכשיר הזה'; st.style.color = '#9ca3af';
  } else if (_msLoad('expired', false)) {
    st.textContent = '⚠️ ההתחברות פגה — התחברו מחדש'; st.style.color = '#d97706';
  } else {
    const when = last ? new Date(last).toLocaleString(t('locale'), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'טרם';
    st.textContent = `✅ ${children.map(_msChildLabel).join(', ')} · סונכרן: ${when}`; st.style.color = '#16a34a';
  }
  el('mgmtMashovAppConnect').textContent = children.length ? '🔑 התחברות מחדש למשו״ב' : '🔗 התחברות למשו״ב';
  el('mgmtMashovAppSync').style.display = children.length ? '' : 'none';
  el('mgmtMashovAppSync').disabled = _msSyncing;
  el('mgmtMashovAppDisconnect').style.display = children.length ? '' : 'none';
  _schoolCardBusy('mgmtMashovApp', _schoolBusy.mashov);
}

// Sync quietly when the app opens / returns to the foreground, at most every 3h.
function _mashovAppAutoSync() {
  if (!_isNativeApp() || !S.uid || !featureOn('mashovConnection')) return;
  if (_msLoad('expired', false) || !Object.keys(_msLoad('children', {})).length) return;
  if (Date.now() - _msLoad('lastSync', 0) >= _msAutoSyncMs()) mashovAppSync();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') _mashovAppAutoSync(); });
if (_isNativeApp()) setInterval(() => { if (document.visibilityState === 'visible') _mashovAppAutoSync(); }, 60 * 1000);

function renderMgmtMashov() {
  renderMashovAppBlock();
  const statusEl = el('mgmtMashovStatus');
  if (!statusEl) return;
  const entries = Object.values(familyData?.mashovStudents || {}).filter(e => e?.childGuid);
  const kids = getKids();
  const members = getMembers();
  const assignedKid = (e) => kids.find(k => members.find(m => m.name === k)?.mashovChildId === e.childGuid) || '';
  // Mashov's name for the child comes only from its login response; until the extension
  // or app has seen one, fall back to the kid the child is assigned to here.
  const childLabel = (e) => [e.studentName, e.className].filter(Boolean).join(' · ') || assignedKid(e);
  if (entries.length) {
    const names = entries.map(e => e.studentName || assignedKid(e) || e.className).filter(Boolean);
    statusEl.textContent = `✅ מחובר — ${names.length ? `${names.join(', ')}, ` : ''}${_mashovHomework.length} שיעורי בית`;
    statusEl.style.color = '#16a34a';
  } else {
    statusEl.textContent = 'לא מחובר עדיין';
    statusEl.style.color = '#9ca3af';
  }
  const mappingEl = el('mgmtMashovMapping');
  if (!mappingEl) return;
  if (!entries.length) { mappingEl.style.display = 'none'; return; }
  mappingEl.style.display = '';
  mappingEl.innerHTML = entries.map(e => {
    const assigned = assignedKid(e);
    const label = childLabel(e);
    return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
      <span style="font-size:12px;color:#4a5568;flex:1">${esc(label || 'ילד/ה')}${assigned ? '' : '<span style="font-size:10px;color:#9ca3af"> (לא זוהה)</span>'}</span>
      <select onchange="setMashovKidChild('${esc(e.childGuid)}',this.value)" style="font-size:12px;border:1.5px solid #e2e8f0;border-radius:8px;padding:3px 6px;background:#fff">
        <option value="">— לא משויך —</option>
        ${kids.map(k => `<option value="${esc(k)}" ${assigned === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}
      </select>
    </div>`;
  }).join('');
}

let _firstJoinNotified = false;

async function _notifyFirstJoin(memberName) {
  try {
    // Mark member as joined so this never fires again
    const members = getMembers().map(m =>
      m.name === memberName ? { ...m, joinedAt: Date.now() } : m
    );
    if (familyData) familyData.members = members;
    await fbDb.collection('families').doc(S.uid).update({ members });
    // Write green notification to the family (visible to parents only via filter)
    const member = getMembers().find(m => m.name === memberName);
    const emoji  = member?.emoji || '👤';
    await fbDb.collection('families').doc(S.uid).collection('notifications').add({
      type: 'member_joined',
      message: `${emoji} ${memberName} הצטרף/ה למשפחה!`,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      dismissed: false,
    });
  } catch(e) {
    console.warn('[firstJoin]', e);
  }
}

function _migrateSubjectColors() {
  const subs = familyData?.subjects;
  if (!subs?.length) return;
  const grey = '#f3f4f6';
  const needsPatch = subs.some(s => s.bg === grey);
  if (!needsPatch) return;
  const patched = subs.map((s, i) => {
    if (s.bg !== grey) return s;
    const pool = SUBJECT_COLOR_POOL[i % SUBJECT_COLOR_POOL.length];
    return { ...s, bg: pool.bg, color: pool.color };
  });
  familyData.subjects = patched;
  fbDb.collection('families').doc(S.uid).update({ subjects: patched }).catch(() => {});
}

function afterLoad() {
  const kids = getKids();
  if (!S.child || !kids.includes(S.child)) S.child = kids[0] || null;
  _migrateSubjectColors();
  el('loadingScreen').classList.add('hidden');
  if (S.lockedMember && getAllMemberNames().includes(S.lockedMember)) {
    // First-join detection: if member has no joinedAt, this is their first time
    if (!_firstJoinNotified) {
      const m = getMembers().find(x => x.name === S.lockedMember);
      if (m && !m.joinedAt) {
        _firstJoinNotified = true;
        _notifyFirstJoin(S.lockedMember);
      }
    }
    // Locked device: auto-login as locked member, no choice
    login(S.lockedMember);
  } else if (S.user && getAllMemberNames().includes(S.user)) {
    renderAll(); tryAutoConnectGCal(); initPresence(); initNotifBanners(); _applyAdminUI(); _initHeaderCollapse(); loadWeather();
  } else {
    // Who to open as, without asking "מי אתה?": the profile last used on this device, else the
    // signed-in account's own member (the family owner, or a code / personal account tied to a
    // member), else the family owner's only parent. The picker stays for devices that joined with
    // the general family code, and for "switch member" in the menu.
    const names = getAllMemberNames();
    let saved = localStorage.getItem('familyhub_member_' + S.uid);
    if (!saved || !names.includes(saved)) {
      const mine = _authMemberName();
      const parents = getParents();
      saved = (mine && names.includes(mine)) ? mine
        : (fbAuth.currentUser?.uid === S.uid && parents.length === 1) ? parents[0] : null;
    }
    if (saved && names.includes(saved) && !_fpProtected(saved)) {
      login(saved);
    } else if (saved && names.includes(saved)) {
      // Protected parent profile: show the picker behind the fingerprint prompt, so a
      // cancelled or failed check leaves the device on the picker, not in the profile
      renderLoginScreen();
      el('loginScreen').classList.remove('hidden');
      pickMember(saved);
    } else {
      renderLoginScreen();
      el('loginScreen').classList.remove('hidden');
    }
  }
}

// ════════════════════════════════════════
//  GOOGLE CALENDAR
// ════════════════════════════════════════
// Calendar data goes straight to Google Calendar's REST API with the access token. (It used
// to go through Google's gapi library, which sometimes never loaded — in the Android app
// especially — leaving the calendar bar on "loading" for good. gcal.gapiReady stays true.)
const GCAL_EVENTS_URL = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
async function _gcalApi(method, path = '', { query, body } = {}) {
  const url = GCAL_EVENTS_URL + path + (query ? '?' + new URLSearchParams(query) : '');
  const res = await fetch(url, {
    method,
    headers: { Authorization: 'Bearer ' + gcal.accessToken, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) { const err = new Error('Google Calendar ' + res.status); err.status = res.status; throw err; }
  return res.status === 204 ? null : res.json();
}
function gisLoaded() {
  if (_isNativeApp()) return; // not used in the app (see gcalReady)
  if (!GOOGLE_CLIENT_ID.includes('YOUR_CLIENT_ID')) {
    try {
      gcal.tokenClient = google.accounts.oauth2.initTokenClient({
        client_id:GOOGLE_CLIENT_ID, scope:GCAL_SCOPE, callback:onGCalToken,
      });
      // Authorization-code flow: the server keeps a refresh token so the user stays connected
      gcal.codeClient = google.accounts.oauth2.initCodeClient({
        client_id:GOOGLE_CLIENT_ID, scope:GCAL_SCOPE, ux_mode:'popup', callback:onGCalCode,
      });
    } catch(e) { console.error('gis init failed', e); return gisFailed(); }
  }
  gcal.gisReady=true; renderGCalBar(); tryAutoConnectGCal();
}
// Google's sign-in script didn't load (offline, blocked by a content blocker, ...) — say so
// instead of showing "loading" forever.
function gisFailed() {
  if (_isNativeApp()) return;
  gcal.gisFailed = true; renderGCalBar();
}
function gcalWasConnected() {
  return !!(S.uid && S.user && localStorage.getItem('familyhub_gcal_' + S.uid + '_' + S.user) === '1');
}
let _gcalGestureListener = null;
// Google access tokens last ~1h. Cache the token so a page refresh reuses it instead of asking again.
function _gcalTokKey() { return 'familyhub_gcal_tok_' + S.uid + '_' + S.user; }
function _gcalTokSave(token, expiresIn) {
  try { localStorage.setItem(_gcalTokKey(), JSON.stringify({ t: token, exp: Date.now() + (Number(expiresIn)||3600) * 1000 })); } catch(e) {}
}
function _gcalTokClear() { try { localStorage.removeItem(_gcalTokKey()); } catch(e) {} }
function _gcalTokRestore() {
  if (!S.uid || !S.user || gcalConnected() || !gcal.gapiReady) return false;
  try {
    const c = JSON.parse(localStorage.getItem(_gcalTokKey()) || 'null');
    if (!c?.t || c.exp - Date.now() < 60000) { _gcalTokClear(); return false; }
    gcal.accessToken = c.t;
    fetchGCalEvents();
    return true;
  } catch(e) { return false; }
}
// Why the persistent (server-side) connection failed — shown on the calendar bar so it isn't silent
function _gcalErrText(e) { return String(e?.details?.googleError || e?.message || e?.code || 'unknown').slice(0, 160); }
// Ask the server for a fresh access token using the stored refresh token (no popup, no tap needed)
async function _gcalServerRefresh() {
  if (!fbFunctions) gcal.serverFailed = true;
  if (gcal.serverBusy) return null; // a refresh is already running — not a failure, caller must not retry
  if (gcal.serverFailed || !S.uid || !S.user) return false;
  gcal.serverBusy = true;
  try {
    const r = await fbFunctions.httpsCallable('gcalRefreshToken')({ member: S.user });
    await _gcalApplyToken(r.data.accessToken, r.data.expiresIn);
    return true;
  } catch(e) {
    gcal.serverFailed = true; // not connected server-side (or function unavailable) → tap-to-reconnect fallback
    gcal.lastErr = 'refresh: ' + _gcalErrText(e);
    return false;
  } finally { gcal.serverBusy = false; }
}
async function _gcalApplyToken(accessToken, expiresIn) {
  gcal.accessToken = accessToken;
  gcal.lastErr = ''; // connected now — don't keep showing an earlier failure
  _gcalTokSave(accessToken, expiresIn);
  if (S.uid && S.user) localStorage.setItem('familyhub_gcal_' + S.uid + '_' + S.user, '1');
  await fetchGCalEvents(); renderGCalBar();
}
async function onGCalCode(resp) {
  if (resp.error || !resp.code) { renderGCalBar(); return; }
  try {
    const r = await fbFunctions.httpsCallable('gcalExchangeCode')({ code: resp.code, member: S.user });
    gcal.serverFailed = false; gcal.lastErr = '';
    await _gcalApplyToken(r.data.accessToken, r.data.expiresIn);
  } catch(e) {
    console.error('gcalExchangeCode:', e);
    if (e?.message === 'reconsent') {
      // Old grant had no refresh token; server revoked it — one more Connect gives a fresh consent
      _alert(getLang()==='he' ? 'החיבור ל-Google Calendar אופס כדי לשמור אותו לצמיתות. לחצו שוב על "התחבר" ואשרו.' : 'Google Calendar was reset so it can stay connected. Tap Connect again and approve.');
      gcal.accessToken = null; _gcalTokClear();
      if (S.uid && S.user) localStorage.removeItem('familyhub_gcal_' + S.uid + '_' + S.user);
      renderGCalBar();
      return;
    }
    // Server flow unavailable → fall back to the browser-only token flow on the next tap
    gcal.codeBroken = true; gcal.serverFailed = true;
    gcal.lastErr = 'connect: ' + _gcalErrText(e);
    if (S.uid && S.user) localStorage.setItem('familyhub_gcal_' + S.uid + '_' + S.user, '1');
    tryAutoConnectGCal();
  }
}
function tryAutoConnectGCal() {
  if (_isNativeApp() && !gcalWasConnected() && !gcalConnected() && gcalReady() && !gcal.nativeProbeDone && S.uid && S.user) {
    // The connection lives server-side per login + member, so one made on the website
    // works here too — check once quietly; if there's none, Connect is offered as usual.
    gcal.nativeProbeDone = true;
    _gcalServerRefresh().then(ok => { if (ok === false) { gcal.serverFailed = false; renderGCalBar(); } });
    return;
  }
  if (gcalWasConnected() && _gcalTokRestore()) return;
  if (gcalWasConnected() && gcalReady() && !gcalConnected() && !gcal.serverFailed) {
    _gcalServerRefresh().then(ok => { if (ok === false && gcal.serverFailed) tryAutoConnectGCal(); });
    return;
  }
  if (gcalReady()) renderGCalBar();
  // Schedule a silent reconnect on the next user gesture (click/tap).
  // requestAccessToken() requires a user-gesture context to avoid popup blockers;
  // piggybacking on the very next tap achieves this invisibly.
  if (!_isNativeApp() && !gcalConnected() && gcalWasConnected() && gcalReady() && gcal.tokenClient && !_gcalGestureListener) {
    _gcalGestureListener = () => {
      document.removeEventListener('click',      _gcalGestureListener);
      document.removeEventListener('touchstart', _gcalGestureListener);
      _gcalGestureListener = null;
      if (!gcalConnected() && gcalWasConnected() && gcalReady() && gcal.tokenClient)
        gcal.tokenClient.requestAccessToken({prompt:''});
    };
    document.addEventListener('click',      _gcalGestureListener);
    document.addEventListener('touchstart', _gcalGestureListener);
  }
}
async function onGCalToken(resp) {
  if (resp.error) { renderGCalBar(); return; }
  gcal.accessToken=resp.access_token;
  _gcalTokSave(resp.access_token, resp.expires_in);
  if (S.uid && S.user) localStorage.setItem('familyhub_gcal_' + S.uid + '_' + S.user, '1');
  await fetchGCalEvents(); renderGCalBar();
}
async function fetchGCalEvents() {
  if (!gcalConnected()) return;
  gcal.syncing=true; renderGCalBar();
  try {
    const data = await _gcalApi('GET', '', { query: {
      timeMin:new Date(_now.getTime()-30*864e5).toISOString(),
      timeMax:new Date(_now.getTime()+90*864e5).toISOString(),
      maxResults:'250',singleEvents:'true',orderBy:'startTime',
    } });
    gcal.events=(data?.items||[]).map(ev=>({
      id:'gcal_'+ev.id, gcalId:ev.id,
      title:ev.summary||'(No title)',
      date:(ev.start.dateTime||ev.start.date).slice(0,10),
      time:ev.start.dateTime?ev.start.dateTime.slice(11,16):'',
      person:'All', gcal:true,
    }));
  } catch(e){
    console.error(e);
    // Cached/expired token rejected → drop it; the next tap reconnects silently
    if (e?.status === 401 || e?.result?.error?.code === 401) {
      gcal.accessToken = null; gcal.events = []; _gcalTokClear();
      gcal.syncing = false; renderGCalBar(); renderCalendar(); tryAutoConnectGCal(); return;
    }
  }
  gcal.syncing=false; renderGCalBar(); renderCalendar();
}
// Android app: Google blocks its consent popup inside apps, so Connect opens Google's
// normal consent page in the phone's browser (same OAuth client as the website). The
// gcalOAuthCallback function saves the connection server-side — per FamilyHub login +
// member, shared with the website — and when the user comes back to the app we pick
// it up with the usual server refresh.
async function connectGCalNative() {
  const P = window.Capacitor.Plugins?.GoogleCalendarAuth || window.Capacitor.registerPlugin('GoogleCalendarAuth');
  try {
    const { data } = await fbFunctions.httpsCallable('gcalStartAuth')({ member: S.user });
    gcal.awaitingBrowser = true;
    await P.openConsent({ url: data.url });
  } catch (e) {
    gcal.awaitingBrowser = false;
    console.error('connectGCalNative:', e);
    gcal.lastErr = 'connect: ' + _gcalErrText(e);
    showToast((getLang() === 'he' ? 'החיבור ל-Google Calendar נכשל: ' : 'Google Calendar connection failed: ') + _gcalErrText(e), 'error', 8000);
    renderGCalBar();
  }
}
// Back from the browser consent: try to pick up the new connection.
function _gcalNativeResume() {
  if (!_isNativeApp() || document.visibilityState !== 'visible' || !gcal.awaitingBrowser || gcalConnected()) return;
  gcal.serverFailed = false;
  _gcalServerRefresh().then(ok => {
    if (ok) gcal.awaitingBrowser = false;
    else if (ok === false) { gcal.serverFailed = false; renderGCalBar(); } // not finished yet — try again on next return
  });
}
document.addEventListener('visibilitychange', _gcalNativeResume);
function connectGCal() {
  if (!gcalReady()) return;
  if (_isNativeApp()) return connectGCalNative();
  if (gcal.codeClient && !gcal.codeBroken) gcal.codeClient.requestCode();
  else if (gcal.tokenClient) gcal.tokenClient.requestAccessToken({prompt:''});
}
function disconnectGCal() {
  if (fbFunctions && S.uid && S.user) fbFunctions.httpsCallable('gcalDisconnect')({ member: S.user }).catch(()=>{});
  if (gcal.accessToken && window.google?.accounts?.oauth2) google.accounts.oauth2.revoke(gcal.accessToken,()=>{});
  gcal.serverFailed = false;
  gcal.accessToken=null; gcal.events=[]; _gcalTokClear();
  if (S.uid && S.user) localStorage.removeItem('familyhub_gcal_' + S.uid + '_' + S.user);
  if (_gcalGestureListener) {
    document.removeEventListener('click',      _gcalGestureListener);
    document.removeEventListener('touchstart', _gcalGestureListener);
    _gcalGestureListener = null;
  }
  renderGCalBar(); renderCalendar();
}
function renderGCalBar() {
  _cappsRefresh(); // the Connected apps screen shows the same connection state
  const st=el('gcalStatus'); const bt=el('gcalBtns');
  if (!st) return;
  if (GOOGLE_CLIENT_ID.includes('YOUR_CLIENT_ID')) {
    st.innerHTML=`<span class="needs-setup">${t('gcalSetup')}</span>`; bt.innerHTML=''; return;
  }
  if (!gcalReady() && gcal.gisFailed) {
    st.innerHTML=`<span style="color:#9ca3af;font-weight:700">${getLang()==='he' ? 'לא ניתן לטעון את רכיב ההתחברות של Google — בדקו את החיבור לאינטרנט או חוסם פרסומות' : "Couldn't load Google sign-in — check your connection or ad blocker"}</span>`;
    bt.innerHTML=`<button class="gcal-btn gcal-btn-connect" onclick="location.reload()">${getLang()==='he' ? 'נסה שוב' : 'Retry'}</button>`;
    return;
  }
  if (!gcalReady())   { st.textContent=t('gcalLoading'); bt.innerHTML=''; return; }
  if (gcal.syncing)   { st.textContent=t('gcalSyncing'); bt.innerHTML=''; return; }
  if (gcalConnected()) {
    st.innerHTML=`<span class="connected">${t('gcalConnected')}</span>`;
    bt.innerHTML=`<button class="gcal-btn gcal-btn-refresh" onclick="fetchGCalEvents()">${t('gcalRefresh')}</button>
                  <button class="gcal-btn gcal-btn-disconnect" onclick="disconnectGCal()">${t('gcalDisconnect')}</button>`;
  } else if (gcalWasConnected()) {
    st.innerHTML=`<span style="color:#4285f4;font-weight:800">${t('gcalWasConnected')}</span>`;
    bt.innerHTML=`<button class="gcal-btn gcal-btn-connect" onclick="connectGCal()">${t('gcalReconnect')}</button>`;
  } else {
    st.textContent=t('gcalSync');
    bt.innerHTML=`<button class="gcal-btn gcal-btn-connect" onclick="connectGCal()">${t('gcalConnect')}</button>`;
  }
  if (gcal.lastErr) st.insertAdjacentHTML('beforeend', `<div style="font-size:10px;color:#9ca3af">${esc(gcal.lastErr)}</div>`);
  // Show GCal sync toggle in add-event form only when connected and user is a parent
  const syncRow=el('gcalSyncRow');
  if(syncRow){
    const show=gcalConnected()&&isParent();
    syncRow.style.display=show?'flex':'none';
    const lbl=el('gcalSyncLabel');if(lbl)lbl.textContent=t('gcalSyncOption');
  }
}
async function gcalCreateEvent(ev) {
  if (!gcalConnected()||!isParent()) return null;
  const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  try {
    const res=await _gcalApi('POST', '', { body: {
      summary:ev.title,
      start:ev.time?{dateTime:`${ev.date}T${ev.time}:00`,timeZone:tz}:{date:ev.date},
      end:ev.time?{dateTime:`${ev.date}T${String(parseInt(ev.time)+1).padStart(2,'0')}:${ev.time.slice(3)}:00`,timeZone:tz}:{date:ev.date},
    } });
    return res?.id || null;
  } catch(e){console.error(e);return null;}
}
async function gcalDeleteEvent(gcalId) {
  if (!gcalConnected()||!gcalId) return;
  try { await _gcalApi('DELETE', '/' + encodeURIComponent(gcalId)); } catch(e){}
}

// ════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════
function fmtDate(str) {
  if (!str) return '';
  return new Date(str+'T00:00:00').toLocaleDateString(t('locale'),{weekday:'short',month:'short',day:'numeric'});
}
function fmtDateLong(str) {
  if (!str) return '';
  return new Date(str+'T00:00:00').toLocaleDateString(t('locale'),{weekday:'long',month:'long',day:'numeric'});
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
// Text people wrote, escaped, with its links made tappable: "🔗 host" (the whole address on hover / long
// press), opening in the browser. Trailing punctuation stays text; tapping a link doesn't also tap the row
function _linkify(s) {
  const str = String(s ?? ''), re = /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi;
  let out = '', last = 0, m;
  while ((m = re.exec(str))) {
    let url = m[0];
    const trail = /[.,;:!?)\]}'"״׳]+$/.exec(url);
    if (trail && !(trail[0].startsWith(')') && url.includes('('))) url = url.slice(0, -trail[0].length);
    const href = /^www\./i.test(url) ? 'https://' + url : url;
    let host = '';
    try { host = new URL(href).hostname.replace(/^www\./, ''); } catch (e) { continue; }
    out += esc(str.slice(last, m.index)) + `<a class="ulink" href="${esc(href)}" target="_blank" rel="noopener noreferrer" dir="ltr" title="${esc(href)}" onclick="event.stopPropagation()">🔗 ${esc(host)}</a>`;
    last = m.index + url.length; re.lastIndex = last;
  }
  return out + esc(str.slice(last));
}
function el(id){ return document.getElementById(id); }
function fhSpinnerHTML(){ return `<span class="fh-spinner">${'<span></span>'.repeat(8)}</span>`; }

// ── Action icon SVGs ──────────────────────────
const _ico = {
  x:    `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="width:13px;height:13px;display:block"><line x1="3" y1="3" x2="11" y2="11"/><line x1="11" y1="3" x2="3" y2="11"/></svg>`,
  undo: `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:block"><path d="M4 8L2 5l2-3"/><path d="M2 5h6a4 4 0 0 1 0 8H6"/></svg>`,
  edit: `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:block"><path d="M9.5 2a1.5 1.5 0 0 1 2 2L4 11H2V9L9.5 2z"/></svg>`,
  trash:`<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:block"><line x1="2" y1="4" x2="12" y2="4"/><path d="M5 4V2.5h4V4"/><path d="M4 4l.7 7.5h4.6L10 4"/></svg>`,
  plus: `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" style="width:13px;height:13px;display:block"><line x1="7" y1="1" x2="7" y2="13"/><line x1="1" y1="7" x2="13" y2="7"/></svg>`,
  list: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" style="width:15px;height:15px;display:block"><circle cx="3.5" cy="5" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="8.5" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="12" r="1" fill="currentColor" stroke="none"/><line x1="6.5" y1="5" x2="13" y2="5"/><line x1="6.5" y1="8.5" x2="13" y2="8.5"/><line x1="6.5" y1="12" x2="11" y2="12"/></svg>`,
  cart: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;display:block"><path d="M1 1.5h2l1.8 7.5h7l1.7-5.5H4.5"/><circle cx="6.5" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="13" r="1" fill="currentColor" stroke="none"/></svg>`,
  clock:`<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:inline-block;vertical-align:middle;margin-bottom:1px"><circle cx="7" cy="7" r="5.5"/><polyline points="7,4 7,7 9,8.5"/></svg>`,
  pin:  `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:inline-block;vertical-align:middle;margin-bottom:1px"><path d="M7 1a3.5 3.5 0 0 1 3.5 3.5C10.5 7.5 7 13 7 13S3.5 7.5 3.5 4.5A3.5 3.5 0 0 1 7 1z"/><circle cx="7" cy="4.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  calendar:`<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:inline-block;vertical-align:middle;margin-bottom:1px"><rect x="1.5" y="2.5" width="11" height="10" rx="1.5"/><line x1="1.5" y1="5.5" x2="12.5" y2="5.5"/><line x1="4" y1="1" x2="4" y2="3.5"/><line x1="10" y1="1" x2="10" y2="3.5"/></svg>`,
  pencil:`<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:11px;height:11px;display:block"><path d="M9.5 2a1.5 1.5 0 0 1 2 2L4 11H2V9L9.5 2z"/></svg>`,
  fam:   `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px;display:inline-block;vertical-align:middle;color:#a0aec0"><circle cx="13" cy="7" r="2.5"/><path d="M18 17c0-2.8-2.7-5-6-5"/><circle cx="7" cy="7" r="2.5"/><path d="M1 17c0-2.8 2.7-5 6-5s6 2.2 6 5"/></svg>`,
};

// ════════════════════════════════════════
//  LOGIN / MEMBER PICKER
// ════════════════════════════════════════
// Returns the member name of the currently authenticated user, derived from Firebase Auth.
// Owner: uid === S.uid → use ownerMemberName. Joined member: uid encoded in displayName.
function _authMemberName() {
  const uid = fbAuth.currentUser?.uid;
  if (!uid) return null;
  if (uid === S.uid) return familyData?.ownerMemberName || null;
  const dp = fbAuth.currentUser?.displayName || '';
  const parts = dp.split('|');
  return (parts.length === 2 && parts[0] === S.uid) ? (parts[1] || null) : null;
}

function renderLoginScreen() {
  el('loginFamilyName').textContent = familyData?.familyName || '';
  el('loginSub').textContent = STRINGS.he.loginSub;
  const members = getMembers();
  // Restrict visible members based on current context
  let visibleMembers = members;
  if (S.lockedMember) {
    // Locked device: only show the locked member
    visibleMembers = members.filter(m => m.name === S.lockedMember);
  } else {
    // Identify who the current auth user is — owner via ownerMemberName, joined via displayName
    const authName = _authMemberName() || S.user;
    if (authName && getParents().includes(authName)) {
      // This is a parent — show only themselves + kids, not the other parent
      visibleMembers = members.filter(m => m.name === authName || m.role === 'kid');
    }
  }
  el('loginGrid').innerHTML = visibleMembers.map((m, i) => `
    <div class="login-card${i===visibleMembers.length-1&&visibleMembers.length%2!==0?' login-card-solo':''}" onclick="pickMember('${esc(m.name)}')">
      <div class="login-card-emoji">${getAvatar(m.name)}</div>
      <div class="login-card-name">${esc(m.name)}</div>
      <div class="login-card-role">${roleBadgeHtml(m.role, m.role==='parent' && !!ADMIN_UID && S.uid===ADMIN_UID && m.name===(familyData?.ownerMemberName||null) ? S.uid : null)}</div>
    </div>`).join('');
}

function login(name) {
  S.user = name; S.filter = name;
  if (getKids().includes(name)) S.child = name;
  if (!S.child && getKids().length > 0) S.child = getKids()[0];
  localStorage.setItem('familyhub_member_' + S.uid, name);
  // First time the admin owner picks their member — save it so the picker can
  // show the admin badge on the right person only (not on all parents)
  if (fbAuth.currentUser?.uid === S.uid && ADMIN_UID && S.uid === ADMIN_UID && !familyData?.ownerMemberName) {
    fbDb.collection('families').doc(S.uid).update({ ownerMemberName: name }).catch(() => {});
    if (familyData) familyData.ownerMemberName = name;
  }
  el('loginScreen').classList.add('hidden');
  el('app').classList.add('visible');
  _checkConnectRequest();
  loadSyncedClassEvents();
  applyDir(); renderAll(); tryAutoConnectGCal();
  loadWeather(); setInterval(loadWeather, 30*60*1000);
  initFCM();
  refreshHomeUpcoming();
  initPresence();
  initNotifBanners();
  _applyAdminUI();
  _initHeaderCollapse();
}

async function switchUser() {
  if (S.lockedMember) return; // locked devices can't switch members
  const btn = el('pendingReqBtn'); if (btn) btn.style.display = 'none';
  stopNotifBanners();
  await stopPresence();
  unsubscribeAllComm(); _commCache = {};
  S.user = null; S.filter = 'All';
  localStorage.removeItem('familyhub_member_' + S.uid);
  el('app').classList.remove('visible');
  renderLoginScreen();
  el('loginScreen').classList.remove('hidden');
  document.documentElement.lang = 'he';
  document.documentElement.dir  = 'rtl';
  switchTab('home');
}

// ════════════════════════════════════════
//  FINGERPRINT PROTECTION FOR PARENT PROFILES
// ════════════════════════════════════════
// A parent can protect their profile on a shared device: switching to it (or opening the
// app while it's the saved profile) asks for their fingerprint, so kids can't open parent
// screens. The setting is per device and per parent, kept in this device's storage:
//   'native'   → Android app, the phone's biometric prompt (BiometricLock plugin)
//   'wa:<id>'  → website, a WebAuthn platform credential (fingerprint / face / Windows Hello)
// Nothing biometric leaves the device; the app only learns "confirmed" or not.
// It stays through signing out and in. Recovery if the fingerprint stops working: "can't verify?"
// on the failed check signs out, and the next successful sign-in to the account (its password or
// Google) turns protection off on this device — a kid can start that, but can't finish it.
const _fpKey = (name, uid = S.uid) => 'familyhub_fp_' + uid + '_' + name;
function _fpGet(name) { try { return localStorage.getItem(_fpKey(name)) || ''; } catch (e) { return ''; } }
function _fpProtected(name) { return !!_fpGet(name) && getParents().includes(name); }
function _fpClearAll(uid) {
  try {
    const pre = 'familyhub_fp_' + uid + '_';
    Object.keys(localStorage).filter(k => k.startsWith(pre)).forEach(k => localStorage.removeItem(k));
  } catch (e) {}
}
const _bioPlugin = () => window.Capacitor?.Plugins?.BiometricLock || window.Capacitor.registerPlugin('BiometricLock');
const _b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const _unb64u = str => Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const _rand = n => crypto.getRandomValues(new Uint8Array(n));

// Can this device check a fingerprint? → 'native' | 'webauthn' | ''
async function _fpSupport() {
  if (_isNativeApp()) {
    try { const r = await _bioPlugin().isAvailable(); return r?.available ? 'native' : ''; } catch (e) { return ''; }
  }
  try {
    if (window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()) return 'webauthn';
  } catch (e) {}
  return '';
}

// The WebAuthn response is checked for the "user verified" flag (byte 32 of authenticatorData, bit 2)
const _waVerified = authData => { try { return (new Uint8Array(authData)[32] & 0x04) !== 0; } catch (e) { return false; } };

// Ask for the fingerprint. stored: the setting's value ('native' / 'wa:<id>'). → true when confirmed
async function _fpCheck(stored, name) {
  if (stored === 'native') {
    try {
      const r = await _bioPlugin().authenticate({ title: '🫆 ' + name, subtitle: 'אימות טביעת אצבע לפרופיל ההורה', cancel: 'ביטול' });
      return !!r?.ok;
    } catch (e) { return false; }
  }
  if (stored.startsWith('wa:')) {
    try {
      const cred = await navigator.credentials.get({ publicKey: {
        challenge: _rand(32),
        allowCredentials: [{ type: 'public-key', id: _unb64u(stored.slice(3)), transports: ['internal'] }],
        userVerification: 'required', timeout: 60000,
      } });
      return !!cred && _waVerified(cred.response.authenticatorData);
    } catch (e) { return false; }
  }
  return false;
}

let _fpBusy = false;
// Profile picker → member. A protected parent needs their fingerprint first.
async function pickMember(name) {
  if (!_fpProtected(name)) return login(name);
  if (_fpBusy) return;
  _fpBusy = true;
  try {
    if (await _fpCheck(_fpGet(name), name)) login(name);
    else _fpFailed(name);
  } finally { _fpBusy = false; }
}
const _fpResetKey = uid => 'familyhub_fp_reset_' + uid;
async function _fpFailed(name) {
  const ok = await _confirm(`🫆 טביעת האצבע של ${esc(name)} לא אומתה.<br><br>טביעת האצבע לא עובדת יותר? אפשר לבטל את ההגנה במכשיר הזה: מתנתקים ומתחברים שוב לחשבון (עם הסיסמה או Google).`,
    { okLabel: 'התנתקות וביטול ההגנה', cancelLabel: 'נסו שוב' });
  if (!ok) return;
  try { localStorage.setItem(_fpResetKey(S.uid), '1'); } catch (e) {}
  authSignOut();
}

// Settings card: "protect my profile on this device" (parents only, devices with a fingerprint reader)
async function renderFingerprintCard() {
  const card = el('mgmtFingerprintCard');
  if (!card) return;
  const me = S.user;
  const support = (me && getParents().includes(me)) ? await _fpSupport() : '';
  const on = !!me && _fpProtected(me);
  card.style.display = (support || on) ? '' : 'none';
  if (!support && !on) return;
  el('fpStatus').textContent = on
    ? '✅ מופעל — מעבר לפרופיל שלך במכשיר הזה דורש טביעת אצבע'
    : 'כבוי — כל מי שמשתמש במכשיר יכול לעבור לפרופיל שלך';
  const btn = el('fpToggleBtn');
  btn.textContent = on ? 'כבה הגנה' : '🫆 הפעל הגנה בטביעת אצבע';
}

async function toggleFingerprintLock() {
  const me = S.user;
  if (!me || !getParents().includes(me) || _fpBusy) return;
  _fpBusy = true;
  try {
    if (_fpProtected(me)) {
      // Turning it off also needs the fingerprint, so a kid in an open parent profile can't
      if (!await _fpCheck(_fpGet(me), me)) { showToast('🫆 טביעת האצבע לא אומתה'); return; }
      localStorage.removeItem(_fpKey(me));
      showToast('ההגנה בטביעת אצבע כובתה');
      return;
    }
    const support = await _fpSupport();
    let stored = '';
    if (support === 'native') {
      if (await _fpCheck('native', me)) stored = 'native';
    } else if (support === 'webauthn') {
      try {
        const cred = await navigator.credentials.create({ publicKey: {
          challenge: _rand(32),
          rp: { name: 'FamilyHub' },
          user: { id: _rand(16), name: me, displayName: me },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
          timeout: 60000, attestation: 'none',
        } });
        if (cred) stored = 'wa:' + _b64u(cred.rawId);
      } catch (e) {}
    } else {
      showToast('אין במכשיר הזה קורא טביעת אצבע זמין');
      return;
    }
    if (!stored) { showToast('🫆 טביעת האצבע לא אומתה — ההגנה לא הופעלה'); return; }
    localStorage.setItem(_fpKey(me), stored);
    showToast('🫆 ההגנה הופעלה במכשיר הזה');
  } finally {
    _fpBusy = false;
    renderFingerprintCard();
  }
}

// ════════════════════════════════════════
//  EVENT PERSON PICKER
// ════════════════════════════════════════
let _eventPersons = ['All'];

// Normalise legacy string person → array
function eventPersons(ev) {
  if (Array.isArray(ev.person)) return ev.person;
  return [ev.person || 'All'];
}

function renderEventPersonPicker() {
  const picker = el('newEventPersonPicker');
  if (!picker) return;
  const others = getAllMemberNames().filter(n => n !== S.user);
  const chips = [
    { key:'All', label:t('everyone') },
    ...others.map(n => ({ key:n, label:n })),
  ];
  picker.innerHTML = chips.map(c => {
    const sel = _eventPersons.includes(c.key);
    const avatarHTML = c.key === 'All' ? _allGroupAvatar() : getAvatar(c.key);
    return `<div class="ep-chip ${sel?'selected':''}" onclick="toggleEventPerson('${esc(c.key)}')">
      <span class="ep-chip-avatar">${avatarHTML}</span>
      <span>${esc(c.label)}</span>
    </div>`;
  }).join('');
}

function toggleEventPerson(key) {
  if (key === 'All') {
    _eventPersons = ['All'];
  } else {
    _eventPersons = _eventPersons.filter(k => k !== 'All');
    if (_eventPersons.includes(key)) {
      _eventPersons = _eventPersons.filter(k => k !== key);
      if (_eventPersons.length === 0) _eventPersons = ['All'];
    } else {
      _eventPersons.push(key);
    }
  }
  renderEventPersonPicker();
}

// ════════════════════════════════════════
//  RENDER ALL + STATIC LABELS
// ════════════════════════════════════════
function renderAll() {
  const sy = window.scrollY;
  renderTabBar(); renderStatic(); renderHeader(); renderHome();
  renderChores(); renderSupermarket(); renderHomework();
  renderCalendar(); renderGCalBar(); renderLists(); applyRoleUI();
  if (S.tab === 'community') renderCommunity();
  // Restore scroll position — Firestore onSnapshot re-renders reset it on mobile
  if (sy > 0) window.scrollTo(0, sy);
}

// ════════════════════════════════════════
//  MANAGEMENT SCREEN
// ════════════════════════════════════════
let _mgmtNewRole   = 'parent';
let _mgmtNewEmoji  = EMOJI_OPTIONS[0];
let _mgmtNewGender = '';
let _mgmtNewPGender = ''; // parent gender: 'female' | 'male'
let _mgmtEditEmoji = {}; // keyed by memberIndex

function openMgmt() { renderMgmt(); el('mgmtScreen').classList.remove('hidden'); loadCities(); }
function closeMgmt() { el('mgmtScreen').classList.add('hidden'); }

function openTerms()    { el('termsScreen').classList.remove('hidden'); }
function closeTerms()   { el('termsScreen').classList.add('hidden'); }
// The policy's text is one file, privacy.html: the public page Google Play links to, bundled in the app too
async function openPrivacy() {
  el('privacyScreen').classList.remove('hidden');
  const box = el('privacyBody');
  if (box.childElementCount) return;
  box.textContent = 'טוען…';
  try {
    const r = await fetch('privacy.html');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    box.innerHTML = new DOMParser().parseFromString(await r.text(), 'text/html').getElementById('policy').innerHTML;
  } catch (e) {
    console.warn('privacy:', e);
    box.innerHTML = '';
    box.append('הטעינה נכשלה. סגרו ונסו שוב.');
  }
}
function closePrivacy() { el('privacyScreen').classList.add('hidden'); }

async function hardRefreshApp() {
  const url = location.origin + location.pathname + '?_r=' + Date.now();
  try {
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map(n => caches.delete(n)));
    }
    // Installed home-screen PWAs (iOS/Android) can cache far more aggressively than a normal
    // browser tab — unregistering any service worker forces a clean re-fetch on next load,
    // on top of the Cache Storage clear above and the cache-busting query string below.
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
  } catch(e) { console.warn('[hardRefreshApp] cleanup failed:', e.message); }
  location.replace(url);
}

function renderMgmt() {
  renderMgmtMembers();
  renderMgmtCats();
  renderMgmtSubjects();
  renderMgmtCommunity();
  // "Version update" (clears the browser's cached copy of the website) has no use
  // inside the Android app, whose files are bundled — app updates come from a new build.
  const appUpdateCard = el('mgmtAppUpdateCard');
  if (appUpdateCard) appUpdateCard.style.display = _isNativeApp() ? 'none' : '';
  renderPushTestCard(); // app only
  renderFingerprintCard();
  renderDeleteAccountCard();
  // Webtop / Mashov now live in "connected apps"; family settings keeps a pointer to them
  const schoolHint = el('mgmtSchoolAppsHint');
  if (schoolHint) schoolHint.style.display = isParent() && _anySyncEnabled() ? '' : 'none';
}

async function setWebtopKidClass(classCode, kidName) {
  if (!fbDb || !S.uid) return;
  const members = getMembers().map(m => ({
    ...m,
    webtopClassCode: m.name === kidName ? classCode : (m.webtopClassCode === classCode ? '' : (m.webtopClassCode || '')),
  }));
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });
  renderMgmtWebtop();
  renderHomework();
}


function copyWebtopCode() {
  const code = S.uid || '';
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.querySelector('#mgmtWebtopCard .mgmt-add-btn');
    if (btn) { btn.textContent = '✓'; setTimeout(() => { btn.textContent = '⎘'; }, 1500); }
  }).catch(() => {});
}

// ── Delete account ───────────────────────
// The owner's account holds the family, so the family goes with it; a parent who joined deletes
// only themselves. The server (deleteOwnAccount) does the work. Kids never see the settings.
function renderDeleteAccountCard() {
  const card = el('mgmtDeleteCard');
  if (!card) return;
  card.style.display = isParent() && !isAdmin() ? '' : 'none';
  el('deleteAccountHint').textContent = _isOwner()
    ? 'מחיקה לצמיתות של החשבון ושל כל נתוני המשפחה, לכל בני המשפחה.'
    : 'מחיקה לצמיתות של החשבון והפרופיל שלך. הנתונים המשותפים נשארים במשפחה.';
}
async function deleteMyAccount() {
  if (!fbAuth?.currentUser || !isParent() || isAdmin()) return;
  const owner = _isOwner();
  const fam = esc(familyData?.familyName || '');
  const ok = await _confirm(owner
    ? `<b>⚠️ למחוק את החשבון ואת משפחת "${fam}"?</b><br><br>` +
      `כל הנתונים של ${getMembers().length} בני המשפחה יימחקו לצמיתות: פרופילים, משימות, רשימות, שיעורי בית, אירועים וחיבורים. ` +
      `כל המכשירים המחוברים ינותקו.<br><br>לא ניתן לשחזר את המחיקה.`
    : `<b>⚠️ למחוק את החשבון שלך?</b><br><br>` +
      `הפרופיל "${esc(S.user)}", חשבון הכניסה והחיבורים שלך יימחקו לצמיתות. ` +
      `המשימות, הרשימות והנתונים המשותפים יישארו במשפחת "${fam}".<br><br>לא ניתן לשחזר את המחיקה.`,
    { danger: true, okLabel: 'המשך' });
  if (!ok) return;
  const word = 'מחיקה';
  const typed = await _promptText(`לאישור סופי, הקלידו: ${word}`, '', { okLabel: 'מחק לצמיתות', danger: true });
  if (typed === null) return;
  if (typed.trim() !== word) { showToast('המילה לא תואמת — שום דבר לא נמחק'); return; }

  const btn = el('deleteAccountBtn');
  btn.disabled = true; btn.textContent = '⏳ מוחק…';
  // Nothing on this device may write to the account while it's being deleted
  await stopPresence();
  try {
    await firebase.app().functions().httpsCallable('deleteOwnAccount', { timeout: 300000 })({ confirm: true });
  } catch (e) {
    console.error('deleteOwnAccount:', e);
    btn.disabled = false; btn.textContent = 'מחיקת החשבון…';
    if (S.user) initPresence();
    await _alert('המחיקה לא הושלמה. בדקו את החיבור לאינטרנט ונסו שוב.');
    return;
  }
  await fbAuth.signOut().catch(() => {});
  try { localStorage.clear(); sessionStorage.clear(); } catch (e) {}
  closeMgmt();
  await _alert('✓ החשבון נמחק.');
  location.replace(location.origin + location.pathname);
}

// ── Members ──────────────────────────────
function renderMgmtMembers() {
  const members = getMembers();
  const isHe = getLang() === 'he';
  _mgmtEditEmoji = {};
  members.forEach((m, i) => { _mgmtEditEmoji[i] = m.emoji; });
  const newYearBtn = el('mgmtNewYearBtn');
  if (newYearBtn) {
    newYearBtn.style.display = members.some(m => m.role === 'kid' && m.school?.grade) ? '' : 'none';
    newYearBtn.textContent = isHe ? '🎓 שנת לימודים חדשה — העלאת כיתה לכולם' : '🎓 New school year — advance everyone a grade';
  }

  el('mgmtMemberList').innerHTML = members.map((m, i) => {
    const canDel = members.length > 1 && m.name !== S.user &&
                   !(m.role==='parent' && getParents().length===1);
    return `
    <div class="mgmt-member-row">
      <div class="mgmt-avatar-wrap" onclick="pickPhoto('${esc(m.name)}')" title="${isHe ? 'החלף תמונה' : 'Change photo'}">
        <div class="mgmt-avatar">${getAvatar(m.name)}</div>
        <div class="mgmt-avatar-edit">${_ico.pencil}</div>
      </div>
      <div class="mgmt-member-info">
        <div class="mgmt-member-name">${esc(m.name)}</div>
        <div class="mgmt-member-role">${m.role==='parent'?'הורה':'ילד/ה'}</div>
        ${m.role==='kid'&&m.school?.city ? `<div class="mgmt-school-info">🏫 ${esc(m.school.city)}${m.school.name?', '+esc(m.school.name):''}${m.school.grade?', כיתה '+esc(m.school.grade)+(m.school.classNum?'\''+esc(m.school.classNum):''):''} ${m.schoolPending?'<span style="background:var(--gray-100);color:var(--gray-500);font-size:10px;padding:1px 6px;border-radius:8px;font-weight:700">⏳ ממתין</span>':''}</div>` : ''}
        ${m.role === 'kid' && m.joinCode ? `
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
            <span style="font-size:11px;color:#6a11cb;font-weight:700;background:#f0e6ff;padding:2px 8px;border-radius:8px;letter-spacing:1px">${esc(m.joinCode)}</span>
            <button style="background:none;border:none;cursor:pointer;padding:2px 4px;color:#718096;display:flex;align-items:center" onclick="shareKidCode('${esc(m.name)}','${esc(m.joinCode)}')" title="שתף קוד"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>
            <button data-code-regen="${esc(m.name)}" style="font-size:11px;background:#fff5f5;color:#c53030;border:1px solid #fed7d7;border-radius:8px;padding:2px 8px;cursor:pointer;font-family:inherit" onclick="regenMemberCode('${esc(m.name)}')" title="צור קוד חדש">🔄</button>
          </div>` : ''}
        ${m.role === 'parent' && m.name !== S.user ? (m.joinCode ? `
          <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
            <span style="font-size:10px;color:#718096;margin-left:2px">🔑</span>
            <span style="font-size:11px;color:var(--primary-600);font-weight:700;background:var(--primary-50);padding:2px 8px;border-radius:8px;letter-spacing:1px">${esc(m.joinCode)}</span>
            <button style="background:none;border:none;cursor:pointer;padding:2px 4px;color:#718096;display:flex;align-items:center" onclick="shareSpouseCode('${esc(m.name)}','${esc(m.joinCode)}')" title="שתף קוד"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>
            <button data-code-regen="${esc(m.name)}" style="font-size:11px;background:#fff5f5;color:#c53030;border:1px solid #fed7d7;border-radius:8px;padding:2px 8px;cursor:pointer;font-family:inherit" onclick="regenMemberCode('${esc(m.name)}')" title="צור קוד חדש">🔄</button>
          </div>` : `
          <div style="margin-top:4px">
            <button data-spouse-gen="${esc(m.name)}" style="font-size:11px;background:#ebf8ff;color:#2b6cb0;border:1px solid #bee3f8;border-radius:8px;padding:2px 10px;cursor:pointer;font-family:inherit" onclick="generateSpouseCode('${esc(m.name)}')">🔑 צור קוד כניסה</button>
          </div>`) : ''}
      </div>
      <button class="mgmt-icon-btn purple" onclick="toggleMgmtEdit(${i})" title="ערוך">✏️</button>
      ${canDel ? `<button class="mgmt-icon-btn red" onclick="mgmtRemoveMember('${esc(m.name)}')" title="הסר">🗑</button>` : '<span style="width:26px"></span>'}
    </div>
    <div class="mgmt-edit-panel" id="mgmtEditPanel_${i}" data-role="${m.role}" data-emoji="${m.emoji}" data-gender="${m.gender||''}" data-pgender="${['female','male'].includes(m.gender) ? m.gender : ''}">
      <span class="mgmt-edit-label">אימוג'י</span>
      <div class="emoji-row" id="mgmtEditEmojiRow_${i}"></div>
      <span class="mgmt-edit-label">שם</span>
      <input class="auth-input" id="mgmtEditName_${i}" value="${esc(m.name)}" style="margin-bottom:10px">
      <div class="mb-role-toggle" style="margin-bottom:12px;width:fit-content">
        <button class="mb-role-btn ${m.role==='parent'?'active':''}" id="mgmtEditRoleParent_${i}" onclick="setMgmtEditRole(${i},'parent')">הורה</button>
        <button class="mb-role-btn ${m.role==='kid'?'active':''}"    id="mgmtEditRoleKid_${i}"    onclick="setMgmtEditRole(${i},'kid')">ילד</button>
      </div>
      <div id="mgmtParentSection_${i}" style="display:${m.role==='kid'?'none':'block'}">
        <span class="mgmt-edit-label">מין</span>
        <div class="mb-role-toggle" style="margin-bottom:12px">
          <button class="mb-role-btn ${m.gender==='female'?'active':''}" id="mgmtPGenderFemale_${i}" onclick="setMgmtPGender(${i},'female')">👩 אישה</button>
          <button class="mb-role-btn ${m.gender==='male'?'active':''}"   id="mgmtPGenderMale_${i}"   onclick="setMgmtPGender(${i},'male')">👨 גבר</button>
        </div>
      </div>
      <div id="mgmtKidSection_${i}" style="display:${m.role==='kid'?'block':'none'}">
        <span class="mgmt-edit-label">מין</span>
        <div class="mb-role-toggle" style="margin-bottom:12px">
          <button class="mb-role-btn ${m.gender==='boy'?'active':''}"  id="mgmtGenderBoy_${i}"  onclick="setMgmtGender(${i},'boy')">👦 בן</button>
          <button class="mb-role-btn ${m.gender==='girl'?'active':''}" id="mgmtGenderGirl_${i}" onclick="setMgmtGender(${i},'girl')">👧 בת</button>
        </div>
        <span class="mgmt-edit-label">תאריך לידה</span>
        <input class="auth-input" id="mgmtEditDob_${i}" type="date" data-required="1" value="${m.dob||''}" style="margin-bottom:12px">
      </div>
      <div id="mgmtSchoolSection_${i}" style="display:${m.role==='kid'?'block':'none'}">
        <span class="mgmt-edit-label" style="display:block;margin-bottom:6px">🏫 בית ספר</span>
        <input class="auth-input" id="mgmtEditCity_${i}" placeholder="עיר" value="${esc(m.school?.city||'')}" style="margin-bottom:6px"
  oninput="onCityAc(this,${i})" onfocus="onCityAc(this,${i})" onblur="scheduleHideAc()">
        <input class="auth-input" id="mgmtEditSchoolName_${i}" placeholder="שם בית הספר" value="${esc(m.school?.name||'')}" style="margin-bottom:6px"
  oninput="onSchoolAc(this,${i})" onfocus="onSchoolAc(this,${i})" onblur="scheduleHideAc()"
  ${!m.school?.city ? 'disabled' : ''}>
        <div style="display:flex;gap:8px;margin-bottom:12px">
          <select class="auth-input" id="mgmtEditGrade_${i}" style="flex:1" ${!m.school?.name ? 'disabled' : ''}>
            ${GRADE_OPTIONS.map(g=>`<option value="${g}" ${(m.school?.grade||'')==g?'selected':''}>${g?'כיתה '+g:'כיתה...'}</option>`).join('')}
          </select>
          <input class="auth-input" id="mgmtEditClassNum_${i}" placeholder="כיתה (מספר/שם)" value="${esc(m.school?.classNum||'')}" style="flex:1" maxlength="20" ${!m.school?.name ? 'disabled' : ''}>
        </div>
        ${_classNoticeHtml()}
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="auth-btn-main" style="padding:8px 16px;width:auto" onclick="saveMgmtEdit(${i},'${esc(m.name)}')">✓ שמור</button>
        <button class="auth-btn-back" onclick="toggleMgmtEdit(${i})">ביטול</button>
      </div>
      ${isParent() && m.name !== S.user && m.joinCode ? `
      <div class="mgmt-disconnect">
        <button class="mgmt-disconnect-btn" data-disconnect="${esc(m.name)}" onclick="disconnectMemberDevices('${esc(m.name)}')">📵 ניתוק כל המכשירים של ${esc(m.name)}</button>
        <div class="mgmt-disconnect-hint">כל טלפון שמחובר בתור ${esc(m.name)} יאבד גישה, והקוד יוחלף בקוד חדש</div>
      </div>` : ''}
    </div>`;
  }).join('');

  // Populate emoji rows for each edit panel
  members.forEach((m, i) => {
    const row = el(`mgmtEditEmojiRow_${i}`);
    if (!row) return;
    row.innerHTML = EMOJI_OPTIONS.map(e =>
      `<span class="emoji-opt ${e===_mgmtEditEmoji[i]?'selected':''}" onclick="selectMgmtEditEmoji(${i},'${e}',this)">${e}</span>`
    ).join('');
  });

  // Init add-member emoji row
  const newRow = el('mgmtNewEmojiRow');
  if (newRow) {
    newRow.innerHTML = EMOJI_OPTIONS.map(e =>
      `<span class="emoji-opt ${e===_mgmtNewEmoji?'selected':''}" onclick="selectMgmtNewEmoji('${e}',this)">${e}</span>`
    ).join('');
  }
}

function toggleMgmtEdit(i) {
  const panel = el(`mgmtEditPanel_${i}`);
  const open = panel.classList.toggle('open');
  if (open) {
    el(`mgmtAddMemberForm`).classList.remove('open'); // close add form if open
  }
}
function toggleMgmtAddMember() {
  const form = el('mgmtAddMemberForm');
  const open = form.classList.toggle('open');
  if (open) {
    // close all edit panels
    getMembers().forEach((_,i) => el(`mgmtEditPanel_${i}`)?.classList.remove('open'));
    el('mgmtNewMemberName').focus();
  }
}

function selectMgmtNewEmoji(emoji, target) {
  _mgmtNewEmoji = emoji;
  el('mgmtNewEmojiRow').querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  target.classList.add('selected');
}
function selectMgmtEditEmoji(i, emoji, target) {
  _mgmtEditEmoji[i] = emoji;
  el(`mgmtEditEmojiRow_${i}`).querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  target.classList.add('selected');
  el(`mgmtEditPanel_${i}`).dataset.emoji = emoji;
}
function setMgmtNewRole(role) {
  _mgmtNewRole = role;
  el('mgmtNewRoleParent').classList.toggle('active', role==='parent');
  el('mgmtNewRoleKid').classList.toggle('active',    role==='kid');
  const pSection = el('mgmtNewParentSection');
  if (pSection) pSection.style.display = role === 'kid' ? 'none' : '';
  const section = el('mgmtNewKidSection');
  if (section) {
    section.style.display = role === 'kid' ? 'block' : 'none';
    el('mgmtNewClassNotice').innerHTML = _classNoticeHtml();
    const gradeEl = el('mgmtEditGrade_new');
    if (gradeEl && !gradeEl.options.length)
      gradeEl.innerHTML = GRADE_OPTIONS.map(g => `<option value="${g}">${g ? 'כיתה ' + g : 'כיתה...'}</option>`).join('');
  }
}
function setMgmtNewPGender(g) {
  _mgmtNewPGender = g;
  el('mgmtNewPGenderFemale')?.classList.toggle('active', g === 'female');
  el('mgmtNewPGenderMale')  ?.classList.toggle('active', g === 'male');
}
function setMgmtNewGender(g) {
  _mgmtNewGender = g;
  el('mgmtNewGenderBoy') .classList.toggle('active', g === 'boy');
  el('mgmtNewGenderGirl').classList.toggle('active', g === 'girl');
  el('mgmtNewGenderRow').classList.remove('input-error');
}
function setMgmtEditRole(i, role) {
  el(`mgmtEditPanel_${i}`).dataset.role = role;
  el(`mgmtEditRoleParent_${i}`).classList.toggle('active', role==='parent');
  el(`mgmtEditRoleKid_${i}`).classList.toggle('active',    role==='kid');
  const show = role === 'kid' ? 'block' : 'none';
  const sec = el(`mgmtSchoolSection_${i}`); if (sec) sec.style.display = show;
  const kid = el(`mgmtKidSection_${i}`);   if (kid) kid.style.display  = show;
  const par = el(`mgmtParentSection_${i}`); if (par) par.style.display = role === 'kid' ? 'none' : 'block';
}
function setMgmtPGender(i, g) {
  el(`mgmtEditPanel_${i}`).dataset.pgender = g;
  el(`mgmtPGenderFemale_${i}`)?.classList.toggle('active', g === 'female');
  el(`mgmtPGenderMale_${i}`)  ?.classList.toggle('active', g === 'male');
}
function setMgmtGender(i, g) {
  el(`mgmtEditPanel_${i}`).dataset.gender = g;
  el(`mgmtGenderBoy_${i}`) .classList.toggle('active', g === 'boy');
  el(`mgmtGenderGirl_${i}`).classList.toggle('active', g === 'girl');
}

function _markError(id) {
  const inp = el(id);
  if (!inp) return;
  inp.classList.remove('input-error');
  void inp.offsetWidth; // force reflow to restart animation
  inp.classList.add('input-error');
  inp.addEventListener('input', () => inp.classList.remove('input-error'), { once: true });
  inp.addEventListener('change', () => inp.classList.remove('input-error'), { once: true });
}

async function mgmtAddMember() {
  const name = el('mgmtNewMemberName').value.trim();
  if (!name) { _markError('mgmtNewMemberName'); return; }
  if (getMembers().find(m => m.name === name)) { el('mgmtNewMemberName').select(); return; }
  const newMember = { name, emoji: _mgmtNewEmoji, role: _mgmtNewRole };
  if (_mgmtNewRole !== 'kid' && _mgmtNewPGender) newMember.gender = _mgmtNewPGender;
  if (_mgmtNewRole === 'kid') {
    const city     = el('mgmtEditCity_new')?.value.trim()       || '';
    const school   = el('mgmtEditSchoolName_new')?.value.trim() || '';
    const grade    = el('mgmtEditGrade_new')?.value             || '';
    const classNum = el('mgmtEditClassNum_new')?.value.trim()   || '';
    const dob      = el('mgmtEditDob_new')?.value               || '';
    const missing = [
      !city          && 'mgmtEditCity_new',
      !school        && 'mgmtEditSchoolName_new',
      !grade         && 'mgmtEditGrade_new',
      !classNum      && 'mgmtEditClassNum_new',
      !dob           && 'mgmtEditDob_new',
    ].filter(Boolean);
    if (missing.length || !_mgmtNewGender) {
      missing.forEach(_markError);
      if (!_mgmtNewGender) _markError('mgmtNewGenderRow');
      el('mgmtAddError').textContent = 'יש למלא את כל שדות החובה';
      return;
    }
    el('mgmtAddError').textContent = '';
    newMember.school  = { city, name: school, grade, classNum };
    newMember.gender  = _mgmtNewGender;
    newMember.dob     = dob;
  }
  const members = [...getMembers(), newMember];
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });
  // Generate kid code if needed
  const addedMember = members[members.length - 1];
  if (addedMember.role === 'kid' && !addedMember.joinCode) {
    const code = await createKidCode(S.uid, addedMember.name);
    const updatedMembers = members.map(m => m.name === addedMember.name ? { ...m, joinCode: code } : m);
    if (familyData) familyData.members = updatedMembers;
    await fbDb.collection('families').doc(S.uid).update({ members: updatedMembers });
  }
  // Register in school class if school was set
  if (newMember.school?.city) syncKidClass(name, newMember.school, undefined, 'kid').then(() => renderMgmtCommunity());
  // Reset form
  el('mgmtNewMemberName').value = '';
  if (el('mgmtEditCity_new'))       el('mgmtEditCity_new').value = '';
  if (el('mgmtEditSchoolName_new')) el('mgmtEditSchoolName_new').value = '';
  if (el('mgmtEditGrade_new'))      el('mgmtEditGrade_new').value = '';
  if (el('mgmtEditClassNum_new'))   el('mgmtEditClassNum_new').value = '';
  _mgmtNewEmoji = EMOJI_OPTIONS[0]; _mgmtNewRole = 'parent'; _mgmtNewGender = ''; _mgmtNewPGender = '';
  el('mgmtNewPGenderFemale')?.classList.remove('active');
  el('mgmtNewPGenderMale')  ?.classList.remove('active');
  if (el('mgmtNewGenderBoy'))  el('mgmtNewGenderBoy').classList.remove('active');
  if (el('mgmtNewGenderGirl')) el('mgmtNewGenderGirl').classList.remove('active');
  if (el('mgmtEditDob_new'))   el('mgmtEditDob_new').value = '';
  el('mgmtAddMemberForm').classList.remove('open');
  renderMgmtMembers();
}

// Advance every kid with a grade by one school year.
// י"ב graduates (grade cleared). classNum is cleared (classes get reshuffled),
// and the Webtop class mapping is reset so it re-matches on the new grade.
async function mgmtAdvanceSchoolYear() {
  const isHe = getLang() === 'he';
  const members = getMembers();
  const kids = members.filter(m => m.role === 'kid' && m.school?.grade);
  if (!kids.length) return;
  const nextGrade = g => {
    const idx = GRADE_OPTIONS.indexOf(g);
    if (idx < 1) return g;                       // unknown value: leave as is
    return idx + 1 < GRADE_OPTIONS.length ? GRADE_OPTIONS[idx + 1] : '';
  };
  const lines = kids.map(k => {
    const ng = nextGrade(k.school.grade);
    return `• ${k.name}: ${k.school.grade} → ${ng || (isHe ? 'סיים/ה' : 'graduated')}`;
  }).join('\n');
  const msg = isHe
    ? `להעלות את כל הילדים כיתה?\n\n${lines}\n\nמספר הכיתה יתאפס (יש להזין מחדש), וילדים שעוברים לחטיבה/תיכון ידרשו עדכון בית ספר.`
    : `Advance all kids one grade?\n\n${lines}\n\nClass numbers will be cleared (re-enter them), and kids moving to a new school will need the school updated.`;
  if (!confirm(msg)) return;

  const oldSchools = {}, oldCodes = {};
  const updated = members.map(m => {
    if (m.role !== 'kid' || !m.school?.grade) return m;
    oldSchools[m.name] = m.school;
    oldCodes[m.name] = m.webtopClassCode;
    return { ...m, school: { ...m.school, grade: nextGrade(m.school.grade), classNum: '' } };
  });
  // New class → erase each advancing kid's Webtop homework for the old class (personal homework
  // and shared class homework are left alone; class homework expires on June 30).
  let hwPurgeExtra = {};
  Object.keys(oldSchools).forEach(name => {
    Object.assign(hwPurgeExtra, purgeKidHomework(name, updated, oldCodes[name]));
  });
  if (familyData) familyData.members = updated;
  await fbDb.collection('families').doc(S.uid).update({ members: updated, ...hwPurgeExtra });
  renderMgmtMembers();
  for (const m of updated) {
    if (!oldSchools[m.name]) continue;
    try { await syncKidClass(m.name, m.school, oldSchools[m.name], 'kid'); }
    catch (e) { console.error('advance year sync:', m.name, e); }
  }
  renderMgmtCommunity();
  if (typeof renderHomework === 'function') renderHomework();
  if (typeof _applyWebtopAutoMatch === 'function') _applyWebtopAutoMatch();
}

async function saveMgmtEdit(i, originalName) {
  const panel = el(`mgmtEditPanel_${i}`);
  const newName  = el(`mgmtEditName_${i}`).value.trim();
  const newRole  = panel.dataset.role;
  const newEmoji = panel.dataset.emoji;
  if (!newName) return;
  const oldMember = getMembers().find(m => m.name === originalName);
  // A family always keeps a parent: the only parent can't be turned into a kid
  if (oldMember?.role === 'parent' && newRole === 'kid' && getParents().length <= 1) {
    _alert(getLang() === 'he'
      ? `${esc(originalName)} הוא/היא ההורה היחיד/ה במשפחה. כדי לשנות לילד/ה, הוסיפו קודם הורה נוסף.`
      : `${esc(originalName)} is the family's only parent. Add another parent first, then change this one to a kid.`);
    return;
  }
  const oldSchool = oldMember?.school;
  const school = newRole === 'kid' ? {
    city:     (el(`mgmtEditCity_${i}`)?.value.trim()       || ''),
    name:     (el(`mgmtEditSchoolName_${i}`)?.value.trim() || ''),
    grade:    (el(`mgmtEditGrade_${i}`)?.value             || ''),
    classNum: (el(`mgmtEditClassNum_${i}`)?.value.trim()   || ''),
  } : undefined;
  const newGender = newRole === 'kid'
    ? (['boy','girl'].includes(panel.dataset.gender) ? panel.dataset.gender : null)
    : (panel.dataset.pgender || null);
  const newDob    = newRole === 'kid' ? (el(`mgmtEditDob_${i}`)?.value || '') : undefined;
  let members = getMembers().map(m => {
    if (m.name !== originalName) return m;
    const updated = { ...m, name: newName, emoji: newEmoji, role: newRole };
    if (school   !== undefined) updated.school = school;   else delete updated.school;
    if (newGender !== undefined) { if (newGender) updated.gender = newGender; else delete updated.gender; }
    if (newDob    !== undefined) { if (newDob)    updated.dob    = newDob;    else delete updated.dob; }
    return updated;
  });
  // Rename in existing data if member name changed
  if (newName !== originalName) {
    S.chores   = S.chores.map(c   => c.assignee===originalName ? {...c,assignee:newName} : c);
    S.homework = S.homework.map(h => {
      if(h.scope==='class'){
        const doneBy={...(h.doneBy||{})},doneAtBy={...(h.doneAtBy||{})};
        if(originalName in doneBy){doneBy[newName]=doneBy[originalName];delete doneBy[originalName];}
        if(originalName in doneAtBy){doneAtBy[newName]=doneAtBy[originalName];delete doneAtBy[originalName];}
        return {...h,doneBy,doneAtBy};
      }
      return h.child===originalName?{...h,child:newName}:h;
    });
    S.stars    = Object.fromEntries(Object.entries(S.stars).map(([k,v]) => [k===originalName?newName:k, v]));
    if (S.user   === originalName) S.user   = newName;
    if (S.filter === originalName) S.filter = newName;
    if (S.child  === originalName) S.child  = newName;
    localStorage.setItem('familyhub_member_' + S.uid, S.user);
  }
  let hwPurgeExtra = {};
  if (newRole === 'kid' && _classChanged(oldSchool, school)) {
    hwPurgeExtra = purgeKidHomework(newName, members, oldMember?.webtopClassCode);
  }
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({
    members, chores:S.chores, homework:S.homework, stars:S.stars, ...hwPurgeExtra,
  });
  panel.classList.remove('open');
  if (Object.keys(hwPurgeExtra).length || (newRole === 'kid' && _classChanged(oldSchool, school))) { renderHomework(); renderHome(); }
  // Generate kid code if role changed to kid and no code yet
  const savedMember = members.find(m => m.name === newName);
  if (newRole === 'kid' && !savedMember?.joinCode) {
    const code = await createKidCode(S.uid, newName);
    const membersWithCode = members.map(m => m.name === newName ? { ...m, joinCode: code } : m);
    if (familyData) familyData.members = membersWithCode;
    await fbDb.collection('families').doc(S.uid).update({ members: membersWithCode });
  }
  // Sync school class index (fire-and-forget, don't block the UI)
  syncKidClass(newName, school, oldSchool, newRole).then(() => renderMgmtCommunity());
  renderMgmtMembers();
  renderAll();
}

async function mgmtRemoveMember(name) {
  if (!await _confirm(`הסר את ${name}?`, { danger: true, okLabel: 'הסר' })) return;
  const removedMember = getMembers().find(m => m.name === name);
  if (removedMember?.role === 'kid' && removedMember?.school)
    unregisterFromClass(name, removedMember.school); // fire-and-forget
  const members = getMembers().filter(m => m.name !== name);
  S.chores   = S.chores.filter(c   => c.assignee !== name);
  S.homework = S.homework
    .filter(h => h.scope==='class' || h.child !== name)
    .map(h => {
      if(h.scope!=='class')return h;
      const doneBy={...(h.doneBy||{})},doneAtBy={...(h.doneAtBy||{})};
      delete doneBy[name];delete doneAtBy[name];
      return {...h,doneBy,doneAtBy};
    });
  const stars = { ...S.stars }; delete stars[name];
  S.stars = stars;
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members, chores:S.chores, homework:S.homework, stars:S.stars });
  renderMgmtMembers();
  renderAll();
}

// ── School Index (autocomplete) ───────────
let _cachedCities  = null;
let _cachedSchools = {}; // { [normCityId]: string[] }

function normCityId(city) {
  return (city||'').trim().toLowerCase().replace(/\s+/g,'_').replace(/[^\w\u0590-\u05FF]/g,'');
}
// Two spellings of one name (ע״ש / ע"ש, spacing around dashes) count as the same — as nameKey
// in functions/school-directory.js. Pickers show the first spelling only.
const _placeKey = s => String(s || '')
  .replace(/[\u05F4\u201C\u201D\u201E"]/g, '"').replace(/[\u05F3\u2018\u2019`']/g, "'")
  .replace(/\s*[-\u2013\u2014\u05BE]\s*/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();
function _uniqPlaces(list) {
  const seen = new Set();
  return (list || []).filter(n => { const k = _placeKey(n); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}
async function loadCities() {
  try {
    const snap = await fbDb.collection('schoolIndex').doc('cities_list').get();
    _cachedCities = _uniqPlaces(snap.exists ? (snap.data().cities||[]) : []);
  } catch(e) { _cachedCities = []; }
}
async function loadSchoolsFor(city) {
  if (!city?.trim()) return;
  const key = normCityId(city);
  if (_cachedSchools[key]) return;
  try {
    const snap = await fbDb.collection('schoolIndex').doc('schools__'+key).get();
    _cachedSchools[key] = _uniqPlaces(snap.exists ? (snap.data().schools||[]) : []);
  } catch(e) { _cachedSchools[key] = []; }
}
function isNewCity(city) {
  if (!city?.trim() || !_cachedCities) return false;
  const norm = _placeKey(city);
  return !_cachedCities.some(c => _placeKey(c) === norm);
}
function isNewSchool(city, schoolName) {
  if (!city?.trim() || !schoolName?.trim()) return false;
  const key = normCityId(city);
  const list = _cachedSchools[key];
  if (!list) return true; // not loaded yet = treat as new
  const norm = _placeKey(schoolName);
  return !list.some(s => _placeKey(s) === norm);
}

async function requestNewSchool(kidName, school, requestType) {
  // requestType: 'city' | 'school'
  // The server joins a request already waiting for the same school, or opens a new one
  const pendingId = (await fbFunctions.httpsCallable('requestSchool')({
    type: requestType, kidName, school, memberName: S.user,
  })).data.id;

  // Mark schoolPending on the member in the family doc
  const members = getMembers().map(m => {
    if (m.name !== kidName) return m;
    return { ...m, schoolPending: pendingId };
  });
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });

  // Show inline toast to the parent (not a bell notification)
  const toastMsg = requestType === 'city'
    ? `הבקשה לאישור עיר ובית ספר חדשים נשלחה — נודיע לך בהקדם 👍`
    : `הבקשה לאישור בית ספר חדש נשלחה — נודיע לך בהקדם 👍`;
  showToast(toastMsg, 'info');

  return pendingId;
}

async function updateSchoolIndex(city, schoolName) {
  if (!city?.trim()) return;
  try {
    await fbDb.collection('schoolIndex').doc('cities_list').set(
      { cities: firebase.firestore.FieldValue.arrayUnion(city.trim()) }, { merge:true }
    );
    if (schoolName?.trim()) {
      await fbDb.collection('schoolIndex').doc('schools__'+normCityId(city)).set(
        { schools: firebase.firestore.FieldValue.arrayUnion(schoolName.trim()) }, { merge:true }
      );
    }
    _cachedCities = null;
    _cachedSchools = {};
  } catch(e) { console.error('updateSchoolIndex:', e); }
}

// ── Custom autocomplete ───────────────────
let _acInput   = null;
let _acOptions = [];
let _acHideTimer = null;

function levenshtein(a, b) {
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[a.length][b.length];
}

function showAc(inputEl, options) {
  _acInput = inputEl;
  const q = (inputEl.value || '').trim();
  const ql = q.toLowerCase();

  // Exact substring matches
  const exact = q
    ? options.filter(o => o.toLowerCase().includes(ql))
    : options;

  // Fuzzy fallback — only when substring finds nothing and query ≥ 3 chars
  let fuzzy = [];
  if (q.length >= 3 && exact.length === 0) {
    const threshold = Math.max(1, Math.floor(q.length / 5));
    fuzzy = options
      .map(o => ({ o, d: levenshtein(ql, o.toLowerCase()) }))
      .filter(x => x.d <= threshold)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .map(x => x.o);
  }

  const dd = el('acDropdown');
  if (!exact.length && !fuzzy.length) { hideAc(); return; }

  const exactSlice = exact.slice(0, 8);
  _acOptions = [...exactSlice, ...fuzzy];

  Object.assign(dd.style, { display:'block', position:'fixed', zIndex:'1100' });
  _acPlace();

  const isHe = getLang() === 'he';
  const didYouMean = isHe ? 'האם התכוונת ל...' : 'Did you mean…';
  dd.innerHTML = [
    ...exactSlice.map((o, i) =>
      `<div class="ac-item" onmousedown="acPick(${i})">${esc(o)}</div>`),
    ...(fuzzy.length ? [
      `<div style="font-size:11px;color:#a0aec0;padding:5px 14px 2px;font-weight:700;border-top:1px solid #f0f4ff">${didYouMean}</div>`,
      ...fuzzy.map((o, i) =>
        `<div class="ac-item" style="color:#6a11cb" onmousedown="acPick(${exactSlice.length + i})">🔍 ${esc(o)}</div>`)
    ] : []),
  ].join('');
}
function hideAc() {
  el('acDropdown').style.display = 'none';
  _acInput = null;
}
// The list is fixed on screen, so it follows its field: placed under it again whenever the page
// (or any scrolling panel) scrolls or resizes, and closed once the field scrolls out of view.
function _acPlace() {
  const dd = el('acDropdown');
  if (!_acInput || dd.style.display === 'none') return;
  const r = _acInput.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight || !_acInput.isConnected) { hideAc(); return; }
  dd.style.top = (r.bottom + 3) + 'px';
  dd.style.left = r.left + 'px';
  dd.style.width = r.width + 'px';
}
document.addEventListener('scroll', e => { if (e.target !== el('acDropdown')) _acPlace(); }, true);
window.addEventListener('resize', _acPlace);
function scheduleHideAc() {
  _acHideTimer = setTimeout(hideAc, 150);
}
function acPick(i) {
  if (_acHideTimer) { clearTimeout(_acHideTimer); _acHideTimer = null; }
  const val = _acOptions[i];
  if (_acInput && val !== undefined) {
    _acInput.value = val;
    _acInput.dispatchEvent(new Event('input', { bubbles: true }));
  }
  hideAc();
}
async function onDeleteCityAc(inp) {
  if (!_cachedCities) await loadCities();
  showAc(inp, _cachedCities || []);
}
async function onDeleteSchoolCityAc(inp) {
  if (!_cachedCities) await loadCities();
  showAc(inp, _cachedCities || []);
  const schoolInp = el('deleteSchoolNameInput');
  if (schoolInp) {
    schoolInp.disabled = !inp.value.trim();
    if (!inp.value.trim()) schoolInp.value = '';
  }
  if (inp.value.trim()) loadSchoolsFor(inp.value);
}
async function onDeleteSchoolNameAc(inp) {
  const city = el('deleteSchoolCityInput')?.value.trim();
  if (city) await loadSchoolsFor(city);
  showAc(inp, city ? (_cachedSchools[normCityId(city)] || []) : []);
}
async function onCityAc(inp, idx) {
  if (!_cachedCities) await loadCities();
  showAc(inp, _cachedCities || []);
  const hasCity = !!inp.value.trim();
  const schoolInp = el('mgmtEditSchoolName_' + idx);
  if (schoolInp) {
    schoolInp.disabled = !hasCity;
    if (!hasCity) { schoolInp.value = ''; setClassFieldsEnabled(idx, false); }
  }
  if (hasCity) loadSchoolsFor(inp.value);
}
async function onSchoolAc(inp, idx) {
  const city = el('mgmtEditCity_' + idx)?.value.trim();
  if (city) await loadSchoolsFor(city);
  showAc(inp, city ? (_cachedSchools[normCityId(city)] || []) : []);
  setClassFieldsEnabled(idx, !!inp.value.trim());
}
function setClassFieldsEnabled(idx, enabled) {
  const grade    = el('mgmtEditGrade_'    + idx);
  const classNum = el('mgmtEditClassNum_' + idx);
  if (grade)    grade.disabled    = !enabled;
  if (classNum) classNum.disabled = !enabled;
  // Do NOT clear values when disabling — if the parent changes school name,
  // the previously chosen grade/classNum should be preserved.
}

// ── School Community ─────────────────────
function classIdFor(school) {
  if (!school?.city?.trim() || !school?.grade) return null;
  const n = s => (s||'').trim().replace(/\s+/g,' ').replace(/\//g,'-').replace(/~/g,'');
  return [n(school.city), n(school.name||''), school.grade, n(school.classNum||'')].join('~~');
}
function gradeIdFor(school) {
  if (!school?.city?.trim() || !school?.grade) return null;
  const n = s => (s||'').trim().replace(/\s+/g,' ').replace(/\//g,'-').replace(/~/g,'');
  return [n(school.city), n(school.name||''), school.grade].join('~~');
}
function schoolIdFor(school) {
  if (!school?.city?.trim() || !school?.name?.trim()) return null;
  const n = s => (s||'').trim().replace(/\s+/g,' ').replace(/\//g,'-').replace(/~/g,'');
  return [n(school.city), n(school.name)].join('~~');
}
function classMemberId(familyUid, kidName) {
  return familyUid + '__' + kidName.replace(/[^a-z0-9א-תA-Z\u0590-\u05FF]/gi,'_');
}

// ── Homework lifecycle on class change ──────────────────────
// Class-level homework (shared schoolClasses/*/homework and Webtop class items) lives until the
// first June 30 on/after it was created (end of the school year); after that it is hidden.
function _schoolYearEnd(d) {
  let e = new Date(d.getFullYear(), 5, 30, 23, 59, 59, 999);
  if (d.getTime() > e.getTime()) e = new Date(d.getFullYear() + 1, 5, 30, 23, 59, 59, 999);
  return e;
}
function _classHwExpired(h) {
  let d = h?.createdAt?.toDate ? h.createdAt.toDate()
        : (h?.date || h?.due) ? new Date(h.date || h.due)
        : (h?.scope === 'class' && h.id > 1e12) ? new Date(h.id) : null;
  if (!d || isNaN(d.getTime())) return false;
  return Date.now() > _schoolYearEnd(d).getTime();
}
// A class schedule is valid for one school year: once the first June 30 on/after its last
// update has passed, treat it as not entered (hidden, not deleted) so parents enter a new one.
function _liveSchedule(sch) {
  if (!sch) return null;
  const d = sch.updatedAt?.toDate ? sch.updatedAt.toDate() : null;
  if (d && !isNaN(d.getTime()) && Date.now() > _schoolYearEnd(d).getTime()) return null;
  return sch;
}
function _classChanged(oldSchool, newSchool) {
  const oldId = classIdFor(oldSchool);
  return !!oldId && oldId !== classIdFor(newSchool);
}
// When a kid changes class: erase their Webtop-imported homework for the old class code and
// clear the Webtop mapping. Personal homework (tasks the parents assigned) is NEVER touched —
// it is only removed when a user deletes it. Shared class homework is NOT deleted either (other
// families depend on it) — it just stops showing for this kid (their class id changed) and
// expires at the next June 30.
// Mutates `members` / _webtopHomework in memory; returns extra fields for the families-doc update.
function purgeKidHomework(kidName, members, oldWebtopCode) {
  const kid = members.find(m => m.name === kidName);
  if (kid) delete kid.webtopClassCode;
  const extra = {};
  if (oldWebtopCode && !members.some(m => m.name !== kidName && m.webtopClassCode === oldWebtopCode)) {
    _webtopHomework = _webtopHomework.filter(h => h.classCode !== oldWebtopCode);
    extra.webtopHomework = _webtopHomework;
    // (the family's checks are kept: the same homework can still show from the class's shared
    // copy — after a school merge it's the same class under another name)
  }
  return extra;
}

// Shown wherever a parent puts a kid in a class: what registerInClass (below) lets the class's other
// families see. Keep the two, and section 2 of privacy.html, in step.
function _classNoticeHtml() {
  return `<div class="class-notice"><span aria-hidden="true">👥</span><span>המשפחות האחרות בכיתה יראו את שם הילד/ה, שם המשפחה, המין ותאריך הלידה. <button type="button" onclick="openPrivacy()">מדיניות הפרטיות</button></span></div>`;
}

async function registerInClass(kidName, school) {
  const classId = classIdFor(school);
  if (!classId || !S.uid) return;
  await fbDb.collection('schoolClasses').doc(classId).set(
    { city:school.city, schoolName:school.name||'', grade:school.grade, classNum:school.classNum||'' },
    { merge: true }
  );
  const kidMember = getMembers().find(m => m.name === kidName);
  const memberDoc = {
    kidName, familyUid: S.uid,
    familyName: familyData?.familyName || '',
    addedAt: firebase.firestore.FieldValue.serverTimestamp(),
  };
  if (kidMember?.gender) memberDoc.gender = kidMember.gender;
  if (kidMember?.dob)    memberDoc.dob    = kidMember.dob;
  await fbDb.collection('schoolClasses').doc(classId)
    .collection('members').doc(classMemberId(S.uid, kidName)).set(memberDoc);
  updateSchoolIndex(school.city, school.name); // fire-and-forget
}

async function unregisterFromClass(kidName, school) {
  const classId = classIdFor(school);
  if (!classId || !S.uid) return;
  await fbDb.collection('schoolClasses').doc(classId)
    .collection('members').doc(classMemberId(S.uid, kidName)).delete();
}

async function syncKidClass(kidName, newSchool, oldSchool, newRole) {
  // Check for new city/school FIRST — before classIdFor, which requires grade.
  // A parent can change school name without grade being re-entered.
  if (newRole === 'kid' && newSchool?.city) {
    if (!_cachedCities) await loadCities();
    // Typed with another spelling of a listed city / school (ע"ש for ע״ש)? Use the listed one,
    // so the kid lands in the same class as everyone else there.
    const city = _cachedCities.find(c => _placeKey(c) === _placeKey(newSchool.city)) || newSchool.city;
    await loadSchoolsFor(city);
    const name = newSchool.name ? ((_cachedSchools[normCityId(city)] || []).find(n => _placeKey(n) === _placeKey(newSchool.name)) || newSchool.name) : newSchool.name;
    if (city !== newSchool.city || name !== newSchool.name) {
      newSchool = { ...newSchool, city, name };
      const members = getMembers().map(m => m.name === kidName ? { ...m, school: newSchool } : m);
      if (familyData) familyData.members = members;
      await fbDb.collection('families').doc(S.uid).update({ members }).catch(() => {});
    }

    const cityNew   = isNewCity(newSchool.city);
    const schoolNew = newSchool.name && !cityNew && isNewSchool(newSchool.city, newSchool.name);

    if (cityNew || schoolNew) {
      const oldId = classIdFor(oldSchool);
      const newId = classIdFor(newSchool);
      if (oldId && oldId !== newId) await unregisterFromClass(kidName, oldSchool);
      await requestNewSchool(kidName, newSchool, cityNew ? 'city' : 'school');
      return;
    }
  }

  const oldId = classIdFor(oldSchool);
  const newId = classIdFor(newSchool);
  if (oldId && oldId !== newId) await unregisterFromClass(kidName, oldSchool);
  if (newRole === 'kid' && newId) {
    await registerInClass(kidName, newSchool);
  }
}

async function fetchClassmates(school) {
  const classId = classIdFor(school);
  if (!classId) return [];
  try {
    const snap = await fbDb.collection('schoolClasses').doc(classId).collection('members').get();
    return snap.docs.map(d => d.data()).filter(m => m.familyUid !== S.uid);
  } catch(e) { console.error('fetchClassmates:', e); return []; }
}

async function renderMgmtCommunity() {
  const container = el('mgmtCommunityList');
  if (!container) return;
  const kidsWithSchool = getKids()
    .map(name => getMembers().find(m => m.name === name))
    .filter(m => m?.school?.city && m?.school?.grade);
  if (!kidsWithSchool.length) {
    container.innerHTML = `<div class="empty">יש לשייך ילדים לבית ספר כדי לראות קהילה</div>`;
    return;
  }
  container.innerHTML = `<div class="empty" style="padding:8px">טוען...</div>`;
  const results = await Promise.all(kidsWithSchool.map(async kid => ({
    kid, classmates: await fetchClassmates(kid.school)
  })));
  container.innerHTML = results.map(({ kid, classmates }) => {
    const s = kid.school;
    const classLabel = [s.city, s.name, s.grade ? 'כיתה '+s.grade+(s.classNum?'\''+s.classNum:'') : ''].filter(Boolean).join(', ');
    return `<div class="comm-kid-block">
      <div class="comm-kid-header">
        <div style="width:34px;height:34px;border-radius:50%;overflow:hidden;background:#f0f4ff;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${getAvatar(kid.name)}</div>
        <div class="comm-kid-info">
          <div class="comm-kid-name">${esc(kid.name)}</div>
          <div class="comm-class-label">🏫 ${esc(classLabel)}</div>
        </div>
        <span class="comm-count">${classmates.length} ${classmates.length===1?'משפחה':'משפחות'}</span>
      </div>
      ${classmates.length ? classmates.map(c=>`
        <div class="comm-mate">
          ${_ico.fam}
          <span class="comm-mate-family">${esc(c.familyName||'משפחה')}</span>
          <span class="comm-mate-kid">${esc(c.kidName)}</span>
        </div>`).join('')
      : `<div style="font-size:12px;color:#a0aec0;padding:4px 0">אין עדיין ילדים מהכיתה ב-FamilyHub</div>`}
    </div>`;
  }).join('');
}

// ── Community Tab ─────────────────────────
const _DEFAULT_EVENT_TYPES = [
  { id:'birthday',     icon:'🎂', labelHe:'יום הולדת', labelEn:'Birthday',    mDate:true,  mTime:true,  mLoc:true,  hasGenderFilter:true,  illustration:'event-icons/birthday.png' },
  { id:'trip',         icon:'🚌', labelHe:'טיול',       labelEn:'Trip',        mDate:true,  mTime:false, mLoc:false, hasGenderFilter:false, illustration:'event-icons/trip.png' },
  { id:'party',        icon:'🎉', labelHe:'מסיבה',      labelEn:'Party',       mDate:true,  mTime:true,  mLoc:true,  hasGenderFilter:false, illustration:'event-icons/party.png' },
  { id:'announcement', icon:'📢', labelHe:'הודעה',      labelEn:'Announcement',mDate:false, mTime:false, mLoc:false, hasGenderFilter:false, illustration:'event-icons/announcement.png' },
  { id:'other',        icon:'📝', labelHe:'אחר',         labelEn:'Other',       mDate:false, mTime:false, mLoc:false, hasGenderFilter:false, illustration:'event-icons/other.png' },
  // 'classEvent' also appears elsewhere as an unrelated FCM notification-type tag and an unrelated
  // calendar-merge boolean flag — same string, different namespace, no functional collision.
  { id:'classEvent',   icon:'📅', labelHe:'אירוע כיתתי', labelEn:'Class event', mDate:true,  mTime:true,  mLoc:true,  hasGenderFilter:false, illustration:'event-icons/class-event.png' },
];
let _eventTypesCfg = _DEFAULT_EVENT_TYPES.map(t => ({ ...t, enabled:true }));
let _evtCfgLoaded  = false;

async function loadEventTypesCfg() {
  try {
    const snap  = await fbDb.collection('appConfig').doc('eventTypes').get();
    const saved = (snap.exists && Array.isArray(snap.data().types)) ? snap.data().types : [];
    if (!saved.length) return; // no saved doc (or empty) — keep in-memory defaults as-is

    const savedById = new Map(saved.map(t => [t.id, t]));
    // Base: current code defaults (so a new field like `illustration`, or a brand-new type like
    // `classEvent`, automatically reaches families whose appConfig/eventTypes doc already exists).
    // Overlay: saved per-type overrides (icon/label/flags/enabled edits made via the admin UI).
    _eventTypesCfg = _DEFAULT_EVENT_TYPES.map(def => {
      const override = savedById.get(def.id);
      return override ? { ...def, ...override } : { ...def, enabled: true };
    });
    // Preserve fully-custom types added via the admin "+ הוסף סוג אירוע" button (their id isn't
    // in _DEFAULT_EVENT_TYPES at all, so the map() above never sees them).
    const defaultIds = new Set(_DEFAULT_EVENT_TYPES.map(d => d.id));
    saved.filter(t => !defaultIds.has(t.id)).forEach(t => _eventTypesCfg.push(t));
  } catch(e) { /* keep defaults */ }
}
async function _saveEventTypesCfg() {
  await fbDb.collection('appConfig').doc('eventTypes').set({ types: _eventTypesCfg });
}
const getEventTypes = () => _eventTypesCfg.filter(t => t.enabled !== false);

function eventTypeIcon(type) { return _eventTypesCfg.find(e=>e.id===type)?.icon || '📝'; }
function eventTypeName(type) {
  const cfg = _eventTypesCfg.find(e => e.id === type);
  if (cfg) return getLang() === 'he' ? (cfg.labelHe || cfg.id) : (cfg.labelEn || cfg.labelHe || cfg.id);
  return type;
}
function eventTypeIllustration(type) {
  return _eventTypesCfg.find(e=>e.id===type)?.illustration || 'event-icons/other.png';
}
function classLabelFromId(classId) {
  if (!classId) return '';
  const [city, school, grade, classNum] = classId.split('~~');
  return `${school || city} · כיתה ${grade || ''}${classNum ? "'" + classNum : ''}`;
}

function classLabelFor(school) {
  if (!school) return '';
  const parts = [school.city, school.name];
  if (school.grade) parts.push('כיתה ' + school.grade + (school.classNum ? '\'' + school.classNum : ''));
  return parts.filter(Boolean).join(', ');
}
// Community posts without a date (announcements and the like) stay on the wall for an
// admin-chosen time after they were posted (appConfig/featureFlags.undatedPostDays).
const UNDATED_POST_DAY_OPTIONS = [{d:3,label:'3 ימים'},{d:7,label:'שבוע'},{d:14,label:'שבועיים'},{d:30,label:'חודש'},{d:90,label:'3 חודשים'}];
const UNDATED_POST_DEFAULT_DAYS = 30;
const _undatedPostDays = () => Number(_featureFlags?.undatedPostDays) || UNDATED_POST_DEFAULT_DAYS;
// Is a community post still shown? Dated: its date hasn't passed. Undated: posted within the
// admin's window (a post the server hasn't stamped yet — just published — counts as new).
function postStillShown(ev) {
  if (ev?.date) return isEventUpcoming(ev.date);
  const c = ev?.createdAt;
  const ms = c?.toMillis ? c.toMillis() : typeof c?.seconds === 'number' ? c.seconds * 1000 : typeof c === 'number' ? c : null;
  return ms == null || Date.now() - ms < _undatedPostDays() * 864e5;
}
function isEventUpcoming(dateStr) {
  if (!dateStr) return true;
  const [y,m,d] = dateStr.split('-').map(Number);
  return new Date(y, m-1, d+1) >= new Date();
}
function timeAgo(ts) {
  if (!ts) return '';
  const d = ts?.toDate ? ts.toDate() : (ts instanceof Date ? ts : new Date(ts));
  const mins = Math.round((Date.now() - d.getTime()) / 60000);
  if (mins < 2)   return 'עכשיו';
  if (mins < 60)  return `לפני ${mins} דק'`;
  const h = Math.floor(mins / 60);
  if (h < 24)     return `לפני ${h} שע'`;
  const days = Math.floor(h / 24);
  if (days === 1) return 'אתמול';
  if (days < 7)   return `לפני ${days} ימים`;
  return fmtDate(_ymd(d));
}
function fmtEventDate(dateStr) {
  if (!dateStr) return '';
  const [y,m,d] = dateStr.split('-').map(Number);
  const date = new Date(y, m-1, d);
  const today = new Date(); today.setHours(0,0,0,0);
  const diff = Math.round((date - today) / 86400000);
  if (diff === 0) return t('todayLabel');
  if (diff === 1) return t('commTomorrow');
  if (diff > 1 && diff <= 14) return t('commInDays', diff);
  if (diff < 0 && diff >= -7) return t('commDaysAgo', -diff);
  return date.toLocaleDateString(t('locale'), {month:'short', day:'numeric'});
}

let _commCache       = {}; // { [classId]: { classmates, events, loadedAt, error? } }
let _commListeners   = {}; // { [classId]: [unsubFn, ...] }
let _commAddOpen     = {}; // { [classId]: bool }
let _commSchedEditOpen = {}; // { [classId]: bool }
let _commSchedDraft    = {}; // { [classId]: { rows, grid: { [dayKey]: [subject, ...] } } }
const _SCHEDULE_DAYS = [
  { key:'sunday',    he:'ראשון', en:'Sun' },
  { key:'monday',    he:'שני',   en:'Mon' },
  { key:'tuesday',   he:'שלישי', en:'Tue' },
  { key:'wednesday', he:'רביעי', en:'Wed' },
  { key:'thursday',  he:'חמישי', en:'Thu' },
  { key:'friday',    he:'שישי',  en:'Fri' },
];
let _commVisibleCids = []; // cids currently rendered in community tab
let _commVisibleKids = []; // { name, cid } for kids currently rendered

function _unsubCommClass(cid) {
  (_commListeners[cid] || []).forEach(fn => fn());
  delete _commListeners[cid];
}
function unsubscribeAllComm() {
  Object.keys(_commListeners).forEach(_unsubCommClass);
}

// Posts that arrived while the app is open (someone else's) emerge: a slide-in for a minute
const _commNewPostAt = {};
function _commNoteNewPosts(snap) {
  snap.docChanges().forEach(ch => {
    if (ch.type !== 'added') return;
    if (ch.doc.data()?.postedBy?.familyUid === S.uid) return;
    _commNewPostAt[ch.doc.id] = Date.now();
  });
}
const _commPostIsNew = id => Date.now() - (_commNewPostAt[id] || 0) < 60000;
const _commPostAnimated = new Set(); // slide in once; later re-renders keep only the "חדש" tag

function subscribeToCommClass(cid) {
  if (_commListeners[cid]) return; // already subscribed
  _commListeners[cid] = [];
  const rerender = () => { if (S.tab === 'community') renderCommunity(); };

  // Live: class schedule (מערכת שעות) — shared by all parents in the class
  _commListeners[cid].push(
    fbDb.collection('schoolClasses').doc(cid)
      .onSnapshot(snap => {
        if (!_commCache[cid]) return;
        _commCache[cid].schedule = _liveSchedule(snap.data()?.schedule);
        _commCache[cid].syncConnected = !!snap.data()?.syncConnectedAt;
        _commCache[cid].lastSyncAt = snap.data()?.lastSyncAt?.toMillis?.() || null;
        rerender();
      }, e => console.warn('[community] schedule:', e.code))
  );

  // Live: class, grade and school posts. New ones (after the first load) emerge in the feed —
  // the push notification for them comes from the server (onClass/Grade/SchoolEventCreated).
  const parts = cid.split('~~');
  const gid = parts.length >= 3 && parts[2] ? parts.slice(0, 3).join('~~') : null;
  const sid = parts.length >= 2 && parts[1] ? parts.slice(0, 2).join('~~') : null;
  const livePosts = (ref, key, scope, scopeId) => {
    let first = true;
    _commListeners[cid].push(ref.orderBy('date').onSnapshot(snap => {
      if (!_commCache[cid]) return;
      if (!first) _commNoteNewPosts(snap);
      first = false;
      _commCache[cid][key] = snap.docs.map(d => ({ id: d.id, ...d.data(), scope, scopeId }));
      if (key === 'events') syncCommAutoEvents();
      rerender();
    }, e => console.warn('[community] ' + key + ':', e.code)));
  };
  livePosts(fbDb.collection('schoolClasses').doc(cid).collection('events'), 'events', 'class', cid);

  if (gid) livePosts(fbDb.collection('schoolGrades').doc(gid).collection('events'), 'gradeEvents', 'grade', gid);
  if (sid) livePosts(fbDb.collection('schools').doc(sid).collection('events'), 'schoolEvents', 'school', sid);

  // Live: the class's shared synced homework (Webtop / Mashov imports by any family in the class)
  const _syncedSince = new Date(Date.now() - 150 * 864e5).toISOString().slice(0, 10);
  _commListeners[cid].push(
    fbDb.collection('schoolClasses').doc(cid).collection('syncedHomework').where('date', '>=', _syncedSince)
      .onSnapshot(snap => {
        if (!_commCache[cid]) return;
        _commCache[cid].syncedHw = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        if (S.tab === 'homework') renderHomework();
        if (S.tab === 'home') renderHome();
      }, e => console.warn('[community] syncedHomework:', e.code))
  );

  // Live: pending events (committee / admin)
  if (isCommitteeFor(cid)) {
    _commListeners[cid].push(
      fbDb.collection('schoolClasses').doc(cid).collection('pendingEvents')
        .onSnapshot(snap => {
          if (!_commCache[cid]) return;
          _commCache[cid].pendingEvents = snap.docs.map(d => ({id:d.id,...d.data()}))
            .sort((a,b) => (a.createdAt?.toMillis?.()||0) - (b.createdAt?.toMillis?.()||0));
          rerender();
        }, e => console.warn('[community] pendingEvents:', e.code))
    );
  }

  // Live: committee applications
  _commListeners[cid].push(
    fbDb.collection('committeeApplications')
      .where('classId','==',cid).where('status','==','pending')
      .onSnapshot(snap => {
        if (!_commCache[cid]) return;
        _commCache[cid].applications = snap.docs.map(d => ({id:d.id,...d.data()}));
        rerender();
      }, e => console.warn('[community] applications:', e.code))
  );

  // Live: my own applications regardless of status — lets the applicant see the
  // outcome (approved/denied) even after it leaves the pending list above.
  if (isParent()) {
    _commListeners[cid].push(
      fbDb.collection('committeeApplications')
        .where('classId','==',cid).where('applicantUid','==',S.uid)
        .onSnapshot(snap => {
          if (!_commCache[cid]) return;
          _commCache[cid].myApps = snap.docs.map(d => ({id:d.id,...d.data()}))
            .sort((a,b) => (b.appliedAt?.toMillis?.()||0) - (a.appliedAt?.toMillis?.()||0));
          rerender();
        }, e => console.warn('[community] myApps:', e.code))
    );
  }

  // Live: class members — updates classmates list in real-time and notifies on new joins
  let _membersInited = false;
  _commListeners[cid].push(
    fbDb.collection('schoolClasses').doc(cid).collection('members')
      .onSnapshot(snap => {
        if (!_commCache[cid]) return;
        const all = snap.docs.map(d => d.data()).filter(m => m.familyUid !== S.uid);
        if (!_membersInited) {
          _membersInited = true;
          _commCache[cid].classmates = all;
        } else {
          const prev = new Set(_commCache[cid].classmates.map(m => m.familyUid + '__' + (m.kidName||m.name)));
          all.forEach(m => {
            const key = m.familyUid + '__' + (m.kidName||m.name);
            if (!prev.has(key)) {
              const isHe = getLang() === 'he';
              fbDb.collection('families').doc(S.uid).collection('notifications').add({
                type: 'class_member_joined',
                message: isHe
                  ? `🎉 ${esc(m.kidName||m.name)} הצטרף/ה לכיתה!`
                  : `🎉 ${esc(m.kidName||m.name)} joined the class!`,
                dismissed: false,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
              }).catch(() => {});
            }
          });
          _commCache[cid].classmates = all;
          // Admin: the new family's parents and committee roles too
          if (isAdmin() && all.length) _fetchClassmateRoles(cid).then(r => { if (_commCache[cid]) { _commCache[cid].classmateRoles = r; rerender(); } });
        }
        rerender();
      }, e => console.warn('[community] members:', e.code))
  );

  // Live: class-level homework — shared across every family in this class
  _commListeners[cid].push(
    fbDb.collection('schoolClasses').doc(cid).collection('homework').orderBy('createdAt')
      .onSnapshot(snap => {
        if (!_commCache[cid]) return;
        _commCache[cid].homework = snap.docs.map(d => ({id:d.id,...d.data()}));
        if (S.tab === 'homework') renderHomework();
        if (S.tab === 'home') renderHome();
        rerender();
      }, e => console.warn('[community] homework:', e.code))
  );
}

// Admin: each classmate family's parents and committee roles (getClassParents)
async function _fetchClassmateRoles(cid) {
  const classmateRoles = {};
  try {
    const raw = await fbFunctions.httpsCallable('getClassParents')({ classId: cid });
    Object.entries(raw.data || {}).forEach(([familyUid, info]) => {
      const legacyComm = info.legacyComm || [];
      classmateRoles[familyUid] = {
        parents: (info.parents || []).map(m => {
          const perMember = m.committeeClasses;
          const isComm = Array.isArray(perMember)
            ? (perMember.includes(cid) || perMember.includes('*'))
            : (legacyComm.includes(cid) || legacyComm.includes('*'));
          return { name: m.name, emoji: m.emoji || '👤', isCommittee: isComm };
        }),
        legacyComm,
      };
    });
  } catch(e) { console.warn('getClassParents failed:', e.message); }
  return classmateRoles;
}

async function loadCommunityData(kidsWithSchool) {
  // Only load classes that don't have an active listener yet
  const toLoad = kidsWithSchool.filter(kid => {
    const cid = classIdFor(kid.school);
    return cid && !_commListeners[cid];
  });
  await Promise.all(toLoad.map(async kid => {
    const cid = classIdFor(kid.school);
    const gid = gradeIdFor(kid.school);
    const sid = schoolIdFor(kid.school);
    const safeGet = q => q.get().catch(() => ({docs:[]}));
    try {
      // Fetch static data once (classmates, grade events, school events rarely change)
      const [membersSnap, gradeSnap, schoolSnap, classDocSnap] = await Promise.all([
        fbDb.collection('schoolClasses').doc(cid).collection('members').get(),
        gid ? safeGet(fbDb.collection('schoolGrades').doc(gid).collection('events').orderBy('date')) : Promise.resolve({docs:[]}),
        sid ? safeGet(fbDb.collection('schools').doc(sid).collection('events').orderBy('date')) : Promise.resolve({docs:[]}),
        fbDb.collection('schoolClasses').doc(cid).get().catch(() => null),
      ]);
      const classmates = membersSnap.docs.map(d=>d.data()).filter(m=>m.familyUid!==S.uid);
      // Fetch classmate roles (admin-only)
      // classmateRoles: { [familyUid]: { parents: [{name, emoji, isCommittee}], legacyComm } }
      const classmateRoles = (isAdmin() && classmates.length) ? await _fetchClassmateRoles(cid) : {};
      // Seed cache with static data; live fields start empty — onSnapshot fills them.
      // Merge onto any existing cache rather than replacing it outright: loadCommunityData
      // can be called more than once for the same class before the first call's listeners
      // are registered (e.g. Home tab's upcoming-events refresh racing the Homework tab's
      // lazy-load), and replacing wholesale would wipe out live data an earlier call's
      // listener already populated (e.g. class homework arriving before this resolves).
      const prevCache = _commCache[cid] || {};
      _commCache[cid] = {
        ...prevCache,
        classmates,
        classmateRoles,
        events:        prevCache.events        || [],
        gradeEvents:   gradeSnap.docs.map(d=>({id:d.id,...d.data(),scope:'grade',scopeId:gid})),
        schoolEvents:  schoolSnap.docs.map(d=>({id:d.id,...d.data(),scope:'school',scopeId:sid})),
        pendingEvents: prevCache.pendingEvents  || [],
        applications:  prevCache.applications  || [],
        homework:      prevCache.homework      || [],
        syncedHw:      prevCache.syncedHw      || [],
        schedule:      _liveSchedule(classDocSnap?.data()?.schedule),
        syncConnected: !!classDocSnap?.data()?.syncConnectedAt,
        lastSyncAt:    classDocSnap?.data()?.lastSyncAt?.toMillis?.() || null,
        loadedAt:      Date.now(),
      };
      syncCommAutoEvents();
      // Start live listeners for events / pending events / applications
      subscribeToCommClass(cid);
    } catch(e) {
      console.error('loadCommunityData error (classId=' + cid + '):', e);
      _commCache[cid] = { classmates:[], classmateRoles:{}, events:[], gradeEvents:[], schoolEvents:[], pendingEvents:[], applications:[], myApps:[], homework:[], schedule:null, loadedAt:Date.now(), error: e.code||e.message };
    }
  }));
}

function scopeBadge(scope) {
  if (!scope || scope === 'class') return ''; // class is the default — no badge needed
  if (scope === 'grade')  return `<span class="scope-badge scope-grade">${t('commScopeGrade')}</span>`;
  if (scope === 'school') return `<span class="scope-badge scope-school">${t('commScopeSchool')}</span>`;
  return '';
}
// Colored initial avatar for posters from other families
function _authorAvatar(name) {
  const palette = ['#6C8CFF','#FFB86B','#6DD3A0','#f093fb','#fa709a','#4facfe','#f9d423','#667eea'];
  const color = palette[(name||'?').charCodeAt(0) % palette.length];
  const letter = (name||'?')[0].toUpperCase();
  return `<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:${color}22;color:${color};font-size:18px;font-weight:800;border-radius:50%">${letter}</span>`;
}

// Resolves "whose family is this" for an attendee familyUid into display avatar+label,
// reusing the same lookup renderPostCard already does for the post author.
function _myKidInClass(cid) {
  return getKids().map(n=>getMembers().find(m=>m.name===n)).find(m=>classIdFor(m?.school)===cid);
}
// "<first name> <first letter of last name>." — e.g. "נויה זילכה" -> "נויה ז."
function _chipTooltipName(firstName, lastName) {
  const first = (firstName || '').trim();
  const lastInitial = (lastName || '').trim()[0];
  return [first, lastInitial ? lastInitial + '.' : ''].filter(Boolean).join(' ');
}
function _familyAvatarForUid(uid, cid) {
  if (uid === S.uid) {
    const myKid = _myKidInClass(cid);
    const name = myKid?.name || S.user;
    return { html: getAvatar(name), label: name, tooltip: _chipTooltipName(name, familyData?.familyName) };
  }
  const mate = (_commCache[cid]?.classmates || []).find(c => c.familyUid === uid);
  const label = mate?.kidName || mate?.familyName || '?';
  return { html: _authorAvatar(label), label, tooltip: _chipTooltipName(mate?.kidName || label, mate?.familyName) };
}

// Tap-to-show-tooltip for touch devices (hover doesn't fire reliably there). Tapping a chip
// opens its tooltip; any next tap anywhere — the same chip, a different one, or elsewhere —
// closes whatever is open, via the document-level listener below.
function _attendChipTap(e, chipEl) {
  e.stopPropagation();
  const open = document.querySelector('.post-card-attend-chip.tt-open');
  if (open) open.classList.remove('tt-open');
  if (open !== chipEl) chipEl.classList.add('tt-open');
}
document.addEventListener('click', () => {
  document.querySelectorAll('.post-card-attend-chip.tt-open').forEach(el => el.classList.remove('tt-open'));
});

function _attendSectionHtml(ev, scope, scopeId, cid) {
  if (!ev.date) return ''; // doesn't apply to date-less announcement/other posts
  if (ev.rsvp === false) return ''; // creator opted out of attendance confirmations
  const attendees = ev.attendees || [];
  const readOnly  = isKid() && _isOwner();
  const iAttend   = attendees.includes(S.uid);
  const shown     = attendees.slice(0, 6).map(uid => _familyAvatarForUid(uid, cid));
  const overflow  = attendees.length - shown.length;
  return `<div class="post-card-attend post-card-info-panel">
    <div class="post-card-attend-top">
      <div class="post-card-attend-label-col">
        <div class="post-card-section-label">${t('commWhosAttending')}</div>
        <div class="post-card-attend-hint">${t('commAttendHint')}</div>
      </div>
      ${attendees.length ? `<div class="post-card-attend-count">${attendees.length} ${t('commAttendingCount')}</div>` : '<div></div>'}
    </div>
    <div class="post-card-attend-row">
      <button class="post-card-attend-btn${iAttend ? ' post-card-attend-active' : ''}${readOnly ? ' post-attend-readonly' : ''}"
        ${readOnly ? '' : `onclick="toggleAttendance('${scope}','${scopeId}','${ev.id}')"`}>
        ${iAttend ? '✓' : '🙋'} ${t('commImAttending')}
      </button>
      <div class="post-card-attend-avatars">
        ${shown.map(a => `<span class="post-card-attend-chip" onclick="_attendChipTap(event, this)">
          <span class="post-card-attend-avatar">${a.html}</span>
          ${a.tooltip ? `<span class="post-card-attend-tooltip">${esc(a.tooltip)}</span>` : ''}
        </span>`).join('')}
        ${overflow > 0 ? `<span class="post-card-attend-more" dir="ltr">+${overflow}</span>` : ''}
      </div>
    </div>
  </div>`;
}

function _celebrantsHtml(ev) {
  if (!ev.celebrants?.length) return '';
  return `<div class="post-card-celebrants">
    <div class="post-card-section-label">${t('commWhosCelebrating')}</div>
    <div class="post-card-celebrants-grid">
      ${ev.celebrants.slice(0, 3).map(c => `
        <div class="post-card-celebrant">
          <span class="post-card-celebrant-avatar">${_authorAvatar(c.kidName)}</span>
          <span class="post-card-celebrant-name">${esc(c.kidName)}</span>
          ${c.paybox ? `<a class="post-card-celebrant-paybox" href="${esc(c.paybox)}" target="_blank" rel="noopener noreferrer">${t('commPayboxGift')}</a>` : ''}
        </div>`).join('')}
    </div>
  </div>`;
}

function renderPostCard(ev, cid) {
  const cache    = _commCache[cid] || {};
  const canDel   = isParent() && ev.postedBy?.familyUid === S.uid;
  const sid      = ev.scopeId || cid;
  const scope    = ev.scope || 'class';
  const author   = personFullName(ev.postedBy) || 'הורה';
  // Poster's child: look up by familyUid in classmates
  const classmate = cache.classmates?.find(c => c.familyUid === ev.postedBy?.familyUid);
  const kidName   = classmate?.kidName || '';
  const ago      = timeAgo(ev.createdAt);
  const avatarHtml   = ev.postedBy?.familyUid === S.uid
    ? getAvatar(ev.postedBy.firstName)
    : _authorAvatar(ev.postedBy?.firstName || '?');

  const scopeTag = scopeBadge(scope);
  const fresh = _commPostIsNew(ev.id);
  const animate = fresh && !_commPostAnimated.has(ev.id);
  if (animate) _commPostAnimated.add(ev.id);
  return `<div class="post-card${animate ? ' post-emerge' : ''}" data-ev-id="${ev.id}" data-cid="${esc(cid)}">
    <div class="post-card-header">
      <div class="post-card-avatar">${avatarHtml}</div>
      <div class="post-card-meta">
        <div class="post-card-author">${esc(author)}</div>
        ${kidName ? `<div class="post-card-child">${esc(kidName)}</div>` : ''}
        <div class="post-card-sub">${esc(classLabelFromId(cid))}${ago ? ' · ' + ago : ''}${scopeTag ? ' ' + scopeTag : ''}</div>
      </div>
      ${canDel ? `<button class="post-card-del" onclick="deleteClassEvent('${scope}','${sid}','${ev.id}')">×</button>` : ''}
    </div>
    <div class="post-card-body">
      <div class="post-card-top-row">
        <div class="post-card-illustration"><img src="${eventTypeIllustration(ev.type)}" alt="" loading="lazy"></div>
        <div class="post-card-top-text">
          <span class="post-card-type-badge">${eventTypeIcon(ev.type)} ${esc(eventTypeName(ev.type))}</span>${fresh ? '<span class="hw-new-tag post-new-tag">חדש</span>' : ''}
          <div class="post-card-title">${esc(ev.title)}</div>
          ${ev.note ? `<div class="post-card-note">${_linkify(ev.note)}</div>` : ''}
        </div>
      </div>
      ${(ev.location || ev.date || ev.time) ? `<div class="post-card-info-panel">
        ${ev.location ? `<div class="post-card-info-item">
          <span class="post-card-info-badge post-card-info-badge-pin">${_ico.pin}</span>
          <div class="post-card-info-text"><div>${esc(ev.location)}</div><a class="post-card-info-link" href="https://waze.com/ul?q=${encodeURIComponent(ev.location)}&navigate=yes" target="_blank" rel="noopener noreferrer">${t('commNavigate')}</a></div>
        </div>` : ''}
        ${ev.date ? `<div class="post-card-info-item"><span class="post-card-info-badge post-card-info-badge-date">${_ico.calendar}</span><div class="post-card-info-text">${fmtEventDate(ev.date)}</div></div>` : ''}
        ${ev.time ? `<div class="post-card-info-item"><span class="post-card-info-badge post-card-info-badge-clock">${_ico.clock}</span><div class="post-card-info-text">${esc(ev.time)}</div></div>` : ''}
      </div>` : ''}
      ${_eventPhotoHtml(ev)}
      ${_eventLinkHtml(ev.payboxUrl)}
      ${_eventListLinkHtml(ev)}
    </div>
    ${_celebrantsHtml(ev)}
    ${_attendSectionHtml(ev, scope, sid, cid)}
    <div class="post-card-reactions">
      ${_reactionBtns(ev, scope, sid)}
    </div>
  </div>`;
}

const _REACTIONS = [
  { key: 'thumbsUp', emoji: '👍' },
  { key: 'heart',    emoji: '❤️' },
  { key: 'party',    emoji: '🎉' },
];

function _reactionBtns(ev, scope, sid) {
  const readOnly = isKid() && _isOwner(); // parent switched to kid view — not a real kid account
  return _REACTIONS.map(r => {
    // backward compat: treat likedBy as heart
    const arr = r.key === 'heart'
      ? [...(ev.reactions?.heart || []), ...(ev.likedBy || [])]
        .filter((v, i, a) => a.indexOf(v) === i)  // dedupe
      : (ev.reactions?.[r.key] || []);
    const active = arr.includes(S.uid);
    const count  = arr.length;
    return `<button class="post-reaction${active ? ' post-reaction-active' : ''}${readOnly ? ' post-reaction-readonly' : ''}"
      data-reaction="${r.key}"
      ${readOnly ? '' : `onclick="toggleReaction('${scope}','${sid}','${ev.id}','${r.key}')"`}>
      <span class="post-reaction-emoji">${r.emoji}</span>${count ? `<span class="post-reaction-count">${count}</span>` : ''}
    </button>`;
  }).join('');
}

// Small confetti burst from a reaction button's center — purely decorative, no assets/libraries.
function _spawnReactionConfetti(btn) {
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#C77DFF', '#FF922B'];
  const count = 7;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'reaction-confetti-dot';
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
    const dist = 18 + Math.random() * 14;
    dot.style.setProperty('--dx', (Math.cos(angle) * dist) + 'px');
    dot.style.setProperty('--dy', (Math.sin(angle) * dist) + 'px');
    dot.style.background = colors[i % colors.length];
    dot.style.left = cx + 'px';
    dot.style.top = cy + 'px';
    document.body.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
  }
}

async function toggleReaction(scope, scopeId, evId, reactionKey) {
  if (isKid() && _isOwner()) return; // parent viewing as kid — read-only
  const collName = scope === 'grade' ? 'schoolGrades' : scope === 'school' ? 'schools' : 'schoolClasses';
  const ref = fbDb.collection(collName).doc(scopeId).collection('events').doc(evId);
  const allCached = Object.values(_commCache).flatMap(c => [...(c.events||[]),...(c.gradeEvents||[]),...(c.schoolEvents||[])]);
  const ev = allCached.find(e => e.id === evId);
  if (!ev) return;

  if (!ev.reactions) ev.reactions = {};

  // Find which reaction (if any) the user already voted for
  const prevKey = _REACTIONS.map(r => r.key).find(k => {
    const a = k === 'heart'
      ? [...(ev.reactions?.heart || []), ...(ev.likedBy || [])].filter((v,i,arr) => arr.indexOf(v) === i)
      : (ev.reactions?.[k] || []);
    return a.includes(S.uid);
  }) || null;

  const active = prevKey === reactionKey; // tapping own current reaction → deselect

  // Optimistic update — mutate cache immediately
  // Remove from previous reaction key (if different)
  if (prevKey && prevKey !== reactionKey) {
    if (!ev.reactions[prevKey]) ev.reactions[prevKey] = [];
    ev.reactions[prevKey] = ev.reactions[prevKey].filter(u => u !== S.uid);
    if (prevKey === 'heart') ev.likedBy = (ev.likedBy || []).filter(u => u !== S.uid);
  }
  // Toggle on the tapped key
  if (!ev.reactions[reactionKey]) ev.reactions[reactionKey] = [];
  if (active) {
    ev.reactions[reactionKey] = ev.reactions[reactionKey].filter(u => u !== S.uid);
    if (reactionKey === 'heart') ev.likedBy = (ev.likedBy || []).filter(u => u !== S.uid);
  } else {
    if (!ev.reactions[reactionKey].includes(S.uid))
      ev.reactions[reactionKey] = [...ev.reactions[reactionKey], S.uid];
  }

  // Re-render just the reactions row for this card + animate the tapped button
  const cardEl = document.querySelector(`.post-card[data-ev-id="${evId}"]`);
  if (cardEl) {
    const row = cardEl.querySelector('.post-card-reactions');
    if (row) {
      row.innerHTML = _reactionBtns(ev, scope, scopeId);
      const btn = row.querySelector(`[data-reaction="${reactionKey}"]`);
      if (btn && !active) {
        btn.classList.add('post-reaction-bounce');
        btn.addEventListener('animationend', () => btn.classList.remove('post-reaction-bounce'), { once: true });
        _spawnReactionConfetti(btn);
      }
    }
  }

  // Sync to Firestore in background
  try {
    const update = {};
    // Remove from old reaction key in Firestore
    if (prevKey && prevKey !== reactionKey) {
      update[`reactions.${prevKey}`] = firebase.firestore.FieldValue.arrayRemove(S.uid);
      if (prevKey === 'heart') update.likedBy = firebase.firestore.FieldValue.arrayRemove(S.uid);
    }
    // Add or remove the tapped key
    update[`reactions.${reactionKey}`] = active
      ? firebase.firestore.FieldValue.arrayRemove(S.uid)
      : firebase.firestore.FieldValue.arrayUnion(S.uid);
    if (reactionKey === 'heart' && active && (ev.likedBy || []).includes(S.uid))
      update.likedBy = firebase.firestore.FieldValue.arrayRemove(S.uid);
    await ref.update(update);
  } catch(e) { console.error('toggleReaction:', e); }
}

// ── Community event → personal calendar ──
function _commSkipKey() { return 'familyhub_commcal_skip_' + S.uid + '_' + S.user; }
// Community posts already put in (or taken out of) this member's calendar — on this device and,
// so it holds on every device, on the family document (commCalSkip: { [member]: [ids] })
function _commSkipGet() {
  let a = [];
  try { a = JSON.parse(localStorage.getItem(_commSkipKey()) || '[]'); } catch(e) {}
  const shared = familyData?.commCalSkip?.[S.user];
  return Array.isArray(shared) ? [...new Set([...a, ...shared])] : a;
}
function _commSkipAdd(id) {
  try { const a = _commSkipGet(); if (!a.includes(id)) { a.push(id); localStorage.setItem(_commSkipKey(), JSON.stringify(a.slice(-300))); } } catch(e) {}
  if (!S.uid || !fbDb || !S.user || familyData?.commCalSkip?.[S.user]?.includes(id)) return;
  if (familyData) familyData.commCalSkip = { ...(familyData.commCalSkip || {}), [S.user]: [...(familyData.commCalSkip?.[S.user] || []), id] };
  fbDb.collection('families').doc(S.uid).update({ ['commCalSkip.' + S.user]: firebase.firestore.FieldValue.arrayUnion(id) })
    .catch(e => console.warn('commCalSkip:', e.code || e));
}

function _commCalEventFields(ev) {
  const f = { title: ev.title, date: ev.date, time: ev.time || '', person: [S.user], commEvId: ev.id };
  if (ev.location) f.location = ev.location;
  const et = (typeof getEventTypes === 'function' ? getEventTypes() : []).find(x => x.id === ev.type);
  if (et?.icon) f.icon = et.icon;
  return f;
}

// returns true if the calendar changed
function _addCommEventToCalendar(ev) {
  if (!ev?.date || !Array.isArray(S.events)) return false;
  if (S.events.some(e => e.commEvId === ev.id && eventPersons(e).includes(S.user))) return false;
  // the same post posted again (another copy, another id): one calendar entry is enough
  const same = e => e.commEvId && e.date === ev.date && String(e.title || '').trim() === String(ev.title || '').trim() && eventPersons(e).includes(S.user);
  if (S.events.some(same)) return false;
  S.events.push({ id: Date.now() + Math.floor(Math.random() * 1000), ..._commCalEventFields(ev) });
  return true;
}

function _removeCommEventFromCalendar(evId) {
  const n = S.events.length;
  S.events = S.events.filter(e => !(e.commEvId === evId && eventPersons(e).includes(S.user) && eventPersons(e).length === 1));
  return S.events.length !== n;
}

// Events whose creator turned off אישורי הגעה have no button, so they go straight into the calendar
// Calendar entries that came from community posts, more than once (same title, date, time and
// people): keep the first
function _dedupeCommCalendar() {
  const seen = new Set(), n = S.events.length;
  S.events = S.events.filter(e => {
    if (!e.commEvId) return true;
    const k = [String(e.title || '').trim(), e.date, e.time || '', [...eventPersons(e)].sort().join(',')].join('|');
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
  return S.events.length !== n;
}
function syncCommAutoEvents() {
  if (!S.uid || !S.user || !familyData || !Array.isArray(S.events) || isKid()) return;
  const skip = _commSkipGet();
  let changed = _dedupeCommCalendar();
  const all = Object.values(_commCache).flatMap(c => [...(c.events||[]),...(c.gradeEvents||[]),...(c.schoolEvents||[])]);
  const seen = new Set();
  all.forEach(ev => {
    if (seen.has(ev.id)) return; seen.add(ev.id);
    if (ev.rsvp !== false || !ev.date || !isEventUpcoming(ev.date) || skip.includes(ev.id)) return;
    if (_addCommEventToCalendar(ev)) changed = true;
    _commSkipAdd(ev.id); // added, or already there (this copy or another): handled — a later delete holds
  });
  if (changed) { save(); renderCalendar(); renderHomeUpcoming(); }
}

async function toggleAttendance(scope, scopeId, evId) {
  if (isKid() && _isOwner()) return; // read-only in kid-impersonated view, mirrors toggleReaction
  const collName = scope === 'grade' ? 'schoolGrades' : scope === 'school' ? 'schools' : 'schoolClasses';
  const ref = fbDb.collection(collName).doc(scopeId).collection('events').doc(evId);
  const allCached = Object.values(_commCache).flatMap(c => [...(c.events||[]),...(c.gradeEvents||[]),...(c.schoolEvents||[])]);
  const ev = allCached.find(e => e.id === evId);
  if (!ev) return;

  const attending = (ev.attendees || []).includes(S.uid);

  // Optimistic update — mutate cache immediately (same pattern as toggleReaction)
  ev.attendees = attending
    ? (ev.attendees || []).filter(u => u !== S.uid)
    : [...(ev.attendees || []), S.uid];

  // Re-render just this card's attendance section
  const cardEl = document.querySelector(`.post-card[data-ev-id="${evId}"]`);
  if (cardEl) {
    const cid = cardEl.dataset.cid;
    const section = cardEl.querySelector('.post-card-attend');
    if (section) section.outerHTML = _attendSectionHtml(ev, scope, scopeId, cid);
  }

  // Mirror into my calendar (date / time / location) — remove again when un-marking
  const calChanged = attending ? _removeCommEventFromCalendar(ev.id) : _addCommEventToCalendar(ev);
  if (attending) _commSkipAdd(ev.id);
  if (calChanged) { save(); renderCalendar(); renderHomeUpcoming(); }

  // Sync to Firestore in background
  try {
    await ref.update({
      attendees: attending
        ? firebase.firestore.FieldValue.arrayRemove(S.uid)
        : firebase.firestore.FieldValue.arrayUnion(S.uid),
    });
  } catch(e) { console.error('toggleAttendance:', e); }
}

function filterClassmates(cid, q) {
  const list = el('commMatesList_' + cid);
  if (!list) return;
  const term = q.trim().toLowerCase();
  list.querySelectorAll('.comm-mate').forEach(row => {
    row.style.display = (!term || (row.dataset.name||'').includes(term)) ? '' : 'none';
  });
}

// ── Class Schedule (מערכת שעות) ───────────
function _scheduleToDraft(schedule) {
  const rows = schedule?.rows || 8;
  const grid = {};
  _SCHEDULE_DAYS.forEach(d => {
    grid[d.key] = Array.from({length: rows}, (_, i) => schedule?.grid?.[d.key]?.[i] || '');
  });
  return { rows, grid };
}

function renderScheduleView(cid, schedule) {
  if (!schedule || !schedule.rows) {
    return `<div class="comm-schedule-empty">${t('commScheduleEmpty')}</div>`;
  }
  const lang = getLang();
  const rows = schedule.rows;
  let html = `<div class="sched-table-wrap"><table class="sched-table"><thead><tr><th></th>${
    _SCHEDULE_DAYS.map(d => `<th>${esc(lang === 'he' ? d.he : d.en)}</th>`).join('')
  }</tr></thead><tbody>`;
  for (let i = 0; i < rows; i++) {
    html += `<tr><td class="sched-period-num">${i+1}</td>${
      _SCHEDULE_DAYS.map(d => {
        const val = (schedule.grid?.[d.key]?.[i] || '').trim();
        return `<td class="sched-cell${val ? '' : ' sched-cell-empty'}">${val ? esc(val) : '–'}</td>`;
      }).join('')
    }</tr>`;
  }
  html += `</tbody></table></div>`;
  if (schedule.updatedBy) {
    const name = schedule.updatedBy.firstName || schedule.updatedBy.name || '';
    const ago  = timeAgo(schedule.updatedAt);
    html += `<div class="comm-schedule-updated">${t('commScheduleUpdatedBy', name)}${ago ? ' · ' + ago : ''}</div>`;
  }
  return html;
}

function renderScheduleEdit(cid, draft) {
  const lang = getLang();
  let html = `<div class="sched-table-wrap"><table class="sched-table" id="schedTable_${cid}"><thead><tr><th></th>${
    _SCHEDULE_DAYS.map(d => `<th>${esc(lang === 'he' ? d.he : d.en)}</th>`).join('')
  }</tr></thead><tbody>`;
  for (let i = 0; i < draft.rows; i++) {
    html += `<tr><td class="sched-period-num">${i+1}</td>${
      _SCHEDULE_DAYS.map(d => `<td><input class="sched-cell-input" data-day="${d.key}" data-period="${i}" value="${esc(draft.grid?.[d.key]?.[i] || '')}"></td>`).join('')
    }</tr>`;
  }
  html += `</tbody></table></div>
    <div class="sched-edit-actions">
      <button class="sched-row-btn" onclick="addSchedulePeriodRow('${cid}')">${t('commScheduleAddPeriod')}</button>
      <button class="sched-row-btn" onclick="removeSchedulePeriodRow('${cid}')">${t('commScheduleRemovePeriod')}</button>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="auth-btn-main" style="flex:1;padding:10px" onclick="saveClassSchedule('${cid}')">${t('commScheduleSave')}</button>
      <button class="auth-btn-back" style="flex:1;padding:10px" onclick="closeScheduleEditor('${cid}')">${t('commScheduleCancel')}</button>
    </div>`;
  return html;
}

function _captureScheduleDraft(cid) {
  const table = el('schedTable_' + cid);
  const rows  = _commSchedDraft[cid]?.rows || 8;
  const grid  = {};
  _SCHEDULE_DAYS.forEach(d => grid[d.key] = Array.from({length: rows}, () => ''));
  table?.querySelectorAll('.sched-cell-input').forEach(inp => {
    const day = inp.dataset.day, period = +inp.dataset.period;
    if (grid[day]) grid[day][period] = inp.value;
  });
  return { rows, grid };
}

function openScheduleEditor(cid) {
  _commSchedEditOpen[cid] = true;
  _commSchedDraft[cid] = _scheduleToDraft(_commCache[cid]?.schedule);
  const container = el('commSchedule_' + cid);
  if (container) container.innerHTML = renderScheduleEdit(cid, _commSchedDraft[cid]);
  renderCommunity(); // refresh header to hide the Edit button while editing
}

function closeScheduleEditor(cid) {
  delete _commSchedEditOpen[cid];
  delete _commSchedDraft[cid];
  renderCommunity();
}

function addSchedulePeriodRow(cid) {
  _commSchedDraft[cid] = _captureScheduleDraft(cid);
  _commSchedDraft[cid].rows++;
  _SCHEDULE_DAYS.forEach(d => _commSchedDraft[cid].grid[d.key].push(''));
  const container = el('commSchedule_' + cid);
  if (container) container.innerHTML = renderScheduleEdit(cid, _commSchedDraft[cid]);
}

function removeSchedulePeriodRow(cid) {
  _commSchedDraft[cid] = _captureScheduleDraft(cid);
  if (_commSchedDraft[cid].rows <= 1) return;
  _commSchedDraft[cid].rows--;
  _SCHEDULE_DAYS.forEach(d => _commSchedDraft[cid].grid[d.key].pop());
  const container = el('commSchedule_' + cid);
  if (container) container.innerHTML = renderScheduleEdit(cid, _commSchedDraft[cid]);
}

async function saveClassSchedule(cid) {
  const draft = _captureScheduleDraft(cid);
  let lastNonEmpty = -1;
  _SCHEDULE_DAYS.forEach(d => {
    (draft.grid[d.key] || []).forEach((v, i) => { if ((v || '').trim()) lastNonEmpty = Math.max(lastNonEmpty, i); });
  });
  const rows = Math.max(1, lastNonEmpty + 1);
  const grid = {};
  _SCHEDULE_DAYS.forEach(d => {
    grid[d.key] = Array.from({length: rows}, (_, i) => (draft.grid[d.key]?.[i] || '').trim());
  });
  const scheduleData = {
    rows, grid,
    updatedBy: { familyUid: S.uid, firstName: S.user },
    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
  };
  try {
    await fbDb.collection('schoolClasses').doc(cid).set({ schedule: scheduleData }, { merge: true });
    if (_commCache[cid]) _commCache[cid].schedule = { ...scheduleData, updatedAt: new Date() };
    delete _commSchedEditOpen[cid];
    delete _commSchedDraft[cid];
    renderCommunity();
  } catch(e) { console.error('saveClassSchedule:', e); _alert('שמירת מערכת השעות נכשלה'); }
}

const _SCHEDULE_THEMES = {
  girl: {
    palette: [
      { bg:'#FDEAF0', header:'#F7B9CF' }, // ראשון — pink
      { bg:'#EAE6FB', header:'#C7B5F2' }, // שני — lavender
      { bg:'#E3F6EC', header:'#A9E2C4' }, // שלישי — mint
      { bg:'#FFF6DE', header:'#FADE86' }, // רביעי — butter
      { bg:'#E2F1FB', header:'#A9D8F2' }, // חמישי — sky
      { bg:'#FFEAE0', header:'#FFC29E' }, // שישי — peach
    ],
    decor:'🦄 ✨ 🐱 ⭐ 💕 ✨ 🦄',
    accent:'#6b4a8a', subAccent:'#a78bbd', periodBg:'#f3eefc', printBtn:'#8a76ad',
  },
  boy: {
    palette: [
      { bg:'#DCEEFC', header:'#8EC9F3' }, // ראשון — sky blue
      { bg:'#E0F6EA', header:'#93E1AC' }, // שני — green
      { bg:'#D9F3F0', header:'#86DCD2' }, // שלישי — teal
      { bg:'#FFE8D2', header:'#FFBD85' }, // רביעי — orange
      { bg:'#E3EEFD', header:'#A9CFF5' }, // חמישי — light blue
      { bg:'#E7E4FC', header:'#B9AEF2' }, // שישי — periwinkle
    ],
    decor:'🚀 ⭐ 🦖 🪐 ⚽ ⭐ 🎮',
    accent:'#1f4e8c', subAccent:'#5a86c2', periodBg:'#e9f1fc', printBtn:'#3b7dd4',
  },
  neutral: {
    palette: [
      { bg:'#FDEAF0', header:'#F7B9CF' },
      { bg:'#EAE6FB', header:'#C7B5F2' },
      { bg:'#E3F6EC', header:'#A9E2C4' },
      { bg:'#FFF6DE', header:'#FADE86' },
      { bg:'#E2F1FB', header:'#A9D8F2' },
      { bg:'#FFEAE0', header:'#FFC29E' },
    ],
    decor:'🌟 📚 🎈 ✏️ 🎈 📚 🌟',
    accent:'#5a5470', subAccent:'#9790ab', periodBg:'#f0eef5', printBtn:'#8a76ad',
  },
};
function _scheduleThemeFor(gender) {
  return _SCHEDULE_THEMES[gender] || _SCHEDULE_THEMES.neutral;
}

const _SCHEDULE_ICONS = [
  [/חשבון|מתמטיקה|גיאומטריה/, '🧮'],
  [/עברית/, '✏️'],
  [/אנגלית/, '🔤'],
  [/מדעי?ם?\b|מדע/, '🔬'],
  [/אומנות|ציור/, '🎨'],
  [/חינוך גופני|ספורט/, '⚽'],
  [/תנ"?ך|תושבע|תורה|פרש(ת|ה)/, '📜'],
  [/היסטוריה/, '🏛️'],
  [/גיאוגרפיה|גאוגרפיה/, '🌍'],
  [/מחשב/, '💻'],
  [/מוזיקה/, '🎵'],
  [/ספרות|סיפור/, '📚'],
  [/לב|רגש/, '❤️'],
  [/זהות/, '🛡️'],
  [/חוג|העשרה/, '🌟'],
];
function _scheduleSubjectIcon(subject) {
  const s = (subject || '').trim();
  if (!s) return '';
  const hit = _SCHEDULE_ICONS.find(([re]) => re.test(s));
  return hit ? hit[1] : '📘';
}

function _buildSchedulePrintHtml(schedule, kidName, classLabel, gender) {
  const lang = getLang();
  const theme = _scheduleThemeFor(gender);
  const title = t('commSchedulePrintTitle', kidName || '');
  const dayCols = _SCHEDULE_DAYS.map((d, di) => {
    const pal = theme.palette[di % theme.palette.length];
    const cells = Array.from({length: schedule.rows}, (_, i) => {
      const val = (schedule.grid?.[d.key]?.[i] || '').trim();
      return `<div class="sp-cell">${val ? `<span class="sp-icon">${_scheduleSubjectIcon(val)}</span><span class="sp-subj">${esc(val)}</span>` : ''}</div>`;
    }).join('');
    return `<div class="sp-col" style="background:${pal.bg}">
      <div class="sp-col-head" style="background:${pal.header}">${esc(lang === 'he' ? d.he : d.en)}</div>
      ${cells}
    </div>`;
  }).join('');
  const periodCol = `<div class="sp-col sp-period-col">
    <div class="sp-col-head sp-period-head">&nbsp;</div>
    ${Array.from({length: schedule.rows}, (_, i) => `<div class="sp-cell sp-period-num">${i+1}</div>`).join('')}
  </div>`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="rtl">
<head>
<meta charset="UTF-8">
<title>${esc(title)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; margin: 0; padding: 24px; background: #fff; }
  .sp-header { text-align: center; margin-bottom: 18px; }
  .sp-title { font-size: 30px; font-weight: 900; color: ${theme.accent}; margin: 0; }
  .sp-sub { font-size: 14px; font-weight: 700; color: ${theme.subAccent}; margin-top: 4px; }
  .sp-decor { font-size: 20px; letter-spacing: 10px; margin-bottom: 4px; }
  .sp-grid { display: flex; gap: 10px; }
  .sp-col { flex: 1; border-radius: 16px; overflow: hidden; border: 1px solid rgba(0,0,0,0.06); display: flex; flex-direction: column; }
  .sp-col-head { text-align: center; font-weight: 900; font-size: 15px; color: #4a3b52; padding: 10px 4px; }
  .sp-period-col { flex: 0 0 90px; background: ${theme.periodBg} !important; }
  .sp-period-head { background: transparent !important; }
  .sp-cell { min-height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 6px 4px; border-top: 1px dashed rgba(0,0,0,0.08); text-align: center; }
  .sp-period-num { font-size: 20px; font-weight: 900; color: ${theme.subAccent}; }
  .sp-icon { font-size: 20px; line-height: 1; }
  .sp-subj { font-size: 12px; font-weight: 700; color: #4a3b52; }
  .sp-print-bar { text-align: center; margin-bottom: 16px; }
  .sp-print-btn { background: ${theme.printBtn}; color: #fff; border: none; border-radius: 999px; padding: 10px 24px; font-size: 14px; font-weight: 700; font-family: inherit; cursor: pointer; }
  @media print {
    .sp-print-bar { display: none; }
    body { padding: 8px; }
    @page { size: landscape; margin: 10mm; }
  }
</style>
</head>
<body>
  <div class="sp-print-bar"><button class="sp-print-btn" onclick="window.print()">${esc(t('commSchedulePrint'))}</button></div>
  <div class="sp-header">
    <div class="sp-decor">${theme.decor}</div>
    <h1 class="sp-title">${esc(title)}</h1>
    ${classLabel ? `<div class="sp-sub">🏫 ${esc(classLabel)}</div>` : ''}
  </div>
  <div class="sp-grid">${periodCol}${dayCols}</div>
</body>
</html>`;
}

function printClassSchedule(cid) {
  const schedule = _commCache[cid]?.schedule;
  if (!schedule || !schedule.rows) return;
  const kid = getKids().map(n => getMembers().find(m => m.name === n)).find(m => classIdFor(m?.school) === cid);
  const html = _buildSchedulePrintHtml(schedule, kid?.name || '', kid ? classLabelFor(kid.school) : '', kid?.gender);
  const win = window.open('', '_blank');
  if (!win) { _alert(t('commSchedulePopupBlocked')); return; }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => { try { win.print(); } catch(e) {} }, 300);
}

// Community feed order: dated posts still ahead first, soonest first; then posts without a date,
// the newest first; then what has passed (an event today whose time is over included), the most recent first
function _commPostOrder(a, b) {
  const now = new Date(), today = _ymd(now), hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const pub = e => e.createdAt?.toMillis?.() ?? (typeof e.createdAt === 'number' ? e.createdAt : 0);
  const key = e => e.date + ' ' + (e.time || '');
  const group = e => !e.date ? 1 : (e.date < today || (e.date === today && !!e.time && e.time < hm)) ? 2 : 0;
  const ga = group(a), gb = group(b);
  if (ga !== gb) return ga - gb;                     // ahead, then undated, then passed
  if (ga === 0) return key(a).localeCompare(key(b)); // ahead: soonest first
  if (ga === 1) return pub(b) - pub(a);              // undated: newest first
  return key(b).localeCompare(key(a));               // passed: most recent first
}

function renderCommCard(kid) {
  const cid    = classIdFor(kid.school);
  const cache  = _commCache[cid] || { classmates:[], classmateRoles:{}, events:[], gradeEvents:[], schoolEvents:[], pendingEvents:[], applications:[] };
  const addOpen = _commAddOpen[cid];

  const allEvs = [...(cache.events||[]), ...(cache.gradeEvents||[]), ...(cache.schoolEvents||[])]
    .filter(e => matchesGenderFilter(e, kid.name));
  const _cutoff = new Date(); _cutoff.setDate(_cutoff.getDate() - 14);
  const _today  = _ymd(new Date());
  const upcoming = allEvs.filter(e => {
    if (!e.date) return postStillShown(e);
    const [ey,em,ed] = e.date.split('-').map(Number);
    return new Date(ey, em-1, ed) >= _cutoff;
  }).sort(_commPostOrder);

  return `<div class="card" id="commCard_${cid}">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <div style="width:36px;height:36px;border-radius:50%;overflow:hidden;background:#f0f4ff;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">${getAvatar(kid.name)}</div>
      <div style="flex:1">
        <div style="font-size:15px;font-weight:900;color:#1a202c">${esc(kid.name)}</div>
        <div style="font-size:11px;color:#718096;font-weight:600">🏫 ${esc(classLabelFor(kid.school))}</div>
      </div>
    </div>

    ${isCommitteeFor(cid) && !isAdmin() ? `<div style="text-align:end;margin:-4px 0 8px"><button class="comm-leave-btn" onclick="leaveCommittee('${cid}')">${t('commLeaveCommittee')}</button></div>` : ''}

    <div class="comm-section-label" style="margin-top:4px;display:flex;align-items:center;justify-content:space-between">
      <span>${t('commSchedule')}</span>
      ${!_commSchedEditOpen[cid] ? `<div style="display:flex;gap:10px">
        ${cache.schedule?.rows ? `<button class="comm-schedule-edit-btn" onclick="printClassSchedule('${cid}')">${t('commSchedulePrint')}</button>` : ''}
        ${isParent() ? `<button class="comm-schedule-edit-btn" onclick="openScheduleEditor('${cid}')">${t('commScheduleEdit')}</button>` : ''}
      </div>` : ''}
    </div>
    <div id="commSchedule_${cid}">
      ${_commSchedEditOpen[cid]
        ? renderScheduleEdit(cid, _commSchedDraft[cid] || _scheduleToDraft(cache.schedule))
        : renderScheduleView(cid, cache.schedule)}
    </div>

    ${upcoming.length
      ? `<div class="post-feed">${upcoming.map(ev=>renderPostCard(ev,cid)).join('')}</div>`
      : `<div class="post-feed-empty">${t('commNoEvents')}</div>`}

    ${(() => {
      if (!isCommitteeFor(cid) || !cache.pendingEvents?.length) return '';
      const activePend  = cache.pendingEvents.filter(ev => !ev.date || isEventUpcoming(ev.date));
      const expiredPend = cache.pendingEvents.filter(ev => ev.date && !isEventUpcoming(ev.date));
      return activePend.length ? `
        <div class="comm-section-label" style="margin-top:16px;display:flex;align-items:center;gap:8px">
          <span>${t('pendingSection')}</span>
          <span class="comm-count">${activePend.length}</span>
        </div>
        ${activePend.map(ev => `<div class="pending-event-row">
          <div class="pending-event-info">
            <span class="pending-event-title">${esc(ev.title)}</span>
            <span class="pending-event-meta">${esc(personFullName(ev.postedBy))}${ev.date ? ' · ' + fmtEventDate(ev.date) : ''}</span>
          </div>
          <div class="pending-event-actions">
            <button class="pending-approve-btn" onclick="approveEvent('${cid}','${ev.id}')">${t('pendingApprove')}</button>
            <button class="pending-reject-btn"  onclick="rejectEvent('${cid}','${ev.id}')">${t('pendingReject')}</button>
          </div>
        </div>`).join('')}` : '';
    })()}

    ${(() => {
  const apps = cache.applications || [];
  const myLatestApp = (cache.myApps || [])[0]; // most recent application regardless of status
  const myPendingApp = apps.find(a => a.applicantUid === S.uid);
  const showResolvedBanner = !myPendingApp && myLatestApp && myLatestApp.status !== 'pending';
  const canApply = isParent() && !isCommitteeFor(cid) && !myPendingApp;

  if (!apps.length && !showResolvedBanner) {
    if (isCommitteeFor(cid) || isAdmin()) return '';
    // Show apply button if this parent hasn't applied yet and isn't committee for this class
    if (!isParent() || isCommitteeFor(cid)) return '';
    return `<button class="apply-committee-btn" onclick="applyForCommittee('${cid}')">${t('commApplyCommittee')}</button>`;
  }
  const otherApps = apps.filter(a => a.applicantUid !== S.uid);
  let html = `<div class="comm-section-label" style="margin-top:16px">${t('commApplicationsTitle')}</div>`;
  if (myPendingApp) {
    const pct = Math.min(100, Math.round((myPendingApp.voteCount||0)/15*100));
    const exp = myPendingApp.expiresAt?.toDate ? fmtDate(_ymd(myPendingApp.expiresAt.toDate())) : '';
    html += `<div class="application-row">
      <div class="application-info">
        <div class="application-name">✋ ${t('commMyApplication')}</div>
        <div class="application-meta">${myPendingApp.voteCount||0}/15 תמיכות${exp ? ' · ' + t('commApplicationExpires',exp) : ''}</div>
        <div class="application-progress"><div class="application-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <button class="comm-cancel-app-btn" onclick="cancelCommitteeApplication('${myPendingApp.id}','${cid}')">${t('commCancelApplication')}</button>
    </div>`;
  } else if (showResolvedBanner) {
    const approved = myLatestApp.status === 'approved';
    const dt = myLatestApp.decidedAt?.toDate ? fmtDate(_ymd(myLatestApp.decidedAt.toDate())) : '';
    html += `<div class="application-row">
      <div class="application-info">
        <div class="application-name">${approved ? '✅' : '❌'} ${t(approved ? 'commApplicationApprovedMsg' : 'commApplicationDeniedMsg')}</div>
        ${dt ? `<div class="application-meta">${esc(dt)}</div>` : ''}
      </div>
    </div>`;
  }
  otherApps.forEach(app => {
    const voted = (app.votes||[]).includes(S.uid);
    const pct = Math.min(100, Math.round((app.voteCount||0)/15*100));
    const exp = app.expiresAt?.toDate ? fmtDate(_ymd(app.expiresAt.toDate())) : '';
    // Admins vote the same as any other parent here — direct approve/reject only
    // happens from the Pending Requests panel, never from the class card.
    const voteBtn = isParent() && (!isCommitteeFor(cid) || isAdmin())
      ? (voted
          ? `<span style="font-size:12px;font-weight:700;color:var(--gray-400)">${t('commApplicationVoted')}</span>`
          : `<button class="pending-approve-btn" onclick="voteForApplication('${app.id}','${cid}')">${t('commApplicationVote')}</button>`)
      : '';
    html += `<div class="application-row">
      <div class="application-info">
        <div class="application-name">👤 ${esc(app.applicantName)}</div>
        <div class="application-meta">${app.voteCount||0}/15 תמיכות${exp ? ' · ' + t('commApplicationExpires',exp) : ''}</div>
        <div class="application-progress"><div class="application-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0">${voteBtn}</div>
    </div>`;
  });
  if (canApply) {
    html += `<button class="apply-committee-btn" onclick="applyForCommittee('${cid}')">${t('commApplyCommittee')}</button>`;
  }
  return html;
})()}

    ${isParent() ? `
    <div class="comm-add-form${addOpen?' open':''}" id="commAddForm_${cid}">
      <div style="font-size:13px;font-weight:900;color:#1a202c;margin-bottom:10px">➕ ${t('commNewEvent')}</div>
      <input class="auth-input" id="commEvTitle_${cid}" placeholder="${t('commEventTitle')}" style="margin-bottom:6px" oninput="this.classList.remove('input-error');el('commEvError_${cid}').style.display='none'">
      <div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:6px">
        <div style="flex:1;min-width:0">
          <input type="date" class="auth-input" id="commEvDate_${cid}" aria-label="תאריך" data-required="1" style="margin-bottom:0;width:100%" onchange="this.classList.remove('input-error');el('commEvError_${cid}').style.display='none'">
          <div id="commEvDateHint_${cid}" style="display:none;font-size:11px;color:var(--gray-400);font-weight:600;margin-top:3px;padding-right:2px">תאריך אופציונלי לסוג זה</div>
        </div>
        <div style="flex:0 0 110px">
          <input type="time" class="auth-input" id="commEvTime_${cid}" aria-label="שעה" style="width:100%;margin-bottom:0" onchange="this.classList.remove('input-error');el('commEvError_${cid}').style.display='none'">
        </div>
      </div>
      <div style="margin-bottom:6px">
        <div id="commEvTypeDd_${cid}" style="width:100%"></div>
        <select id="commEvType_${cid}" style="display:none" onchange="onCommEvTypeChange('${cid}')">
          ${getEventTypes().map(et=>`<option value="${et.id}">${et.icon} ${eventTypeName(et.id)}</option>`).join('')}
        </select>
      </div>
      <label style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;cursor:pointer;margin-bottom:6px"><input type="checkbox" id="commEvRsvp_${cid}"${(getEventTypes()[0]?.id === 'birthday') ? ' checked' : ''}> ✋ אישורי הגעה</label>
      <div id="commEvGenderWrap_${cid}" style="margin-bottom:6px;display:${(getEventTypes()[0]?.hasGenderFilter) ? '' : 'none'}">
        <div style="font-size:12px;font-weight:700;color:#718096;margin-bottom:6px">מי מוזמן?</div>
        <div style="display:flex;gap:8px">
          <label style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:700;cursor:pointer"><input type="radio" name="commEvGender_${cid}" onchange="_syncCelebPicker('${cid}')" value="all"   checked> כולם</label>
          <label style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:700;cursor:pointer"><input type="radio" name="commEvGender_${cid}" onchange="_syncCelebPicker('${cid}')" value="boys">  👦 בנים בלבד</label>
          <label style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:700;cursor:pointer"><input type="radio" name="commEvGender_${cid}" onchange="_syncCelebPicker('${cid}')" value="girls"> 👧 בנות בלבד</label>
        </div>
      </div>
      ${canPublishDirectly(cid) ? `
      <div style="display:flex;gap:8px;margin-bottom:6px;align-items:center">
        <span style="font-size:12px;font-weight:700;color:#718096;white-space:nowrap">${t('commScopeLabel')}:</span>
        <select class="auth-input" id="commEvScope_${cid}" style="flex:1" onchange="_syncCelebPicker('${cid}')">
          <option value="class">🏫 ${t('commScopeClass')}</option>
          <option value="grade">📚 ${t('commScopeGrade')}</option>
          <option value="school">🏛 ${t('commScopeSchool')}</option>
        </select>
      </div>` : `<input type="hidden" id="commEvScope_${cid}" value="class">`}
      <input class="auth-input" id="commEvLocation_${cid}" placeholder="📍 מיקום (אופציונלי)" style="margin-bottom:6px" oninput="this.classList.remove('input-error');el('commEvError_${cid}').style.display='none'">
      <textarea class="auth-input" id="commEvNote_${cid}" placeholder="${t('commEventNote')}" rows="3" style="margin-bottom:6px;resize:vertical;min-height:64px;font-family:inherit;line-height:1.5"></textarea>
      <input class="auth-input" id="commEvPaybox_${cid}" placeholder="${t('commEventLink')}" style="margin-bottom:6px" type="url" dir="ltr">
      <div class="comm-ev-photo" style="margin-bottom:6px">
        <input type="file" accept="image/*" id="commEvPhotoInput_${cid}" style="display:none" onchange="onCommEvPhotoPick('${cid}', this)">
        <button type="button" class="comm-ev-photo-add" id="commEvPhotoAdd_${cid}" onclick="el('commEvPhotoInput_${cid}').click()">${t('commEventPhoto')}</button>
        <div class="comm-ev-photo-preview" id="commEvPhotoPreview_${cid}" style="display:none">
          <img id="commEvPhotoImg_${cid}" alt="">
          <button type="button" class="comm-ev-photo-remove" onclick="clearCommEvPhoto('${cid}')" aria-label="${t('commEventPhotoRemove')}" title="${t('commEventPhotoRemove')}">×</button>
        </div>
      </div>
      ${_eventLinkableLists().length ? `
      <select class="auth-input" id="commEvList_${cid}" style="margin-bottom:6px">
        <option value="">🔗 ${t('commEventListLink')}</option>
        ${_eventLinkableLists().map(l => `<option value="${esc(l.id)}">🎉 ${esc(l.name)}</option>`).join('')}
      </select>` : ''}
      ${cache.classmates.length ? `
      <div class="comm-celeb-picker" id="commEvCelebWrap_${cid}" style="margin-bottom:6px;display:${(getEventTypes()[0]?.id === 'birthday') ? '' : 'none'}">
        <div style="font-size:12px;font-weight:700;color:#718096;margin-bottom:6px">${t('commCelebrantsPickerLabel')}</div>
        <div id="commEvCelebList_${cid}" class="comm-celeb-grid">
          ${[...cache.classmates].sort((a,b) => (a.kidName||'').localeCompare(b.kidName||'', 'he')).map((c,i) => `
            <div class="comm-celeb-row" data-gender="${esc(c.gender||'')}">
              <label class="comm-celeb-check-label">
                <input type="checkbox" class="comm-celeb-check" data-uid="${esc(c.familyUid)}" data-kid="${esc(c.kidName)}"
                  onchange="onCelebCheckToggle('${cid}', ${i})">
                ${esc(c.kidName)} ${esc(c.familyName||'')}
              </label>
              <input type="url" class="auth-input comm-celeb-paybox" id="commEvCelebPaybox_${cid}_${i}"
                placeholder="${t('commEventPaybox')}" dir="ltr" style="display:none;margin-top:4px">
            </div>`).join('')}
        </div>
        <div class="comm-celeb-empty" id="commEvCelebEmpty_${cid}" style="display:none">${t('commCelebrantsNone')}</div>
      </div>` : ''}
      <div id="commEvError_${cid}" style="display:none;font-size:12px;color:var(--error);font-weight:700;margin-bottom:8px;padding:6px 10px;background:var(--error-bg);border-radius:8px"></div>
      <div style="display:flex;gap:8px">
        <button class="auth-btn-main" style="flex:1;padding:10px" onclick="submitClassEvent('${cid}')">${t('commPost')}</button>
        <button class="auth-btn-back" style="flex:1;padding:10px" onclick="toggleCommAddForm('${cid}')">ביטול</button>
      </div>
    </div>
` : ''}

    <div class="comm-section-label" style="margin-top:16px;display:flex;align-items:center;gap:8px">
      <span>👥 ${t('commClassmates')}</span>
      <span class="comm-count">${cache.classmates.length}</span>
    </div>
    ${cache.classmates.length ? `
    <input class="comm-search" placeholder="🔍 חיפוש..." oninput="filterClassmates('${cid}',this.value)">` : ''}
    <div id="commMatesList_${cid}">
    ${cache.error
      ? `<div style="font-size:12px;color:#e53e3e;padding:6px 0;font-weight:700">⚠ שגיאת Firestore: ${esc(cache.error)}<br><span style="opacity:0.6;font-weight:600">יש לעדכן את חוקי האבטחה ב-Firebase Console</span></div>`
      : cache.classmates.length
        ? cache.classmates.map(c => {
            const familyInfo = (cache.classmateRoles||{})[c.familyUid] || { parents: [] };
            const anyComm = familyInfo.parents.some(p => p.isCommittee)
              || (familyInfo.legacyComm||[]).includes(cid);
            return `<div class="comm-mate" data-name="${esc((c.kidName+' '+(c.familyName||'')).toLowerCase())}">
              ${_ico.fam}
              <span class="comm-mate-name">${esc(c.kidName)} ${esc(c.familyName||'')}</span>
              ${anyComm ? `<span class="role-badge-committee">${t('roleCommittee')}</span>` : ''}
            </div>`;
          }).join('')
        : `<div style="font-size:12px;color:#a0aec0;padding:4px 0;font-weight:600">אין עדיין ילדים מהכיתה ב-FamilyHub</div>`}
    </div>
  </div>`;
}

async function renderCommunity() {
  const container = el('communityContent');
  if (!container) return;
  const commChipsEl = el('communityChips');
  if (commChipsEl) { commChipsEl.innerHTML = _kidChipsHtml(); _applyChipsSpread('communityChips'); }

  const filteredKids = (S.filter !== 'All' && getKids().includes(S.filter))
    ? [S.filter] : getKids();
  const kidsWithSchool = filteredKids
    .map(name => getMembers().find(m => m.name === name))
    .filter(m => m?.school?.city && m?.school?.grade);

  // The FAB lives outside the tab content (like the Lists/Homework FABs) and is shown
  // right away — everything it needs is known before the class data finishes loading.
  _commVisibleKids = kidsWithSchool
    .map(k => ({ name: k.name, cid: classIdFor(k.school) }))
    .filter(k => k.cid);
  _commVisibleCids = _commVisibleKids.map(k => k.cid);
  _syncCommFab();

  if (!kidsWithSchool.length) {
    container.innerHTML = `<div class="card"><div class="empty" style="padding:20px 0;text-align:center">
      <div style="font-size:40px;margin-bottom:10px">🏫</div>
      <div style="font-weight:800;color:#4a5568;font-size:15px">${t('commNoSchool')}</div>
      <div style="font-size:12px;color:var(--primary-500);margin-top:4px;cursor:pointer;font-weight:700;text-decoration:underline" onclick="closeMenu();openMgmt()">${t('commNoSchoolHint')}</div>
    </div></div>`;
    return;
  }

  // Show skeleton while loading
  const needsLoad = kidsWithSchool.some(kid => {
    const cid = classIdFor(kid.school);
    return !cid || !_commCache[cid];
  });
  if (needsLoad) {
    container.innerHTML = `<div class="card" style="text-align:center;padding:24px;color:#a0aec0;font-size:14px;font-weight:700">⏳ טוען...</div>`;
  }

  await loadCommunityData(kidsWithSchool);
  renderHomeUpcoming();
  renderHomeSchedule();
  const adminBtn = (isCommittee() && !isKid())
    ? `<div id="commPendingBanner"></div>`
    : '';
  container.innerHTML = adminBtn + kidsWithSchool.map(kid => renderCommCard(kid)).join('');
  const bannerEl = el('commPendingBanner');
  if (bannerEl) _renderCommPendingBanner(bannerEl);
  kidsWithSchool.forEach(kid => {
    const cid = classIdFor(kid.school);
    if (!cid) return;
    _buildSoftDd('commEvTypeDd_' + cid, 'commEvType_' + cid);
    // A live update rebuilds the form — put back a photo the parent already picked
    if (_commEvPhoto[cid]) {
      const img = el('commEvPhotoImg_' + cid);
      if (img) img.src = _commEvPhoto[cid];
      el('commEvPhotoPreview_' + cid)?.style.setProperty('display', '');
      el('commEvPhotoAdd_' + cid)?.style.setProperty('display', 'none');
    }
  });
}

function _syncCommFab() {
  const wrap = el('commFabWrap');
  if (!wrap) return;
  // Hidden while the add-event form is open — the form has its own cancel button
  const formOpen = _commVisibleCids.some(c => _commAddOpen[c]);
  const show = S.tab === 'community' && isParent() && _commVisibleCids.length > 0 && !formOpen;
  wrap.style.display = show ? '' : 'none';
  const fab = el('commFab');
  if (fab) {
    fab.title = t('commAddEvent');
    fab.setAttribute('aria-label', t('commAddEvent'));
    const pickerOpen = el('commFabPicker')?.classList.contains('open');
    fab.classList.toggle('chore-fab-open', show && (pickerOpen || _commVisibleCids.some(c => _commAddOpen[c])));
  }
}

function onCommEvTypeChange(cid) {
  const type    = el('commEvType_' + cid)?.value;
  const typeCfg = _eventTypesCfg.find(t => t.id === type) || {};
  const genderWrap = el('commEvGenderWrap_' + cid);
  if (genderWrap) genderWrap.style.display = typeCfg.hasGenderFilter ? '' : 'none';
  const dateHint = el('commEvDateHint_' + cid);
  if (dateHint) dateHint.style.display = typeCfg.mDate ? 'none' : '';
  const dateEl = el('commEvDate_' + cid);
  if (dateEl) { if (typeCfg.mDate) dateEl.dataset.required = '1'; else delete dateEl.dataset.required; _syncDateInput(dateEl); }
  _syncCelebPicker(cid);
  // Attendance confirmations default on only for birthdays; the parent can still toggle it
  const rsvpEl = el('commEvRsvp_' + cid);
  if (rsvpEl) rsvpEl.checked = type === 'birthday';
}

// Celebrant picker: birthdays at class scope only, filtered to the invited gender.
// Kids whose family never set a gender stay visible under either filter.
function _syncCelebPicker(cid) {
  const wrap = el('commEvCelebWrap_' + cid);
  if (!wrap) return;
  const type  = el('commEvType_' + cid)?.value;
  const scope = el('commEvScope_' + cid)?.value || 'class';
  const show  = type === 'birthday' && scope === 'class';
  wrap.style.display = show ? '' : 'none';
  const gender = document.querySelector(`input[name="commEvGender_${cid}"]:checked`)?.value || 'all';
  const needed = gender === 'boys' ? 'boy' : gender === 'girls' ? 'girl' : '';
  const rows = el('commEvCelebList_' + cid)?.querySelectorAll('.comm-celeb-row') || [];
  let visible = 0;
  rows.forEach(row => {
    const g = row.dataset.gender;
    const fits = show && (!needed || !g || g === needed);
    row.style.display = fits ? '' : 'none';
    if (fits) { visible++; return; }
    // A hidden kid can't stay selected
    const chk = row.querySelector('.comm-celeb-check');
    if (chk?.checked) {
      chk.checked = false;
      const paybox = row.querySelector('.comm-celeb-paybox');
      if (paybox) { paybox.value = ''; paybox.style.display = 'none'; }
    }
  });
  const empty = el('commEvCelebEmpty_' + cid);
  if (empty) empty.style.display = show && !visible ? '' : 'none';
  _capCelebChecks(cid);
}

// Cap at 3 celebrants (the card only has room to show 3) — disable the rest once reached
function _capCelebChecks(cid) {
  const rows = el('commEvCelebList_' + cid)?.querySelectorAll('.comm-celeb-row') || [];
  const checkedCount = [...rows].filter(r => r.querySelector('.comm-celeb-check')?.checked).length;
  rows.forEach(r => {
    const chk = r.querySelector('.comm-celeb-check');
    if (chk && !chk.checked) chk.disabled = checkedCount >= 3;
  });
}

function onCelebCheckToggle(cid, i) {
  // Resolve the container via el() first — cid contains literal "~~", which breaks a raw
  // CSS selector string (parsed as the general-sibling combinator). Never interpolate cid
  // directly into a querySelector string.
  const rows = el('commEvCelebList_' + cid)?.querySelectorAll('.comm-celeb-row');
  const row  = rows?.[i];
  if (!row) return;
  const checked = row.querySelector('.comm-celeb-check')?.checked;
  const paybox  = row.querySelector('.comm-celeb-paybox');
  if (paybox) {
    paybox.style.display = checked ? '' : 'none';
    if (!checked) paybox.value = ''; // unchecking always clears — no orphaned paybox state
  }
  _capCelebChecks(cid);
}

function matchesGenderFilter(ev, kidName) {
  if (!ev.genderFilter || ev.genderFilter === 'all') return true;
  // Poster always sees their own event
  if (ev.postedBy?.familyUid === S.uid) return true;
  const needed = ev.genderFilter === 'boys' ? 'boy' : 'girl';
  if (kidName) {
    const m = getMembers().find(m => m.name === kidName);
    return m?.gender === needed;
  }
  return getKids().some(name => getMembers().find(m => m.name === name)?.gender === needed);
}

function toggleCommAddForm(cid) {
  _commAddOpen[cid] = !_commAddOpen[cid];
  if (!_commAddOpen[cid]) clearCommEvPhoto(cid);
  const form = el('commAddForm_' + cid);
  form?.classList.toggle('open', !!_commAddOpen[cid]);
  if (_commAddOpen[cid]) {
    setTimeout(() => {
      _buildSoftDd('commEvTypeDd_' + cid, 'commEvType_' + cid);
      _syncCelebPicker(cid);
      form?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }
  _commHidePicker();
  _syncCommFab(); // hides the FAB while the form is open
}

function commFabClick() {
  if (!_commVisibleCids.length) return;
  // If any form already open — close it and hide picker
  const openCid = _commVisibleCids.find(c => _commAddOpen[c]);
  if (openCid) { toggleCommAddForm(openCid); _commHidePicker(); return; }
  // Single kid — open directly
  if (_commVisibleKids.length <= 1) {
    toggleCommAddForm(_commVisibleCids[0]);
    return;
  }
  // Multiple kids — toggle picker
  const picker = el('commFabPicker');
  if (!picker) return;
  if (picker.classList.contains('open')) { _commHidePicker(); return; }
  picker.innerHTML = _commVisibleKids.map(k =>
    `<button class="comm-fab-pick-item" onclick="_commPickKid('${k.cid}')">
      <span class="comm-fab-pick-avatar">${getAvatar(k.name)}</span>
      <span>${esc(k.name)}</span>
    </button>`
  ).join('');
  picker.classList.add('open');
  el('commFab')?.classList.add('chore-fab-open');
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!el('commFabWrap')?.contains(e.target)) { _commHidePicker(); document.removeEventListener('click', _h); }
    });
  }, 0);
}

function _commPickKid(cid) {
  _commHidePicker();
  toggleCommAddForm(cid);
}

function _commHidePicker() {
  const picker = el('commFabPicker');
  if (picker) picker.classList.remove('open');
  if (!_commVisibleCids.some(c => _commAddOpen[c]))
    el('commFab')?.classList.remove('chore-fab-open');
}

// ── Event link button: any http(s) link, labelled by what it points to ──
const _LINK_KINDS = [
  // [test(host, path), icon, label]  — Paybox keeps the "Pay now" button
  [(h)    => /(^|\.)payboxapp\.(com|page\.link)$/.test(h) || h === 'paybox.co.il' || h.endsWith('.paybox.co.il'), null, null],
  [(h, p) => h === 'docs.google.com' && p.startsWith('/document'),     '📄', 'Google Docs'],
  [(h, p) => h === 'docs.google.com' && p.startsWith('/spreadsheets'), '📊', 'Google Sheets'],
  [(h, p) => h === 'docs.google.com' && p.startsWith('/presentation'), '📽️', 'Google Slides'],
  [(h, p) => (h === 'docs.google.com' && p.startsWith('/forms')) || h === 'forms.gle', '📋', 'Google Forms'],
  [(h)    => h === 'drive.google.com',                                 '📁', 'Google Drive'],
  [(h)    => h === 'meet.google.com',                                  '🎥', 'Google Meet'],
  [(h)    => h === 'zoom.us' || h.endsWith('.zoom.us'),                '🎥', 'Zoom'],
  [(h)    => h === 'wa.me' || h.endsWith('whatsapp.com'),              '💬', 'WhatsApp'],
  [(h)    => h === 'youtu.be' || h.endsWith('youtube.com'),            '▶️', 'YouTube'],
  [(h)    => h === 'canva.com' || h.endsWith('.canva.com'),            '🎨', 'Canva'],
];
function _eventLinkHtml(url) {
  if (!url || !/^https?:\/\//i.test(url)) return '';
  let host = '', path = '';
  try { const u = new URL(url); host = u.hostname.toLowerCase().replace(/^www\./, ''); path = u.pathname; } catch { return ''; }
  const kind = _LINK_KINDS.find(([test]) => test(host, path));
  let label;
  if (kind && !kind[1]) label = t('commPayNow');
  else if (kind)        label = `${kind[1]} ${kind[2]}`;
  else                  label = `🔗 ${host || t('commLinkOpen')}`;
  const cls = kind && !kind[1] ? 'paybox-btn' : 'paybox-btn event-link-btn';
  return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" dir="auto">${esc(label)}</a>`;
}

// ── Event photo: one image, compressed in the browser and stored on the event doc ──
const _commEvPhoto = {};   // cid -> data URL of the photo picked in that class's add form
function _eventPhotoHtml(ev) {
  const src = ev?.photo;
  if (typeof src !== 'string' || !src.startsWith('data:image/')) return '';
  return `<div class="post-card-photo"><img src="${esc(src)}" alt="" loading="lazy" onclick="openEventPhoto(this.src)"></div>`;
}
function openEventPhoto(src) {
  const ov = document.createElement('div');
  ov.className = 'event-photo-viewer';
  ov.innerHTML = `<img alt="">`;
  ov.querySelector('img').src = src;
  ov.onclick = () => ov.remove();
  document.body.appendChild(ov);
}
// Scale to fit maxSide and re-encode as JPEG, stepping quality/size down until the
// data URL fits comfortably inside a Firestore document (1 MiB limit).
function compressEventPhoto(file, maxSide = 1280, maxChars = 450000) {
  return new Promise(resolve => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let side = maxSide, out = null;
      for (let attempt = 0; attempt < 6; attempt++) {
        const scale = Math.min(1, side / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width  = Math.max(1, Math.round(img.width  * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); // PNG transparency -> white
        ctx.drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/jpeg', attempt < 2 ? 0.8 - attempt * 0.15 : 0.65);
        if (out.length <= maxChars) return resolve(out);
        side = Math.round(side * 0.8);
      }
      resolve(out && out.length <= maxChars ? out : null);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
async function onCommEvPhotoPick(cid, input) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  const errEl = el('commEvError_' + cid);
  let src;
  try { src = await _toDecodableImage(file); }
  catch (e) { if (errEl) { errEl.textContent = _heicFailedMsg(e); errEl.style.display = ''; } return; }
  const photo = await compressEventPhoto(src);
  if (!photo) {
    if (errEl) { errEl.textContent = t('commEventPhotoError'); errEl.style.display = ''; }
    return;
  }
  if (errEl) errEl.style.display = 'none';
  _commEvPhoto[cid] = photo;
  const img = el('commEvPhotoImg_' + cid);
  if (img) img.src = photo;
  el('commEvPhotoPreview_' + cid)?.style.setProperty('display', '');
  el('commEvPhotoAdd_' + cid)?.style.setProperty('display', 'none');
}
function clearCommEvPhoto(cid) {
  delete _commEvPhoto[cid];
  const img = el('commEvPhotoImg_' + cid);
  if (img) img.removeAttribute('src');
  el('commEvPhotoPreview_' + cid)?.style.setProperty('display', 'none');
  el('commEvPhotoAdd_' + cid)?.style.setProperty('display', '');
}

async function submitClassEvent(cid) {
  const title      = el('commEvTitle_'  + cid)?.value.trim();
  const date       = el('commEvDate_'   + cid)?.value;
  const time       = el('commEvTime_'   + cid)?.value || '';
  const type       = el('commEvType_'   + cid)?.value || 'other';
  const scope      = el('commEvScope_'  + cid)?.value || 'class';
  const location   = el('commEvLocation_'+ cid)?.value.trim() || '';
  const note       = el('commEvNote_'   + cid)?.value.trim() || '';
  const payboxRaw  = el('commEvPaybox_' + cid)?.value.trim() || '';
  const payboxUrl  = payboxRaw && (payboxRaw.startsWith('http://') || payboxRaw.startsWith('https://')) ? payboxRaw : '';
  const celebrants = [];
  if (type === 'birthday' && scope === 'class') {
    el('commEvCelebList_' + cid)?.querySelectorAll('.comm-celeb-row').forEach(row => {
      const chk = row.querySelector('.comm-celeb-check');
      if (!chk?.checked) return;
      const celebPayboxRaw = row.querySelector('.comm-celeb-paybox')?.value.trim() || '';
      const celebPaybox = celebPayboxRaw && (celebPayboxRaw.startsWith('http://') || celebPayboxRaw.startsWith('https://')) ? celebPayboxRaw : '';
      const entry = { familyUid: chk.dataset.uid, kidName: chk.dataset.kid };
      if (celebPaybox) entry.paybox = celebPaybox;
      celebrants.push(entry);
    });
  }
  const typeCfg  = _eventTypesCfg.find(t => t.id === type) || {};
  const genderFilter = typeCfg.hasGenderFilter
    ? (document.querySelector(`input[name="commEvGender_${cid}"]:checked`)?.value || 'all')
    : 'all';
  const _errEl   = el('commEvError_'   + cid);
  const _titleEl = el('commEvTitle_'   + cid);
  const _dateEl  = el('commEvDate_'    + cid);
  const _locEl   = el('commEvLocation_'+ cid);
  const _timeEl  = el('commEvTime_'   + cid);
  const _showErr = (msg, fieldEl) => {
    if (_errEl) { _errEl.textContent = msg; _errEl.style.display = ''; }
    if (fieldEl) { fieldEl.classList.add('input-error'); fieldEl.focus(); }
  };
  if (!title)              { _showErr('יש להזין כותרת לאירוע', _titleEl);             return; }
  if (typeCfg.mDate && !date)     { _showErr('יש לבחור תאריך לסוג אירוע זה', _dateEl);  return; }
  if (typeCfg.mTime && !time)     { _showErr('יש להזין שעה לסוג אירוע זה', _timeEl);    return; }
  if (typeCfg.mLoc  && !location) { _showErr('יש להזין מיקום לסוג אירוע זה', _locEl);   return; }
  if (_errEl) _errEl.style.display = 'none';
  const docData = { title, date, type, note, scope,
    postedBy: { familyUid: S.uid, firstName: S.user, familyName: familyData?.familyName||'' },
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    genderFilter,
  };
  if (el('commEvRsvp_' + cid) && !el('commEvRsvp_' + cid).checked) docData.rsvp = false;
  if (time) docData.time = time;
  if (location) docData.location = location;
  if (payboxUrl) docData.payboxUrl = payboxUrl;
  if (celebrants.length) docData.celebrants = celebrants.slice(0, 3);
  if (_commEvPhoto[cid]) docData.photo = _commEvPhoto[cid];
  const linkedListId = el('commEvList_' + cid)?.value || '';

  // Resolve target collection and document ID
  const kid = _myKidInClass(cid);
  let collName = 'schoolClasses', docId = cid;
  if (scope === 'grade') { collName = 'schoolGrades'; docId = gradeIdFor(kid?.school) || cid; }
  if (scope === 'school') { collName = 'schools'; docId = schoolIdFor(kid?.school) || cid; }

  if (scope !== 'class' && docId === cid) {
    _showErr(scope === 'grade' ? 'לא ניתן לזהות את השכבה — בדקו את פרטי בית הספר של הילד/ה' : 'לא ניתן לזהות את בית הספר — בדקו את פרטי בית הספר של הילד/ה');
    return;
  }

  const _btn = el('commAddForm_' + cid)?.querySelector('.auth-btn-main');
  if (_btn) _btn.disabled = true;
  try {
    if (linkedListId) {
      const listLink = await _ensureEventListShare(linkedListId);
      if (listLink) docData.listLink = listLink;
    }
    if (canPublishDirectly(cid)) {
      await fbDb.collection(collName).doc(docId).collection('events').add(docData);
    } else {
      // Regular parent: send to pending queue for committee/admin approval (class scope only)
      await fbDb.collection('schoolClasses').doc(cid).collection('pendingEvents').add({ ...docData, status: 'pending' });
      _alert(t('pendingSubmitted'));
    }
    _commAddOpen[cid] = false;
    clearCommEvPhoto(cid);
    el('commAddForm_' + cid)?.classList.remove('open');
    _syncCommFab();
    if (canPublishDirectly(cid) && scope !== 'class') {
      // Grade/school events are fetched once (no onSnapshot) — force a reload so the new event shows
      unsubscribeAllComm(); _commCache = {};
      await renderCommunity();
    }
    // Class events: onSnapshot will update the cache and re-render automatically
  } catch(e) {
    console.error('submitClassEvent:', e);
    _showErr('הפרסום נכשל: ' + (e.code || e.message || 'שגיאה לא ידועה'));
  } finally {
    if (_btn) _btn.disabled = false;
  }
}

async function deleteClassEvent(scope, scopeId, eventId) {
  const collName = scope === 'grade' ? 'schoolGrades' : scope === 'school' ? 'schools' : 'schoolClasses';
  try {
    await fbDb.collection(collName).doc(scopeId).collection('events').doc(eventId).delete();
    if (scope !== 'class') {
      // grade/school events are static-fetched; force full reload
      unsubscribeAllComm(); _commCache = {};
      await renderCommunity();
    }
    // class events: onSnapshot handles the re-render automatically
  } catch(e) { console.error('deleteClassEvent:', e); }
}

async function approveEvent(cid, pendingId) {
  try {
    await fbFunctions.httpsCallable('approveEvent')({ cid, pendingId });
    await _dismissNotifsForReq('event_pending', cid + '|' + pendingId);
    await renderPendingPanel();
    // onSnapshot handles community re-render
  } catch(e) { console.error('approveEvent:', e); }
}

async function rejectEvent(cid, pendingId) {
  if (!await _confirm('לדחות את הבקשה?', { danger: true, okLabel: 'דחה' })) return;
  try {
    await fbFunctions.httpsCallable('rejectEvent')({ cid, pendingId });
    await _dismissNotifsForReq('event_pending', cid + '|' + pendingId);
    await renderPendingPanel();
    // onSnapshot handles community re-render
  } catch(e) { console.error('rejectEvent:', e); }
}

function openAdminPanel(showLog = true, historyOnly = false) {
  el('adminPanel').classList.remove('hidden');
  const logSection = el('adminLogSection');
  const settingsSection = el('adminSettingsSection');
  if (logSection) logSection.style.display = showLog ? '' : 'none';
  if (settingsSection) settingsSection.style.display = historyOnly ? 'none' : '';
  const titleEl = el('adminPanel').querySelector('.mgmt-header-title');
  if (titleEl) titleEl.textContent = historyOnly ? '📋 היסטוריית בקשות' : '⚙️ הגדרות מערכת';
  renderAdminPanel(showLog);
}
function closeAdminPanel() { el('adminPanel').classList.add('hidden'); }

// ── Feedback / Contact Admin ──────────────────────────────
const FEEDBACK_TOPICS = [
  { id:'improvement', label:'💡 הצעות לשיפור' },
  { id:'bug',         label:'🐛 דיווח על תקלה' },
  { id:'question',    label:'❓ שאלה' },
  { id:'praise',      label:'🌟 מחמאה' },
  { id:'other',       label:'💬 אחר' },
];
let _feedbackTopicVal = FEEDBACK_TOPICS[0].id;

function openFeedback() {
  el('feedbackPanel').classList.remove('hidden');
  el('feedbackForm').style.display = '';
  el('feedbackSuccess').style.display = 'none';
  el('feedbackError').style.display = 'none';
  el('feedbackText').value = '';
  _feedbackTopicVal = FEEDBACK_TOPICS[0].id;
  _renderFeedbackTopicDD();
  loadFeedbackHistory();
}

async function loadFeedbackHistory() {
  const wrap = el('feedbackHistory');
  if (!wrap) return;
  wrap.innerHTML = `<div style="margin-top:16px;border-top:1px solid var(--gray-100);padding-top:16px;display:flex;align-items:center;gap:10px;color:var(--gray-400)">
    <div class="fh-spinner" style="zoom:0.5;flex-shrink:0"></div>
    <span style="font-size:13px;font-weight:700">טוען פניות קודמות...</span>
  </div>`;
  try {
    const { data } = await fbFunctions.httpsCallable('getUserFeedbacks')();
    renderFeedbackHistory(data.msgs || []);
  } catch(e) {
    console.warn('loadFeedbackHistory:', e);
    wrap.innerHTML = '';
  }
}

function renderFeedbackHistory(msgs) {
  const wrap = el('feedbackHistory');
  if (!wrap) return;
  if (!msgs.length) { wrap.innerHTML = ''; return; }
  const fmtDate = ms => ms ? new Date(ms).toLocaleDateString('he-IL', { day:'numeric', month:'short', year:'numeric' }) : '';
  wrap.innerHTML = `
    <div style="border-top:1px solid var(--gray-100);margin-top:16px;padding-top:16px">
      <div style="font-size:12px;font-weight:800;color:var(--gray-400);margin-bottom:10px;letter-spacing:0.04em">הפניות שלי</div>
      ${msgs.map(m => `
        <div style="margin-bottom:12px;border:1px solid var(--gray-100);border-radius:var(--r-sm);overflow:hidden">
          <div style="padding:10px 12px;background:var(--gray-50)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
              <span style="font-size:12px;font-weight:800;color:var(--gray-700)">${esc(m.topicLabel || m.topic)}</span>
              <span style="font-size:11px;color:var(--gray-400)">${fmtDate(m.createdAt)}</span>
            </div>
            <div style="font-size:13px;color:var(--gray-700);white-space:pre-wrap;line-height:1.5">${esc(m.text)}</div>
          </div>
          ${m.replied
            ? `<div style="padding:10px 12px;background:#f0fff4;border-top:1px solid #9ae6b4">
                 <div style="font-size:11px;font-weight:800;color:#276749;margin-bottom:4px">↩ תגובה מהמנהל · ${fmtDate(m.repliedAt)}</div>
                 <div style="font-size:13px;color:#276749;white-space:pre-wrap;line-height:1.5">${esc(m.replyText)}</div>
               </div>`
            : `<div style="padding:8px 12px;background:var(--surface);border-top:1px solid var(--gray-100)">
                 <span style="font-size:11px;color:var(--gray-400);font-weight:700">⏳ ממתינה לתגובה</span>
               </div>`
          }
        </div>`).join('')}
    </div>`;
}

function closeFeedback() { el('feedbackPanel').classList.add('hidden'); }

function _renderFeedbackTopicDD() {
  const wrap = el('ddFeedbackTopic');
  if (!wrap) return;
  wrap.style.cssText = 'position:relative';
  wrap.innerHTML = `
  <div onclick="_toggleFeedbackTopicDD(this)"
    style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:var(--r-sm);background:var(--surface);cursor:pointer;font-size:14px;font-weight:700">
    <span>${FEEDBACK_TOPICS.find(t=>t.id===_feedbackTopicVal)?.label || FEEDBACK_TOPICS[0].label}</span>
    <span style="font-size:10px;color:var(--gray-400)">▼</span>
  </div>
  <div style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;inset-inline-end:0;background:var(--surface);border:1.5px solid var(--gray-200);border-radius:var(--r-sm);box-shadow:0 4px 12px rgba(0,0,0,.1);z-index:200;overflow:hidden">
    ${FEEDBACK_TOPICS.map(t=>`<div onclick="_pickFeedbackTopic('${t.id}')"
      style="padding:10px 14px;font-size:14px;font-weight:700;cursor:pointer;background:${t.id===_feedbackTopicVal?'var(--primary-50,#eff6ff)':'transparent'}">${t.label}</div>`).join('')}
  </div>`;
}

function _toggleFeedbackTopicDD(trigger) {
  const list = trigger.parentElement.children[1];
  list.style.display = list.style.display === 'none' ? '' : 'none';
}

function _pickFeedbackTopic(id) {
  _feedbackTopicVal = id;
  _renderFeedbackTopicDD();
}

async function sendFeedback() {
  const text = el('feedbackText').value.trim();
  const errEl = el('feedbackError');
  errEl.style.display = 'none';
  if (!text) {
    errEl.textContent = 'יש להזין הודעה לפני השליחה';
    errEl.style.display = '';
    el('feedbackText').focus();
    return;
  }
  const btn = el('feedbackPanel').querySelector('button.btn');
  const btnLabel = btn?.textContent || '';
  if (btn) { btn.disabled = true; btn.innerHTML = '<div class="fh-spinner" style="margin:0 auto"><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span></div>'; }
  try {
    await fbFunctions.httpsCallable('submitFeedback')({
      topic:      _feedbackTopicVal,
      topicLabel: FEEDBACK_TOPICS.find(t=>t.id===_feedbackTopicVal)?.label || '',
      text,
      senderName: S.user,
      familyName: familyData?.familyName || '',
    });
    el('feedbackForm').style.display = 'none';
    el('feedbackSuccess').style.display = '';
    loadFeedbackHistory();
  } catch(e) {
    errEl.textContent = 'שגיאה בשליחה: ' + (e.message || String(e));
    errEl.style.display = '';
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = btnLabel; }
  }
}

const NOTIF_DEFAULTS = {
  committeeApplications: { expiryDays: 5, reminderHoursBeforeExpiry: 24, notifyOnDecision: true },
  pendingEvents:         { expiryDays: 7, reminderHoursBeforeExpiry: 24, notifyOnDecision: true },
};

async function loadNotifSettings() {
  try {
    const snap = await fbDb.collection('appConfig').doc('notifications').get();
    const data = snap.exists ? snap.data() : {};
    return {
      committeeApplications: { ...NOTIF_DEFAULTS.committeeApplications, ...(data.committeeApplications || {}) },
      pendingEvents:         { ...NOTIF_DEFAULTS.pendingEvents,         ...(data.pendingEvents || {}) },
    };
  } catch(e) { return NOTIF_DEFAULTS; }
}

function _renderNotifSettingsFromCfg(cfg) {
  const types = [
    { key: 'committeeApplications', label: '🗳️ מועמדויות לוועד' },
    { key: 'pendingEvents',         label: '📋 אירועים ממתינים לאישור' },
  ];
  el('adminNotifSettings').innerHTML = types.map(({ key, label }) => {
    const c = cfg[key];
    return `<div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:10px">${label}</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <label style="font-size:13px;display:flex;align-items:center;gap:8px">
          תפוגה (ימים):
          <input type="number" min="1" max="365" value="${c.expiryDays}"
            id="notif_${key}_expiry" style="width:60px;padding:4px 8px;border:1px solid #d0d9e8;border-radius:6px;font-family:inherit">
        </label>
        <label style="font-size:13px;display:flex;align-items:center;gap:8px">
          תזכורת (שעות לפני תפוגה):
          <input type="number" min="1" max="720" value="${c.reminderHoursBeforeExpiry}"
            id="notif_${key}_reminder" style="width:60px;padding:4px 8px;border:1px solid #d0d9e8;border-radius:6px;font-family:inherit">
        </label>
        <label style="font-size:13px;display:flex;align-items:center;gap:8px">
          <input type="checkbox" id="notif_${key}_notify" ${c.notifyOnDecision ? 'checked' : ''}
            style="width:16px;height:16px">
          עדכן מגיש על החלטה
        </label>
        <div style="display:flex;gap:8px;margin-top:4px">
          <button class="admin-btn" onclick="saveNotifSettings('${key}')" style="flex:1;padding:8px;font-size:13px">💾 שמור</button>
          <button class="admin-btn" onclick="nudgePendingNow('${key}')" style="flex:1;padding:8px;font-size:13px">🔔 שלח תזכורת עכשיו</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

async function renderNotifSettings() {
  _renderNotifSettingsFromCfg(await loadNotifSettings());
}

async function saveNotifSettings(key) {
  const expiryDays             = parseInt(el(`notif_${key}_expiry`)?.value) || NOTIF_DEFAULTS[key].expiryDays;
  const reminderHoursBeforeExpiry = parseInt(el(`notif_${key}_reminder`)?.value) || NOTIF_DEFAULTS[key].reminderHoursBeforeExpiry;
  const notifyOnDecision       = el(`notif_${key}_notify`)?.checked ?? true;
  try {
    await fbDb.collection('appConfig').doc('notifications').set(
      { [key]: { expiryDays, reminderHoursBeforeExpiry, notifyOnDecision } },
      { merge: true }
    );
    _adminPanelCache = null;
    _alert('הגדרות נשמרו');
  } catch(e) { _alert('שגיאה: ' + e.message); }
}

async function nudgePendingNow(type) {
  try {
    const nudge = fbFunctions.httpsCallable('nudgePending');
    const result = await nudge({ type });
    _alert(`נשלחו ${result.data.sent} תזכורות`);
  } catch(e) { _alert('שגיאה: ' + e.message); }
}

function _renderLeaderboardFromDays(days) {
  el('adminLeaderboardSettings').innerHTML = `
    <div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:10px">🏆 לוח המובילים</div>
      <label style="font-size:13px;display:flex;align-items:center;gap:8px">
        מדידת פעילות ב-
        <input type="number" min="1" max="365" value="${days}" id="leaderboardDaysInput"
          style="width:60px;padding:4px 8px;border:1px solid #d0d9e8;border-radius:6px;font-family:inherit">
        הימים האחרונים
      </label>
      <button class="admin-btn" onclick="saveLeaderboardSettings()" style="margin-top:10px;padding:8px;font-size:13px;width:100%">💾 שמור</button>
    </div>`;
}

async function renderLeaderboardSettings() {
  const snap = await fbDb.collection('appConfig').doc('leaderboard').get().catch(() => null);
  _renderLeaderboardFromDays(snap?.exists ? (snap.data().days || 30) : 30);
}

async function saveLeaderboardSettings() {
  const days = parseInt(el('leaderboardDaysInput')?.value) || 30;
  try {
    await fbDb.collection('appConfig').doc('leaderboard').set({ days }, { merge: true });
    _adminPanelCache = null;
    _alert('הגדרות נשמרו');
  } catch(e) { _alert('שגיאה: ' + e.message); }
}

async function renderAdminMessages() {
  const wrap = el('adminMessages');
  if (!wrap) return;
  wrap.innerHTML = '<div style="font-size:12px;color:var(--gray-400);padding:8px 0">טוען...</div>';
  try {
    const result = await fbFunctions.httpsCallable('getAdminMessages')();
    const msgs = result.data || [];
    if (!msgs.length) {
      wrap.innerHTML = '<div style="font-size:12px;color:var(--gray-400);padding:8px 0">אין פניות עדיין</div>';
      return;
    }
    wrap.innerHTML = `<div class="card" style="padding:0;overflow:hidden">` +
      msgs.map((m, i) => {
        const ts = m.createdAt ? new Date(m.createdAt) : null;
        const dateStr = ts ? ts.toLocaleDateString('he-IL') + ' ' + ts.toLocaleTimeString('he-IL', { hour:'2-digit', minute:'2-digit' }) : '';
        const unread = m.read === false;
        return `<div id="adminMsg_${m.id}" style="padding:12px${i < msgs.length-1 ? ';border-bottom:1px solid var(--gray-100)' : ''}${unread ? ';background:var(--primary-50,#eff6ff)' : ''}">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            ${unread ? `<span class="adminmsg-dot" style="width:8px;height:8px;border-radius:50%;background:var(--primary-500);flex-shrink:0;display:inline-block"></span>` : ''}
            <span style="font-size:13px;font-weight:900;color:var(--gray-900);flex:1">${esc(m.topicLabel || m.topic || '—')}</span>
            <span style="font-size:11px;color:var(--gray-400)">${dateStr}</span>
            ${unread ? `<button onclick="markAdminMsgRead('${m.id}',this)" style="font-size:11px;border:none;background:none;color:var(--primary-500);cursor:pointer;font-family:inherit;font-weight:700;padding:0;min-width:70px;text-align:end">סמן כנקרא</button>` : ''}
          </div>
          <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">${esc(m.senderName || '')}${m.familyName ? ' · ' + esc(m.familyName) : ''}</div>
          <div style="font-size:13px;color:var(--gray-700);white-space:pre-wrap;margin-bottom:8px">${esc(m.text || '')}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <button onclick="createChoreFromFeedback(${JSON.stringify(m.text||'').replace(/"/g,'&quot;')})" style="font-size:11px;border:none;background:var(--gray-100);color:var(--gray-600);cursor:pointer;font-family:inherit;font-weight:700;padding:4px 10px;border-radius:var(--r-pill)">🧹 צור משימה</button>
            ${m.replied
              ? `<span style="font-size:11px;color:#276749;font-weight:700">✅ נענה · ${esc(m.replyText||'')}</span>`
              : `<button id="adminReplyBtn_${m.id}" onclick="openReplyToFeedback('${m.id}')" style="font-size:11px;border:none;background:var(--primary-50,#eff6ff);color:var(--primary-600);cursor:pointer;font-family:inherit;font-weight:700;padding:4px 10px;border-radius:var(--r-pill)">💬 השב</button>`
            }
          </div>
          <div id="adminReplyForm_${m.id}" style="display:none;margin-top:8px">
            <textarea id="adminReplyText_${m.id}" rows="2" placeholder="כתוב תגובה לפונה..." style="width:100%;box-sizing:border-box;font-family:inherit;font-size:13px;border:1px solid var(--gray-200);border-radius:8px;padding:8px;resize:vertical"></textarea>
            <div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;margin-top:4px">
              <div id="adminReplyErr_${m.id}" style="display:none;font-size:12px;color:var(--error);flex:1"></div>
              <button onclick="sendReplyToFeedback('${m.id}',this)" style="font-size:12px;border:none;background:var(--primary-500);color:white;cursor:pointer;font-family:inherit;font-weight:700;padding:5px 14px;border-radius:var(--r-pill)">שלח</button>
            </div>
          </div>
        </div>`;
      }).join('') + `</div>`;
  } catch(e) {
    wrap.innerHTML = `<div style="font-size:12px;color:var(--error);padding:8px 0">שגיאה: ${esc(e.message)}</div>`;
  }
}

async function markAdminMsgRead(id, btn) {
  if (btn) { btn.disabled = true; btn.innerHTML = '<div class="fh-spinner" style="zoom:0.45;display:inline-block;vertical-align:middle"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'; }
  try {
    await fbFunctions.httpsCallable('markAdminMessageRead')({ msgId: id });
    const row = el('adminMsg_' + id);
    if (row) {
      row.style.background = '';
      row.querySelector('.adminmsg-dot')?.remove();
      row.querySelector('button[onclick*="markAdminMsgRead"]')?.remove();
    }
  } catch(e) {
    if (btn) { btn.disabled = false; btn.textContent = 'סמן כנקרא'; }
    console.error('markAdminMsgRead:', e);
  }
}

function openReplyToFeedback(id) {
  const form = el('adminReplyForm_' + id);
  if (!form) return;
  const isHidden = form.style.display === 'none';
  form.style.display = isHidden ? '' : 'none';
  if (isHidden) form.querySelector('textarea')?.focus();
}

async function sendReplyToFeedback(id, btn) {
  const textarea = el('adminReplyText_' + id);
  const text = textarea?.value?.trim();
  if (!text) { textarea?.focus(); return; }
  const errEl = el('adminReplyErr_' + id);
  if (errEl) errEl.style.display = 'none';
  if (btn) { btn.disabled = true; btn.innerHTML = '<div class="fh-spinner" style="zoom:0.45;display:inline-block;vertical-align:middle"><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span><span style="background:white"></span></div>'; }
  try {
    await fbFunctions.httpsCallable('adminReplyToFeedback')({ msgId: id, replyText: text });
    const form = el('adminReplyForm_' + id);
    if (form) form.innerHTML = '<div style="font-size:12px;color:#276749;padding:4px 0;font-weight:700">✅ תגובה נשלחה</div>';
    const replyBtn = el('adminReplyBtn_' + id);
    if (replyBtn) { replyBtn.textContent = '✅ נענה'; replyBtn.disabled = true; replyBtn.style.opacity = '0.5'; }
  } catch(e) {
    if (btn) { btn.disabled = false; btn.textContent = 'שלח'; }
    if (errEl) { errEl.textContent = 'שגיאה: ' + (e.message || String(e)); errEl.style.display = ''; }
  }
}

async function adminSeedSchoolIndex() {
  const btn = el('seedSchoolsBtn'), out = el('seedSchoolsResult');
  btn.disabled = true; out.style.color = ''; out.textContent = '⏳ טוען…';
  try {
    const r = (await fbFunctions.httpsCallable('seedSchoolIndex')()).data || {};
    out.style.color = r.source === 'live' ? '#276749' : '#975a16';
    out.textContent = (r.source === 'live'
        ? `✓ הורדה רשימה עדכנית (${r.official} בתי ספר)`
        : `⚠️ data.gov.il לא זמין (${r.fetchError || ''}) — נטענה הרשימה השמורה`)
      + ` · נוספו ${r.added} בתי ספר ו-${r.citiesAdded} ערים · אוחדו ${r.merged} כפילויות · סה״כ ${r.schools} בתי ספר ב-${r.cities} ערים`;
    _cachedCities = null; _cachedSchools = {};
  } catch (e) {
    out.style.color = 'var(--error)'; out.textContent = 'הטעינה נכשלה: ' + (e.message || e);
  } finally { btn.disabled = false; }
}

function renderMaintenanceTools() {
  el('adminMaintenance').innerHTML = `
    <div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:8px">🏫 רשימת בתי הספר הרשמית</div>
      <div style="font-size:13px;color:#4a5568;margin-bottom:10px">מוריד את הרשימה העדכנית של משרד החינוך (data.gov.il), מוסיף ערים ובתי ספר חדשים לבחירה ומאחד כפילויות — בלי צורך באישור. שמות קיימים נשארים. מתבצע גם אוטומטית ב-1 בכל חודש (יחד עם ביטול קודים משפחתיים כלליים שנוצרו בגרסאות ישנות של האפליקציה).</div>
      <button class="admin-btn" id="seedSchoolsBtn" onclick="adminSeedSchoolIndex()" style="width:100%;padding:9px;font-size:13px">עדכון הרשימה עכשיו ◀</button>
      <div id="seedSchoolsResult" style="font-size:12px;margin-top:8px"></div>
    </div>
    <div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:8px">🔀 איחוד בתי ספר כפולים</div>
      <div style="font-size:13px;color:#4a5568;margin-bottom:10px">שני שמות לאותו בית ספר (למשל "אריק אינשטיין" / "אריק איינשטיין"): השם השני יוסר, הילדים הרשומים בו יעברו לשם שנשאר — עם ההודעות, שיעורי הבית, מערכת השעות ותפקידי הוועד של הכיתות — והרשימה הרשמית לא תחזיר אותו. לפני האיחוד תוצג תצוגה מקדימה.</div>
      <input class="auth-input" id="mergeSchoolCity" placeholder="עיר" style="margin-bottom:8px;text-align:right">
      <button class="admin-btn" onclick="adminFindSchoolDups()" style="width:100%;padding:8px;font-size:13px;margin-bottom:8px">🔍 חיפוש שמות כפולים בעיר</button>
      <div id="mergeSchoolDups" style="font-size:12px;margin-bottom:8px"></div>
      <input class="auth-input" id="mergeSchoolKeep" placeholder="השם שנשאר" style="margin-bottom:8px;text-align:right">
      <input class="auth-input" id="mergeSchoolMerge" placeholder="השם שיוסר" style="margin-bottom:8px;text-align:right">
      <button class="admin-btn" id="mergeSchoolBtn" onclick="adminMergeSchools()" style="width:100%;padding:9px;font-size:13px">איחוד ◀</button>
      <div id="mergeSchoolResult" style="font-size:12px;margin-top:8px"></div>
    </div>
    <div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:8px">🔑 קודים אישיים לילדים</div>
      <div style="font-size:13px;color:#4a5568;margin-bottom:10px">הפק קודי הצטרפות אישיים לכל ילד שעדיין אין לו קוד (משפחות קיימות).</div>
      <button class="admin-btn" id="migrateKidCodesBtn" onclick="migrateKidCodes()" style="width:100%;padding:9px;font-size:13px">הפק קודים חסרים ◀</button>
      <div id="migrateKidCodesResult" style="font-size:12px;margin-top:8px;color:#276749"></div>
    </div>
    <div class="card" style="margin-bottom:12px;padding:12px">
      <div style="font-weight:700;font-size:14px;margin-bottom:8px">👥 ניוד תפקידי ועד לפי כיתה</div>
      <div style="font-size:13px;color:#4a5568;margin-bottom:10px">המר משפחות עם <code>role:'committee'</code> ישן ל-<code>committeeClasses</code> לפי כיתות ילדיהן.</div>
      <button class="admin-btn" id="migrateCommitteeBtn" onclick="migrateCommitteeRoles()" style="width:100%;padding:9px;font-size:13px">נרמל תפקידי ועד ◀</button>
      <div id="migrateCommitteeResult" style="font-size:12px;margin-top:8px;color:#276749"></div>
    </div>
    <div class="card" style="margin-bottom:12px;padding:12px;border:1.5px solid var(--error-light,#fed7d7)">
      <div style="font-weight:700;font-size:14px;margin-bottom:4px;color:var(--error)">🏫 מחיקת עיר / בית ספר</div>
      <div style="font-size:12px;color:#718096;margin-bottom:10px">מוחק כיתות ורישומי ילדים — לא מוחק את הילדים עצמם.</div>

      <div style="border-bottom:1px solid var(--error-light,#fed7d7);padding-bottom:12px;margin-bottom:12px">
        <div style="font-size:13px;font-weight:700;margin-bottom:4px">מחיקת עיר</div>
        <div style="font-size:12px;color:#718096;margin-bottom:8px">מוחק את כל בתי הספר, הכיתות ורישומי הילדים של העיר מהמערכת.</div>
        <input class="auth-input" id="deleteCityInput" placeholder="שם העיר" style="margin-bottom:8px;text-align:right" oninput="onDeleteCityAc(this)" onfocus="onDeleteCityAc(this)" onblur="scheduleHideAc()">
        <button class="admin-btn" id="deleteCityBtn" onclick="adminDeleteCity()" style="width:100%;padding:8px;font-size:13px;background:var(--error);color:#fff;border-color:var(--error)">מחק עיר ◀</button>
        <div id="deleteCityResult" style="font-size:12px;margin-top:6px"></div>
      </div>

      <div>
        <div style="font-size:13px;font-weight:700;margin-bottom:4px">מחיקת בית ספר</div>
        <div style="font-size:12px;color:#718096;margin-bottom:8px">מוחק את כל הכיתות ורישומי הילדים של בית הספר.</div>
        <input class="auth-input" id="deleteSchoolCityInput" placeholder="שם העיר" style="margin-bottom:6px;text-align:right" oninput="onDeleteSchoolCityAc(this)" onfocus="onDeleteSchoolCityAc(this)" onblur="scheduleHideAc()">
        <input class="auth-input" id="deleteSchoolNameInput" placeholder="שם בית הספר" style="margin-bottom:8px;text-align:right" oninput="onDeleteSchoolNameAc(this)" onfocus="onDeleteSchoolNameAc(this)" onblur="scheduleHideAc()" disabled>
        <button class="admin-btn" id="deleteSchoolBtn" onclick="adminDeleteSchool()" style="width:100%;padding:8px;font-size:13px;background:var(--error);color:#fff;border-color:var(--error)">מחק בית ספר ◀</button>
        <div id="deleteSchoolResult" style="font-size:12px;margin-top:6px"></div>
      </div>
    </div>
    <div class="card" style="margin-bottom:12px;padding:12px;border:1.5px solid var(--error-light,#fed7d7)">
      <div style="font-weight:700;font-size:14px;margin-bottom:4px;color:var(--error)">🗑 פעולות מחיקה</div>
      <div style="font-size:11px;color:#718096;margin-bottom:10px">ה-UID שלך: <code style="user-select:all;background:#f7fafc;padding:1px 4px;border-radius:4px">${S.uid}</code> <button onclick="el('resetFamilyUidInput').value='${S.uid}';el('deleteFamilyUidInput').value='${S.uid}'" style="border:none;background:none;font-size:11px;color:var(--primary-500);cursor:pointer;padding:0;font-family:inherit;font-weight:700">← הכנס</button></div>

      <div style="border-bottom:1px solid var(--error-light,#fed7d7);padding-bottom:12px;margin-bottom:12px">
        <div style="font-size:13px;font-weight:700;margin-bottom:4px">איפוס נתונים</div>
        <div style="font-size:12px;color:#718096;margin-bottom:8px">מוחק משימות, קניות, שיעורים, אירועים וכוכבים — שומר חברי משפחה וקוד.</div>
        <input class="auth-input" id="resetFamilyUidInput" placeholder="Family UID" style="margin-bottom:8px;font-family:monospace;font-size:13px">
        <button class="admin-btn" id="resetFamilyBtn" onclick="adminResetFamilyData()" style="width:100%;padding:8px;font-size:13px;background:var(--error);color:#fff;border-color:var(--error)">איפוס נתונים ◀</button>
        <div id="resetFamilyResult" style="font-size:12px;margin-top:6px"></div>
      </div>

      <div>
        <div style="font-size:13px;font-weight:700;margin-bottom:4px">מחיקת משפחה מלאה</div>
        <div style="font-size:12px;color:#718096;margin-bottom:8px">מוחק את כל נתוני המשפחה, חשבון ה-Auth, קודי הצטרפות ורישום בכיתות. פעולה בלתי הפיכה לחלוטין.</div>
        <input class="auth-input" id="deleteFamilyUidInput" placeholder="Family UID" style="margin-bottom:8px;font-family:monospace;font-size:13px">
        <button class="admin-btn" id="deleteFamilyBtn" onclick="adminDeleteFamily()" style="width:100%;padding:8px;font-size:13px;background:#7b2020;color:#fff;border-color:#7b2020">מחיקה מלאה ◀</button>
        <div id="deleteFamilyResult" style="font-size:12px;margin-top:6px"></div>
      </div>
    </div>`;
}

async function migrateKidCodes() {
  const btn = el('migrateKidCodesBtn');
  const res = el('migrateKidCodesResult');
  btn.disabled = true;
  res.textContent = 'מריץ... (עשוי לקחת כמה שניות)';

  try {
    const fn = firebase.functions().httpsCallable('migrateKidCodes');
    const result = await fn();
    const { generated, skipped, errors } = result.data;
    res.textContent = `✓ הושלם: ${generated} קודים נוצרו, ${skipped} משפחות דולגו${errors ? ', ' + errors + ' שגיאות' : ''}.`;
  } catch(e) {
    res.textContent = 'שגיאה: ' + (e.message || String(e));
    console.error('migrateKidCodes:', e);
  } finally {
    btn.disabled = false;
  }
}

async function adminResetFamilyData() {
  const uid = el('resetFamilyUidInput').value.trim();
  const res = el('resetFamilyResult');
  const btn = el('resetFamilyBtn');
  if (!uid) { res.style.color = 'var(--error)'; res.textContent = 'יש להזין Family UID'; return; }
  if (!await _confirm(`למחוק את כל הנתונים של המשפחה ${uid}?\n\nפעולה זו בלתי הפיכה.`, { danger: true, okLabel: 'אפס נתונים' })) return;
  btn.disabled = true;
  res.style.color = '#718096';
  res.textContent = 'מאפס...';
  try {
    const result = await fbFunctions.httpsCallable('adminResetFamily')({ familyUid: uid });
    res.style.color = '#276749';
    res.textContent = `✓ הנתונים של "${result.data?.familyName || uid}" אופסו בהצלחה`;
    el('resetFamilyUidInput').value = '';
  } catch(e) {
    res.style.color = 'var(--error)';
    const msg = e?.details?.message || e?.message || String(e);
    res.textContent = 'שגיאה: ' + msg;
    console.error('adminResetFamilyData:', e);
  } finally {
    btn.disabled = false;
  }
}

async function adminDeleteCity() {
  const city = el('deleteCityInput').value.trim();
  const res  = el('deleteCityResult');
  const btn  = el('deleteCityBtn');
  if (!city) { res.style.color = 'var(--error)'; res.textContent = 'יש להזין שם עיר'; return; }
  if (!await _confirm(`למחוק את העיר "${city}" ואת כל בתי הספר והכיתות שלה?\n\nרישומי הילדים יוסרו, אך הילדים עצמם לא יימחקו.`, { danger: true, okLabel: 'מחק עיר' })) return;
  btn.disabled = true; res.style.color = '#718096'; res.textContent = 'מוחק...';
  try {
    const r = await fbFunctions.httpsCallable('adminDeleteCity')({ city });
    res.style.color = '#276749';
    res.textContent = `✓ העיר "${city}" נמחקה — ${r.data.classesDeleted} כיתות, ${r.data.kidsUnlinked} ילדים שוחררו`;
    el('deleteCityInput').value = '';
  } catch(e) {
    res.style.color = 'var(--error)';
    res.textContent = 'שגיאה: ' + (e?.details?.message || e?.message || String(e));
  } finally { btn.disabled = false; }
}

async function adminMergeSchools() {
  const city = el('mergeSchoolCity').value.trim(), keep = el('mergeSchoolKeep').value.trim(), merge = el('mergeSchoolMerge').value.trim();
  const res = el('mergeSchoolResult'), btn = el('mergeSchoolBtn');
  if (!city || !keep || !merge) { res.style.color = 'var(--error)'; res.textContent = 'יש להזין עיר ושני שמות'; return; }
  const call = dryRun => fbFunctions.httpsCallable('adminMergeSchools', { timeout: 540000 })({ city, keep, merge, dryRun }).then(r => r.data || {});
  btn.disabled = true; res.style.color = '#718096'; res.textContent = 'בודק מה יעבור…';
  try {
    const d = await call(true);
    res.textContent = '';
    const lines = [
      `${d.kidsMoved} ילדים ו-${d.classes} כיתות`,
      `${d.posts} הודעות בכיתות · ${d.gradePosts} בשכבות · ${d.schoolPosts} בבית הספר`,
      `${d.homework} שיעורים משותפים · ${d.syncedHomework} שיעורים מסונכרנים`,
      d.pending ? `${d.pending} הודעות שממתינות לאישור` : '',
      d.schedules ? `${d.schedules} מערכות שעות` : '',
      d.committee || d.applications ? `${d.committee} תפקידי ועד · ${d.applications} בקשות לוועד` : '',
    ].filter(Boolean);
    if (!await _confirm(`לאחד את "${merge}" לתוך "${d.keep}" (${city})?\n\nיעברו:\n• ${lines.join('\n• ')}\n\n"${merge}" יוסר מהרשימה ורענון רשימת משרד החינוך לא יחזיר אותו. המקור נשמר כגיבוי.`, { okLabel: 'איחוד' })) return;
    res.textContent = 'מאחד… (עשוי לקחת דקה)';
    const r = await call(false);
    _cachedCities = null; _cachedSchools = {};
    res.style.color = '#276749';
    res.textContent = `✓ אוחד לתוך "${r.keep}" — ${r.kidsMoved} ילדים, ${r.posts + r.gradePosts + r.schoolPosts} הודעות, ${r.homework + r.syncedHomework} שיעורים הועברו`;
    el('mergeSchoolMerge').value = '';
    el('mergeSchoolDups').innerHTML = '';
  } catch (e) {
    res.style.color = 'var(--error)'; res.textContent = 'שגיאה: ' + (e?.details?.message || e?.message || String(e));
  } finally { btn.disabled = false; }
}
// Names in the city that look like one school written two ways → tap one to fill the merge form
let _schoolDups = [];
async function adminFindSchoolDups() {
  const city = el('mergeSchoolCity').value.trim(), box = el('mergeSchoolDups');
  if (!city) { box.innerHTML = '<div style="color:var(--error)">יש להזין עיר</div>'; return; }
  box.innerHTML = '<div style="color:#718096">מחפש…</div>';
  try {
    _schoolDups = (await fbFunctions.httpsCallable('adminFindSchoolDuplicates')({ city })).data?.pairs || [];
    const who = x => `<b>${esc(x.name)}</b>${x.official ? ' ✓' : ''} <span style="color:#718096">(${x.classes} כיתות · ${x.kids} ילדים)</span>`;
    box.innerHTML = _schoolDups.length ? _schoolDups.map((p, i) => `<button class="admin-dup" onclick="_pickSchoolDup(${i})">${who(p.keep)}<br>⬅ ${who(p.merge)}</button>`).join('')
      + '<div style="color:#718096;margin-top:4px">✓ = השם ברשימה הרשמית. לחיצה ממלאת את הטופס.</div>'
      : '<div style="color:#718096">לא נמצאו שמות כפולים בעיר הזו</div>';
  } catch (e) { box.innerHTML = `<div style="color:var(--error)">שגיאה: ${esc(e?.message || String(e))}</div>`; }
}
function _pickSchoolDup(i) {
  const p = _schoolDups[i];
  if (!p) return;
  el('mergeSchoolKeep').value = p.keep.name; el('mergeSchoolMerge').value = p.merge.name;
}

async function adminDeleteSchool() {
  const city       = el('deleteSchoolCityInput').value.trim();
  const schoolName = el('deleteSchoolNameInput').value.trim();
  const res = el('deleteSchoolResult');
  const btn = el('deleteSchoolBtn');
  if (!city || !schoolName) { res.style.color = 'var(--error)'; res.textContent = 'יש להזין עיר ושם בית ספר'; return; }
  if (!await _confirm(`למחוק את "${schoolName}" (${city}) ואת כל הכיתות שלו?\n\nרישומי הילדים יוסרו, אך הילדים עצמם לא יימחקו.`, { danger: true, okLabel: 'מחק בית ספר' })) return;
  btn.disabled = true; res.style.color = '#718096'; res.textContent = 'מוחק...';
  try {
    const r = await fbFunctions.httpsCallable('adminDeleteSchool')({ city, schoolName });
    _cachedCities = null; _cachedSchools = {}; // the pickers re-read the list
    res.style.color = '#276749';
    res.textContent = `✓ "${schoolName}" נמחק — ${r.data.classesDeleted} כיתות, ${r.data.kidsUnlinked} ילדים שוחררו`;
    el('deleteSchoolCityInput').value = ''; el('deleteSchoolNameInput').value = '';
  } catch(e) {
    res.style.color = 'var(--error)';
    res.textContent = 'שגיאה: ' + (e?.details?.message || e?.message || String(e));
  } finally { btn.disabled = false; }
}

async function adminDeleteFamily() {
  const uid = el('deleteFamilyUidInput').value.trim();
  const res = el('deleteFamilyResult');
  const btn = el('deleteFamilyBtn');
  if (!uid) { res.style.color = 'var(--error)'; res.textContent = 'יש להזין Family UID'; return; }
  if (uid === S.uid) { res.style.color = 'var(--error)'; res.textContent = 'לא ניתן למחוק את המשפחה הנוכחית'; return; }
  if (!await _confirm(`למחוק לצמיתות את המשפחה ${uid}?\n\nכל הנתונים, חשבון Auth, קודי הצטרפות ורישום בכיתות יימחקו.\n\nפעולה זו בלתי הפיכה לחלוטין.`, { danger: true, okLabel: 'מחק לצמיתות' })) return;
  btn.disabled = true;
  res.style.color = '#718096';
  res.textContent = 'מוחק...';
  try {
    const result = await fbFunctions.httpsCallable('adminDeleteFamily')({ familyUid: uid });
    res.style.color = '#276749';
    res.textContent = `✓ המשפחה "${result.data?.familyName || uid}" נמחקה בהצלחה`;
    el('deleteFamilyUidInput').value = '';
  } catch(e) {
    res.style.color = 'var(--error)';
    const msg = e?.details?.message || e?.message || String(e);
    res.textContent = 'שגיאה: ' + msg;
    console.error('adminDeleteFamily:', e);
  } finally {
    btn.disabled = false;
  }
}

function createChoreFromFeedback(text) {
  closeMessageCenter();
  switchTab('chores');
  setTimeout(() => {
    const inp = el('newChoreText');
    if (!inp) return;
    inp.value = text;
    inp.style.height = inp.scrollHeight + 'px';
    inp.focus();
    inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 200);
}

async function migrateCommitteeRoles() {
  const btn = el('migrateCommitteeBtn');
  const res = el('migrateCommitteeResult');
  btn.disabled = true;
  res.textContent = 'מריץ... (עשוי לקחת כמה שניות)';

  try {
    const fn = firebase.functions().httpsCallable('migrateCommitteeRoles');
    const result = await fn();
    const { migrated, skipped, errors } = result.data;
    res.textContent = `✓ הושלם: ${migrated} משפחות עודכנו, ${skipped} דולגו${errors ? ', ' + errors + ' שגיאות' : ''}.`;
  } catch(e) {
    res.textContent = 'שגיאה: ' + (e.message || String(e));
    console.error('migrateCommitteeRoles:', e);
  } finally {
    btn.disabled = false;
  }
}

function renderShoppingHistorySettings() {
  const ttl = getShoppingHistoryTtlDays();
  el('adminShoppingHistorySettings').innerHTML = `
    <div style="padding:8px 0">
      <div style="font-size:13px;color:#4a5568;margin-bottom:8px">כמה ימים לשמור היסטוריית קניות (0 = ללא הגבלה). בכל מקרה נשמרות עד ${SHOP_HISTORY_MAX} הקניות האחרונות.</div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:nowrap">
        <input type="number" min="0" max="365" value="${ttl}" id="adminHistoryTtlInput"
          style="width:72px;text-align:center;border:1.5px solid #e2e8f0;border-radius:8px;padding:6px;font-size:14px;font-family:inherit">
        <span style="font-size:13px;color:#4a5568;line-height:1">ימים</span>
        <button class="admin-btn" onclick="adminSaveHistoryTtl()" style="padding:6px 14px;font-size:13px;line-height:1;margin-bottom:0">שמור</button>
        <span id="adminHistoryTtlMsg" style="font-size:12px;color:#38a169;min-width:40px"></span>
      </div>
    </div>`;
}

async function adminSaveHistoryTtl() {
  const val = parseInt(el('adminHistoryTtlInput').value, 10);
  if (isNaN(val) || val < 0) return;
  await saveShoppingHistoryTtl(val);
  const msg = el('adminHistoryTtlMsg');
  if (msg) { msg.textContent = 'נשמר ✓'; setTimeout(() => { msg.textContent = ''; }, 2000); }
}

function renderScheduleCutoffSettings() {
  const time = getScheduleCutoffTime();
  const container = el('adminScheduleCutoffSettings');
  if (!container) return;
  container.innerHTML = `
    <div style="padding:8px 0">
      <div style="font-size:13px;color:#4a5568;margin-bottom:8px">החל איזו שעה ביום להציג בדף הבית את מערכת השעות של היום הבא במקום היום הנוכחי</div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:nowrap">
        <input type="time" value="${esc(time)}" id="adminScheduleCutoffInput" dir="ltr" data-required="1">
        <button class="admin-btn" onclick="adminSaveScheduleCutoff()" style="padding:6px 14px;font-size:13px;line-height:1;margin-bottom:0">שמור</button>
        <span id="adminScheduleCutoffMsg" style="font-size:12px;color:#38a169;min-width:40px"></span>
      </div>
    </div>`;
}

async function adminSaveScheduleCutoff() {
  const val = el('adminScheduleCutoffInput').value;
  if (!/^\d{2}:\d{2}$/.test(val)) return;
  await saveScheduleCutoffTime(val);
  renderHomeSchedule();
  const msg = el('adminScheduleCutoffMsg');
  if (msg) { msg.textContent = 'נשמר ✓'; setTimeout(() => { msg.textContent = ''; }, 2000); }
}

let _adminPanelCache = null;
const _ADMIN_CACHE_TTL = 120_000; // 2 minutes

function _adminLogHtml(combined) {
  const items = isAdmin() ? combined : combined.filter(entry => {
    if (entry._type === 'expired') return isCommitteeFor(entry.classId || '');
    return entry.actionBy?.familyUid === S.uid;
  });
  if (!items.length) return '<div style="font-size:13px;color:#a0aec0;padding:6px 0">אין היסטוריה עדיין</div>';
  return items.map(entry => {
    if (entry._type === 'expired') {
      return `<div class="admin-log-row" style="opacity:0.6">
        <div class="admin-log-title">
          <span class="admin-log-badge" style="background:#f3f4f6;color:#6b7280">⏱ פג תוקף</span>${esc(entry.title||'')}
        </div>
        <div class="admin-log-meta">הוגש על ידי: ${esc(personFullName(entry.postedBy)||'?')} · תאריך: ${entry.date ? fmtEventDate(entry.date) : '?'}</div>
        <div class="admin-log-meta">כיתה: ${esc(classLabelFromId(entry.classId||''))}</div>
      </div>`;
    }
    const approved = entry.action === 'approved';
    const dt = entry.actionAt?.toDate ? entry.actionAt.toDate().toLocaleString('he-IL') : '';
    if (entry.type === 'application') {
      const actor = entry.decisionReason === 'vote' ? 'בהצבעת הורים'
        : entry.decisionReason === 'expired' ? '(פג תוקף)'
        : 'ע"י ' + (esc(personFullName(entry.actionBy)) || 'מנהל המערכת');
      return `<div class="admin-log-row">
        <div class="admin-log-title">
          <span class="admin-log-badge ${approved ? 'approved' : 'rejected'}">${approved ? '✓ אושר' : '✕ נדחה'}</span>מועמדות לוועד: ${esc(entry.applicantName||'?')}
        </div>
        <div class="admin-log-meta">${approved ? 'אושר' : 'נדחה'} ${actor} · ${dt}</div>
        <div class="admin-log-meta">כיתה: ${esc(classLabelFromId(entry.classId||''))}</div>
      </div>`;
    }
    return `<div class="admin-log-row">
      <div class="admin-log-title">
        <span class="admin-log-badge ${approved ? 'approved' : 'rejected'}">${approved ? '✓ אושר' : '✕ נדחה'}</span>${esc(entry.eventTitle)}
      </div>
      <div class="admin-log-meta">הוגש על ידי: ${esc(personFullName(entry.submittedBy)||'?')} · ${approved ? 'אושר' : 'נדחה'} על ידי: ${esc(personFullName(entry.actionBy)||'?')} · ${dt}</div>
      <div class="admin-log-meta">כיתה: ${esc(classLabelFromId(entry.classId||''))}</div>
    </div>`;
  }).join('');
}

function renderAdminFeatureFlags() {
  const cont = el('adminFeatureFlags');
  if (!cont) return;
  const opts3 = [['off', 'כבוי'], ['web', 'אתר בלבד'], ['on', 'פעיל לכולם']];
  const opts2 = [['off', 'כבוי'], ['on', 'פעיל']];
  cont.innerHTML = FEATURE_FLAGS_DEF.map(f => {
    const opts = f.appOnly ? opts2 : opts3;
    const st = f.appOnly && _ffState(_ffRaw(f.key)) === 'web' ? 'off' : _ffState(_ffRaw(f.key));
    return `<div class="ff-row">
      <div class="ff-row-info">
        <span class="ff-icon">${f.icon}</span>
        <div>
          <div class="ff-label">${f.labelHe}</div>
          <div class="ff-desc">${f.descHe}</div>
        </div>
      </div>
      <div class="ff-seg" role="radiogroup" aria-label="${f.labelHe}">
        ${opts.map(([v, label]) => `<button type="button" role="radio" aria-checked="${st === v}"
          class="${st === v ? `active ${v}` : ''}" onclick="saveFeatureFlag('${f.key}','${v}')">${label}</button>`).join('')}
      </div>
    </div>${f.urlField ? `<div class="ff-url-row">
      <input type="url" id="ffUrl_${f.urlField}" dir="ltr" placeholder="https://groups.google.com/g/..." value="${esc(_featureFlags[f.urlField] || '')}">
      <button type="button" class="mgmt-add-btn" onclick="saveFeatureFlagUrl('${f.urlField}')">שמור קישור</button>
    </div>` : ''}`;
  }).join('');
}

function renderAdminUndatedPosts() {
  const cont = el('adminUndatedPosts');
  if (!cont) return;
  const cur = _undatedPostDays();
  cont.innerHTML = `<div class="ff-row ff-row-stack">
    <div class="ff-row-info"><span class="ff-icon">📌</span>
      <div><div class="ff-label">כמה זמן פוסט ללא תאריך נשאר על הקיר</div>
      <div class="ff-desc">מרגע הפרסום. פוסטים עם תאריך יורדים אחרי התאריך שלהם, כמו קודם.</div></div></div>
    <div class="sync-int-btns">${UNDATED_POST_DAY_OPTIONS.map(o =>
      `<button type="button" class="${o.d === cur ? 'active' : ''}" onclick="saveUndatedPostDays(${o.d})">${o.label}</button>`).join('')}</div>
  </div>`;
}
async function saveUndatedPostDays(days) {
  const prev = _featureFlags.undatedPostDays;
  _featureFlags.undatedPostDays = days;
  renderAdminUndatedPosts();
  if (S.tab === 'community') renderCommunity();
  if (S.tab === 'home') renderHome();
  try {
    await fbDb.collection('appConfig').doc('featureFlags').set({ undatedPostDays: days }, { merge: true });
    showToast('משך הצגת פוסטים ללא תאריך עודכן ✓', 'success');
  } catch (e) {
    _featureFlags.undatedPostDays = prev;
    renderAdminUndatedPosts();
    showToast('שגיאה בשמירה', 'error');
  }
}
function renderAdminSyncIntervals() {
  const cont = el('adminSyncIntervals');
  if (!cont) return;
  const row = (sys, icon, name, note) => {
    const cur = _syncIntervalHours(sys);
    return `<div class="ff-row ff-row-stack">
      <div class="ff-row-info"><span class="ff-icon">${icon}</span>
        <div><div class="ff-label">${name}</div><div class="ff-desc">${note}</div></div></div>
      <div class="sync-int-btns">${SYNC_INTERVAL_OPTIONS.map(o =>
        `<button type="button" class="${o.h === cur ? 'active' : ''}" onclick="saveSyncInterval('${sys}',${o.h})">${o.label}</button>`).join('')}</div>
    </div>`;
  };
  cont.innerHTML = row('webtop', '📡', 'Webtop', 'לכל המשפחות: סנכרון מהשרת, ובאפליקציה כשהיא פתוחה')
    + row('mashov', '📘', 'משו״ב', 'לכל המשפחות: באפליקציה כשהיא פתוחה')
    + `<div class="ff-desc" style="margin:4px 2px 0">תוסף ה-Chrome מסנכרן בקצב קבוע משלו (כל שעתיים).</div>`;
}
async function saveSyncInterval(sys, hours) {
  const key = sys + 'SyncIntervalHours';
  const prev = _featureFlags[key];
  _featureFlags[key] = hours;
  renderAdminSyncIntervals();
  try {
    await fbDb.collection('appConfig').doc('featureFlags').set({ [key]: hours }, { merge: true });
    showToast('תדירות הסנכרון עודכנה ✓', 'success');
  } catch (e) {
    _featureFlags[key] = prev;
    renderAdminSyncIntervals();
    showToast('שגיאה בשמירה', 'error');
  }
}

async function saveFeatureFlag(key, state) {
  const value = state === 'off' ? false : state === 'web' ? 'web' : true;
  const prev = _featureFlags[key];
  if (_ffState(_ffRaw(key)) === _ffState(value)) return;
  _featureFlags[key] = value;
  // Immediately re-render all affected areas — don't wait for onSnapshot
  renderAdminFeatureFlags();
  renderHome();
  if (S.tab === 'homework') renderHomework();
  renderPushTestCard();
  const webtopCard = el('mgmtWebtopCard');
  if (webtopCard) webtopCard.style.display = isParent() && featureOn('webtopConnection') ? '' : 'none';
  const mashovCard = el('mgmtMashovCard');
  if (mashovCard) { mashovCard.style.display = isParent() && featureOn('mashovConnection') ? '' : 'none'; if (mashovCard.style.display === '') renderMgmtMashov(); }
  try {
    await fbDb.collection('appConfig').doc('featureFlags').set({ [key]: value }, { merge: true });
    // Success toast comes from subscribeToFeatureFlags' onSnapshot — shown to every
    // connected client (including this one) so the change is visible to the whole family.
  } catch(e) {
    _featureFlags[key] = prev;
    renderAdminFeatureFlags();
    showToast('שגיאה בשמירה', 'error');
  }
}

// A link that goes with a switch (e.g. the Android beta join link), saved next to it.
async function saveFeatureFlagUrl(field) {
  const input = el('ffUrl_' + field);
  const url = (input?.value || '').trim();
  if (url && !/^https:\/\/\S+$/.test(url)) { showToast('הקישור חייב להתחיל ב-https://', 'error'); return; }
  try {
    await fbDb.collection('appConfig').doc('featureFlags').set({ [field]: url }, { merge: true });
    _featureFlags[field] = url;
    showToast(url ? 'הקישור נשמר ✓' : 'הקישור נמחק', 'success');
    renderHome();
  } catch (e) { showToast('שגיאה בשמירה', 'error'); }
}

async function _fetchAdminPanelData() {
  const [logSnap, expiredSnap, notifSnap, lbSnap] = await Promise.all([
    fbDb.collection('adminLog').orderBy('actionAt', 'desc').limit(100).get().catch(e => { console.warn('adminLog:', e); return { docs: [] }; }),
    fbDb.collectionGroup('pendingEvents').get().catch(e => { console.warn('pendingEvents:', e); return { docs: [] }; }),
    fbDb.collection('appConfig').doc('notifications').get().catch(() => null),
    fbDb.collection('appConfig').doc('leaderboard').get().catch(() => null),
  ]);
  const log = logSnap.docs.map(d => ({ _type: 'log', ...d.data() }));
  const expiredPending = expiredSnap.docs
    .map(d => ({ _type: 'expired', id: d.id, classId: d.ref.parent.parent.id, ...d.data() }))
    .filter(ev => ev.date && !isEventUpcoming(ev.date));
  const sortKey = e => e._type === 'log'
    ? (e.actionAt?.toDate?.() || new Date(0)).getTime()
    : new Date(e.date || 0).getTime();
  const combined = [...log, ...expiredPending].sort((a, b) => sortKey(b) - sortKey(a));
  const notifData = notifSnap?.exists ? notifSnap.data() : {};
  const notifCfg = {
    committeeApplications: { ...NOTIF_DEFAULTS.committeeApplications, ...(notifData.committeeApplications || {}) },
    pendingEvents:         { ...NOTIF_DEFAULTS.pendingEvents,         ...(notifData.pendingEvents || {}) },
  };
  const lbDays = lbSnap?.exists ? (lbSnap.data().days || 30) : 30;
  return { combined, notifCfg, lbDays, ts: Date.now() };
}

function _applyAdminPanelCache(data, showLog) {
  const safe = (name, fn) => { try { fn(); } catch(e) { console.error('adminPanel ' + name + ':', e); } };
  if (showLog) safe('log', () => { el('adminLogList').innerHTML = _adminLogHtml(data.combined); });
  safe('notif', () => _renderNotifSettingsFromCfg(data.notifCfg));
  safe('leaderboard', () => _renderLeaderboardFromDays(data.lbDays));
  safe('shopping', renderShoppingHistorySettings);
  safe('scheduleCutoff', renderScheduleCutoffSettings);
  safe('maintenance', renderMaintenanceTools);
  safe('eventTypes', renderAdminEventTypes);
  safe('featureFlags', renderAdminFeatureFlags);
  safe('syncIntervals', renderAdminSyncIntervals);
  safe('undatedPosts', renderAdminUndatedPosts);
}

function renderAdminEventTypes() {
  const container = el('adminEventTypes');
  if (!container) return;
  const mFields = [['mDate','תאריך'],['mTime','שעה'],['mLoc','מיקום']];
  const chkStyle = 'display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;cursor:pointer';
  const inp = 'width:100%;box-sizing:border-box;padding:7px 10px;border:1.5px solid var(--gray-200);border-radius:8px;font-family:inherit;font-size:13px;font-weight:700;background:var(--surface)';
  container.innerHTML = `
    <div class="card" style="padding:0;margin-bottom:8px;overflow:hidden">
      ${_eventTypesCfg.map((t, i) => `
        <div style="padding:12px${i < _eventTypesCfg.length - 1 ? ';border-bottom:1px solid var(--gray-100)' : ''}">
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
            <input id="evtIcon_${i}" value="${esc(t.icon)}" maxlength="2"
              style="width:42px;flex-shrink:0;text-align:center;font-size:20px;border:1.5px solid var(--gray-200);border-radius:8px;padding:5px 2px;font-family:inherit;background:var(--surface)">
            <input id="evtLabelHe_${i}" value="${esc(t.labelHe)}" placeholder="שם בעברית"
              style="${inp};text-align:right">
          </div>
          <div style="margin-bottom:8px">
            <input id="evtLabelEn_${i}" value="${esc(t.labelEn)}" placeholder="English name" dir="ltr"
              style="${inp}">
          </div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;flex-wrap:wrap;background:var(--gray-50);border-radius:8px;padding:8px 10px">
            <span style="font-size:11px;font-weight:800;color:var(--gray-400);width:100%;margin-bottom:2px">שדות חובה</span>
            ${mFields.map(([key,lbl]) => `
              <label style="${chkStyle}">
                <input type="checkbox" id="evt_${key}_${i}" ${t[key] ? 'checked' : ''} style="width:15px;height:15px">
                ${lbl}
              </label>`).join('')}
            <label style="${chkStyle}">
              <input type="checkbox" id="evtGender_${i}" ${t.hasGenderFilter ? 'checked' : ''} style="width:15px;height:15px">
              פילטר בנים/בנות
            </label>
            <label style="${chkStyle};margin-right:auto">
              <input type="checkbox" id="evtEnabled_${i}" ${t.enabled !== false ? 'checked' : ''} style="width:15px;height:15px">
              פעיל
            </label>
          </div>
          <div style="display:flex;gap:8px">
            <button class="admin-btn" onclick="saveEventTypeRow(${i})" style="flex:1;padding:6px;font-size:12px">💾 שמור</button>
            <button onclick="deleteEventType('${esc(t.id)}')" style="padding:6px 12px;background:var(--error-bg);color:var(--error);border:none;border-radius:var(--r-sm);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer">🗑</button>
          </div>
        </div>`).join('')}
    </div>
    <div class="card" style="padding:12px">
      <div style="font-size:13px;font-weight:900;color:var(--gray-900);margin-bottom:10px">➕ הוסף סוג אירוע</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
        <input id="newEvtIcon" maxlength="2" placeholder="📝"
          style="width:42px;flex-shrink:0;text-align:center;font-size:20px;border:1.5px solid var(--gray-200);border-radius:8px;padding:5px 2px;font-family:inherit;background:var(--surface)">
        <input id="newEvtLabelHe" placeholder="שם בעברית"
          style="${inp};text-align:right">
      </div>
      <div style="margin-bottom:10px">
        <input id="newEvtLabelEn" placeholder="English name" dir="ltr" style="${inp}">
      </div>
      <button class="admin-btn" onclick="addEventType()" style="width:100%;padding:8px">+ הוסף</button>
    </div>`;
}

async function saveEventTypeRow(i) {
  const t = _eventTypesCfg[i];
  if (!t) return;
  t.icon            = el(`evtIcon_${i}`)?.value.trim()    || t.icon;
  t.labelHe         = el(`evtLabelHe_${i}`)?.value.trim() || t.labelHe;
  t.labelEn         = el(`evtLabelEn_${i}`)?.value.trim() || t.labelEn;
  t.enabled         = el(`evtEnabled_${i}`)?.checked ?? true;
  t.mDate           = el(`evt_mDate_${i}`)?.checked ?? false;
  t.mTime           = el(`evt_mTime_${i}`)?.checked ?? false;
  t.mLoc            = el(`evt_mLoc_${i}`)?.checked  ?? false;
  t.hasGenderFilter = el(`evtGender_${i}`)?.checked ?? false;
  try {
    await _saveEventTypesCfg();
    showToast((getLang()==='he' ? 'נשמר ✓' : 'Saved ✓'), 'success');
  } catch(e) { showToast('שגיאה בשמירה', 'error'); }
}

async function deleteEventType(id) {
  const t = _eventTypesCfg.find(x => x.id === id);
  const name = t ? (getLang()==='he' ? t.labelHe : t.labelEn) : id;
  if (!await _confirm(`למחוק את סוג האירוע "${name}"?`, { okLabel: 'מחק' })) return;
  _eventTypesCfg = _eventTypesCfg.filter(x => x.id !== id);
  try {
    await _saveEventTypesCfg();
    renderAdminEventTypes();
  } catch(e) { showToast('שגיאה בשמירה', 'error'); }
}

async function addEventType() {
  const icon    = el('newEvtIcon')?.value.trim()    || '📝';
  const labelHe = el('newEvtLabelHe')?.value.trim() || '';
  const labelEn = el('newEvtLabelEn')?.value.trim() || '';
  if (!labelHe) { el('newEvtLabelHe')?.classList.add('input-error'); el('newEvtLabelHe')?.focus(); return; }
  const id = 'custom_' + Date.now();
  _eventTypesCfg.push({ id, icon, labelHe, labelEn: labelEn || labelHe, mDate:false, mTime:false, mLoc:false, hasGenderFilter:false, enabled:true });
  try {
    await _saveEventTypesCfg();
    renderAdminEventTypes();
  } catch(e) { showToast('שגיאה בשמירה', 'error'); }
}

async function renderAdminPanel(showLog = true) {
  const cached = _adminPanelCache;
  if (cached) {
    // Render immediately from cache — user sees content with no wait
    _applyAdminPanelCache(cached, showLog);
    // Refresh in background if stale
    if (Date.now() - cached.ts > _ADMIN_CACHE_TTL) {
      _fetchAdminPanelData().then(data => {
        _adminPanelCache = data;
        if (!el('adminPanel')?.classList.contains('hidden')) {
          _applyAdminPanelCache(data, showLog);
        }
      }).catch(e => console.error('adminPanel bg refresh:', e));
    }
    return;
  }
  // First load — show spinner, fetch all 4 in parallel, cache and render
  if (showLog) el('adminLogList').innerHTML = '<div style="color:#a0aec0;font-size:13px;padding:8px 0">טוען...</div>';
  try {
    const data = await _fetchAdminPanelData();
    _adminPanelCache = data;
    _applyAdminPanelCache(data, showLog);
  } catch(e) {
    console.error('renderAdminPanel:', e);
    if (showLog) el('adminLogList').innerHTML = `<div style="color:#e53e3e;font-size:12px">${e.message}</div>`;
  }
}

// Another family (admin, from the family details panel): through the server, since a family's
// doc is writable only by that family. Errors are thrown so the caller can show them.
async function setCommitteeRole(familyUid, memberName, grant, cid) {
  if (familyUid !== S.uid) {
    await fbFunctions.httpsCallable('adminSetCommittee')({ familyUid, memberName, grant, cid });
    unsubscribeAllComm(); _commCache = {};
    renderCommunity().catch(() => {});
    return;
  }
  try {
    const famDoc = await fbDb.collection('families').doc(familyUid).get();
    if (!famDoc.exists) return;
    const fd = famDoc.data();
    // Update per-member committeeClasses
    const updatedMembers = (fd.members||[]).map(m => {
      if (m.name !== memberName || m.role !== 'parent') return m;
      // Seed from legacy family-level if member has no per-member data yet. Must carry over
      // the FULL existing set, not just `cid` — otherwise toggling one class (grant or leave)
      // silently drops every other class this member was already committee for.
      const current = m.committeeClasses ?? (
        fd.role === 'committee' ? ['*'] : (fd.committeeClasses || [])
      );
      const newClasses = grant
        ? [...new Set([...current, cid])]
        : current.filter(c => c !== cid);
      return { ...m, committeeClasses: newClasses };
    });
    // Rebuild family-level union so Cloud Functions still work
    const familyCommitteeClasses = [...new Set(
      updatedMembers.flatMap(m => m.committeeClasses || [])
    )];
    await fbDb.collection('families').doc(familyUid).update({
      members: updatedMembers,
      committeeClasses: familyCommitteeClasses,
    });
    // classmateRoles are static-fetched; force full reload so badges update
    unsubscribeAllComm(); _commCache = {};
    await renderCommunity();
  } catch(e) { console.error('setCommitteeRole:', e); }
}

// Fallback for families whose member list couldn't be read — sets committee at family level
async function setCommitteeRoleLegacy(familyUid, grant, cid) {
  try {
    const update = grant
      ? { committeeClasses: firebase.firestore.FieldValue.arrayUnion(cid) }
      : { committeeClasses: firebase.firestore.FieldValue.arrayRemove(cid) };
    await fbDb.collection('families').doc(familyUid).update(update);
    unsubscribeAllComm(); _commCache = {};
    await renderCommunity();
  } catch(e) { console.error('setCommitteeRoleLegacy:', e); }
}

async function applyForCommittee(cid) {
  if (!await _confirm('להגיש מועמדות לוועד ההורים?', { okLabel: 'הגש' })) return;
  try {
    await fbDb.collection('committeeApplications').add({
      applicantUid: S.uid,
      applicantName: myFullName(),
      applicantMemberName: S.user,
      classId: cid,
      appliedAt: firebase.firestore.FieldValue.serverTimestamp(),
      status: 'pending',
      votes: [],
      voteCount: 0,
    });
    // onSnapshot handles re-render
  } catch(e) { console.error('applyForCommittee:', e); }
}

async function cancelCommitteeApplication(appId, cid) {
  if (!await _confirm('לבטל את המועמדות לוועד?', { danger: true, okLabel: 'בטל מועמדות' })) return;
  try {
    await fbDb.collection('committeeApplications').doc(appId).delete();
    // onSnapshot handles re-render
  } catch(e) { console.error('cancelCommitteeApplication:', e); }
}

async function leaveCommittee(cid) {
  if (!await _confirm('לעזוב את ועד ההורים של כיתה זו?', { danger: true, okLabel: 'עזוב ועד' })) return;
  try {
    await setCommitteeRole(S.uid, S.user, false, cid);
    // setCommitteeRole handles re-render
  } catch(e) { console.error('leaveCommittee:', e); }
}

async function voteForApplication(appId, cid) {
  try {
    const ref = fbDb.collection('committeeApplications').doc(appId);
    await fbDb.runTransaction(async tx => {
      const doc = await tx.get(ref);
      if (!doc.exists || doc.data().status !== 'pending') return;
      const votes = doc.data().votes || [];
      if (votes.includes(S.uid)) return;
      const newVotes = [...votes, S.uid];
      const newCount = newVotes.length;
      const update = { votes: newVotes, voteCount: newCount };
      if (newCount >= 15) {
        update.status = 'approved';
        update.decisionReason = 'vote';
        update.decidedAt = firebase.firestore.FieldValue.serverTimestamp();
      }
      tx.update(ref, update);
    });
    // onSnapshot handles re-render
  } catch(e) { console.error('voteForApplication:', e); }
}

async function adminApproveApplication(appId, cid) {
  try {
    await fbFunctions.httpsCallable('adminApproveApplication')({ appId });
    await _dismissNotifsForReq('application_pending', appId + '|' + cid);
    await renderPendingPanel();
    // onSnapshot handles community re-render
  } catch(e) { console.error('adminApproveApplication:', e); }
}

async function adminDenyApplication(appId, cid) {
  if (!await _confirm('לדחות מועמדות זו?', { danger: true, okLabel: 'דחה' })) return;
  try {
    await fbFunctions.httpsCallable('adminDenyApplication')({ appId });
    await _dismissNotifsForReq('application_pending', appId + '|' + cid);
    await renderPendingPanel();
    // onSnapshot handles community re-render
  } catch(e) { console.error('adminDenyApplication:', e); }
}

async function approveSchoolPart(id, part) {
  try {
    if (part === 'city') {
      const docSnap = await fbDb.collection('pendingSchools').doc(id).get();
      if (docSnap.exists) await updateSchoolIndex(docSnap.data().city, null);
    }
    const res = await fbFunctions.httpsCallable('resolveSchoolPart')({ id, part, action: 'approved', adminName: myFullName() });
    if (res.data?.state !== 'partial') await _dismissNotifsForReq('school_pending', id);
    await renderPendingPanel();
  } catch(e) { console.error('approveSchoolPart:', e); _alert('שגיאה: ' + e.message); }
}

async function denySchoolPart(id, part) {
  try {
    const res = await fbFunctions.httpsCallable('resolveSchoolPart')({ id, part, action: 'denied', adminName: myFullName() });
    if (res.data?.state !== 'partial') await _dismissNotifsForReq('school_pending', id);
    await renderPendingPanel();
  } catch(e) { console.error('denySchoolPart:', e); _alert('שגיאה: ' + e.message); }
}

async function approveSchool(id) {
  try {
    const docSnap = await fbDb.collection('pendingSchools').doc(id).get();
    if (!docSnap.exists) return;
    const req = docSnap.data();
    await updateSchoolIndex(req.city, req.schoolName);
    // registerInClass is now handled by the Cloud Function with the correct familyUid
    await fbFunctions.httpsCallable('approveSchoolRequest')({ id, adminName: myFullName() });
    await _dismissNotifsForReq('school_pending', id);
    await renderPendingPanel();
  } catch(e) { console.error('approveSchool:', e); _alert('שגיאה: ' + e.message); }
}

async function denySchool(id) {
  try {
    await fbFunctions.httpsCallable('denySchoolRequest')({ id, adminName: myFullName() });
    await _dismissNotifsForReq('school_pending', id);
    await renderPendingPanel();
  } catch(e) { console.error('denySchool:', e); _alert('שגיאה: ' + e.message); }
}

async function refreshCommunity() {
  unsubscribeAllComm();
  _commCache = {};
  await renderCommunity();
}

// ── Grocery Categories ───────────────────
function renderMgmtCats() {
  if (!el('mgmtCatList')) return;
  const cats = getGroceryCats();
  el('mgmtCatList').innerHTML = cats.length ? cats.map((c, i) => `
    <div>
      <div class="mgmt-item-row">
        <span style="font-size:22px;width:28px;text-align:center;flex-shrink:0">${esc(c.emoji||'🛒')}</span>
        <div class="mgmt-item-label">${esc(c.name)}</div>
        <button class="mgmt-icon-btn purple" onclick="toggleMgmtCatEdit(${i})" title="ערוך">✏️</button>
        <button class="mgmt-icon-btn red" onclick="mgmtRemoveCat('${esc(c.name)}')">🗑</button>
      </div>
      <div class="mgmt-edit-panel" id="mgmtCatPanel_${i}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
          <input class="mgmt-input mgmt-emoji-input" id="mgmtCatEmoji_${i}" value="${esc(c.emoji||'🛒')}" maxlength="4"
            oninput="this.dataset.manual='1'" title="אימוג'י">
          <input class="mgmt-input" id="mgmtCatName_${i}" value="${esc(c.name)}"
            oninput="autoSuggestCatEmoji(this.value,'mgmtCatEmoji_${i}')"
            onkeydown="if(event.key==='Enter')saveMgmtCatEdit(${i},'${esc(c.name)}')">
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="auth-btn-main" style="padding:8px 16px;width:auto" onclick="saveMgmtCatEdit(${i},'${esc(c.name)}')">✓ שמור</button>
          <button class="auth-btn-back" onclick="toggleMgmtCatEdit(${i})">ביטול</button>
        </div>
      </div>
    </div>`).join('') : '<div class="empty" style="padding:8px 0">אין קטגוריות</div>';
}

function toggleMgmtCatEdit(i) {
  const panel = el(`mgmtCatPanel_${i}`);
  const opening = !panel.classList.contains('open');
  // Close all other cat panels
  getGroceryCats().forEach((_, j) => { if (j !== i) el(`mgmtCatPanel_${j}`)?.classList.remove('open'); });
  panel.classList.toggle('open', opening);
  if (opening) el(`mgmtCatName_${i}`)?.focus();
}

async function saveMgmtCatEdit(i, originalName) {
  const newName  = el(`mgmtCatName_${i}`).value.trim();
  const newEmoji = el(`mgmtCatEmoji_${i}`).value.trim() || suggestCatEmoji(newName) || '🛒';
  if (!newName) return;
  const cats = getGroceryCats().map((c, ci) => ci === i ? { name: newName, emoji: newEmoji } : c);
  if (familyData) familyData.groceryCategories = cats;
  if (newName !== originalName) {
    S.grocery = S.grocery.map(g => g.category === originalName ? { ...g, category: newName } : g);
    S.groceryPool  = S.groceryPool.map(p  => p.category  === originalName ? { ...p,  category: newName } : p);
    S.shoppingList = S.shoppingList.map(x => x.category  === originalName ? { ...x,  category: newName } : x);
    S.inCart       = S.inCart.map(x       => x.category  === originalName ? { ...x,  category: newName } : x);
    await fbDb.collection('families').doc(S.uid).update({
      groceryCategories: cats, grocery: S.grocery,
      groceryPool: S.groceryPool, shoppingList: S.shoppingList, inCart: S.inCart,
    });
  } else {
    await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  }
  el(`mgmtCatPanel_${i}`).classList.remove('open');
  renderMgmtCats(); renderStatic(); renderSupermarket();
}

async function mgmtAddCat() {
  const name     = el('mgmtNewCatName').value.trim();
  const emojiEl  = el('mgmtNewCatEmoji');
  const emoji    = emojiEl.value.trim() || suggestCatEmoji(name) || '🛒';
  if (!name) { el('mgmtNewCatName').focus(); return; }
  const cats = [...getGroceryCats(), { name, emoji }];
  if (familyData) familyData.groceryCategories = cats;
  await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  el('mgmtNewCatName').value = '';
  emojiEl.value = ''; emojiEl.placeholder = '🛒'; delete emojiEl.dataset.manual;
  renderMgmtCats(); renderStatic();
}

async function mgmtRemoveCat(name) {
  const cats = getGroceryCats().filter(c => c.name !== name);
  if (familyData) familyData.groceryCategories = cats;
  await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  renderMgmtCats(); renderStatic(); renderSupermarket();
}

// ── Homework Subjects ────────────────────
function renderMgmtSubjects() {
  if (!el('mgmtSubjectList')) return;
  const subs = getSubjects();
  el('mgmtSubjectList').innerHTML = subs.length ? subs.map((s, i) => `
    <div>
      <div class="mgmt-item-row">
        <span class="badge" style="${subjectBadgeStyle(s.name)};flex-shrink:0">${esc(s.nameHe || s.name)}</span>
        <div class="mgmt-item-label"></div>
        <button class="mgmt-icon-btn purple" onclick="toggleMgmtSubjectEdit(${i})" title="ערוך">✏️</button>
        <button class="mgmt-icon-btn red" onclick="mgmtRemoveSubject('${esc(s.name)}')">🗑</button>
      </div>
      <div class="mgmt-edit-panel" id="mgmtSubjectPanel_${i}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
          <input class="mgmt-input" id="mgmtSubjectNameHe_${i}" value="${esc(s.nameHe || s.name)}" placeholder="שם הנושא"
            onkeydown="if(event.key==='Enter')saveMgmtSubjectEdit(${i},'${esc(s.name)}')">
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="auth-btn-main" style="padding:8px 16px;width:auto" onclick="saveMgmtSubjectEdit(${i},'${esc(s.name)}')">✓ שמור</button>
          <button class="auth-btn-back" onclick="toggleMgmtSubjectEdit(${i})">ביטול</button>
        </div>
      </div>
    </div>`).join('') : '<div class="empty" style="padding:8px 0">אין נושאים</div>';
}

function toggleMgmtSubjectEdit(i) {
  const panel = el(`mgmtSubjectPanel_${i}`);
  const opening = !panel.classList.contains('open');
  getSubjects().forEach((_, j) => { if (j !== i) el(`mgmtSubjectPanel_${j}`)?.classList.remove('open'); });
  panel.classList.toggle('open', opening);
  if (opening) el(`mgmtSubjectNameHe_${i}`)?.focus();
}

async function saveMgmtSubjectEdit(i, originalName) {
  const newNameHe = el(`mgmtSubjectNameHe_${i}`).value.trim();
  if (!newNameHe) return;
  // Keep internal name key unchanged; only update the display label
  const subs = getSubjects().map((s, si) => si === i ? { ...s, nameHe: newNameHe } : s);
  if (familyData) familyData.subjects = subs;
  await fbDb.collection('families').doc(S.uid).update({ subjects: subs });
  el(`mgmtSubjectPanel_${i}`).classList.remove('open');
  renderMgmtSubjects(); renderStatic(); renderHomework();
}

async function mgmtAddSubject() {
  const nameHe = el('mgmtNewSubjectNameHe').value.trim();
  if (!nameHe) { el('mgmtNewSubjectNameHe').focus(); return; }
  const subs = getSubjects();
  const { bg, color } = SUBJECT_COLOR_POOL[subs.length % SUBJECT_COLOR_POOL.length];
  // Use Hebrew name as the internal key too (guaranteed unique by UI)
  const entry = { name: nameHe, nameHe, bg, color };
  const updated = [...subs, entry];
  if (familyData) familyData.subjects = updated;
  await fbDb.collection('families').doc(S.uid).update({ subjects: updated });
  el('mgmtNewSubjectNameHe').value = '';
  renderMgmtSubjects(); renderStatic();
}

async function mgmtRemoveSubject(name) {
  const updated = getSubjects().filter(s => s.name !== name);
  if (familyData) familyData.subjects = updated;
  await fbDb.collection('families').doc(S.uid).update({ subjects: updated });
  renderMgmtSubjects(); renderStatic();
}

// ════════════════════════════════════════
//  TAB SETTINGS PANELS
// ════════════════════════════════════════

// ── Grocery Settings ─────────────────────
function openGrocerySettings()  { renderGroceryCats(); renderGsPrices(); el('grocerySettingsPanel').classList.remove('hidden'); }
// Prices in the supermarket settings (only with the switch): show prices, where I shop, branches to compare
function renderGsPrices() {
  const box = el('gsPricesCard');
  if (!box) return;
  if (!_gpFeature()) { box.innerHTML = ''; return; }
  const cfg = _gpCfg() || {};
  const cmp = cfg.compare?.mode === 'mine' && cfg.compare.stores?.length
    ? (cfg.compare.stores.length === 1 ? 'סניף אחד שבחרתם' : cfg.compare.stores.length + ' סניפים שבחרתם') : 'כל הסניפים בעיר שלכם';
  const on = !!(cfg.on && cfg.store);
  box.innerHTML = `<div class="card gs-prices">
    <div class="card-title">💰 מחירים</div>
    <label class="gs-row"><span>הצג מחירים ברשימה<small>מחיר ליד כל פריט וסה״כ משוער לקנייה</small></span>
      <input type="checkbox" class="gp-toggle" ${on ? 'checked' : ''} onchange="_gpSetOn(this.checked)"></label>
    <button class="gs-row" onclick="openGpSettings()"><span>היכן אני קונה<small>${cfg.store ? esc((cfg.chainName || '') + ' · ' + (cfg.storeLabel || '')) : 'עוד לא נבחר סניף'}</small></span><span class="gp-row-go">${cfg.store ? 'שינוי' : 'בחירה'} ‹</span></button>
    <button class="gs-row" onclick="openGpCompareSettings()" ${cfg.store ? '' : 'disabled'}><span>סניפים להשוואה<small>${cmp}</small></span><span class="gp-row-go">שינוי ‹</span></button>
    <button class="gs-row" onclick="openGpClubs()"><span>מועדוני לקוחות<small>${(cfg.clubs || []).length ? esc((cfg.clubs || []).map(c => (_gpChains || GP_CHAINS_FALLBACK).find(x => x.id === c)?.name || c).join(', ')) : 'מבצעים לחברי מועדון לא נספרים'}</small></span><span class="gp-row-go">שינוי ‹</span></button>
  </div>`;
}
function closeGrocerySettings() { el('grocerySettingsPanel').classList.add('hidden'); }

function renderGroceryCats() {
  const cats = getGroceryCats();
  el('gsCatList').innerHTML = cats.length ? cats.map((c, i) => `
    <div>
      <div class="mgmt-item-row">
        <span style="font-size:22px;width:28px;text-align:center;flex-shrink:0">${esc(c.emoji||'🛒')}</span>
        <div class="mgmt-item-label">${esc(c.name)}</div>
        <button class="mgmt-icon-btn purple" onclick="gsToggleCatEdit(${i})" title="ערוך">✏️</button>
        <button class="mgmt-icon-btn red" onclick="gsRemoveCat('${esc(c.name)}')">🗑</button>
      </div>
      <div class="mgmt-edit-panel" id="gsCatPanel_${i}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
          <input class="mgmt-input mgmt-emoji-input" id="gsCatEmoji_${i}" value="${esc(c.emoji||'🛒')}" maxlength="4"
            oninput="this.dataset.manual='1'" title="אימוג'י">
          <input class="mgmt-input" id="gsCatName_${i}" value="${esc(c.name)}"
            oninput="autoSuggestCatEmoji(this.value,'gsCatEmoji_${i}')"
            onkeydown="if(event.key==='Enter')gsSaveCatEdit(${i},'${esc(c.name)}')">
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="auth-btn-main" style="padding:8px 16px;width:auto" onclick="gsSaveCatEdit(${i},'${esc(c.name)}')">✓ שמור</button>
          <button class="auth-btn-back" onclick="gsToggleCatEdit(${i})">ביטול</button>
        </div>
      </div>
    </div>`).join('') : '<div class="empty" style="padding:8px 0">אין קטגוריות</div>';
}

function gsToggleCatEdit(i) {
  const panel = el(`gsCatPanel_${i}`);
  const opening = !panel.classList.contains('open');
  getGroceryCats().forEach((_, j) => { if (j !== i) el(`gsCatPanel_${j}`)?.classList.remove('open'); });
  panel.classList.toggle('open', opening);
  if (opening) el(`gsCatName_${i}`)?.focus();
}

async function gsSaveCatEdit(i, originalName) {
  const newName  = el(`gsCatName_${i}`).value.trim();
  const newEmoji = el(`gsCatEmoji_${i}`).value.trim() || suggestCatEmoji(newName) || '🛒';
  if (!newName) return;
  const cats = getGroceryCats().map((c, ci) => ci === i ? { name: newName, emoji: newEmoji } : c);
  if (familyData) familyData.groceryCategories = cats;
  if (newName !== originalName) {
    S.grocery      = S.grocery.map(g      => g.category === originalName ? { ...g,  category: newName } : g);
    S.groceryPool  = S.groceryPool.map(p  => p.category === originalName ? { ...p,  category: newName } : p);
    S.shoppingList = S.shoppingList.map(x => x.category === originalName ? { ...x,  category: newName } : x);
    S.inCart       = S.inCart.map(x       => x.category === originalName ? { ...x,  category: newName } : x);
    await fbDb.collection('families').doc(S.uid).update({
      groceryCategories: cats, grocery: S.grocery,
      groceryPool: S.groceryPool, shoppingList: S.shoppingList, inCart: S.inCart,
    });
  } else {
    await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  }
  el(`gsCatPanel_${i}`).classList.remove('open');
  renderGroceryCats(); renderMgmtCats(); renderStatic(); renderSupermarket();
}

async function gsAddCat() {
  const name    = el('gsNewCatName').value.trim();
  const emojiEl = el('gsNewCatEmoji');
  const emoji   = emojiEl.value.trim() || suggestCatEmoji(name) || '🛒';
  if (!name) { el('gsNewCatName').focus(); return; }
  const cats = [...getGroceryCats(), { name, emoji }];
  if (familyData) familyData.groceryCategories = cats;
  await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  el('gsNewCatName').value = '';
  emojiEl.value = ''; emojiEl.placeholder = '🛒'; delete emojiEl.dataset.manual;
  renderGroceryCats(); renderMgmtCats(); renderStatic();
}

async function gsRemoveCat(name) {
  const cats = getGroceryCats().filter(c => c.name !== name);
  if (familyData) familyData.groceryCategories = cats;
  await fbDb.collection('families').doc(S.uid).update({ groceryCategories: cats });
  renderGroceryCats(); renderMgmtCats(); renderStatic(); renderSupermarket();
}

// ── Homework Settings ─────────────────────
function openHomeworkSettings()  { renderHomeworkSettingsSubs(); el('homeworkSettingsPanel').classList.remove('hidden'); }
function closeHomeworkSettings() { el('homeworkSettingsPanel').classList.add('hidden'); }

function renderHomeworkSettingsSubs() {
  const subs = getSubjects();
  el('hsSubjectList').innerHTML = subs.length ? subs.map((s, i) => `
    <div>
      <div class="mgmt-item-row">
        <span class="badge" style="${subjectBadgeStyle(s.name)};flex-shrink:0">${esc(s.nameHe || s.name)}</span>
        <div class="mgmt-item-label"></div>
        <button class="mgmt-icon-btn purple" onclick="hsToggleSubjectEdit(${i})" title="ערוך">✏️</button>
        <button class="mgmt-icon-btn red" onclick="hsRemoveSubject('${esc(s.name)}')">🗑</button>
      </div>
      <div class="mgmt-edit-panel" id="hsSubjectPanel_${i}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
          <input class="mgmt-input" id="hsSubjectNameHe_${i}" value="${esc(s.nameHe || s.name)}" placeholder="שם הנושא"
            onkeydown="if(event.key==='Enter')hsSaveSubjectEdit(${i},'${esc(s.name)}')">
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="auth-btn-main" style="padding:8px 16px;width:auto" onclick="hsSaveSubjectEdit(${i},'${esc(s.name)}')">✓ שמור</button>
          <button class="auth-btn-back" onclick="hsToggleSubjectEdit(${i})">ביטול</button>
        </div>
      </div>
    </div>`).join('') : '<div class="empty" style="padding:8px 0">אין נושאים</div>';
}

function hsToggleSubjectEdit(i) {
  const panel = el(`hsSubjectPanel_${i}`);
  const opening = !panel.classList.contains('open');
  getSubjects().forEach((_, j) => { if (j !== i) el(`hsSubjectPanel_${j}`)?.classList.remove('open'); });
  panel.classList.toggle('open', opening);
  if (opening) el(`hsSubjectNameHe_${i}`)?.focus();
}

async function hsSaveSubjectEdit(i, originalName) {
  const newNameHe = el(`hsSubjectNameHe_${i}`).value.trim();
  if (!newNameHe) return;
  const subs = getSubjects().map((s, si) => si === i ? { ...s, nameHe: newNameHe } : s);
  if (familyData) familyData.subjects = subs;
  await fbDb.collection('families').doc(S.uid).update({ subjects: subs });
  el(`hsSubjectPanel_${i}`).classList.remove('open');
  renderHomeworkSettingsSubs(); renderMgmtSubjects(); renderStatic(); renderHomework();
}

async function hsAddSubject() {
  const nameHe = el('hsNewSubjectNameHe').value.trim();
  if (!nameHe) { el('hsNewSubjectNameHe').focus(); return; }
  const subs = getSubjects();
  const { bg, color } = SUBJECT_COLOR_POOL[subs.length % SUBJECT_COLOR_POOL.length];
  const entry = { name: nameHe, nameHe, bg, color };
  const updated = [...subs, entry];
  if (familyData) familyData.subjects = updated;
  await fbDb.collection('families').doc(S.uid).update({ subjects: updated });
  el('hsNewSubjectNameHe').value = '';
  renderHomeworkSettingsSubs(); renderMgmtSubjects(); renderStatic();
}

async function hsRemoveSubject(name) {
  const updated = getSubjects().filter(s => s.name !== name);
  if (familyData) familyData.subjects = updated;
  await fbDb.collection('families').doc(S.uid).update({ subjects: updated });
  renderHomeworkSettingsSubs(); renderMgmtSubjects(); renderStatic(); renderHomework();
}

// ════════════════════════════════════════
//  HEIC PHOTOS
// ════════════════════════════════════════
// Many phones (Samsung "high efficiency", iPhone) save photos as HEIC, which Chrome — and so
// the website and the Android app's WebView — can't decode. Such a photo is converted to JPEG
// on the device first, with heic-to (LGPL-3.0, loaded unmodified), which is built on a current
// libheif — the older heic2any never finished on the 10-bit photos recent phones take. It's
// ~3MB, so it's only downloaded the first time someone picks a HEIC photo. Pinned version +
// integrity hash: a CDN serving different bytes is refused by the browser.
const _HEICTO_URLS = [
  'https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/iife/heic-to.js',
  'https://unpkg.com/heic-to@1.6.7/dist/iife/heic-to.js',
];
const _HEICTO_SRI = 'sha384-f0j56i/85T2+bZ9Y5sSaw7lvxHImEr3LuncAm2tNkfvJdhfcNBPj7ES//QWvXCYC';
let _heicToLoad = null;
function _loadHeicTo() {
  if (window.HeicTo) return Promise.resolve(window.HeicTo);
  if (_heicToLoad) return _heicToLoad;
  const tryUrl = i => new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    sc.src = _HEICTO_URLS[i];
    sc.integrity = _HEICTO_SRI;
    sc.crossOrigin = 'anonymous';
    sc.onload = () => window.HeicTo ? resolve(window.HeicTo) : reject(new Error('HeicTo missing'));
    sc.onerror = () => { sc.remove(); reject(new Error('load failed: ' + _HEICTO_URLS[i])); };
    document.head.appendChild(sc);
  }).catch(e => i + 1 < _HEICTO_URLS.length ? tryUrl(i + 1) : Promise.reject(e));
  _heicToLoad = tryUrl(0).catch(e => { _heicToLoad = null; throw e; }); // allow a retry later
  return _heicToLoad;
}
// HEIC by MIME type / extension, or — since Android often reports no type — by the file's
// ISO-BMFF header ("ftyp" + a HEIC brand). AVIF shares the container but Chrome decodes it.
async function _isHeicFile(file) {
  if (/^image\/hei[cf](-sequence)?$/i.test(file.type || '') || /\.hei[cf]$/i.test(file.name || '')) return true;
  if (file.type && file.type !== 'application/octet-stream') return false;
  try {
    const head = new TextDecoder('latin1').decode(await file.slice(0, 64).arrayBuffer());
    if (head.slice(4, 8) !== 'ftyp') return false;
    const brand = head.slice(8, 12);
    if (['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'hevm', 'hevs'].includes(brand)) return true;
    return ['mif1', 'msf1'].includes(brand) && /hei[cx]/.test(head);
  } catch (_) { return false; }
}
// Returns something the browser can draw: the file itself, or a JPEG converted from HEIC.
// Throws { heic: true } if a HEIC photo couldn't be converted (e.g. offline).
async function _toDecodableImage(file) {
  if (!await _isHeicFile(file)) return file;
  showToast(getLang() === 'he' ? '⏳ ממיר תמונה...' : '⏳ Converting photo...', 'info', 3000);
  try {
    const heicTo = await _loadHeicTo();
    // Never leave the parent waiting on a photo the decoder can't finish
    return await Promise.race([
      heicTo({ blob: file, type: 'image/jpeg', quality: 0.9 }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('conversion timed out')), 45000)),
    ]);
  } catch (e) {
    console.error('[heic] conversion failed:', e);
    const err = new Error('heic conversion failed'); err.heic = true;
    err.reason = String(e?.message || e || '').slice(0, 60); throw err;
  }
}
function _heicFailedMsg(e) {
  const why = e?.reason ? ` (${e.reason})` : '';
  return (getLang() === 'he'
    ? 'לא הצלחנו להמיר את תמונת ה-HEIC. בדקו את החיבור לאינטרנט ונסו שוב, או בחרו צילום מסך של התמונה.'
    : "Couldn't convert the HEIC photo. Check your connection and try again, or pick a screenshot of it.") + why;
}

// ════════════════════════════════════════
//  PHOTO MANAGEMENT
// ════════════════════════════════════════
let _photoTarget = null;

function pickPhoto(name) {
  _photoTarget = name;
  el('photoInput').value = '';
  el('photoInput').click();
}
async function handlePhotoFile(event) {
  const file = event.target.files[0];
  if (!file || !_photoTarget) return;
  const he = getLang() === 'he';
  const target = _photoTarget; // the picker can change it while a HEIC photo converts
  let src;
  try { src = await _toDecodableImage(file); }
  catch (e) { showToast(_heicFailedMsg(e), 'error', 10000); return; }
  const photo = await resizePhoto(src, 120);
  if (!photo) {
    showToast(he ? 'לא ניתן לקרוא את התמונה. נסו תמונה אחרת.' : "Couldn't read that photo. Try another one.", 'error', 8000);
    return;
  }
  try {
    await saveMemberPhoto(target, photo);
  } catch(e) {
    console.error('saveMemberPhoto:', e);
    showToast((he ? 'שמירת התמונה נכשלה: ' : 'Saving the photo failed: ') + (e.code || e.message || ''), 'error', 8000);
    return;
  }
  if (!el('mgmtScreen').classList.contains('hidden')) renderMgmtMembers();
  renderHeader();
  if (_menuOpen) renderMenu();
}
function resizePhoto(file, size) {
  return new Promise(resolve => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      const min = Math.min(img.width, img.height);
      const sx = (img.width  - min) / 2;
      const sy = (img.height - min) / 2;
      ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
async function saveMemberPhoto(name, photo) {
  if (!S.uid || !fbDb) return;
  const members = getMembers().map(m => m.name === name ? { ...m, photo } : m);
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });
}
async function removePhoto(name) {
  if (!S.uid || !fbDb) return;
  const members = getMembers().map(m => {
    if (m.name !== name) return m;
    const copy = { ...m }; delete copy.photo; return copy;
  });
  if (familyData) familyData.members = members;
  await fbDb.collection('families').doc(S.uid).update({ members });
  if (!el('mgmtScreen').classList.contains('hidden')) renderMgmtMembers();
  renderHeader();
  if (_menuOpen) renderMenu();
}

// ════════════════════════════════════════
//  HAMBURGER MENU
// ════════════════════════════════════════
let _menuOpen = false;

// ── Header collapse (mobile) ─────────────────────────────────
function toggleHeaderCollapse() {
  const body = el('headerBody');
  const btn  = el('headerCollapseBtn');
  if (!body) return;
  const collapsed = body.classList.toggle('collapsed');
  if (btn) btn.classList.toggle('collapsed', collapsed);
  localStorage.setItem('familyhub_header_collapsed', collapsed ? '1' : '');
}
function _initHeaderCollapse() {
  if (localStorage.getItem('familyhub_header_collapsed')) {
    const body = el('headerBody');
    const btn  = el('headerCollapseBtn');
    if (body) body.classList.add('collapsed');
    if (btn)  btn.classList.add('collapsed');
  }
}
let _installPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); _installPrompt = e; });
// SVG icons for the drawer menu
const DRAWER_ICONS = {
  google:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
  mgmt:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  photos:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>`,
  tabs:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  home_ed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>`,
  lang:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`,
  switch:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="23" y1="11" x2="17" y2="11"/><line x1="20" y1="8" x2="23" y2="11"/><line x1="20" y1="14" x2="23" y2="11"/></svg>`,
  install: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  admin:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  gcal:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  apps:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1.5-1.5"/></svg>`,
  signout:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  tour:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  feedback: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
};

function _drawerItem(icon, label, onclick, opts = {}) {
  const cls = ['menu-item', opts.active ? 'active' : '', opts.danger ? 'danger' : ''].filter(Boolean).join(' ');
  const badge = opts.badge ? `<span class="menu-item-badge">${opts.badge}</span>` : '';
  const keyBadge = opts.adminKey ? `<span class="menu-item-key">🔑</span>` : '';
  return `<button class="${cls}" onclick="${onclick}">
    <span class="menu-item-icon">${DRAWER_ICONS[icon] || ''}</span>
    <span class="menu-item-label">${label}</span>
    ${keyBadge}${badge}
  </button>`;
}

// ── App version (bottom of the menu) ──
// The Android app: when it was built (_build.json, written by mobile/scripts/copy-web.mjs) and,
// from the android-latest release (as the download page), whether a newer APK is out — by commit.
// The website: the version of the page that's loaded.
let _appVer = null, _appVerLatest, _appVerLatestAt = 0;
// Coming back to the app (Android keeps it running for days): check the latest version again
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') _appVerLatestAt = 0; });
const _fmtVerDate = d => d.toLocaleString(getLang() === 'he' ? 'he-IL' : 'en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
async function _renderAppVersion() {
  const box = el('drawerVersion');
  if (!box) return;
  const isHe = getLang() === 'he';
  if (!_isNativeApp()) { // the website: the version the page loaded (app.js?v=…, set on deploy)
    const v = (document.querySelector('script[src*="app.js?v="]')?.src.split('v=')[1] || '').split('&')[0];
    box.innerHTML = v ? `${isHe ? 'גרסת האתר' : 'Website version'} · <span dir="ltr">${esc(v)}</span>` : '';
    return;
  }
  if (_appVer === null) { try { _appVer = await (await fetch('_build.json', { cache: 'no-store' })).json(); } catch (e) { _appVer = false; } }
  if (!_appVer) { box.textContent = ''; return; }
  const built = new Date(_appVer.builtAt);
  const line = `${isHe ? 'גרסת האפליקציה' : 'App version'} · ${_fmtVerDate(built)}`;
  // Installed from Google Play: updates come from Play, which doesn't allow pointing to an APK
  if (_appVer.store) { box.innerHTML = `<div>${isHe ? 'גרסת האפליקציה' : 'App version'} · <span dir="ltr">${esc(_appVer.version || '')}</span></div>`; return; }
  box.innerHTML = `<div>${line}</div><div class="drawer-version-state">${isHe ? 'בודק עדכונים…' : 'Checking for updates…'}</div>`;
  if (_appVerLatest === undefined || Date.now() - _appVerLatestAt > 5 * 60e3) { // at most every 5 minutes
    _appVerLatestAt = Date.now();
    try {
      const r = await fetch('https://api.github.com/repos/zcochavi/home-management/releases/tags/android-latest', { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
      const rel = r.ok ? await r.json() : null;
      const asset = rel?.assets?.find(a => /\.apk$/i.test(a.name));
      _appVerLatest = rel ? { sha: rel.target_commitish || '', at: asset ? new Date(asset.updated_at) : null } : null;
    } catch (e) { if (_appVerLatest === undefined) _appVerLatest = null; } // keep the last answer if offline
  }
  const st = el('drawerVersion')?.querySelector('.drawer-version-state');
  if (!st) return;
  const L = _appVerLatest;
  if (!L || !L.sha || !_appVer.sha) { st.textContent = ''; return; }
  const same = L.sha.slice(0, 7) === _appVer.sha.slice(0, 7);
  st.innerHTML = same ? `✓ ${isHe ? 'זו הגרסה האחרונה' : 'This is the latest version'}`
    : `<a href="${PUBLIC_APP_URL}download.html" target="_blank" rel="noopener">⬇ ${isHe ? 'יש גרסה חדשה' : 'A newer version is out'}${L.at ? ` · ${_fmtVerDate(L.at)}` : ''}</a>`;
  st.classList.toggle('new', !same);
}
function toggleMenu(btn) { _menuOpen ? closeMenu() : openMenu(btn); }

function openMenu() {
  _menuOpen = true;
  const isHe = getLang() === 'he';
  const familyName = familyData?.familyName || '';
  const notifCount = parseInt(el('notifBellBadge')?.textContent || '0') || 0;
  const pendingCount = parseInt(el('pendingReqBadge')?.textContent || '0') || 0;

  const mainItems = [
    isParent() ? _drawerItem('mgmt',    isHe ? 'הגדרות' : 'Settings',           `closeMenu();openMgmt()`)          : '',
    isParent() ? _drawerItem('home_ed', isHe ? 'התאמת דף הבית' : 'Customize home', `closeMenu();openHomeEditor()`)   : '',
    isParent() ? _drawerItem('tabs',    isHe ? 'התאמת לשוניות' : 'Customize tabs', `closeMenu();openTabEditor()`)    : '',
    (isParent() && _isInviteSession()) ? _drawerItem('google', isHe ? 'חבר חשבון Google' : 'Connect Google account', `closeMenu();connectGoogleAccount()`) : '',
    _drawerItem('apps', isHe ? 'אפליקציות מחוברות' : 'Connected apps', `closeMenu();openConnectedApps()`),
  ].filter(Boolean).join('');

  const secondaryItems = [
    !S.lockedMember ? _drawerItem('switch', isHe ? 'החלף משתמש' : 'Switch member', `closeMenu();switchUser()`) : '',
    _drawerItem('install',  isHe ? 'הוסף לדף הבית' : 'Add to home screen', `closeMenu();installApp()`),
    _drawerItem('feedback', isHe ? 'פנייה למנהל המערכת' : 'Contact admin', `closeMenu();openFeedback()`),
    ...(!isParent() ? [] : Object.keys(_tutDefs()).map(tab =>
      _drawerItem('tour', isHe ? `סיור ב${tabLabel(tab)}` : `${tabLabel(tab)} tour`, `closeMenu();replayTutorial('${tab}')`)
    )),
    isAdmin() ? _drawerItem('admin', isHe ? 'הגדרות מערכת' : 'System settings', `closeMenu();openAdminPanel(false)`, { adminKey: true }) : '',
  ].filter(Boolean).join('');

  const signoutItem = _drawerItem('signout', isHe ? 'יציאה מהחשבון' : 'Sign out', `closeMenu();authSignOut()`, { danger: true });

  el('menuDropdown').innerHTML = `
    <div class="drawer-user-section">
      <div class="drawer-user-top">
        <div class="drawer-avatar-wrap">
          <div class="drawer-avatar">${getAvatar(S.user) || getEmoji(S.user)}</div>
          <button class="drawer-avatar-edit" onclick="pickPhoto('${esc(S.user)}')" title="${isHe ? 'החלף תמונה' : 'Change photo'}">${_ico.pencil}</button>
        </div>
        <button class="drawer-lang-btn" onclick="closeMenu();toggleLang()" title="${isHe ? 'Switch to English' : 'עבור לעברית'}">${DRAWER_ICONS.lang}</button>
      </div>
      <div class="drawer-user-name">${esc(S.user)}</div>
      <div class="drawer-user-sub">${esc(familyName)}</div>
      <div class="drawer-user-uid" onclick="navigator.clipboard?.writeText('${S.uid}').then(()=>showToast('${isHe?'UID הועתק':'UID copied'}','info'))" title="${isHe?'לחץ להעתקה':'Click to copy'}">${S.uid}</div>
    </div>
    <nav class="drawer-nav">
      ${mainItems}
      <div class="drawer-nav-sep"></div>
      ${secondaryItems}
    </nav>
    <div class="drawer-footer">
      ${signoutItem}
      <div class="drawer-version" id="drawerVersion"></div>
    </div>`;
  _renderAppVersion();

  const dd = el('menuDropdown');
  dd.style.display = 'flex';
  requestAnimationFrame(() => dd.classList.add('open'));
  el('menuOverlay').classList.add('open');
}

// ── Android Back button ──
// The app is one page whose screens are overlays, so the WebView has no history and Back
// used to leave the app. MainActivity asks fhBack() first: it closes the topmost thing that's
// open and returns true; false means nothing is left to close and the app goes to the background.
// Most nested screens first (e.g. family details opens over admin, terms over settings).
const _BACK_SCREENS = [
  ['listDetailPanel', () => closeListDetail()], ['listWizardPanel', () => closeListWizard()],
  ['familyDetailsPanel', () => closeFamilyDetails()], ['pendingPanel', () => closePendingPanel()],
  ['termsScreen', () => closeTerms()], ['privacyScreen', () => closePrivacy()],
  ['feedbackPanel', () => closeFeedback()], ['connectedAppsPanel', () => closeConnectedApps()],
  ['grocerySettingsPanel', () => closeGrocerySettings()], ['homeworkSettingsPanel', () => closeHomeworkSettings()],
  ['messageCenterPanel', () => closeMessageCenter()], ['adminPanel', () => closeAdminPanel()],
  ['tabEditorScreen', () => closeTabEditor()], ['homeEditorScreen', () => closeHomeEditor()],
  ['mgmtScreen', () => closeMgmt()],
];
function _backOpen(id) {
  const e = el(id);
  return !!e && !e.classList.contains('hidden') && getComputedStyle(e).display !== 'none';
}
// One step back. dry=true only reports whether there is something to close.
function _fhBackStep(dry) {
  const go = fn => { if (!dry) fn(); return true; };
  // 1. A dialog
  const ov = el('_cmodalOverlay');
  if (ov && ov.classList.contains('cmodal-visible')) return go(() => _cmodalClose(null));
  // 2. The side menu
  if (_menuOpen) return go(closeMenu);
  // 3. The topmost open screen
  for (const [id, close] of _BACK_SCREENS) if (_backOpen(id)) return go(close);
  // 4. Open "add" forms / FAB pickers on the current tab
  if (el('hwFabPicker')?.classList.contains('open')) return go(_hwHidePicker);
  if (el('commFabPicker')?.classList.contains('open')) return go(_commHidePicker);
  if (S.tab === 'homework' && _hwAddOpen) return go(hwFabClick);
  // 5. Waiting for email verification: stay (its own "wrong email" button cancels the sign-up)
  if (_backOpen('signupVerifyPanel')) return false;
  // 5b. A sign-in form → the welcome screen (sign-up step 2 → step 1 first)
  if (_backOpen('authScreen') && !_backOpen('authWelcome')) {
    return go(() => { if (_backOpen('signupPanel2')) signupBack(); else setAuthMode('welcome'); });
  }
  // 6. Another tab → home (only inside the app, not on the login screens)
  const inApp = !_backOpen('authScreen') && !_backOpen('loginScreen') && !_backOpen('loadingScreen');
  if (inApp && S.tab && S.tab !== 'home') return go(() => switchTab('home'));
  return false;
}
window.fhBack = function () {
  try { return _fhBackStep(false); } catch (e) { console.warn('[back]', e); return false; }
};

// Website (a phone's Back button or gesture, or the browser's back): while something in the
// app can be closed, one extra history entry is kept; Back pops it, and we close the topmost
// thing instead of leaving the site. With nothing left to close, Back goes on as normal.
// The Android app doesn't need this — MainActivity calls fhBack directly.
let _backArmed = false;
function _armBack() {
  if (_backArmed || _isNativeApp()) return;
  let can = false;
  try { can = _fhBackStep(true); } catch (e) {}
  if (!can) return;
  history.pushState({ fhBack: 1 }, '', location.href);
  _backArmed = true;
}
if (!_isNativeApp()) {
  // Something opens after a tap (menus, screens, forms, dialogs) — check right after it
  document.addEventListener('click', () => setTimeout(_armBack, 0), true);
  window.addEventListener('popstate', () => {
    if (!_backArmed) return;
    _backArmed = false;
    if (window.fhBack()) setTimeout(_armBack, 0); // more left to close → keep the guard
    else history.back();                           // closed already by its own button → really go back
  });
}

function closeMenu() {
  _menuOpen = false;
  const dd = el('menuDropdown');
  dd.classList.remove('open');
  el('menuOverlay').classList.remove('open');
  setTimeout(() => { if (!_menuOpen) dd.style.display = 'none'; }, 280);
}

// ════════════════════════════════════════
//  CONNECTED APPS (Google Calendar, Claude)
// ════════════════════════════════════════
// Claude connects through the server in functions/mcp.js. When someone adds the connector in
// Claude, their browser is sent here with ?connect=<request id>; the signed-in parent approves
// (or declines) the request on this screen and is sent back to Claude.
const CONNECTOR_BASE = 'https://familyhub-7fdd5.firebaseapp.com';
const _CONNECT_REQ_KEY = 'familyhub_connect_request';
// Keep the request id for this tab (it survives signing in) and take it out of the address bar
(function _captureConnectRequest() {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('connect');
    if (!id) return;
    sessionStorage.setItem(_CONNECT_REQ_KEY, id);
    params.delete('connect');
    const qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  } catch (_) {}
})();

// request: null | { id, loading } | { id, app, returnsTo } | { error }
let _capps = { request: null, connections: null, url: CONNECTOR_BASE + '/mcp', listError: false, busy: false };

async function _connectorCall(path, data = {}) {
  const idToken = await fbAuth.currentUser.getIdToken();
  const r = await fetch(CONNECTOR_BASE + '/authorize/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken, ...data }),
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(body.error || 'server_error'), { code: body.error || 'server_error' });
  return body;
}

// focus 'webtop' | 'mashov' | 'school' scrolls to that card (from the homework wizard or the
// pointer left in family settings)
function openConnectedApps(focus) {
  el('connectedAppsPanel').classList.remove('hidden');
  _renderConnectedApps();
  renderSchoolAppCards();
  if (isParent()) _loadConnections();
  if (focus) {
    const id = focus === 'mashov' ? 'mgmtMashovCard' : focus === 'webtop' ? 'mgmtWebtopCard'
      : (el('mgmtWebtopCard')?.offsetParent ? 'mgmtWebtopCard' : 'mgmtMashovCard');
    setTimeout(() => el(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  }
}
// Webtop / Mashov cards in "connected apps" — parents only, each behind its feature switch
function renderSchoolAppCards() {
  const webtopCard = el('mgmtWebtopCard');
  if (webtopCard) {
    webtopCard.style.display = isParent() && featureOn('webtopConnection') ? '' : 'none';
    const codeEl = el('mgmtWebtopCode');
    if (codeEl) codeEl.textContent = S.uid || '';
    renderMgmtWebtop();
  }
  const mashovCard = el('mgmtMashovCard');
  if (mashovCard) {
    mashovCard.style.display = isParent() && featureOn('mashovConnection') ? '' : 'none';
    const codeEl = el('mgmtMashovCode');
    if (codeEl) codeEl.textContent = S.uid || '';
    renderMgmtMashov();
  }
}
function closeConnectedApps() { el('connectedAppsPanel').classList.add('hidden'); }
function _cappsRefresh() {
  const p = el('connectedAppsPanel');
  if (p && !p.classList.contains('hidden')) _renderConnectedApps();
}

// Called once a member is logged in: is there a connection request from Claude waiting?
function _checkConnectRequest() {
  let id = null;
  try { id = sessionStorage.getItem(_CONNECT_REQ_KEY); } catch (_) {}
  if (!id) return;
  if (!isParent()) {
    _alert(getLang() === 'he' ? 'רק הורה יכול לאשר חיבור של Claude למשפחה. החליפו משתמש להורה כדי להמשיך.'
                              : 'Only a parent can approve connecting Claude. Switch to a parent to continue.');
    return;
  }
  _capps.request = { id, loading: true };
  openConnectedApps();
  _connectorCall('request', { requestId: id })
    .then(info => { _capps.request = { id, ...info }; })
    .catch(e => { _capps.request = { error: e.code }; _clearConnectRequest(); })
    .finally(_cappsRefresh);
}
function _clearConnectRequest() { try { sessionStorage.removeItem(_CONNECT_REQ_KEY); } catch (_) {} }

// Where a Claude connection was approved from (see sourceOf in functions/mcp.js)
function _cappsSource(src) {
  const isHe = (S.lang || 'he') === 'he';
  if (!src) return '';
  if (src === 'local') return isHe ? 'מהמחשב (Claude Code / Claude לשולחן העבודה)' : 'from a computer (Claude Code / desktop)';
  if (/(^|\.)claude\.(ai|com)$/.test(src)) return isHe ? 'מ-Claude (אתר ואפליקציה)' : 'from Claude (web & app)';
  return (isHe ? 'מ-' : 'from ') + src;
}
function _cappsWhen(ms) {
  const d = new Date(ms), now = new Date();
  const time = d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
  const days = Math.floor((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
  if (days === 0) return 'היום, ' + time;
  if (days === 1) return 'אתמול, ' + time;
  return d.toLocaleDateString('he-IL', { day: 'numeric', month: 'short' }) + ', ' + time;
}

async function _loadConnections() {
  try {
    const r = await _connectorCall('connections');
    _capps.connections = r.connections || [];
    if (r.url) _capps.url = r.url;
    _capps.listError = false;
  } catch (e) {
    console.warn('[connected apps] list failed:', e.message);
    _capps.listError = true;
  }
  _cappsRefresh();
}

async function cappsDecide(approve) {
  const req = _capps.request;
  if (!req?.id || _capps.busy) return;
  _capps.busy = true; _cappsRefresh();
  try {
    const r = approve
      ? await _connectorCall('approve', { requestId: req.id, memberName: S.user })
      : await _connectorCall('deny', { requestId: req.id });
    _clearConnectRequest();
    location.href = r.redirect; // back to Claude, which finishes (or cancels) the connection
  } catch (e) {
    _capps.busy = false;
    _clearConnectRequest();
    _capps.request = { error: e.code };
    _cappsRefresh();
  }
}

async function cappsDisconnect(grantId) {
  const isHe = getLang() === 'he';
  const ok = await _confirm(
    isHe ? 'לנתק את Claude? הוא לא יוכל עוד להוסיף מתכונים, שיעורי בית או אירועים עד שתחברו אותו מחדש.'
         : 'Disconnect Claude? It will no longer be able to add recipes, homework or events until you connect it again.',
    { danger: true, okLabel: isHe ? 'נתק' : 'Disconnect', cancelLabel: isHe ? 'ביטול' : 'Cancel' });
  if (!ok) return;
  try {
    await _connectorCall('disconnect', { grantId });
    showToast(isHe ? 'Claude נותק ✓' : 'Claude disconnected ✓', 'success');
  } catch (e) {
    showToast(isHe ? 'הניתוק נכשל — נסו שוב' : 'Could not disconnect — try again', 'error');
  }
  _loadConnections();
}

function cappsCopyUrl() {
  const isHe = getLang() === 'he';
  const done = () => showToast(isHe ? 'הכתובת הועתקה ✓' : 'Address copied ✓', 'success');
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(_capps.url).then(done).catch(() => {});
  else { const i = el('cappsUrl'); if (i) { i.select(); document.execCommand('copy'); done(); } }
}

function _renderConnectedApps() {
  const body = el('connectedAppsBody');
  if (!body) return;
  const isHe = getLang() === 'he';
  const T = (he, en) => (isHe ? he : en);
  el('connectedAppsTitle').textContent = '🔗 ' + T('אפליקציות מחוברות', 'Connected apps');
  let h = '';

  // ── A connection request from Claude, waiting for this parent's decision ──
  const req = _capps.request;
  if (req?.loading) {
    h += `<div class="card capps-request"><div class="capps-loading">${fhSpinnerHTML()}</div></div>`;
  } else if (req?.error) {
    const msg = req.error === 'request_expired'
      ? T('פג תוקף בקשת החיבור. חזרו ל‑Claude ונסו לחבר שוב.', 'This connection request has expired. Go back to Claude and try connecting again.')
      : req.error === 'parents_only' ? T('רק הורה יכול לחבר את Claude למשפחה.', 'Only a parent can connect Claude to the family.')
      : T('לא ניתן היה להשלים את החיבור. חזרו ל‑Claude ונסו שוב.', 'The connection could not be completed. Go back to Claude and try again.');
    h += `<div class="card capps-request"><div class="capps-error" role="alert">${msg}</div></div>`;
  } else if (req?.id) {
    const app = `<bdi>${esc(req.app || 'Claude')}</bdi>`;
    h += `<div class="card capps-request">
      <div class="card-title">${T(`${app} מבקש להתחבר למשפחה`, `${app} wants to connect to your family`)}</div>
      <ul class="capps-perms">
        <li>${T('להוסיף מתכונים לרשימות של המשפחה', "Add recipes to the family's lists")}</li>
        <li>${T('להוסיף שיעורי בית לילדים', 'Add homework for the kids')}</li>
        <li>${T('לפרסם בשמך אירועים בקהילת הכיתה (ללא חברות בוועד — באישור הוועד)', 'Post class community events in your name (non-committee parents: after committee approval)')}</li>
        <li>${T('לראות את שמות בני המשפחה והכיתות של הילדים', "See family members' names and the kids' classes")}</li>
      </ul>
      <div class="capps-note">${T(`הפעולות יירשמו על שם <b>${esc(S.user)}</b>. ${app} לא יוכל לערוך או למחוק תוכן קיים.`,
                                  `Actions will be recorded under <b>${esc(S.user)}</b>. ${app} cannot edit or delete existing content.`)}</div>
      <div class="capps-note">${T('אשרו רק אם התחלתם את החיבור בעצמכם ב‑Claude ממש עכשיו.', 'Approve only if you started this connection yourself in Claude just now.')}</div>
      <div class="capps-actions">
        <button class="btn" onclick="cappsDecide(true)" ${_capps.busy ? 'disabled' : ''}>${T('אישור וחיבור', 'Approve and connect')}</button>
        <button class="btn btn-outline" onclick="cappsDecide(false)" ${_capps.busy ? 'disabled' : ''}>${T('דחייה', 'Decline')}</button>
      </div>
      <div class="capps-foot">${T('לאחר ההחלטה תחזרו אל', 'Afterwards you return to')} <bdi dir="ltr">${esc(req.returnsTo || 'claude.ai')}</bdi></div>
    </div>`;
  }

  // The request card has its own slot above Webtop / Mashov; the rest goes below them
  const reqSlot = el('connectedAppsRequest');
  if (reqSlot) { reqSlot.innerHTML = h ? `<div style="padding-top:16px">${h}</div>` : ''; h = ''; }

  // ── Google Calendar ──
  let gStatus, gBtns = '';
  const gBtn = (label, fn, cls = '') => `<button class="btn ${cls}" onclick="${fn}">${label}</button>`;
  if (GOOGLE_CLIENT_ID.includes('YOUR_CLIENT_ID') || !gcalReady()) {
    gStatus = `<span class="capps-status">${T('טוען…', 'Loading…')}</span>`;
  } else if (gcalConnected()) {
    gStatus = `<span class="capps-status on">${T('מחובר', 'Connected')}</span>`;
    gBtns = gBtn(T('נתק', 'Disconnect'), 'disconnectGCal()', 'btn-outline capps-danger');
  } else if (gcalWasConnected()) {
    gStatus = `<span class="capps-status warn">${T('נדרש חיבור מחדש', 'Needs reconnecting')}</span>`;
    gBtns = gBtn(T('התחבר מחדש', 'Reconnect'), 'connectGCal()') + gBtn(T('נתק', 'Disconnect'), 'disconnectGCal()', 'btn-outline capps-danger');
  } else {
    gStatus = `<span class="capps-status">${T('לא מחובר', 'Not connected')}</span>`;
    gBtns = gBtn(T('חיבור', 'Connect'), 'connectGCal()');
  }
  h += `<div class="card">
    <div class="capps-head"><span class="capps-icon">📅</span><div class="capps-name">Google Calendar</div>${gStatus}</div>
    <div class="capps-desc">${T('האירועים מהיומן שלך ב‑Google מוצגים בלוח השנה, ואירועים חדשים יכולים להישמר גם שם.',
                                'Events from your Google calendar appear in the calendar, and new events can be saved there too.')}</div>
    ${gBtns ? `<div class="capps-actions">${gBtns}</div>` : ''}
  </div>`;

  // ── Claude (parents only) ──
  if (isParent()) {
    const conns = _capps.connections;
    const fmt = ms => new Date(ms).toLocaleDateString(isHe ? 'he-IL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    let list;
    if (_capps.listError) list = `<div class="capps-error" role="alert">${T('לא ניתן לטעון את החיבורים כרגע.', "Couldn't load connections right now.")}</div>`;
    else if (conns === null) list = `<div class="capps-loading">${fhSpinnerHTML()}</div>`;
    else list = conns.map(c => `<div class="capps-conn">
        <div class="capps-conn-info">
          <div class="capps-conn-title">${T('על שם', 'As')} ${esc(c.memberName)}</div>
          <div class="capps-conn-sub">${T('חובר ב‑', 'Connected ')}${fmt(c.connectedAt)}${_cappsSource(c.source) ? ' · ' + _cappsSource(c.source) : ''}</div>
          <div class="capps-conn-sub">${c.lastUsedAt
            ? T('בשימוש לאחרונה: ', 'Last used: ') + _cappsWhen(c.lastUsedAt)
            : T('לא היה בשימוש מאז שהתחלנו לעקוב (24.11)', 'Not used since tracking began (Nov 24)')}</div>
        </div>
        <button class="btn btn-outline capps-danger" onclick="cappsDisconnect('${esc(c.id)}')">${T('נתק', 'Disconnect')}</button>
      </div>`).join('');
    const connected = !!conns?.length;
    const status = conns === null || _capps.listError ? '' : connected
      ? `<span class="capps-status on">${T('מחובר', 'Connected')}</span>`
      : `<span class="capps-status">${T('לא מחובר', 'Not connected')}</span>`;
    const steps = `<ol class="capps-steps">
        <li>${T('ב‑Claude פתחו <b>Settings ← Connectors</b> ובחרו <b>Add custom connector</b>.', 'In Claude open <b>Settings → Connectors</b> and choose <b>Add custom connector</b>.')}</li>
        <li>${T('הדביקו את הכתובת הזו:', 'Paste this address:')}
          <div class="capps-url"><input id="cappsUrl" type="text" readonly dir="ltr" value="${esc(_capps.url)}" onclick="this.select()" aria-label="${T('כתובת החיבור', 'Connector address')}">
          <button class="btn" onclick="cappsCopyUrl()">${T('העתק', 'Copy')}</button></div></li>
        <li>${T('לחצו <b>Connect</b>. תועברו לכאן כדי לאשר את החיבור.', 'Press <b>Connect</b>. You will be brought back here to approve it.')}</li>
      </ol>`;
    h += `<div class="card">
      <div class="capps-head"><span class="capps-icon">✨</span><div class="capps-name">Claude</div>${status}</div>
      <div class="capps-desc">${T('שתפו עם Claude מתכון מפייסבוק או הודעה מהמורה, והוא יוסיף אותם למתכונים, לשיעורי הבית או לאירועי הקהילה.',
                                  "Share a recipe from Facebook or a teacher's message with Claude, and it adds it to your recipes, homework or community events.")}</div>
      ${list}
      ${connected ? `<details class="capps-how"><summary>${T('חיבור נוסף', 'Add another connection')}</summary>${steps}</details>`
                  : `<div class="capps-how-title">${T('איך מחברים', 'How to connect')}</div>${steps}`}
    </div>`;
  }
  body.innerHTML = h;
}

async function installApp() {
  const isHe = getLang() === 'he';
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

  if (isStandalone) {
    showToast(isHe ? 'האפליקציה כבר מותקנת 👍' : 'App is already installed 👍', 'info');
    return;
  }
  if (_installPrompt) {
    _installPrompt.prompt();
    const { outcome } = await _installPrompt.userChoice;
    if (outcome === 'accepted') _installPrompt = null;
    return;
  }
  // iOS — no install prompt API, show manual instructions
  if (isIos) {
    showToast(
      isHe
        ? 'כדי להוסיף לדף הבית: לחץ על כפתור השיתוף ⎋ ואז "הוסף למסך הבית"'
        : 'To install: tap the Share button ⎋ then "Add to Home Screen"',
      'info', 7000
    );
    return;
  }
  // Chrome desktop / other — guide to address bar
  showToast(
    isHe
      ? 'לחץ על סמל ההתקנה בשורת הכתובת של הדפדפן'
      : 'Click the install icon in your browser\'s address bar',
    'info', 5000
  );
}

// ── Priority segmented control ────────────
function _priSegPick(val) {
  const sel = el('newChorePriority');
  if (sel) sel.value = val;
  document.querySelectorAll('#priSegControl .pri-seg-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.val === val));
}

// ── Soft Card Dropdown ────────────────────
function _buildSoftDd(ddId, selectId, dotMap) {
  const dd = el(ddId);
  const sel = el(selectId);
  if (!dd || !sel) return;
  const options = Array.from(sel.options);
  const curVal  = sel.value || (options[0]?.value || '');
  const curText = options.find(o => o.value === curVal)?.text || '';
  const items = options.map(o => {
    const dot = dotMap?.[o.value] ? `<span class="chore-dot ${dotMap[o.value]}" style="flex-shrink:0;margin-inline-end:8px"></span>` : '';
    return `<button class="sd-item${o.value===curVal?' sd-selected':''}" data-val="${esc(o.value)}" onclick="_softDdPick('${ddId}','${selectId}','${esc(o.value)}')">${dot}${esc(o.text)}</button>`;
  }).join('');
  dd.innerHTML = `<button class="sd-trigger" onclick="_softDdToggle('${ddId}')"><span id="${ddId}Lbl">${esc(curText)}</span></button><div class="sd-panel" id="${ddId}Panel">${items}</div>`;
}

function _softDdToggle(ddId) {
  const panel = el(ddId + 'Panel');
  const dd    = el(ddId);
  if (!panel || !dd) return;
  document.querySelectorAll('.sd-panel.open').forEach(p => { if (p !== panel) p.classList.remove('open'); });
  if (panel.classList.contains('open')) { panel.classList.remove('open'); return; }
  const rect = dd.querySelector('.sd-trigger').getBoundingClientRect();
  const vh = window.innerHeight;
  const spaceBelow = vh - rect.bottom - 8;
  const spaceAbove = rect.top - 8;
  if (spaceBelow >= spaceAbove || spaceBelow >= 120) {
    panel.style.top       = (rect.bottom + 4) + 'px';
    panel.style.bottom    = 'auto';
    panel.style.maxHeight = Math.min(vh * 0.6, spaceBelow) + 'px';
  } else {
    panel.style.bottom    = (vh - rect.top + 4) + 'px';
    panel.style.top       = 'auto';
    panel.style.maxHeight = Math.min(vh * 0.6, spaceAbove) + 'px';
  }
  panel.style.right = (window.innerWidth - rect.right) + 'px';
  panel.style.left  = 'auto';
  panel.classList.add('open');
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!dd.contains(e.target)) { panel.classList.remove('open'); document.removeEventListener('click', _h); }
    });
  }, 0);
}

function _softDdPick(ddId, selectId, value) {
  const sel = el(selectId);
  if (!sel) return;
  sel.value = value;
  sel.dispatchEvent(new Event('change'));
  const lbl = el(ddId + 'Lbl');
  if (lbl) lbl.textContent = Array.from(sel.options).find(o => o.value === value)?.text || value;
  const panel = el(ddId + 'Panel');
  if (panel) {
    panel.querySelectorAll('.sd-item').forEach(b => b.classList.toggle('sd-selected', b.dataset.val === value));
    panel.classList.remove('open');
  }
}

function renderStatic() {
  const lb=el('langBtn');   if(lb) lb.textContent = t('langToggle');
  const sb=el('switchBtn'); if(sb) sb.textContent = t('switchUser');
  el('starChartTitle').textContent   = t('starChart');
  el('hwDueSoonTitle').textContent   = t('hwDueSoon');
  el('poolTitle').textContent        = t('superPoolTitle');
  el('shoppingListTitle').textContent = t('superListTitle');
  el('addEventTitle').textContent    = t('addEventTitle');
  el('newChoreText').placeholder  = t('chorePlaceholder');
  el('poolItemInput').placeholder = t('poolAddPlaceholder');
  el('hwDesc').placeholder        = t('hwPlaceholder');
  el('newEventTitle').placeholder = t('eventPlaceholder');
  el('addHwBtn').innerHTML   = _ico.plus;
  el('addPoolBtn').innerHTML = _ico.plus;
  el('addEventBtn').textContent  = t('add');
  el('doneShoppingBtn').textContent   = t('doneShopping');
  el('historyTitle').textContent      = t('shoppingHistoryTitle');
  const lbl=el('gcalSyncLabel');if(lbl)lbl.textContent=t('gcalSyncOption');
  el('newChorePriority').innerHTML = `
    <option value="high">${t('high')}</option>
    <option value="medium" selected>${t('medium')}</option>
    <option value="low">${t('low')}</option>`;
  const poolCat = el('poolCatSelect').value; // keep the category picked in the add popup through a redraw
  el('poolCatSelect').innerHTML = getGroceryCats().map(c =>
    `<option value="${esc(c.name)}">${c.emoji} ${esc(c.name)}</option>`).join('');
  if (_poolAddOpen && poolCat && getGroceryCats().some(c => c.name === poolCat)) el('poolCatSelect').value = poolCat;
  _buildSoftDd('ddPoolCat', 'poolCatSelect');
  el('hwSubject').innerHTML = getSubjects().map(s =>
    `<option value="${esc(s.name)}">${esc(subjectLabel(s.name))}</option>`).join('');
  _buildSoftDd('ddHwSubject', 'hwSubject');
  renderEventPersonPicker();
}

function applyRoleUI() {
  _updatePoolFab();
  if (!_poolAddOpen) el('poolAddForm').style.display = 'none'; // (open in its popup: a sync's redraw leaves it)
}

// ════════════════════════════════════════
//  HEADER
// ════════════════════════════════════════
function renderHeader() {
  const avatarBtn = el('headerAvatarBtn');
  if (avatarBtn) avatarBtn.innerHTML = getAvatar(S.user, 28) || `<span style="font-size:18px">${getEmoji(S.user)||'👤'}</span>`;
  const titleEl = el('headerTabTitleText');
  if (titleEl) titleEl.textContent = tabLabel(S.tab);
  _updateTabCog();
}

const _TAB_SETTINGS = {
  home:     () => openHomeEditor(),
  grocery:  () => openGrocerySettings(),
  homework: () => openHomeworkSettings(),
};

function openTabSettings() {
  const fn = _TAB_SETTINGS[S.tab];
  if (fn) fn();
}

function _updateTabCog() {
  const btn = el('tabSettingsBtn');
  if (btn) btn.style.display = _TAB_SETTINGS[S.tab] ? '' : 'none';
}

// ── Tab chip helpers ──────────────────────────
function _allGroupAvatar() {
  const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%">
    <circle cx="15" cy="8" r="3"/>
    <path d="M22 20c0-3.3-3.1-6-7-6"/>
    <circle cx="9" cy="8" r="3"/>
    <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6"/>
  </svg>`;
  return `<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:#a0aec0"><span style="width:72%;height:72%;display:flex">${svg}</span></span>`;
}
function _applyChipsSpread(rowId) {
  const row = el(rowId);
  if (!row) return;
  const count = row.querySelectorAll('.avatar-chip').length;
  row.classList.toggle('chips-spread', count > 0 && count <= 6);
}

function _allMemberChipsHtml() {
  if (!isParent()) return '';
  const allNames = getAllMemberNames();
  if (allNames.length < 2) return ''; // single chip rule
  const members = [{name:'All'}, ...allNames.map(n=>({name:n}))];
  return members.map(f => {
    const isAll = f.name === 'All';
    return `<div class="avatar-chip${isAll?' avatar-chip-all':''}${S.filter===f.name?' active':''}" onclick="setFilter('${esc(f.name)}')">
      <div class="avatar-bubble">${isAll ? _allGroupAvatar() : getAvatar(f.name)}</div>
      <div class="avatar-label">${isAll ? t('all') : esc(f.name)}</div>
    </div>`;
  }).join('');
}

function _kidChipsHtml() {
  if (!isParent()) return '';
  const kids = getKids();
  if (kids.length < 2) return ''; // single chip rule
  return kids.map(k => `
    <div class="avatar-chip${S.filter===k?' active':''}" onclick="setFilter('${esc(k)}')">
      <div class="avatar-bubble">${getAvatar(k)}</div>
      <div class="avatar-label">${esc(k)}</div>
    </div>`).join('');
}

function _hwKidChipsHtml(kids) {
  return kids.map(k =>
    `<div class="avatar-chip${S.child===k?' active':''}" onclick="switchChild('${esc(k)}')">
      <div class="avatar-bubble">${getAvatar(k)}</div>
      <div class="avatar-label">${esc(k)}</div>
    </div>`
  ).join('');
}

// ════════════════════════════════════════
//  HOME
// ════════════════════════════════════════
async function refreshHomeUpcoming() {
  const kidsWithSchool = getKids()
    .map(name => getMembers().find(m => m.name === name))
    .filter(m => m?.school?.city && m?.school?.grade);
  if (kidsWithSchool.length) await loadCommunityData(kidsWithSchool);
  renderHomeUpcoming();
  renderHomeSchedule();
}

function renderHomeUpcoming() {
  const card = el('homeUpcomingCard');
  const container = el('homeUpcoming');
  if (!card || !container) return;

  // A kid chip selected (parent view) — narrow events down to that kid only.
  const filterKid = isParent() && S.filter !== 'All' && getKids().includes(S.filter) ? S.filter : null;

  // Personal calendar events
  const personal = (S.events || [])
    .filter(e => isEventUpcoming(e.date))
    .filter(e => !_listEventHidden(e))
    .filter(e => filterKid ? _calEventVisibleToKid(e, filterKid) : (isParent() || _calEventVisibleToKid(e, S.user)))
    .map(e => ({ ...e, _src: 'personal' }));

  // Class/grade/school events from cache
  const classEvs = [];
  const _seenHomeClassKeys = new Set();
  getKids().forEach(name => {
    if (!isParent() && name !== S.user) return; // kids only see their own class
    if (filterKid && name !== filterKid) return; // kid chip selected — only that kid's class
    const member = getMembers().find(m => m.name === name);
    if (!member?.school) return;
    const cid = classIdFor(member.school);
    if (!cid || !_commCache[cid]) return;
    const cache = _commCache[cid];
    [...(cache.events||[]), ...(cache.gradeEvents||[]), ...(cache.schoolEvents||[])].forEach(ev => {
      if (postStillShown(ev) && matchesGenderFilter(ev, name)) {
        const key = `${ev.id}_${name}`;
        if (!_seenHomeClassKeys.has(key)) { _seenHomeClassKeys.add(key); classEvs.push({ ...ev, _src: 'class', _kid: name }); }
      }
    });
  });

  // Merge, deduplicate, sort, take 5
  const seen = new Set();
  const all = [...personal, ...classEvs]
    .filter(e => {
      if (!e.date) return false;
      const key = `${e.title}_${e.date}_${e._kid || ''}`;
      if (seen.has(key)) return false;
      seen.add(key); return true;
    })
    .sort((a, b) => {
      const d = (a.date||'').localeCompare(b.date||'');
      return d !== 0 ? d : (a.time||'').localeCompare(b.time||'');
    })
    .slice(0, 3);

  if (!all.length) { card.style.display = 'none'; return; }
  card.style.display = '';
  container.innerHTML = all.map(ev => {
    const isClass = ev._src === 'class';
    const kidArg = isClass && ev._kid ? esc(ev._kid).replace(/'/g,"\\'") : '';
    // Parents viewing "everyone" or themselves: say whose event it is (class events already show the child)
    let whoChip = '';
    if (isParent() && !filterKid && !isClass) {
      const ps = eventPersons(ev), isAll = ps.includes('All');
      const col = getPersonColor(isAll ? 'All' : ps[0]);
      const label = isAll ? `👨‍👩‍👧‍👧 ${t('everyone')}` : ps.map(n => getEmoji(n) + ' ' + esc(n)).join(' · ');
      whoChip = `<span class="event-person-chip" style="background:${col}22;color:${col};margin-inline-start:6px">${label}</span>`;
    }
    const rowClick = ev.listId
      ? `switchTab('lists');openListDetail('${esc(ev.listId)}')`
      : `navToCalendarDate('${ev.date}','${ev._src||''}','${kidArg}')`;
    return `<div class="home-event-row" onclick="${rowClick}">
      <div class="home-event-icon">${ev.icon || eventTypeIcon(ev.type)}</div>
      <div class="home-event-body">
        <div class="home-event-title">${esc(ev.title)}${isClass ? scopeBadge(ev.scope) : ''}</div>
        <div class="home-event-meta">${fmtDate(ev.date)}${ev.time ? ' · ' + ev.time : ''}${ev.location ? ' · ' + _ico.pin + ' ' + esc(ev.location) : ''}${isClass && ev._kid ? ' · ' + esc(ev._kid) : ''}${whoChip}</div>
      </div>
      <span class="home-chevron">›</span>
    </div>`;
  }).join('');
}

const _SCHEDULE_DAY_KEY_BY_JS_DAY = ['sunday','monday','tuesday','wednesday','thursday','friday', null]; // Date.getDay(): 0=Sun..6=Sat
function _scheduleDayKeyFor(date) {
  return _SCHEDULE_DAY_KEY_BY_JS_DAY[date.getDay()];
}
function _scheduleTargetDate() {
  const [cutoffH, cutoffM] = getScheduleCutoffTime().split(':').map(Number);
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const pastCutoff = now.getHours() > cutoffH || (now.getHours() === cutoffH && now.getMinutes() >= cutoffM);
  if (pastCutoff) d.setDate(d.getDate() + 1);
  for (let i = 0; i < 7 && _scheduleDayKeyFor(d) === null; i++) d.setDate(d.getDate() + 1); // skip Saturday
  return d;
}

function renderHomeSchedule() {
  const card = el('homeScheduleCard');
  const titleEl = el('homeScheduleTitle');
  const container = el('homeSchedule');
  if (!card || !titleEl || !container) return;

  // A specific parent chip is selected (not 'All', not a kid) — schedule isn't relevant to a parent.
  if (isParent() && S.filter !== 'All' && !getKids().includes(S.filter)) {
    card.style.display = 'none';
    return;
  }

  const kidsToShow = isKid() ? [S.user]
    : (S.filter !== 'All' && getKids().includes(S.filter)) ? [S.filter]
    : getKids();

  const targetDate = _scheduleTargetDate();
  const dayKey  = _scheduleDayKeyFor(targetDate);
  const dayInfo = _SCHEDULE_DAYS.find(d => d.key === dayKey);
  const isToday = targetDate.toDateString() === new Date().toDateString();
  const lang = getLang();
  const dayLabel = dayInfo ? (lang === 'he' ? dayInfo.he : dayInfo.en) : '';

  const rows = kidsToShow
    .map(name => getMembers().find(m => m.name === name))
    .filter(m => m?.school?.city && m?.school?.grade)
    .map(kid => {
      const cid = classIdFor(kid.school);
      const schedule = cid ? _commCache[cid]?.schedule : null;
      if (!schedule?.rows) return null;
      const subjects = Array.from({length: schedule.rows}, (_, i) => (schedule.grid?.[dayKey]?.[i] || '').trim());
      return { kid, subjects };
    })
    .filter(Boolean);

  if (!rows.length) { card.style.display = 'none'; return; }
  card.style.display = '';
  titleEl.textContent = isToday ? `📅 ${t('scheduleTodayTitle')}` : `📅 ${t('scheduleDayTitle', dayLabel)}`;

  const showKidName = rows.length > 1;
  container.innerHTML = rows.map(({ kid, subjects }) => {
    const lessonRows = subjects.map((val, i) => !val ? '' : `<div class="task-row home-task-row">
        <div class="home-type-icon home-type-schedule">${_scheduleSubjectIcon(val)}</div>
        <div class="task-body">
          <div class="task-text">${esc(val)}</div>
          <div class="task-sub">${t('scheduleLesson', i+1)}</div>
        </div>
      </div>`).join('');
    const kidHeader = showKidName ? `<div class="home-schedule-kid-label">${getAvatar(kid.name, 20)} ${esc(kid.name)}</div>` : '';
    return `<div class="home-schedule-kid-block">${kidHeader}${lessonRows || `<div class="empty" style="padding:6px 0;font-size:12px">${t('scheduleNoLessons')}</div>`}</div>`;
  }).join('');
}

let _homeQuickPickId = null;
let _quickAddConfirm = 0; // timestamp — renders ✓ while within 1.5s

function renderHomeShopping() {
  const sec = el('homeSection-shopping');
  if (!sec) return;
  // A kid chip is selected — the shared shopping list isn't kid-specific data.
  if (isParent() && S.filter !== 'All' && getKids().includes(S.filter)) { sec.innerHTML = ''; return; }
  const placeholder = t('locale') === 'he-IL' ? 'חפש מהמאגר...' : 'Search pool…';
  sec.innerHTML = `<div class="card">
    <div class="card-title">🛒 הוסף לרשימת הקניות</div>
    <div class="home-quick-ac-outer">
      <div class="home-quick-add-wrap">
        <input class="home-quick-add-input" id="homeQuickAddInput" type="text"
          placeholder="${placeholder}" autocomplete="off"
          oninput="homeQuickAcInput(this)"
          onblur="setTimeout(()=>{const d=el('homeQuickAcDrop');if(d)d.style.display='none'},160)"
          onkeydown="homeQuickAcKey(event)">
        ${Date.now() - _quickAddConfirm < 1500
          ? `<button class="home-quick-add-btn" style="background:#38a169" onclick="homeQuickAddShop()"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:block"><polyline points="20 6 9 17 4 12"/></svg></button>`
          : `<button class="home-quick-add-btn" onclick="homeQuickAddShop()"><svg viewBox="0 0 14 14" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" style="width:13px;height:13px;display:block"><line x1="7" y1="1" x2="7" y2="13"/><line x1="1" y1="7" x2="13" y2="7"/></svg></button>`
        }
      </div>
      <div class="home-quick-ac-drop" id="homeQuickAcDrop" style="display:none"></div>
    </div>
  </div>`;
}

function homeQuickAcInput(inp) {
  _homeQuickPickId = null;
  const q = inp.value.trim().toLowerCase();
  const drop = el('homeQuickAcDrop');
  if (!drop) return;
  if (!q) { drop.style.display = 'none'; drop.innerHTML = ''; return; }
  const matches = S.groceryPool.filter(p => p.name.toLowerCase().includes(q)).slice(0, 8);
  if (!matches.length) { drop.style.display = 'none'; drop.innerHTML = ''; return; }
  drop.innerHTML = matches.map(p => {
    const inList = S.shoppingList.some(x => x.poolId === p.id);
    const catLabel = p.category ? `<span class="home-quick-ac-cat">${esc(p.category)}</span>` : '';
    const check = inList ? `<span class="home-ac-check">✓</span>` : '';
    return `<div class="home-quick-ac-item${inList ? ' in-list' : ''}" onmousedown="homeQuickAcPick(${p.id})">
      ${check}<span>${esc(p.name)}</span>${catLabel}
    </div>`;
  }).join('');
  drop.style.display = 'block';
}

function homeQuickAcPick(poolId) {
  const pool = S.groceryPool.find(p => p.id === poolId);
  if (!pool) return;
  _homeQuickPickId = poolId;
  const inp = el('homeQuickAddInput');
  if (inp) inp.value = pool.name;
  const drop = el('homeQuickAcDrop');
  if (drop) drop.style.display = 'none';
  homeQuickAddShop();
}

function homeQuickAcKey(e) {
  if (e.key === 'Enter') { homeQuickAddShop(); return; }
  if (e.key === 'Escape') {
    const drop = el('homeQuickAcDrop');
    if (drop) drop.style.display = 'none';
  }
}

function homeQuickAddShop() {
  const input = el('homeQuickAddInput');
  if (!input) return;
  const name = input.value.trim();
  if (!name) { input.focus(); return; }
  let pool = _homeQuickPickId ? S.groceryPool.find(p => p.id === _homeQuickPickId) : null;
  if (!pool) pool = S.groceryPool.find(p => p.name.toLowerCase() === name.toLowerCase());
  if (!pool) {
    // Auto-create pool item under כללי with qty 1
    const newItem = { id: Date.now(), name, category: 'כללי', qtyType: 'count' };
    S.groceryPool.push(newItem);
    pool = newItem;
  }
  if (!S.shoppingList.some(x => x.poolId === pool.id)) {
    const qty = pool.lastQty || 1;
    S.shoppingList.push({ id: Date.now(), poolId: pool.id, name: pool.name, category: pool.category, qty, qtyType: pool.qtyType || 'count', requestedQty: qty });
    saveGrocery();
    renderPool();
    renderShoppingList();
  }
  input.value = '';
  _homeQuickPickId = null;
  _quickAddConfirm = Date.now();
  renderHomeShopping();
  setTimeout(() => { _quickAddConfirm = 0; renderHomeShopping(); el('homeQuickAddInput')?.focus(); }, 1500);
  input.focus();
}

// ════════════════════════════════════════
//  WEATHER WIDGET
// ════════════════════════════════════════
let _weatherCache = null;   // { ts, temp, code, isDay, city }
let _weatherLoading = false;

function _wxInfo(code, isDay) {
  if (code === 0)                                   return isDay ? {type:'sunny',  desc:'שמש מלאה'}   : {type:'night',  desc:'לילה בהיר'};
  if (code <= 3)                                    return isDay ? {type:'partly', desc:'מעונן חלקית'} : {type:'cloudy', desc:'מעונן'};
  if (code <= 48)                                   return {type:'foggy',   desc:'ערפל'};
  if (code <= 55)                                   return {type:'drizzle', desc:'טפטוף קל'};
  if (code <= 67 || (code >= 80 && code <= 82))     return {type:'rainy',   desc:'גשם'};
  if (code <= 77)                                   return {type:'snowy',   desc:'שלג'};
  if (code >= 95)                                   return {type:'stormy',  desc:'סופה ורעמים'};
  return {type:'cloudy', desc:'מעונן'};
}

function _wxSceneHTML(type) {
  if (type === 'sunny') {
    const rays = [0,45,90,135,180,225,270,315].map(deg =>
      `<div class="wx-ray" style="transform-origin:50% 36px;transform:rotate(${deg}deg) translateY(-30px)"></div>`
    ).join('');
    return `<div class="wx-rays-wrap">${rays}</div><div class="wx-sun-circle"></div>`;
  }
  if (type === 'night') {
    const stars = [{w:4,t:8,l:12,d:'0s'},{w:3,t:18,l:60,d:'0.6s'},{w:5,t:5,l:45,d:'1.1s'},{w:3,t:30,l:28,d:'0.3s'}]
      .map(({w,t,l,d}) => `<div class="wx-star-dot" style="width:${w}px;height:${w}px;top:${t}px;left:${l}px;animation-delay:${d}"></div>`).join('');
    return `${stars}<div class="wx-moon"></div>`;
  }
  if (type === 'partly') {
    return `<div class="wx-sun-circle" style="width:32px;height:32px;top:10px;left:8px;transform:none;position:absolute"></div>
            <div class="wx-cloud" style="width:50px;height:19px;top:34px;left:14px;animation:wx-drift 3s ease-in-out infinite"></div>`;
  }
  if (type === 'cloudy') {
    return `<div class="wx-cloud" style="width:44px;height:17px;top:12px;left:6px;opacity:0.7;animation:wx-drift 4s ease-in-out infinite"></div>
            <div class="wx-cloud" style="width:52px;height:20px;top:32px;left:16px;animation:wx-drift2 3.2s ease-in-out infinite"></div>
            <div class="wx-cloud" style="width:36px;height:15px;top:50px;left:4px;opacity:0.55;animation:wx-drift 5s ease-in-out infinite"></div>`;
  }
  if (type === 'drizzle' || type === 'rainy') {
    const h = type === 'rainy' ? 16 : 10;
    const durs = [0.75, 0.9, 0.7, 0.85, 0.8];
    const drops = [{l:14,d:'0s'},{l:26,d:'0.25s'},{l:40,d:'0.5s'},{l:54,d:'0.15s'},{l:66,d:'0.4s'}]
      .map(({l,d},i) => `<div class="wx-drop" style="left:${l}px;top:36px;height:${h}px;animation-duration:${durs[i]}s;animation-delay:${d}"></div>`).join('');
    return `<div class="wx-cloud" style="width:52px;height:19px;top:8px;left:10px;animation:wx-drift 3.5s ease-in-out infinite"></div>${drops}`;
  }
  if (type === 'snowy') {
    const sizes = [5,6,4,6,4,5], durs = [1.5,1.8,1.4,1.7,1.6,1.9];
    const flakes = [{l:12,d:'0s'},{l:28,d:'0.4s'},{l:42,d:'0.9s'},{l:56,d:'0.2s'},{l:68,d:'0.65s'},{l:20,d:'1.1s'}]
      .map(({l,d},i) => `<div class="wx-flake" style="width:${sizes[i]}px;height:${sizes[i]}px;left:${l}px;top:24px;animation-duration:${durs[i]}s;animation-delay:${d}"></div>`).join('');
    return `<div class="wx-cloud" style="width:52px;height:19px;top:6px;left:10px;animation:wx-drift 4s ease-in-out infinite"></div>${flakes}`;
  }
  if (type === 'stormy') {
    const drops = [{l:10,d:'0s'},{l:24,d:'0.3s'},{l:38,d:'0.6s'},{l:52,d:'0.15s'},{l:64,d:'0.45s'}]
      .map(({l,d}) => `<div class="wx-drop" style="left:${l}px;top:36px;height:14px;background:rgba(150,180,255,0.7);animation-duration:0.65s;animation-delay:${d}"></div>`).join('');
    return `<div class="wx-cloud" style="width:54px;height:21px;top:6px;left:8px;background:#888;animation:wx-drift2 4s ease-in-out infinite"></div>${drops}<div class="wx-lightning">⚡</div>`;
  }
  if (type === 'foggy') {
    return [{w:'76%',l:'6%',t:20,d:'0s'},{w:'58%',l:'18%',t:38,d:'0.8s'},{w:'70%',l:'8%',t:54,d:'0.4s'}]
      .map(({w,l,t,d}) => `<div class="wx-fog-bar" style="width:${w};left:${l};top:${t}px;animation-delay:${d}"></div>`).join('');
  }
  return `<div class="wx-cloud" style="width:52px;height:19px;top:30px;left:10px"></div>`;
}

async function _getWeatherCoords() {
  // No browser geolocation — avoids a location permission prompt on load.
  // 1. Kid's school city → geocode
  const kid = getMembers().find(m => m.role==='kid' && m.school?.city);
  if (kid) {
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(kid.school.city)}&count=1`);
      const j = await r.json();
      if (j.results?.[0]) return {lat: j.results[0].latitude, lon: j.results[0].longitude, city: kid.school.city};
    } catch(_) {}
  }
  // 2. IP-based fallback (no key required)
  try {
    const r = await fetch('https://ipapi.co/json/');
    const j = await r.json();
    if (j.latitude && j.longitude) return {lat: j.latitude, lon: j.longitude, city: j.city || null};
  } catch(_) {}
  return null;
}

async function loadWeather() {
  if (_weatherLoading) return;
  if (_weatherCache && Date.now() - _weatherCache.ts < 30*60*1000) { renderWeatherWidget(); return; }
  _weatherLoading = true;
  _showWeatherLoading();
  try {
    const coords = await _getWeatherCoords();
    if (!coords) { _weatherLoading = false; const wx = el('weatherWidget'); if (wx) wx.innerHTML = ''; return; }
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,weathercode,is_day&timezone=auto`);
    const j = await r.json();
    _weatherCache = {ts:Date.now(), temp:Math.round(j.current.temperature_2m), code:j.current.weathercode, isDay:j.current.is_day===1, city:coords.city||null};
  } catch(e) { console.warn('[weather]', e); }
  _weatherLoading = false;
  renderWeatherWidget();
}

function _showWeatherLoading() {
  const wx = el('weatherWidget');
  if (!wx) return;
  const allHidden = HOME_SECTIONS.every(s => getHomePrefs().hidden.includes(s.id));
  wx.innerHTML = `<div class="wx-card wx-partly${allHidden?' hero':''}">
    <div class="wx-scene"><div style="font-size:36px;animation:wx-spin 2s linear infinite;display:inline-block;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)">🌀</div></div>
    <div class="wx-info"><div class="wx-desc" style="opacity:0.8">טוען מזג אוויר...</div></div>
  </div>`;
}

const _wxEmoji = { sunny:'☀️', night:'🌙', partly:'⛅', cloudy:'☁️', foggy:'🌫️', drizzle:'🌦️', rainy:'🌧️', snowy:'❄️', stormy:'⛈️' };
function renderWeatherWidget() {
  if (!_weatherCache) return;
  const {temp, code, isDay} = _weatherCache;
  const {type} = _wxInfo(code, isDay);
  const emoji = _wxEmoji[type] || '🌡️';
  const hw = el('headerWeather');
  const sep = el('headerWeatherSep');
  if (hw) hw.innerHTML = `<span class="header-weather-inline">${emoji} ${temp}°</span>`;
  if (sep) sep.style.display = '';
}

// "Join the Android beta" card on the home screen: parents, on the website, on an
// Android phone, while the androidBeta switch is on and a join link is set. "Not now"
// hides it for that person on that device.
const _androidBetaDismissKey = () => `fh_android_beta_dismissed_${S.uid}_${S.user}`;
function _androidBetaCardHtml() {
  const url = _featureFlags.androidBetaUrl;
  if (!url || !featureOn('androidBeta') || _isNativeApp() || isKid() || !/Android/i.test(navigator.userAgent)) return '';
  try { if (localStorage.getItem(_androidBetaDismissKey())) return ''; } catch (e) {}
  return `<div class="android-beta-card">
    <div class="abc-icon">📱</div>
    <div class="abc-body">
      <div class="abc-title">FamilyHub מגיעה לאנדרואיד!</div>
      <div class="abc-text">מחפשים הורים שיבדקו את האפליקציה לפני שהיא עולה לחנות — עם סנכרון שיעורי בית מ-Webtop ישירות בטלפון. רק להצטרף ולהשאיר מותקן שבועיים.</div>
      <div class="abc-actions">
        <a class="abc-join" href="${esc(url)}" target="_blank" rel="noopener">הצטרפות לבדיקה</a>
        <button type="button" class="abc-later" onclick="dismissAndroidBeta()">לא עכשיו</button>
      </div>
    </div>
  </div>`;
}
function dismissAndroidBeta() {
  try { localStorage.setItem(_androidBetaDismissKey(), '1'); } catch (e) {}
  renderHome();
}

function renderHome() {
  const homeChipsEl = el('homeChips');
  if (homeChipsEl) { homeChipsEl.innerHTML = _allMemberChipsHtml(); _applyChipsSpread('homeChips'); }
  const bannerEl = el('welcomeBanner');
  if (isKid()) {
    const col = getKidGradient(S.user);
    const n = S.stars[S.user]||0;
    bannerEl.innerHTML = `<div class="welcome-banner" style="background:linear-gradient(135deg,${col})">
      <div class="wb-emoji">${getAvatar(S.user, 48)}</div>
      <div class="wb-name">${t('wbHi',S.user)}</div>
      <div class="wb-sub">${t('wbStars',n)}</div></div>`;
  } else {
    const h = new Date().getHours();
    const g = h<12?t('greetMorning'):h<17?t('greetAfternoon'):t('greetEvening');
    const dateStr = new Date().toLocaleDateString(t('locale'),{weekday:'long',month:'long',day:'numeric'});
    bannerEl.innerHTML = `<div class="home-greeting-card">
      <div class="hgc-line1">${esc(g)}, <strong>${esc(S.user)}</strong>! <span style="display:inline-flex;vertical-align:middle;margin:0 2px">${getAvatar(S.user, 20)}</span>&nbsp;<span class="header-role-badge">${currentUserRoleBadge()}</span></div>
      <div class="hgc-line2"><span>${dateStr}</span><span class="header-date-sep" id="headerWeatherSep" style="display:none">·</span><span id="headerWeather"></span></div>
    </div>`;
  }

  const betaCard = _androidBetaCardHtml();
  if (betaCard) bannerEl.insertAdjacentHTML('beforeend', betaCard);

  renderWeatherWidget();

  el('homeChoresTitle').textContent = S.filter==='All'?t('todayChores'):t('personChores',S.filter);
  let tasks = S.chores.filter(c=>!c.done);
  if (S.filter!=='All') tasks = tasks.filter(c=>c.assignee===S.filter);
  tasks = tasks.sort((a,b) => _choreSortScore(a) - _choreSortScore(b));
  el('homeTasks').innerHTML = tasks.length
    ? tasks.slice(0,3).map(c => {
        const can = isParent()||c.assignee===S.user;
        const showSub = isParent() && c.assignee && c.assignee !== 'All';
        return `<div class="task-row home-task-row">
          <div class="check-box ${c.done?'done':''} ${can?'':'readonly'}" ${can?`onclick="toggleChore(${c.id})"`:''}>
            ${c.done?`<svg viewBox="0 0 12 12" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2,6 5,9 10,3"/></svg>`:''}
          </div>
          <div class="task-body">
            <div class="task-text ${c.done?'done':''}">${_linkify(c.text)}</div>
            ${showSub?`<div class="task-sub">${esc(c.assignee)}</div>`:''}
          </div>
          <div class="home-type-icon home-type-chore">🧹</div>
        </div>`;
      }).join('')
    : t('allDone');

  renderStarChart();


  let hw = S.homework.filter(h=>!h.done && !(h.scope==='class' && _classHwExpired(h)));
  if (isKid()) hw = hw.filter(h=>h.child===S.user);
  else if (S.filter!=='All'&&getKids().includes(S.filter)) hw = hw.filter(h=>h.child===S.filter);

  // Class homework (shared cross-family, scoped per kid's actual class) — not-done items
  // for whichever kid(s) are relevant to the current filter.
  const relevantKidsForClassHw = isKid() ? [S.user]
    : (S.filter !== 'All' && getKids().includes(S.filter)) ? [S.filter]
    : getKids();
  let classHw = [];
  const _classHwNeedsLoad = [];
  relevantKidsForClassHw.forEach(kidName => {
    const member = getMembers().find(m => m.name === kidName);
    const cid = member?.school ? classIdFor(member.school) : null;
    if (!cid) return;
    if (!_commCache[cid]) { _classHwNeedsLoad.push(member); return; }
    const key = classMemberId(S.uid, kidName);
    (_commCache[cid].homework || [])
      .filter(h => !(h.doneBy && h.doneBy[key]) && !_classHwExpired(h))
      .forEach(h => classHw.push({...h, _kid: kidName, _cid: cid}));
  });
  if (_classHwNeedsLoad.length) {
    loadCommunityData(_classHwNeedsLoad).then(() => { if (S.tab === 'home') renderHome(); });
  }

  // Add synced homework — Webtop and Mashov (undone items for the relevant child/class)
  // Own sync + the class's shared copy (see _syncedHwForChild), minus this family's checks
  const homeKid = isKid() ? S.user : (S.filter !== 'All' && getKids().includes(S.filter) ? S.filter : null);
  let wtHomeHw = _syncedHwForChild(homeKid, _syncedHw().filter(h => !_classHwExpired(h)))
    .filter(h => !_syncedDoneVal(h));

  // Merge: when webtop is off only show personal homework
  // Class homework by due date (soonest first, undated last); then personal homework, newest
  // added first, and synced homework by the date it was given, newest first — as in the homework tab
  const isPersonal = h => !h.scope || h.scope === 'personal';
  const byDue = [
    ...hw.filter(h => !isPersonal(h)).map(h => ({ _type:'hw', _due: h.due||'', ...h })),
    ...classHw.map(h => ({ _type:'class', _due: h.due||'', ...h })),
  ].sort((a,b) => {
    if (!a._due && !b._due) return 0;
    if (!a._due) return 1;
    if (!b._due) return -1;
    return a._due.localeCompare(b._due);
  });
  const combined = [...byDue,
    ..._hwSortByAdded(hw.filter(isPersonal)).map(h => ({ _type:'hw', _due: h.due||'', ...h })),
    ..._hwSortByGiven(wtHomeHw).map(h => ({ _type:'wt', _due: h.date||'', ...h }))];

  // Build a reliable classCode→kid map for the "All" parent view.
  // Primary: kid.webtopClassCode === h.classCode (exact match).
  // Fallback: if only one unique classCode exists in stored homework and only
  // one kid is mapped in webtop, all items belong to that kid.
  const _wtCodeToKid = {};
  if (isParent()) {
    getKids().forEach(k => {
      const cc = _kidSyncCodeByName(k);
      if (cc) _wtCodeToKid[cc] = k;
    });
    // Fallback: single student scenario where code might not match
    const uniqueCodes = [...new Set(_webtopHomework.map(h => h.classCode).filter(Boolean))];
    const mappedKids = getKids().filter(k => getMembers().find(m => m.name === k)?.webtopClassCode);
    if (uniqueCodes.length === 1 && mappedKids.length === 1 && !_wtCodeToKid[uniqueCodes[0]]) {
      _wtCodeToKid[uniqueCodes[0]] = mappedKids[0];
    }
  }

  el('hwSummary').innerHTML = combined.length
    ? combined.slice(0,5).map(h => {
        if (h._type === 'wt') {
          const parts = [];
          if (isParent()) {
            const kid = h._kid || _wtCodeToKid[h.classCode];
            if (kid && S.filter !== kid) parts.push(esc(kid));
          }
          if (h.subject) parts.push(`<span style="${webtopSubjectStyle(h.subject)};padding:1px 7px;border-radius:10px;font-size:10px;font-weight:700">${esc(h.subject)}</span>`);
          if (h.date) parts.push(fmtDate(h.date.slice(0,10)));
          const canToggle = _canToggleSynced(h);
          return `<div class="task-row home-task-row">
            <div class="check-box ${canToggle?'':'readonly'}" ${canToggle?`onclick="${_syncedToggleCall(h)}"`:''}></div>
            <div class="task-body">
              <div class="task-text">${_linkify(h.text)}</div>
              ${parts.length ? `<div class="task-sub">${parts.join(' · ')}</div>` : ''}
            </div>
            <div class="home-type-icon">${_isMashovItem(h) ? '📘' : '📡'}</div>
          </div>`;
        }
        if (h._type === 'class') {
          const parts = [];
          if (isParent() && S.filter !== h._kid) parts.push(esc(h._kid));
          if (h.subject) parts.push(`<span style="${subjectBadgeStyle(h.subject)};padding:1px 7px;border-radius:10px;font-size:10px;font-weight:700">${esc(subjectLabel(h.subject))}</span>`);
          if (h.due) parts.push(fmtDate(h.due));
          const canToggle = isParent() || h._kid === S.user;
          return `<div class="task-row home-task-row">
            <div class="check-box ${canToggle?'':'readonly'}" ${canToggle?`onclick="toggleClassHW('${h._cid}','${h.id}','${esc(h._kid)}')"`:''}></div>
            <div class="task-body">
              <div class="task-text">${_linkify(h.desc)}</div>
              ${parts.length ? `<div class="task-sub">${parts.join(' · ')}</div>` : ''}
            </div>
            <div class="home-type-icon">🏫</div>
          </div>`;
        }
        const canToggleHw = isParent() || h.child === S.user;
        return `<div class="task-row home-task-row">
          <div class="check-box ${canToggleHw?'':'readonly'}" ${canToggleHw?`onclick="toggleHW(${h.id})"`:''}></div>
          <div class="task-body">
            <div class="task-text">${_linkify(h.desc)}</div>
            <div class="task-sub">${(()=>{const parts=[];if(isParent()&&h.child&&S.filter!==h.child)parts.push(esc(h.child));if(isParent()&&!h.child)parts.push('<span style="color:#d97706;font-weight:700">'+(getLang()==='he'?'ללא שיוך':'Unassigned')+'</span>');if(h.subject)parts.push(`<span style="${subjectBadgeStyle(h.subject)};padding:1px 7px;border-radius:10px;font-size:10px;font-weight:700">${esc(subjectLabel(h.subject))}</span>`);if(h.due)parts.push(fmtDate(h.due));return parts.join(' · ');})()}</div>
          </div>
          ${isParent()&&!h.child?`<button class="mgmt-add-btn" style="padding:4px 9px;font-size:13px;background:transparent;color:#9ca3af" title="${getLang()==='he'?'מחק':'Delete'}" onclick="deleteUnassignedHW(${h.id})">🗑</button>`:''}
          <div class="home-type-icon home-type-hw">📚</div>
        </div>`;
      }).join('')
    : t('noPendingHw');

  renderHomeUpcoming();
  renderHomeSchedule();
  renderHomeShopping();
  applyHomePrefs();
}

// ════════════════════════════════════════
//  STARS
// ════════════════════════════════════════
function renderStarChart() {
  const ed = isParent();
  const kids = (isParent() && S.filter !== 'All' && getKids().includes(S.filter)) ? [S.filter] : getKids();
  if (!kids.length) { el('starChart').innerHTML=''; return; }
  el('starChart').innerHTML = kids.map(kid => {
    const n = S.stars[kid]||0, me = kid===S.user;
    return `<div class="star-row ${me?'mine':''}">
      <div class="star-person"><span class="star-person-emoji">${getAvatar(kid, 24)}</span><span class="star-person-name">${kid}</span></div>
      <div class="stars">${[1,2,3,4,5].map(i=>`<span class="star ${n>=i?'on':''} ${ed?'':'readonly'}" ${ed?`onclick="setStar('${kid}',${i})"`:''}>⭐</span>`).join('')}</div>
      <span class="star-count">${n}/5</span></div>`;
  }).join('');
}
function setStar(kid,val){
  if(!isParent())return;
  S.stars[kid]=S.stars[kid]===val?val-1:val;
  save();renderStarChart();if(isKid())renderHome();
}

// ════════════════════════════════════════
//  CHORES
// ════════════════════════════════════════
// ── Chore history state ───────────────────
let _choreHistOpen   = false;
let _choreHistSearch = '';
let _pendingDelete = null;
let _snackTimer = null;
let _chore3dotActiveId = null;

function renderChores() {
  const choresChipsEl = el('choresChips');
  if (choresChipsEl) { choresChipsEl.innerHTML = _allMemberChipsHtml(); _applyChipsSpread('choresChips'); }
  const fabWrap = el('choreFabWrap');
  // Reset assignee state when filter changes
  if (S.filter !== 'All') { _choreFabAssignee = null; }
  _updateChoreFormAssignee();
  let items = S.filter==='All' ? S.chores : S.chores.filter(c=>c.assignee===S.filter);
  const active = items.filter(c=>!c.done).sort((a,b) => _choreSortScore(a) - _choreSortScore(b));
  if (fabWrap) fabWrap.style.display = (S.tab === 'chores' && isParent() && (S.filter === 'All' || active.length > 0)) ? '' : 'none';
  const showAssignee = S.filter==='All';
  const inner = active.length ? active.map(c=>{
    const can = isParent()||c.assignee===S.user;
    const priDotCls = c.priority==='high' ? 'chore-dot-high' : c.priority==='medium' ? 'chore-dot-med' : 'chore-dot-low';
    const priLabel = t(c.priority);
    const whenMeta  = _choreDueLabel(c.due) || _choreWhen(c.id);
    const dueClass  = c.due && c.due < today ? ' chore-meta-overdue' : '';
    const threeDotSVG = `<svg viewBox="0 0 16 16" fill="currentColor" style="width:14px;height:14px;display:block"><circle cx="8" cy="3" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="8" cy="13" r="1.5"/></svg>`;
    return `<div class="chore-card" data-chore-id="${c.id}">
      ${isParent()?`<div class="chore-reveal-zone">
        <button class="chore-action-btn chore-action-delete" onclick="deleteChore(${c.id})">${_ico.trash}</button>
        <div class="chore-action-sep"></div>
        <button class="chore-action-btn chore-action-edit" onclick="startEditChore(${c.id})">${_ico.edit}</button>
      </div>`:''}
      <div class="chore-slide">
        <div class="check-box chore-check ${can?'':'readonly'}" ${can?`onclick="toggleChore(${c.id})"`:''}>
          <svg viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="chore-body" id="choreBody_${c.id}">
          <div class="chore-text" onclick="this.classList.toggle('expanded');event.stopPropagation()">${_linkify(c.text)}</div>
          <div class="chore-meta-row">
            <span class="chore-meta${dueClass}">${whenMeta}</span><span class="chore-meta-sep">•</span><span class="chore-dot ${priDotCls}"></span><span class="chore-pri-label">${priLabel}</span>
          </div>
        </div>
        ${showAssignee && c.assignee ? `<div class="chore-assignee-av" title="${esc(c.assignee)}">${getAvatar(c.assignee, 30)}</div>` : ''}
        ${isParent()?`<div class="chore-3dot" id="chore3dot_${c.id}">
          <button class="chore-3dot-btn" onclick="_chore3dotToggle(${c.id});event.stopPropagation()">${threeDotSVG}</button>
        </div>`:''}
      </div>
    </div>`;
  }).join('') : `<div class="chore-empty-cta" onclick="el('newChoreText').focus()">
    <div class="chore-empty-title">${S.filter==='All' ? 'אין משימות' : S.filter===S.user ? 'אין לך משימות' : `אין משימות ל${S.filter}`} 🎉</div>
    <div class="chore-empty-sub">${t('noChores')}</div>
  </div>`;
  el('choresContent').innerHTML = `<div class="chore-list">${inner}</div>`;
  _initChoreSwipes();
  renderChoreHistory(S.filter);
}

function renderChoreHistory(filter) {
  const wrap = el('choreHistoryWrap');
  if (!wrap) return;
  let allDone = S.chores.filter(c=>c.done);
  if (filter!=='All') allDone = allDone.filter(c=>c.assignee===filter);
  allDone.sort((a,b)=>(b.doneAt||0)-(a.doneAt||0));
  if (!allDone.length) { wrap.innerHTML=''; return; }
  const q = _choreHistSearch.toLowerCase();
  const filtered = q ? allDone.filter(c=>
    c.text.toLowerCase().includes(q)||c.assignee.toLowerCase().includes(q)
  ) : allDone;
  wrap.innerHTML=`<div class="card" style="margin-top:0">
    <div class="hw-hist-hdr" onclick="toggleChoreHistory()">
      <span style="color:#a0aec0;font-size:12px;margin-inline-end:6px">${_choreHistOpen?'▲':'▼'}</span>
      <span class="hw-hist-title">${t('choreHistory')}</span>
      <span class="hw-hist-count">${allDone.length}</span>
    </div>
    ${_choreHistOpen?`
      <input class="hw-hist-search" placeholder="${t('choreHistorySearch')}"
        value="${esc(_choreHistSearch)}"
        oninput="_choreHistSearch=this.value;filterChoreHistory('${esc(filter)}')">
      <div id="choreHistList">${choreHistListHTML(filtered,filter)}</div>`:''}
  </div>`;
}

function choreHistListHTML(filtered, filter) {
  return filtered.length ? filtered.map(c=>`
    <div class="hw-hist-item" data-chore-id="${c.id}">
      ${filter==='All'?`<span style="font-size:16px;flex-shrink:0">${getAvatar(c.assignee,16)}</span>`:''}
      <div class="hw-hist-desc" style="flex:1">${esc(c.text)}</div>
      <span class="hw-hist-ts">${fmtDoneAt(c.doneAt)}</span>
      ${isParent()?`<button class="del-btn" title="בטל סימון" onclick="toggleChore(${c.id})">${_ico.undo}</button>`:''}
      ${isParent()?`<button class="del-btn" onclick="deleteChore(${c.id})">${_ico.x}</button>`:''}</div>`
  ).join('') : `<div class="empty" style="padding:8px 0">${t('choreHistoryEmpty')}</div>`;
}

function filterChoreHistory(filter) {
  const listEl = el('choreHistList');
  if (!listEl) return;
  let allDone = S.chores.filter(c=>c.done);
  if (filter!=='All') allDone = allDone.filter(c=>c.assignee===filter);
  allDone.sort((a,b)=>(b.doneAt||0)-(a.doneAt||0));
  const q = _choreHistSearch.toLowerCase();
  const filtered = q ? allDone.filter(c=>
    c.text.toLowerCase().includes(q)||c.assignee.toLowerCase().includes(q)
  ) : allDone;
  listEl.innerHTML = choreHistListHTML(filtered, filter);
}

function toggleChoreHistory() {
  _choreHistOpen = !_choreHistOpen;
  renderChoreHistory(S.filter);
}

function toggleChore(id) {
  const c=S.chores.find(x=>x.id===id);
  if(!c||(!isParent()&&c.assignee!==S.user))return;
  if(!c.done){
    const row=document.querySelector(`.hw-item[data-chore-id="${id}"]`);
    if(row){
      row.classList.remove('hw-fly-in-active');
      void row.offsetWidth;
      row.classList.add('hw-fly-out');
      setTimeout(()=>{
        c.done=true; c.doneAt=Date.now();
        _choreHistOpen=true;
        save(); renderChores(); renderHome();
        requestAnimationFrame(()=>{
          const hist=document.querySelector(`.hw-hist-item[data-chore-id="${id}"]`);
          if(hist) hist.classList.add('hw-fly-in');
        });
      },270);
      return;
    }
    c.done=true; c.doneAt=Date.now(); _choreHistOpen=true;
  } else {
    const histRow=document.querySelector(`.hw-hist-item[data-chore-id="${id}"]`);
    if(histRow){
      histRow.classList.add('hw-fly-out-hist');
      setTimeout(()=>{
        c.done=false; delete c.doneAt;
        save(); renderChores(); renderHome();
        requestAnimationFrame(()=>{
          const active=document.querySelector(`.hw-item[data-chore-id="${id}"]`);
          if(active) active.classList.add('hw-fly-in-active');
        });
      },270);
      return;
    }
    c.done=false; delete c.doneAt;
  }
  save(); renderChores(); renderHome();
}

function deleteChore(id) {
  if (!isParent()) return;
  const idx = S.chores.findIndex(x => x.id === id);
  if (idx === -1) return;
  const chore = S.chores.splice(idx, 1)[0];
  if (_pendingDelete) { clearTimeout(_pendingDelete.timer); save(); }
  _pendingDelete = { id, chore,
    timer: setTimeout(() => { _pendingDelete = null; save(); renderHome(); }, 3000)
  };
  renderChores(); renderHome();
  _showSnackbar('המשימה נמחקה', () => {
    if (_pendingDelete && _pendingDelete.id === id) {
      clearTimeout(_pendingDelete.timer);
      S.chores.push(_pendingDelete.chore);
      _pendingDelete = null;
      save(); renderChores(); renderHome();
    }
  });
}

// ── Custom Modal ──────────────────────────────
let _cmodalResolve = null;
function _cmodalEl() {
  let ov = document.getElementById('_cmodalOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = '_cmodalOverlay';
    ov.className = 'cmodal-overlay';
    ov.addEventListener('click', () => _cmodalClose(false));
    document.body.appendChild(ov);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && _cmodalResolve) _cmodalClose(false); });
  }
  return ov;
}
function _cmodalClose(val) {
  const ov = document.getElementById('_cmodalOverlay');
  if (!ov) return;
  ov.classList.remove('cmodal-visible');
  if (_cmodalResolve) { _cmodalResolve(val); _cmodalResolve = null; }
}
function _confirm(msg, opts = {}) {
  const ov = _cmodalEl();
  const dangerCls = opts.danger ? ' cmodal-danger' : '';
  const cancelLbl = opts.cancelLabel || 'ביטול';
  const okLbl     = opts.okLabel    || 'אישור';
  ov.innerHTML = `<div class="cmodal-box" onclick="event.stopPropagation()">
    <div class="cmodal-msg">${msg}</div>
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok${dangerCls}" onclick="_cmodalClose(true)">${okLbl}</button>
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(false)">${cancelLbl}</button>
    </div>
  </div>`;
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  return new Promise(res => { _cmodalResolve = res; });
}
function _alert(msg, opts = {}) {
  const ov = _cmodalEl();
  const okLbl = opts.okLabel || 'סגור';
  ov.innerHTML = `<div class="cmodal-box" onclick="event.stopPropagation()" style="max-width:320px">
    <div class="cmodal-msg">${msg}</div>
    <div class="cmodal-btns" style="justify-content:center">
      <button class="cmodal-btn cmodal-ok" style="flex:0 0 auto;min-width:110px" onclick="_cmodalClose(true)">${okLbl}</button>
    </div>
  </div>`;
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  return new Promise(res => { _cmodalResolve = res; });
}

function _promptText(label, defaultValue = '', opts = {}) {
  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box" onclick="event.stopPropagation()">
    <div class="cmodal-msg">${esc(label)}</div>
    <input id="_cmodalInput" class="add-input" type="text" value="${esc(defaultValue)}" style="margin:8px 0 4px;font-size:15px;width:100%;box-sizing:border-box"
      onkeydown="if(event.key==='Enter'){const v=this.value.trim();if(v)_cmodalClose(v);}if(event.key==='Escape')_cmodalClose(null)">
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok${opts.danger ? ' cmodal-danger' : ''}" onclick="const v=document.getElementById('_cmodalInput').value.trim();if(v)_cmodalClose(v)">${opts.okLabel || 'שמור'}</button>
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(null)">ביטול</button>
    </div>
  </div>`;
  requestAnimationFrame(() => {
    ov.classList.add('cmodal-visible');
    setTimeout(() => { const inp = document.getElementById('_cmodalInput'); if (inp) { inp.focus(); inp.select(); } }, 80);
  });
  return new Promise(res => { _cmodalResolve = res; });
}

function _showSnackbar(msg, undoFn) {
  let snack = el('appSnackbar');
  if (!snack) {
    snack = document.createElement('div');
    snack.id = 'appSnackbar';
    snack.className = 'snackbar';
    document.body.appendChild(snack);
  }
  snack.innerHTML = `<span class="snack-msg">${esc(msg)}</span>${undoFn ? '<button class="snack-undo" onclick="_snackUndo()">בטל</button>' : ''}`;
  snack._undoFn = undoFn;
  snack.classList.add('show');
  if (_snackTimer) clearTimeout(_snackTimer);
  _snackTimer = setTimeout(_hideSnackbar, 3000);
}
function _snackUndo() {
  const snack = el('appSnackbar');
  if (snack && snack._undoFn) snack._undoFn();
  _hideSnackbar();
}
function _hideSnackbar() {
  const snack = el('appSnackbar');
  if (snack) snack.classList.remove('show');
  if (_snackTimer) { clearTimeout(_snackTimer); _snackTimer = null; }
}
function _chore3dotToggle(id) {
  if (_chore3dotActiveId === id) { _chore3dotClose(); return; }
  _chore3dotClose();
  const cont = el('chore3dot_' + id);
  if (!cont) return;
  let panel = el('_choreGlobalMenu');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = '_choreGlobalMenu';
    document.body.appendChild(panel);
  }
  Object.assign(panel.style, {
    position:'fixed', zIndex:'9999', background:'#fff',
    borderRadius:'14px', boxShadow:'0 8px 24px rgba(0,0,0,0.08)',
    border:'1px solid #e5e7eb', padding:'6px',
    display:'flex', flexDirection:'column', gap:'2px',
    minWidth:'110px', opacity:'0', pointerEvents:'none',
    transition:'opacity 160ms ease, transform 160ms ease',
    transform:'translateY(-6px) scale(0.96)', transformOrigin:'top left',
  });
  const btn = (emoji, text, danger, cb) => {
    const b = document.createElement('button');
    b.style.cssText = `display:flex;align-items:center;gap:8px;white-space:nowrap;padding:6px 10px;min-height:36px;border-radius:8px;border:none;background:transparent;font-family:inherit;font-size:13px;font-weight:500;cursor:pointer;color:${danger?'#DC2626':'#111827'};width:100%;`;
    b.innerHTML = `<span style="width:20px;text-align:center;flex-shrink:0">${emoji}</span><span>${text}</span>`;
    b.onmouseenter = () => b.style.background = danger ? 'rgba(220,38,38,0.05)' : '#f9fafb';
    b.onmouseleave = () => b.style.background = 'transparent';
    b.onclick = cb;
    return b;
  };
  panel.innerHTML = '';
  panel.appendChild(btn('✏️', 'ערוך', false, () => { _chore3dotClose(); startEditChore(id); }));
  panel.appendChild(btn('🗑', 'מחק',  true,  () => { _chore3dotClose(); deleteChore(id); }));
  const rect = cont.querySelector('.chore-3dot-btn').getBoundingClientRect();
  panel.style.top   = (rect.bottom + 6) + 'px';
  panel.style.left  = rect.left + 'px';
  panel.style.right = 'auto';
  panel.style.opacity = '1';
  panel.style.pointerEvents = 'auto';
  panel.style.transform = 'translateY(0) scale(1)';
  _chore3dotActiveId = id;
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!panel.contains(e.target) && !cont.contains(e.target)) { _chore3dotClose(); document.removeEventListener('click', _h); }
    });
  }, 0);
}
function _chore3dotClose() {
  const p = el('_choreGlobalMenu');
  if (p) { p.style.opacity = '0'; p.style.pointerEvents = 'none'; p.style.transform = 'translateY(-6px) scale(0.96)'; }
  _chore3dotActiveId = null;
}

let _pool3dotActiveId = null;
function _pool3dotToggle(id) {
  if (_pool3dotActiveId === id) { _pool3dotClose(); return; }
  _pool3dotClose();
  const cont = el('pool3dot_' + id);
  if (!cont) return;
  let panel = el('_poolGlobalMenu');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = '_poolGlobalMenu';
    document.body.appendChild(panel);
  }
  Object.assign(panel.style, {
    position:'fixed', zIndex:'9999', background:'#fff',
    borderRadius:'14px', boxShadow:'0 8px 24px rgba(0,0,0,0.08)',
    border:'1px solid #e5e7eb', padding:'6px',
    display:'flex', flexDirection:'column', gap:'2px',
    minWidth:'110px', opacity:'0', pointerEvents:'none',
    transition:'opacity 160ms ease, transform 160ms ease',
    transform:'translateY(-6px) scale(0.96)', transformOrigin:'top left',
  });
  const btn = (emoji, text, danger, cb) => {
    const b = document.createElement('button');
    b.style.cssText = `display:flex;align-items:center;gap:8px;white-space:nowrap;padding:6px 10px;min-height:36px;border-radius:8px;border:none;background:transparent;font-family:inherit;font-size:13px;font-weight:500;cursor:pointer;color:${danger?'#DC2626':'#111827'};width:auto;`;
    b.innerHTML = `<span style="width:20px;text-align:center;flex-shrink:0">${emoji}</span><span>${text}</span>`;
    b.onmouseenter = () => b.style.background = danger ? 'rgba(220,38,38,0.05)' : '#f9fafb';
    b.onmouseleave = () => b.style.background = 'transparent';
    b.onclick = cb;
    return b;
  };
  panel.innerHTML = '';
  panel.appendChild(btn('✏️', 'ערוך', false, () => { _pool3dotClose(); startEditPoolItem(id); }));
  panel.appendChild(btn('🗑', 'מחק',  true,  () => { _pool3dotClose(); deletePoolItem(id); }));
  const rect = cont.querySelector('.chore-3dot-btn').getBoundingClientRect();
  panel.style.top  = (rect.bottom + 6) + 'px';
  panel.style.left = rect.left + 'px';
  panel.style.opacity = '1';
  panel.style.pointerEvents = 'auto';
  panel.style.transform = 'translateY(0) scale(1)';
  _pool3dotActiveId = id;
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!panel.contains(e.target) && !cont.contains(e.target)) { _pool3dotClose(); document.removeEventListener('click', _h); }
    });
  }, 0);
}
function _pool3dotClose() {
  const p = el('_poolGlobalMenu');
  if (p) { p.style.opacity = '0'; p.style.pointerEvents = 'none'; p.style.transform = 'translateY(-6px) scale(0.96)'; }
  _pool3dotActiveId = null;
}
function _initPoolSwipes() {
  if (!isParent()) return;
  const REVEAL = 90;
  document.querySelectorAll('.pool-item[data-pool-id]').forEach(row => {
    const slide = row.querySelector('.pool-slide');
    if (!slide) return;
    let startX = 0, startY = 0, curX = 0, active = false, locked = false, isOpen = false;
    slide.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      active = true; locked = false; slide.style.transition = 'none';
    }, { passive: true });
    slide.addEventListener('touchmove', e => {
      if (!active) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!locked) {
        if (Math.abs(dy) > Math.abs(dx)) { active = false; return; } // vertical scroll wins
        locked = true;
      }
      const raw = isOpen ? dx + REVEAL : dx;
      curX = Math.max(0, Math.min(REVEAL, raw));
      slide.style.transform = `translateX(${curX}px)`;
    }, { passive: true });
    slide.addEventListener('touchend', () => {
      active = false; slide.style.transition = 'transform 0.22s ease';
      if (!isOpen && curX > REVEAL / 2) { slide.style.transform = `translateX(${REVEAL}px)`; isOpen = true; }
      else if (isOpen && curX < REVEAL / 2) { slide.style.transform = 'translateX(0)'; isOpen = false; }
      else { slide.style.transform = isOpen ? `translateX(${REVEAL}px)` : 'translateX(0)'; }
      curX = 0;
    });
    slide.addEventListener('click', () => {
      if (isOpen) { slide.style.transition = 'transform 0.22s ease'; slide.style.transform = 'translateX(0)'; isOpen = false; }
    });
  });
}

function startEditChore(id) {
  // Snap slide back instantly (may be open from swipe reveal)
  const slide = document.querySelector(`[data-chore-id="${id}"] .chore-slide`);
  if (slide) { slide.style.transition = 'none'; slide.style.transform = 'translateX(0)'; }

  const body = document.querySelector(`[data-chore-id="${id}"] .chore-body`);
  const card = document.querySelector(`[data-chore-id="${id}"]`);
  if (!body || !card) return;
  const chore = S.chores.find(x => x.id === id);
  if (!chore) return;
  card.classList.add('editing');
  body.innerHTML = `<input class="chore-edit-input" id="choreEditInput_${id}" value="${esc(chore.text)}" onkeydown="if(event.key==='Enter')saveEditChore(${id});if(event.key==='Escape')cancelEditChore(${id})"><div class="chore-edit-date-row"><label class="chore-edit-date-label">📅 תאריך יעד:</label><input type="date" class="chore-qa-date chore-edit-date" id="choreEditDate_${id}" value="${chore.due||''}"></div><div class="chore-edit-actions"><button class="chore-edit-save" onclick="saveEditChore(${id});event.stopPropagation()">שמור</button><button class="chore-edit-cancel" onclick="cancelEditChore(${id});event.stopPropagation()">ביטול</button></div>`;
  const inp = el('choreEditInput_' + id);
  if (inp) { inp.focus(); inp.select(); }
}
function saveEditChore(id) {
  const inp = el('choreEditInput_' + id);
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  const dateInp = el('choreEditDate_' + id);
  const chore = S.chores.find(x => x.id === id);
  if (chore) {
    chore.text = text;
    chore.due = dateInp ? (dateInp.value || null) : chore.due;
  }
  save(); renderChores(); renderHome();
}
function cancelEditChore(id) { renderChores(); }
function _initChoreSwipes() {
  if (!isParent()) return;
  const REVEAL = 110;
  document.querySelectorAll('.chore-card[data-chore-id]').forEach(row => {
    const slide = row.querySelector('.chore-slide');
    if (!slide) return;
    let startX = 0, startY = 0, curX = 0, active = false, locked = false, isOpen = false;
    slide.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      active = true; locked = false; slide.style.transition = 'none';
    }, { passive: true });
    slide.addEventListener('touchmove', e => {
      if (!active) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!locked) {
        if (Math.abs(dy) > Math.abs(dx)) { active = false; return; } // vertical scroll wins
        locked = true;
      }
      curX = Math.max(0, Math.min(REVEAL, isOpen ? dx + REVEAL : dx));
      slide.style.transform = `translateX(${curX}px)`;
    }, { passive: true });
    slide.addEventListener('touchend', () => {
      active = false; slide.style.transition = 'transform 0.22s ease';
      if (!isOpen && curX > REVEAL / 2) { slide.style.transform = `translateX(${REVEAL}px)`; isOpen = true; }
      else if (isOpen && curX < REVEAL / 2) { slide.style.transform = 'translateX(0)'; isOpen = false; }
      else { slide.style.transform = isOpen ? `translateX(${REVEAL}px)` : 'translateX(0)'; }
      curX = 0;
    });
    slide.addEventListener('click', () => {
      if (isOpen) { slide.style.transition = 'transform 0.22s ease'; slide.style.transform = 'translateX(0)'; isOpen = false; }
    });
  });
}
let _choreFabAssignee = null;

function _updateChoreFormAssignee() {
  const lbl = el('choreAssigneeLabel');
  const inp = el('newChoreText');
  const name = S.filter !== 'All' ? S.filter : _choreFabAssignee;
  if (lbl) {
    if (name && isParent()) {
      lbl.style.display = '';
      lbl.innerHTML = `<span class="chore-qa-av">${getAvatar(name, 18)}</span>${esc(name)}`;
    } else {
      lbl.style.display = 'none';
    }
  }
  // Addressed to whoever is typing: "הוסיפי" / "הוסף"; for their own list without "ל<name>"
  const add = _isFemaleMember(S.user) ? 'הוסיפי' : 'הוסף';
  if (inp) inp.placeholder = !name ? t('chorePlaceholder')
    : name === S.user ? `${add} משימה...` : `${add} משימה ל${name}...`;
}
const _isFemaleMember = name => ['female', 'girl'].includes(getMembers().find(m => m.name === name)?.gender);

function choreFabClick() {
  if (!isParent() || S.filter !== 'All') {
    _choreOpenForm();
    return;
  }
  // All view — show member picker
  const picker = el('choreFabPicker');
  if (!picker) return;
  if (picker.classList.contains('open')) { _choreHidePicker(); return; }
  picker.innerHTML = getAllMemberNames().map(name =>
    `<button class="comm-fab-pick-item" onclick="_choreFabPick('${esc(name)}')">
      <span class="comm-fab-pick-avatar">${getAvatar(name)}</span>
      <span>${esc(name)}</span>
    </button>`
  ).join('');
  picker.classList.add('open');
  el('choreFab')?.classList.add('chore-fab-open');
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!el('choreFabWrap')?.contains(e.target)) { _choreHidePicker(); document.removeEventListener('click', _h); }
    });
  }, 0);
}

function _choreFabPick(name) {
  _choreFabAssignee = name;
  _choreHidePicker();
  _updateChoreFormAssignee();
  _choreOpenForm();
}

function _choreHidePicker() {
  el('choreFabPicker')?.classList.remove('open');
  el('choreFab')?.classList.remove('chore-fab-open');
}

function _choreOpenForm() {
  const card = el('addChoreCard');
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => el('newChoreText')?.focus(), 300);
}

function _choreInputGrow(ta) {
  ta.style.height = 'auto';
  const lineH = parseFloat(getComputedStyle(ta).lineHeight) || 21;
  const padV  = parseFloat(getComputedStyle(ta).paddingTop) + parseFloat(getComputedStyle(ta).paddingBottom);
  const maxH  = lineH * 2 + padV;
  ta.style.overflowY = ta.scrollHeight > maxH ? 'auto' : 'hidden';
  ta.style.height = Math.min(ta.scrollHeight, maxH) + 'px';
}

function addChore(){
  const text = el('newChoreText').value.trim();
  if (!text) return;
  const assignee = isParent()
    ? (S.filter !== 'All' ? S.filter : (_choreFabAssignee || getAllMemberNames()[0]))
    : S.user;
  const due = el('newChoreDate')?.value || '';
  const chore = {id:Date.now(),text,assignee,priority:el('newChorePriority').value,done:false};
  if (due) chore.due = due;
  S.chores.push(chore);
  const ta = el('newChoreText');
  ta.value='';
  ta.style.height='';
  ta.style.overflowY='hidden';
  const dateEl = el('newChoreDate');
  if (dateEl) dateEl.value='';
  _priSegPick('medium');
  _choreFabAssignee = null;
  _updateChoreFormAssignee();
  save(); renderHome(); renderChores();
}

// ════════════════════════════════════════
//  SUPERMARKET
// ════════════════════════════════════════
let _grocerySection = 'pool';
let _poolQtyActiveId = null;  // poolId whose inline qty control is visible (mobile)
let _poolEditFor = null;     // poolId currently being edited
let _poolEditQtyType = 'count'; // unit type in active edit row: 'count' | 'kg'
let _poolNewQtyType = 'count';  // unit for next new pool item: 'count' | 'kg'
let _poolLastCat = null;        // last category chosen when adding a pool item
const _collapsedPoolCats     = new Set();
const _collapsedShoppingCats = new Set();
let _poolSearch = '';
let _poolCatFilter = new Set();
let _poolChipsOpen = false;
let _historySearch = '';
const _expandedHistoryDates = new Set();

function onHistorySearch(val) {
  _historySearch = val.trim().toLowerCase();
  renderShoppingHistory();
}

function toggleHistoryDate(el) {
  const key = el.dataset.datekey;
  if (_expandedHistoryDates.has(key)) _expandedHistoryDates.delete(key);
  else _expandedHistoryDates.add(key);
  renderShoppingHistory();
}

function onPoolSearch(val) {
  _poolSearch = val.trim().toLowerCase();
  renderPool();
}

function togglePoolSearch() {
  const wrap = el('poolSearchWrap');
  const btn = el('poolSearchToggle');
  const input = el('poolSearch');
  const open = !wrap.classList.contains('open');
  wrap.style.display = open ? 'block' : 'none';
  wrap.classList.toggle('open', open);
  btn.classList.toggle('active', open);
  if (open) { setTimeout(() => input.focus(), 50); }
  else { input.value = ''; onPoolSearch(''); }
}

function toggleHistorySearch() {
  const wrap = el('historySearchWrap');
  const btn = el('historySearchToggle');
  const input = el('historySearch');
  const open = !wrap.classList.contains('open');
  wrap.style.display = open ? 'block' : 'none';
  wrap.classList.toggle('open', open);
  btn.classList.toggle('active', open);
  if (open) { setTimeout(() => input.focus(), 50); }
  else { input.value = ''; onHistorySearch(''); }
}

function pickPoolCat(name) {
  if (!name) { _poolCatFilter.clear(); }
  else if (_poolCatFilter.has(name)) { _poolCatFilter.delete(name); }
  else { _poolCatFilter.add(name); }
  renderPool();
}
function togglePoolChips() {
  _poolChipsOpen = !_poolChipsOpen;
  renderPool();
}

function toggleCatCollapse(el) {
  const sec = el.dataset.section;
  const cat = el.dataset.cat;
  const set = sec === 'pool' ? _collapsedPoolCats : _collapsedShoppingCats;
  if (set.has(cat)) set.delete(cat); else set.add(cat);
  if (sec === 'pool') renderPool(); else renderShoppingList();
}

// ＋ in the pool: a popup with the add form (the same form, moved in and back out). "הוספה" adds and
// closes; "הוספה והמשך" (and Enter) adds and stays open for the next one, keeping category and unit
let _poolAddOpen = false;
async function togglePoolAddForm(forceOpen) {
  const form = el('poolAddForm');
  if (!form || !isParent()) return;
  const open = forceOpen !== undefined ? forceOpen : !_poolAddOpen;
  if (!open) { if (_poolAddOpen) _cmodalClose(false); return; }
  if (_poolAddOpen) return;
  _poolAddOpen = true;
  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box pool-add-pop" onclick="event.stopPropagation()">
    <div class="cmodal-msg">➕ פריט חדש במאגר</div>
    <div id="poolAddSlot"></div>
    <div class="pool-add-note" id="poolAddNote"></div>
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok" onclick="_poolAddFromPop(false)">הוספה</button>
      <button class="cmodal-btn pool-add-more" onclick="_poolAddFromPop(true)">הוספה והמשך</button>
    </div>
    <button class="pool-add-cancel" onclick="_cmodalClose(false)">ביטול</button>
  </div>`;
  el('poolAddSlot').appendChild(form);
  form.classList.add('in-popup'); form.style.display = '';
  if (_poolLastCat) {
    const sel = el('poolCatSelect');
    if (sel) { sel.value = _poolLastCat; _buildSoftDd('ddPoolCat', 'poolCatSelect'); }
  }
  el('poolFab')?.classList.add('chore-fab-open'); // the ＋ turns into ✕ while it's open
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  setTimeout(() => el('poolItemInput')?.focus(), 60);
  await new Promise(res => { _cmodalResolve = res; });
  // back where it lives, hidden and empty
  form.classList.remove('in-popup'); form.style.display = 'none';
  el('poolAddWrap')?.appendChild(form);
  if (el('poolItemInput')) el('poolItemInput').value = '';
  el('poolFab')?.classList.remove('chore-fab-open');
  _poolAddOpen = false;
}
function _poolAddFromPop(more) {
  const r = addPoolItem(), note = el('poolAddNote'), inp = el('poolItemInput');
  if (!r) { inp?.focus(); return; } // no name
  if (r.dup) { if (note) { note.textContent = `"${r.name}" כבר במאגר`; note.className = 'pool-add-note warn'; } inp?.select(); return; }
  if (!more) { _cmodalClose(true); showToast(`✓ ${r.name} נוסף למאגר`, 'success'); return; }
  if (note) { note.textContent = `✓ ${r.name} נוסף למאגר`; note.className = 'pool-add-note ok'; }
  inp?.focus();
}

function togglePoolNewQtyType() {
  _poolNewQtyType = _poolNewQtyType === 'count' ? 'kg' : 'count';
  const btn = el('poolUnitToggle');
  if (btn) {
    btn.textContent = _poolNewQtyType === 'kg' ? 'ק"ג' : 'יח\'';
    btn.classList.toggle('kg', _poolNewQtyType === 'kg');
  }
}

function fmtQty(qty, qtyType) {
  if (qtyType === 'kg') {
    const n = parseFloat(qty) || 0;
    return (Number.isInteger(n) ? n : n) + ' ק"ג';
  }
  return '×' + (parseInt(qty) || 1);
}

function migrateGroceryIfNeeded() {
  if (!S.groceryPool.length && S.grocery?.length) {
    S.groceryPool = S.grocery.map(g => ({ id: g.id, name: g.text, category: g.category || '' }));
    saveGrocery();
  }
}

async function saveGrocery() {
  if (!S.uid || !fbDb) return;
  try {
    await fbDb.collection('families').doc(S.uid).update({
      groceryPool: S.groceryPool, shoppingList: S.shoppingList, inCart: S.inCart,
    });
  } catch(e) { console.error('saveGrocery error:', e); }
}

async function saveShoppingHistory() {
  if (!S.uid || !fbDb) return;
  try {
    await fbDb.collection('families').doc(S.uid).update({ shoppingHistory: S.shoppingHistory });
  } catch(e) { console.error('saveShoppingHistory error:', e); }
}

const SHOP_HISTORY_MAX = 100; // trips kept in the shopping history, whatever the period (the family document has a size limit)
function getShoppingHistoryTtlDays() {
  return familyData?.shoppingHistoryTtlDays ?? 60;
}

function getScheduleCutoffTime() {
  if (familyData?.scheduleCutoffTime) return familyData.scheduleCutoffTime;
  const legacyHour = familyData?.scheduleCutoffHour; // migrate old hour-only setting
  if (typeof legacyHour === 'number') return String(legacyHour).padStart(2, '0') + ':00';
  return '16:00';
}

async function saveScheduleCutoffTime(time) {
  if (!S.uid || !fbDb) return;
  await fbDb.collection('families').doc(S.uid).update({ scheduleCutoffTime: time });
  if (familyData) familyData.scheduleCutoffTime = time;
}

function pruneShoppingHistory() {
  const ttl = getShoppingHistoryTtlDays();
  if (!ttl || ttl <= 0) return; // 0 = keep forever
  const cutoff = Date.now() - ttl * 24 * 60 * 60 * 1000;
  const before = S.shoppingHistory.length;
  S.shoppingHistory = S.shoppingHistory.filter(e => e.ts >= cutoff);
  if (S.shoppingHistory.length < before) saveShoppingHistory();
}

async function saveShoppingHistoryTtl(days) {
  if (!S.uid || !fbDb) return;
  await fbDb.collection('families').doc(S.uid).update({ shoppingHistoryTtlDays: days });
  if (familyData) familyData.shoppingHistoryTtlDays = days;
  pruneShoppingHistory();
}

function _scrollY() {
  return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
}
function _scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.scrollTo({ top: 0, behavior: 'smooth' });
}
function _updateScrollTopBtn() {
  const btn = el('scrollTopBtn');
  if (!btn) return;
  const show = _scrollY() > 80 && (S.tab === 'chores' || (_grocerySection === 'pool' && S.tab === 'grocery'));
  btn.classList.toggle('visible', show);
}
window.addEventListener('scroll', _updateScrollTopBtn, { passive: true });
document.addEventListener('scroll', _updateScrollTopBtn, { passive: true });
window.addEventListener('resize', () => {
  ['homeChips','choresChips','communityChips','childTabsContainer'].forEach(_applyChipsSpread);
}, { passive: true });

// The pool's ＋ (a floating button, like the other tabs'): parents, in the pool
function _updatePoolFab() {
  const w = el('poolFabWrap');
  if (w) w.style.display = S.tab === 'grocery' && _grocerySection === 'pool' && isParent() ? '' : 'none';
}
function switchGrocerySection(sec) {
  if (!isParent() && sec !== 'shopping') sec = 'shopping';
  _grocerySection = sec;
  ['pool','shopping','history','stats'].forEach(s => {
    el(`grocerySec-${s}`).style.display = s === sec ? '' : 'none';
    // statistics open from the history tab (its button), which stays highlighted
    el(`gtab-${s}`)?.classList.toggle('active', s === sec || (s === 'history' && sec === 'stats'));
  });
  if (sec !== 'shopping') el('doneShoppingBtn').style.display = 'none';
  _updatePoolFab();
  if (sec === 'pool')     renderPool();
  if (sec === 'shopping') renderShoppingList();
  if (sec === 'history')  renderShoppingHistory();
  if (sec === 'stats')    renderGroceryStats();
  _updateScrollTopBtn();
}

function renderSupermarket() {
  const kidMode = !isParent();
  el('gtab-pool')?.style.setProperty('display', kidMode ? 'none' : '');
  el('gtab-history')?.style.setProperty('display', kidMode ? 'none' : '');
  if (kidMode && _grocerySection !== 'shopping') switchGrocerySection('shopping');
  renderPool();
  if (_grocerySection === 'shopping') renderShoppingList();
  else if (_grocerySection === 'history') renderShoppingHistory();
  else if (_grocerySection === 'stats') renderGroceryStats();
}

function renderPool() {
  const ed = isParent();
  const cats = getGroceryCats();
  const knownCats = new Set(cats.map(c => c.name));
  let html = '';

  function poolItemHtml(p) {
    const inShoppingList = S.shoppingList.some(x => x.poolId === p.id);
    const inCartAlready  = !inShoppingList && S.inCart.some(x => x.poolId === p.id);
    const inList = inShoppingList || inCartAlready;
    const isKg = p.qtyType === 'kg';
    const unitLabel = isKg ? 'ק"ג' : 'יח\'';

    if (_poolEditFor === p.id) {
      const editIsKg = _poolEditQtyType === 'kg';
      const catOptions = getGroceryCats().map(c =>
        `<option value="${esc(c.name)}"${c.name===p.category?' selected':''}>${c.emoji} ${esc(c.name)}</option>`).join('');
      return `<div class="pool-item pool-item-edit-row">
        <input class="g-input" id="poolEditName_${p.id}" value="${esc(p.name)}"
          style="flex:1;min-width:80px;padding:6px 10px"
          onkeydown="if(event.key==='Enter')confirmEditPoolItem(${p.id})">
        <select id="poolEditCat_${p.id}" style="display:none">${catOptions}</select>
        <div id="poolEditCatDd_${p.id}" style="flex-shrink:0"></div>
        <button class="unit-toggle${editIsKg?' kg':''}" id="poolEditUnit_${p.id}"
          onclick="togglePoolEditQtyType(${p.id})">${editIsKg?'ק"ג':'יח\''}</button>
        <button class="cart-btn" onclick="confirmEditPoolItem(${p.id})">✓</button>
        <button class="pool-add-btn" onclick="cancelEditPoolItem()" style="border-color:#718096;color:#718096">✕</button>
      </div>${_gpPoolLinkHtml(p)}`;
    }

    const threeDotSVG = `<svg viewBox="0 0 16 16" fill="currentColor" style="width:14px;height:14px;display:block"><circle cx="8" cy="3" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="8" cy="13" r="1.5"/></svg>`;
    const listItem = S.shoppingList.find(x => x.poolId === p.id);
    const qtyVal = listItem ? listItem.qty : (p.lastQty || 1);
    const isActive = _poolQtyActiveId === p.id;

    if (inCartAlready) {
      return `<div class="pool-item pool-item-in-cart" data-pool-id="${p.id}">
        ${ed?`<div class="pool-reveal-zone">
          <button class="chore-action-btn chore-action-delete" onclick="deletePoolItem(${p.id})">${_ico.trash}</button>
          <div class="chore-action-sep"></div>
          <button class="chore-action-btn chore-action-edit" onclick="startEditPoolItem(${p.id})">${_ico.edit}</button>
        </div>`:''}
        <div class="pool-slide">
          <span class="pool-in-cart-check">✓</span>
          <div class="pool-item-name">${esc(p.name)}<span class="unit-badge">${unitLabel}</span></div>
          ${ed?`<div class="pool-3dot" id="pool3dot_${p.id}"><button class="chore-3dot-btn" onclick="_pool3dotToggle(${p.id});event.stopPropagation()">${threeDotSVG}</button></div>`:''}
        </div>
      </div>`;
    }
    if (inShoppingList) {
      return `<div class="pool-item pool-item-in-list${isActive?' qty-active':''}" data-pool-id="${p.id}">
        ${ed?`<div class="pool-reveal-zone">
          <button class="chore-action-btn chore-action-delete" onclick="deletePoolItem(${p.id})">${_ico.trash}</button>
          <div class="chore-action-sep"></div>
          <button class="chore-action-btn chore-action-edit" onclick="startEditPoolItem(${p.id})">${_ico.edit}</button>
        </div>`:''}
        <div class="pool-slide pool-clickable" onclick="addPoolItemNow(${p.id})">
          <span class="pool-mark on" aria-label="ברשימה">✓</span>
          <div class="pool-item-name">${esc(p.name)}<span class="unit-badge">${unitLabel}</span></div>
          <span class="pool-list-qty" role="button" aria-label="שינוי כמות" onclick="_poolQtyTap(${p.id});event.stopPropagation()">${fmtQty(qtyVal, isKg ? 'kg' : 'count')}</span>
          <div class="pool-qty-inline" onclick="event.stopPropagation()">
            <input class="qty-input${isKg?' kg':''}" type="number"
              min="${isKg?'0.001':'1'}" step="${isKg?'0.001':'1'}" value="${qtyVal}"
              onfocus="this.select()"
              oninput="updatePoolQty(${p.id},this.value)">
            <span class="qty-unit-label">${unitLabel}</span>
          </div>
          ${ed?`<div class="pool-3dot" id="pool3dot_${p.id}"><button class="chore-3dot-btn" onclick="_pool3dotToggle(${p.id});event.stopPropagation()">${threeDotSVG}</button></div>`:''}
        </div>
      </div>`;
    }
    return `<div class="pool-item" data-pool-id="${p.id}">
      ${ed?`<div class="pool-reveal-zone">
        <button class="chore-action-btn chore-action-delete" onclick="deletePoolItem(${p.id})">${_ico.trash}</button>
        <div class="chore-action-sep"></div>
        <button class="chore-action-btn chore-action-edit" onclick="startEditPoolItem(${p.id})">${_ico.edit}</button>
      </div>`:''}
      <div class="pool-slide pool-clickable" onclick="addPoolItemNow(${p.id})">
        <span class="pool-mark" aria-label="הוספה לרשימה">+</span>
        <div class="pool-item-name">${esc(p.name)}<span class="unit-badge">${unitLabel}</span></div>
        ${ed?`<div class="pool-3dot" id="pool3dot_${p.id}"><button class="chore-3dot-btn" onclick="_pool3dotToggle(${p.id});event.stopPropagation()">${threeDotSVG}</button></div>`:''}
      </div>
    </div>`;
  }

  // Render category chips
  const chipCats = cats.filter(c => S.groceryPool.some(p => p.category === c.name));
  const hasOrphans = S.groceryPool.some(p => !knownCats.has(p.category));
  const chipsEl = el('poolCatChips');
  if (chipsEl) {
    const prevChipsScroll = chipsEl.querySelector('.cat-chips')?.scrollLeft ?? 0;
    const chipCount = chipCats.length + (hasOrphans ? 1 : 0);
    if (chipCount > 1) {
      const hasFilter = _poolCatFilter.size > 0;
      const clearX = (name) => `<span class="cat-chip-x" onclick="pickPoolCat('${name}');event.stopPropagation()">×</span>`;
      const chevron = _poolChipsOpen ? '▴' : '▾';
      // Active chips always shown inline next to toggle button
      const activeChips = [..._poolCatFilter].map(name => {
        const c = cats.find(x => x.name === name);
        const label = c ? `${c.emoji} ${esc(name)}` : name === '__other__' ? 'אחר' : esc(name);
        return `<button class="cat-chip active" onclick="pickPoolCat('${esc(name)}')">${label}${clearX(name)}</button>`;
      }).join('');
      const allChip = `<button class="cat-chip${!hasFilter?' active':''}" onclick="pickPoolCat(null)">הכל</button>`;
      const catChips = chipCats.map(c => {
        const active = _poolCatFilter.has(c.name);
        return `<button class="cat-chip${active?' active':''}" onclick="pickPoolCat('${esc(c.name)}')">${c.emoji} ${esc(c.name)}</button>`;
      }).join('');
      const orphanChip = hasOrphans
        ? (() => { const active = _poolCatFilter.has('__other__'); return `<button class="cat-chip${active?' active':''}" onclick="pickPoolCat('__other__')">אחר</button>`; })()
        : '';
      const chipsRow = _poolChipsOpen
        ? `<div class="cat-chips">${allChip}${catChips}${orphanChip}</div>`
        : '';
      chipsEl.innerHTML = `
        <div class="cat-chips-bar">
          <button class="cat-chips-toggle${hasFilter?' has-filter':''}" onclick="togglePoolChips()">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="4" x2="14" y2="4"/><line x1="4" y1="8" x2="12" y2="8"/><line x1="6" y1="12" x2="10" y2="12"/></svg>
            סינון
            <span class="cat-chips-chevron">${chevron}</span>
          </button>${activeChips}
        </div>
        ${chipsRow}`;
      if (prevChipsScroll) {
        const newChips = chipsEl.querySelector('.cat-chips');
        if (newChips) newChips.scrollLeft = prevChipsScroll;
      }
    } else {
      chipsEl.innerHTML = '';
    }
  }

  const searching = _poolSearch.length > 0;
  let poolItems = _poolSearch.length > 0
    ? S.groceryPool.filter(p => p.name.toLowerCase().includes(_poolSearch))
    : S.groceryPool;
  if (_poolCatFilter.size > 0) {
    poolItems = poolItems.filter(p =>
      (_poolCatFilter.has('__other__') && !knownCats.has(p.category)) ||
      _poolCatFilter.has(p.category)
    );
  }

  function poolCatHtml(emoji, name, items) {
    const collapsed = !searching && _collapsedPoolCats.has(name);
    return `<div class="cat-title cat-collapsible" data-section="pool" data-cat="${esc(name)}" onclick="toggleCatCollapse(this)">
        <span class="cat-chevron">${collapsed?'▴':'▾'}</span>${emoji} ${esc(name)}<span class="cat-count">${collapsed?` (${items.length})`:''}</span>
      </div>${collapsed ? '' : items.map(poolItemHtml).join('')}`;
  }

  if (searching && !poolItems.length) {
    html = `<div class="empty">אין תוצאות עבור "${esc(_poolSearch)}"</div>`;
  } else {
    cats.forEach(cat => {
      const items = poolItems.filter(p => p.category === cat.name);
      if (!items.length) return;
      html += poolCatHtml(cat.emoji, cat.name, items);
    });
    const orphans = poolItems.filter(p => !knownCats.has(p.category));
    if (orphans.length) html += poolCatHtml('🛒', 'אחר', orphans);
  }
  el('poolList').innerHTML = html || `<div class="empty">${t('poolEmpty')}</div>`;
  _initPoolSwipes();
  if (_poolEditFor !== null) {
    const inp = el(`poolEditName_${_poolEditFor}`);
    if (inp) { inp.focus(); inp.select(); }
  }
}

function addPoolItem() {
  if (!isParent()) return;
  const name = el('poolItemInput').value.trim();
  if (!name) return;
  if (S.groceryPool.find(p => p.name.toLowerCase() === name.toLowerCase())) return { name, dup: true };
  const category = el('poolCatSelect').value;
  _poolLastCat = category;
  S.groceryPool.push({ id: Date.now(), name, category, qtyType: _poolNewQtyType });
  el('poolItemInput').value = '';
  saveGrocery();
  renderPool();
  return { name };
}

function deletePoolItem(id) {
  if (!isParent()) return;
  S.groceryPool  = S.groceryPool.filter(p => p.id !== id);
  S.shoppingList = S.shoppingList.filter(x => x.poolId !== id);
  saveGrocery();
  renderPool();
}

function addPoolItemNow(poolId) {
  if (S.inCart.some(x => x.poolId === poolId)) return; // already in cart, ignore
  if (S.shoppingList.some(x => x.poolId === poolId)) {
    // Already in list — remove it (toggle off)
    removePoolItemFromList(poolId);
    return;
  }
  const pool = S.groceryPool.find(p => p.id === poolId);
  if (!pool) return;
  const qty = pool.lastQty || 1;
  S.shoppingList.push({ id: Date.now(), poolId, name: pool.name, category: pool.category, qty, qtyType: pool.qtyType || 'count', requestedQty: qty });
  _poolQtyActiveId = poolId;
  saveGrocery();
  renderPool();
  renderShoppingList();
}

function removePoolItemFromList(poolId) {
  if (!isParent()) return;
  const idx = S.shoppingList.findIndex(x => x.poolId === poolId);
  if (idx === -1) return;
  S.shoppingList.splice(idx, 1);
  if (_poolQtyActiveId === poolId) _poolQtyActiveId = null;
  saveGrocery();
  renderPool();
  renderShoppingList();
}

function setPoolQtyActive(poolId) {
  if (_poolQtyActiveId === poolId) return;
  // Update DOM classes directly — no full re-render
  if (_poolQtyActiveId !== null) {
    const old = document.querySelector(`[data-pool-id="${_poolQtyActiveId}"]`);
    if (old) old.classList.remove('qty-active');
  }
  _poolQtyActiveId = poolId;
  const cur = document.querySelector(`[data-pool-id="${poolId}"]`);
  if (cur) cur.classList.add('qty-active');
}

// Tapping the quantity on a listed pool item: its quantity box opens, selected for typing
function _poolQtyTap(poolId) {
  setPoolQtyActive(poolId);
  const inp = document.querySelector(`[data-pool-id="${poolId}"] .pool-qty-inline .qty-input`);
  if (inp) { inp.focus(); inp.select(); }
}
let _poolQtySaveTimer = null;
function updatePoolQty(poolId, rawValue) {
  const pool = S.groceryPool.find(p => p.id === poolId);
  if (!pool) return;
  const isKg = pool.qtyType === 'kg';
  const raw = isKg ? parseFloat(parseFloat(rawValue).toFixed(1)) : parseInt(rawValue);
  const qty = isKg ? Math.max(0.1, raw || 0.1) : Math.max(1, raw || 1);
  const listItem = S.shoppingList.find(x => x.poolId === poolId);
  if (listItem) { listItem.qty = qty; listItem.requestedQty = qty; }
  pool.lastQty = qty;
  const pill = document.querySelector(`[data-pool-id="${poolId}"] .pool-list-qty`); // the quantity shown on the row
  if (pill) pill.textContent = fmtQty(qty, isKg ? 'kg' : 'count');
  // Update the qty badge in the shopping list without a full re-render
  clearTimeout(_poolQtySaveTimer);
  _poolQtySaveTimer = setTimeout(() => { saveGrocery(); renderShoppingList(); }, 600);
}

// Legacy stubs (no longer used but kept in case of any lingering references)
function confirmAddToList() {}
function cancelAddToList() {}

function startEditPoolItem(id) {
  const pool = S.groceryPool.find(p => p.id === id);
  if (!pool) return;
  // Snap slide back instantly (may be open from swipe reveal)
  const slide = document.querySelector(`[data-pool-id="${id}"] .pool-slide`);
  if (slide) { slide.style.transition = 'none'; slide.style.transform = 'translateX(0)'; }
  _poolEditFor = id;
  _poolEditQtyType = pool.qtyType || 'count';
  _poolQtyActiveId = null; // close any active qty control
  renderPool();
  setTimeout(() => _buildSoftDd('poolEditCatDd_' + id, 'poolEditCat_' + id), 0);
}

function togglePoolEditQtyType(id) {
  _poolEditQtyType = _poolEditQtyType === 'count' ? 'kg' : 'count';
  const btn = el(`poolEditUnit_${id}`);
  if (btn) {
    btn.textContent = _poolEditQtyType === 'kg' ? 'ק"ג' : 'יח\'';
    btn.classList.toggle('kg', _poolEditQtyType === 'kg');
  }
}

function confirmEditPoolItem(id) {
  const pool = S.groceryPool.find(p => p.id === id);
  if (!pool) return;
  const newName = el(`poolEditName_${id}`)?.value.trim();
  if (!newName) return;
  const newCat  = el(`poolEditCat_${id}`)?.value || '';
  const oldName = pool.name;
  // A default-pool item linked by its name keeps its product under the new name
  if (newName !== oldName && !pool.barcodeSkip) {
    if (!pool.barcode && DEFAULT_POOL_BARCODES[oldName]) pool.barcode = DEFAULT_POOL_BARCODES[oldName];
    Object.entries(GP_CHAIN_DEFAULTS).forEach(([ch, map]) => {
      if (map[oldName] && !(pool.barcodes && ch in pool.barcodes)) pool.barcodes = { ...(pool.barcodes || {}), [ch]: map[oldName] };
    });
  }
  pool.name     = newName;
  pool.category = newCat;
  pool.qtyType  = _poolEditQtyType;
  // Sync name/category into existing shoppingList and inCart entries
  S.shoppingList.forEach(x => { if (x.poolId === id) { x.name = newName; x.category = newCat; x.qtyType = _poolEditQtyType; } });
  S.inCart.forEach(x =>       { if (x.poolId === id) { x.name = newName; x.category = newCat; x.qtyType = _poolEditQtyType; } });
  _poolEditFor = null;
  saveGrocery();
  renderPool();
}

function cancelEditPoolItem() {
  _poolEditFor = null;
  renderPool();
}

function renderShoppingList() {
  const ed = isParent();
  // "Maybe you forgot?" — once the purchase log is loaded
  const sugg = el('grocerySuggestEl');
  if (sugg) {
    if (!_purchaseLog && isParent() && S.uid) _loadPurchaseLog().then(() => { if (_purchaseLog) renderShoppingList(); });
    sugg.innerHTML = _grocerySuggestHtml();
    _syncGrocerySuggest();
  }
  if (isParent() && _relinkLooseItems()) saveGrocery();
  const hasContent = S.shoppingList.length || S.inCart.length;
  // Prices (only with the groceryPrices switch and the family's choice — see SHOPPING LIST PRICES)
  const gp = _gpOn();
  if (gp) _gpRefresh();
  const gpLines = gp ? _gpLines() : null;
  if (!hasContent) {
    el('shoppingListEl').innerHTML = _groceryEmptyHtml();
    el('doneShoppingBtn').style.display = 'none';
    return;
  }
  let html = _smartFillBtnHtml() + (gp ? _gpTotalHtml(gpLines) : (_gpFeature() ? _gpInviteHtml() : ''));
  const cats = getGroceryCats();
  const knownCats = new Set(cats.map(c => c.name));

  function listItemHtml(item) {
    const isKg = item.qtyType === 'kg';
    const unitLabel = isKg ? 'ק"ג' : 'יח\'';
    const requested = item.requestedQty ?? item.qty ?? 1;
    const actual = item.qty ?? 1;
    const hasGap = actual < requested;
    const badgeStyle = hasGap
      ? 'background:#fff3e0;color:#e65100'
      : 'background:#e9f5ff;color:#2b6cb0';
    const qtyBadge = `<span class="unit-badge slist-req-badge" style="${badgeStyle}">${fmtQty(requested, item.qtyType)}</span>`;
    const line = gp ? gpLines.get(item) : null;
    return `<div class="slist-item${item.smart && _smartJustAdded.has(item.id) ? ' gfill-new' : ''}">
      <div class="slist-item-name">${item.smart ? '<span class="gfill-mark" title="נוסף ע״י מילוי חכם">✨</span>' : ''}${esc(item.name)} ${qtyBadge}${line ? _gpProductLine(line, item.poolId) + _gpDealHtml(line, item.id) : item.smart && item.smartWhy ? `<div class="gfill-why">${esc(item.smartWhy)}</div>` : ''}</div>
      ${line ? _gpPriceHtml(line, actual) : ''}
      <input class="qty-input${isKg?' kg':''}" type="number"
        min="${isKg?'0.001':'1'}" step="${isKg?'0.001':'1'}" value="${actual}"
        onfocus="this.select()"
        onchange="updateListQty(${item.id},this.value)">
      <span class="qty-unit-label">${unitLabel}</span>
      <button class="cart-btn" onclick="moveToCart(${item.id})" aria-label="${t('toCart')}">${_ico.cart}</button>
      ${ed?`<button class="slist-x" onclick="removeFromShoppingList(${item.id})" aria-label="הסרה מהרשימה" title="הסרה מהרשימה">×</button>`:''}
    </div>`;
  }

  // Items still to grab
  if (S.shoppingList.length) {
    html += `<div class="super-section-label" style="display:flex;align-items:center;justify-content:space-between">
      <span>📋 ${t('stillNeed')} (${S.shoppingList.length})</span>
      ${ed?`<button class="clear-list-btn" onclick="clearShoppingList()">× נקה</button>`:''}
    </div>`;
    function shoppingCatHtml(emoji, name, items) {
      const collapsed = _collapsedShoppingCats.has(name);
      return `<div class="cat-title cat-collapsible" data-section="shopping" data-cat="${esc(name)}" onclick="toggleCatCollapse(this)">
          <span class="cat-chevron">${collapsed?'▴':'▾'}</span>${emoji} ${esc(name)}<span class="cat-count">${collapsed?` (${items.length})`:''}</span>
        </div>${collapsed ? '' : items.map(listItemHtml).join('')}`;
    }
    cats.forEach(cat => {
      const items = S.shoppingList.filter(x => x.category === cat.name);
      if (!items.length) return;
      html += shoppingCatHtml(cat.emoji, cat.name, items);
    });
    const orphans = S.shoppingList.filter(x => !knownCats.has(x.category));
    if (orphans.length) html += shoppingCatHtml('🛒', 'אחר', orphans);
  }

  // Items already in cart
  if (S.inCart.length) {
    html += `<div class="super-section-label">✅ ${t('inCartLabel')} (${S.inCart.length})</div>`;
    html += S.inCart.map(item => {
      const requested = item.requestedQty ?? item.qty ?? 1;
      const actual = item.qty ?? 1;
      const gapHtml = actual !== requested
        ? `<span class="cart-req-qty">מ-${fmtQty(requested, item.qtyType)}</span>`
        : '';
      const line = gp ? gpLines.get(item) : null;
      return `<div class="cart-item">
        <div class="cart-item-name">${esc(item.name)} <span class="unit-badge" style="background:var(--gray-100);color:var(--gray-500)">${fmtQty(actual, item.qtyType)}</span>${gapHtml}</div>
        ${line ? _gpPriceHtml(line, actual) : ''}
        <button class="return-to-list-btn" onclick="returnToList(${item.id})">${t('returnToList')}</button>
      </div>`;
    }).join('');
  }

  el('shoppingListEl').innerHTML = html;
  el('doneShoppingBtn').style.display = (ed && hasContent && _grocerySection === 'shopping') ? '' : 'none';
}


function moveToCart(id) {
  const idx = S.shoppingList.findIndex(x => x.id === id);
  if (idx === -1) return;
  const item = S.shoppingList.splice(idx, 1)[0];
  S.inCart.push({ ...item, id: Date.now(), requestedQty: item.requestedQty ?? item.qty ?? 1 });
  saveGrocery();
  renderShoppingList();
  renderPool();
}

function updateCartQty(id, val) {
  const item = S.inCart.find(x => x.id === id);
  if (!item) return;
  item.qty = item.qtyType === 'kg'
    ? Math.max(0.1, Math.round(parseFloat(val) * 10) / 10 || 0.1)
    : Math.max(1, parseInt(val) || 1);
  saveGrocery();
  renderShoppingList();
}

function removeFromShoppingList(id) {
  if (!isParent()) return;
  S.shoppingList = S.shoppingList.filter(x => x.id !== id);
  saveGrocery();
  renderShoppingList();
}
async function clearShoppingList() {
  if (!isParent()) return;
  if (!await _confirm('לנקות את כל הרשימה?', { danger: true, okLabel: 'נקה' })) return;
  S.shoppingList = [];
  S.inCart = [];
  saveGrocery();
  renderShoppingList();
  renderPool();
}

function updateListQty(id, val) {
  const item = S.shoppingList.find(x => x.id === id);
  if (!item) return;
  const isKg = item.qtyType === 'kg';
  const parsed = isKg ? parseFloat(parseFloat(val).toFixed(1)) : parseInt(val);
  if (!isNaN(parsed) && parsed > 0) {
    item.qty = isKg ? Math.max(0.1, parsed) : Math.max(1, parsed);
    // Update badge color in-place (text stays as requestedQty, only color reflects gap)
    const inp = document.querySelector(`input[onchange="updateListQty(${id},this.value)"]`);
    const badge = inp?.closest('.slist-item')?.querySelector('.slist-req-badge');
    if (badge) {
      const requested = item.requestedQty ?? item.qty;
      const hasGap = item.qty < requested;
      badge.style.background = hasGap ? '#fff3e0' : '#e9f5ff';
      badge.style.color      = hasGap ? '#e65100' : '#2b6cb0';
    }
    saveGrocery();
  }
}

function updateCartQty(id, val) {
  const item = S.inCart.find(x => x.id === id);
  if (!item) return;
  const isKg = item.qtyType === 'kg';
  const parsed = isKg ? parseFloat(parseFloat(val).toFixed(1)) : parseInt(val);
  if (!isNaN(parsed) && parsed > 0) {
    item.qty = isKg ? Math.max(0.1, parsed) : Math.max(1, parsed);
    saveGrocery();
  }
}

function returnToList(id) {
  const idx = S.inCart.findIndex(x => x.id === id);
  if (idx === -1) return;
  const item = S.inCart.splice(idx, 1)[0];
  S.shoppingList.push({ ...item, id: Date.now() });
  saveGrocery();
  renderShoppingList();
  renderPool();
}

async function doneShopping() {
  if (!isParent()) return;
  const missed = [...S.shoppingList];
  const bought = S.inCart.length;
  const confirmMsg = t('doneShoppingConfirm', bought, missed.length);
  if (!await _confirm(confirmMsg, { okLabel: 'סיימתי' })) return;
  const msg = t('doneShoppingMsg', S.user, bought, missed.map(x => x.name));
  try {
    await fbDb.collection('families').doc(S.uid)
      .collection('notifications').add({
        type: 'shopping_done',
        message: msg,
        by: S.user,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        dismissed: false,
      });
  } catch(e) { console.error('doneShopping notif:', e); }
  // Save to history (most recent first): the trips of the admin's period (0 = no limit), up to SHOP_HISTORY_MAX
  const paidLines = _gpOn() ? _gpLines(S.inCart) : null; // deals count what was bought, not what was missed
  const entry = {
    id: Date.now(),
    ts: Date.now(),
    by: S.user,
    bought: S.inCart.map(x => {
      const b = { name: x.name, qty: x.qty || 1, qtyType: x.qtyType || 'count', ..._itemCode(x) };
      // With prices on: the price paid, and remembered on the pool item for the ▲/▼ next time
      const line = paidLines ? paidLines.get(x) : null;
      if (line?.state === 'priced') {
        b.price = line.pr.price; b.total = Math.round(line.total * 100) / 100; b.chain = _gpChain(); b.chainName = _gpCfg()?.chainName || '';
        if (line.deal?.applied && line.deal.clubOk) b.deal = line.deal.desc;
        if (line.pr.estimated) b.estimated = true; // an average of other branches, not this branch's price
        else if (line.pool) _gpSetLastPrice(line.pool, line.pr.price);
      }
      return b;
    }),
    missed: missed.map(x => ({ name: x.name, qty: x.qty || 1, qtyType: x.qtyType || 'count', ..._itemCode(x) })),
  };
  // With prices: was the estimate right? The amount actually paid (the receipt) is kept with the
  // trip — est and paid — and the statistics count it as the trip's spending
  const priced = entry.bought.filter(b => b.total != null);
  if (_gpOn() && priced.length) {
    const est = Math.round(priced.reduce((a, b) => a + b.total, 0) * 100) / 100;
    entry.est = est;
    const paid = await _askPaid(est, entry.bought.length - priced.length);
    if (paid != null) entry.paid = paid;
  }
  const ttlDays = getShoppingHistoryTtlDays();
  const ttlCutoff = ttlDays > 0 ? Date.now() - ttlDays * 24 * 60 * 60 * 1000 : 0; // 0 days = keep them all (it used to drop every earlier trip)
  S.shoppingHistory = [entry, ...S.shoppingHistory.filter(e => e.ts >= ttlCutoff)].slice(0, SHOP_HISTORY_MAX);
  _logPurchases(entry);
  if (familyData?.smartFillSkip?.length) _saveSmartSkip([]); // the smart fill may offer them again
  S.shoppingList = [];
  S.inCart = [];
  saveGrocery();
  saveShoppingHistory();
  switchGrocerySection('shopping');
}

// A list item's product barcode (its pool item's, in the family's chain) — an anchor that survives
// renaming, for finding the pool item again from the history and the statistics
function _itemCode(x) {
  const pool = S.groceryPool.find(p => p.id === x.poolId);
  const code = pool && _gpBarcode(pool);
  return code ? { code: String(code) } : {};
}
// "The estimate was ₪X — is that what you paid?" → the amount (the estimate, or the corrected
// one), or null when skipped
function _askPaid(est, unpriced) {
  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box gp-paid" onclick="event.stopPropagation()">
    <div class="cmodal-msg">🧾 כמה יצא בקופה?</div>
    <div class="gp-paid-est">סה״כ משוער: <b>${_gpMoney(est)}</b>${unpriced ? `<small>לא כולל ${unpriced === 1 ? 'פריט אחד' : unpriced + ' פריטים'} בלי מחיר</small>` : ''}</div>
    <label class="gp-paid-lbl">אם הסכום בקבלה שונה, תקנו אותו:</label>
    <div class="gp-paid-in"><span>₪</span><input id="gpPaidIn" type="number" inputmode="decimal" min="0" step="0.01" value="${est.toFixed(2)}"
      oninput="_gpPaidChanged(${est})" onkeydown="if(event.key==='Enter')_gpPaidSave()"></div>
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok" id="gpPaidOk" onclick="_gpPaidSave()">כן, מדויק</button>
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(null)">דלג</button>
    </div>
  </div>`;
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  return new Promise(res => { _cmodalResolve = v => res(typeof v === 'number' ? v : null); });
}
function _gpPaidChanged(est) {
  const v = Number(el('gpPaidIn')?.value), b = el('gpPaidOk');
  if (b) b.textContent = Number.isFinite(v) && Math.abs(v - est) >= 0.01 ? 'שמירה' : 'כן, מדויק';
}
function _gpPaidSave() {
  const v = Number(el('gpPaidIn')?.value);
  if (!(Number.isFinite(v) && v >= 0)) return;
  _cmodalClose(Math.round(v * 100) / 100);
}

// ════════════════════════════════════════
//  SHOPPING LIST PRICES
// ════════════════════════════════════════
// Prices from the family's supermarket branch (Hatzi Hinam's public price files, fetched in Tel
// Aviv by groceryPricesTlv). Shown only when BOTH are on: the groceryPrices feature switch (admin
// feature switches, off by default — turning it off restores the supermarket exactly as it was)
// and the family's own choice, familyData.groceryPrices = { on, store, storeLabel, chainName }.
// Pool items gain only new fields — barcode, productName, barcodeSkip, lastPrice — so a version
// without this code keeps working on the same data. Linking a product never changes the item's own
// name: it can be renamed as always and stays linked. Kids see the list without prices.
const GP_URL = 'https://me-west1-familyhub-7fdd5.cloudfunctions.net/groceryPricesTlv';
// The default pool's items, linked to Hatzi Hinam products (produce codes are the chain's own)
const DEFAULT_POOL_BARCODES = {
  "עגבניות": '7000', "מלפפונים": '7100', "בצל": '6660', "תפוחי אדמה": '7290018825822', "גזר": '6800',
  "פלפל אדום": '7114', "פלפל צהוב": '7248', "חסה": '7290016270013', "כרוב": '7500', "קישואים": '6950',
  "חציל": '6900', "שום": '7376', "תפוחים": '7751', "בננות": '7800', "תפוזים": '7742', "לימון": '7662',
  "אבוקדו": '8500', "ענבים": '8200', "אבטיח": '7290000007007', "מלון": '7152', "ברוקולי": '7290000000626',
  "כרובית": '7145', "חלב": '7290110328887', "ביצים": '7290001201589', "גבינה צהובה": '7290102394821',
  "גבינה לבנה 5%": '7290000474502', "קוטג'": '7290004127329', "יוגורט": '7290006498052',
  "שמנת מתוקה": '7290000058047', "שמנת חמוצה": '7290004125455', "חמאה": '7290116932033',
  "גבינת שמנת": '7290108502541', "גבינה בולגרית": '7290011064020', "גבינת פטה": '7290011499358',
  "אורז": '7290003485796', "פסטה": '7290000060880', "קמח לבן": '7290003060009', "סוכר": '7290003485222',
  "שמן זית": '7290120348301', "שמן קנולה": '7290109062716', "מלח": '7290004063016',
  "פלפל שחור גרוס": '7290013677693', "רוטב עגבניות": '7613035807778', "טונה בקופסה": '7290013847645',
  "תירס בקופסה": '7290000208312', "שעועית בקופסה": '7290119384020', "חומוס קופסה": '7290000208428',
  "טחינה גולמית": '7290017275338', "ריבה": '8690799021847', "דבש": '7290002130567', "קורנפלקס": '5900020041142',
  "גרנולה": '7290019644378', "עדשים": '7290003485390', "קינואה": '7290105541697', "קמח תופח": '7290003060047',
  "אבקת אפייה": '7290002319016', "שמרים יבשים": '7290000453910', "חרדל": '7290000111360',
  "מיונז": '7290000120836', "קטשופ": '7290000072623', "חומץ בלסמי": '7290015009027',
  "אבקת מרק עוף": '7290117905661', "קפה נמס": '7290000176413', "תה": '7290000345208', "חזה עוף": '7290004329730',
  "שניצל עוף": '7290003485284', "כנפי עוף": '7290004329747', "בשר טחון בקר": '7290003409044',
  "סטייק אנטריקוט": '7290000030357', "קבב": '7290006738615', "נקניקיות": '7290000318035',
  "המבורגר": '7290000365817', "פילה סלמון": '7290000085104', "דג אמנון": '7290016485059',
  "טונה טרייה": '7290000664255', "לחם פרוס": '7290002037163', "פיתות": '7290003222568', "חלה": '7290000000084',
  "בגט": '170', "מים מינרליים": '7290110115180', "מיץ תפוזים": '7290016682441', "קולה": '7290110115203',
  "סודה": '7290019056119', "בירה": '7290019398264', "יין אדום": '7290008802512', "ביסלי": '7290000066141',
  "במבה": '7290000066318', "עוגיות שוקולד צ'יפס": '8710502064814', "וופלים": '7290000311234',
  "גלידה": '72986370', "פיצה קפואה": '7290108503692', "ירקות קפואים": '7290000106175',
  "שקיות זבל": '4007519050720', "נייר טואלט": '7290111346088', "מגבות נייר": '7290103702687',
  "סבון כלים": '7290000692227', "אבקת כביסה": '8435495863151', "מרכך כביסה": '7290115481068',
  "אקונומיקה": '7290015899512', "שמפו": '7290011668419', "משחת שיניים": '7290014962521',
  "דאודורנט": '7290000299907'
};
let _gpPrices = {}, _gpMeta = null, _gpAsked = new Set(), _gpLoadedAt = 0, _gpLoading = null, _gpError = null;
let _gpStoresBy = {}, _gpChains = null, _gpAllChains = false, _gpSettingsChain = null, _gpStoreFilter = '', _gpSearchSeq = 0, _gpSearchTimer = null, _gpPickFor = null, _gpSheetKind = null;
const _gpCfg = () => familyData?.groceryPrices || null;
const _gpFeature = () => featureOn('groceryPrices') && isParent();
const _gpOn = () => _gpFeature() && !!_gpCfg()?.on && !!_gpCfg()?.store;
const _gpMoney = n => '₪' + (Math.round(n * 100) / 100).toFixed(2);
// The product a pool item is linked to: its own barcode, else the default pool's (not for items
// the family marked "no product")
// Several chains: a product chosen in a chain is kept per chain (pool field barcodes: { chain: code },
// productNames likewise); the first chain's links stay in barcode / productName. A real barcode
// (8+ digits) is the same product in every chain, so a link made in one chain works in the others
// until the family picks something else there; short codes are a chain's own numbering (produce)
// and are used only in that chain.
const _gpChain = () => _gpCfg()?.chain || 'hatzi-hinam';
// Short codes, and 7290000000xxx (the same number is חלה at Hatzi Hinam, a pepper at Shufersal)
const _gpLocalCode = c => String(c).length < 8 || /^7290000000\d{3}$/.test(String(c));
function _gpBarcode(p, chain = _gpChain()) {
  if (!p || p.barcodeSkip) return null;
  if (p.barcodes && chain in p.barcodes) return p.barcodes[chain] || null; // '' = unlinked here on purpose
  if (p.barcode && (!_gpLocalCode(p.barcode) || (p.barcodeChain || 'hatzi-hinam') === chain)) return p.barcode;
  const d = (GP_CHAIN_DEFAULTS[chain] || {})[p.name] || DEFAULT_POOL_BARCODES[p.name];
  if (d && (!_gpLocalCode(d) || chain === 'hatzi-hinam' || (GP_CHAIN_DEFAULTS[chain] || {})[p.name] === d)) return d;
  return null;
}
// The default pool in other chains: their own produce codes, and products where the Hatzi Hinam
// barcode isn't sold there (other brands / the chain's own brand). Checked against each chain's
// live price file; an item without an entry falls back to the Hatzi Hinam barcode when it's real.
const GP_CHAIN_DEFAULTS = {
  shufersal: {
    "עגבניות": '7290000000022', "מלפפונים": '7290000000046', "בצל": '7290000000480',
    "תפוחי אדמה": '7290000000596', "גזר": '7290000001661', "פלפל אדום": '7290000000091',
    "פלפל צהוב": '7290000000855', "חסה": '7290000000282', "כרוב": '7290000000138', "קישואים": '7290000000053',
    "חציל": '7290000000114', "שום": '7290000000411', "תפוחים": '7290000963082', "בננות": '7290000964775',
    "תפוזים": '7290000964508', "לימון": '7290000964492', "אבוקדו": '7290000964980', "ענבים": '7290000966038',
    "מלון": '7290000965079', "ברוקולי": '7290000000626', "כרובית": '7290000000176', "חלב": '7290107932080',
    "יוגורט": '7290000057149', "גבינת שמנת": '7290014890145', "אורז": '7290000211442',
    "קמח לבן": '7290003107216', "סוכר": '7296073383666', "שמן זית": '7296073703785',
    "שמן קנולה": '7290006941466', "פלפל שחור גרוס": '7290000134987', "שעועית בקופסה": '7290000208213',
    "טחינה גולמית": '7296073734345', "דבש": '7296073095910', "קורנפלקס": '7296073754459',
    "גרנולה": '7290006582669', "עדשים": '7290003643769', "קינואה": '7296073263845', "קמח תופח": '7296073021575',
    "שמרים יבשים": '7290000453231', "חומץ בלסמי": '8001010062844', "אבקת מרק עוף": '7296073749851',
    "תה": '7290000345260', "חזה עוף": '7290002684053', "שניצל עוף": '7290002684077', "כנפי עוף": '7290002684114',
    "בשר טחון בקר": '7290000552989', "סטייק אנטריקוט": '7290003451869', "קבב": '7290004846923',
    "המבורגר": '7296073747291', "פילה סלמון": '7290008255271', "דג אמנון": '7290008255523',
    "טונה טרייה": '7290014907195', "לחם פרוס": '7296073219347', "פיתות": '7296073515357', "חלה": '7290000002040',
    "בגט": '7290000097237', "מים מינרליים": '7290009952995', "מיץ תפוזים": '7290003009640',
    "קולה": '7290013585394', "בירה": '7290008464468', "יין אדום": '7290000521008', "וופלים": '7290000311500',
    "פיצה קפואה": '7296073731917', "שקיות זבל": '7296073731795', "נייר טואלט": '7290000262031',
    "מגבות נייר": '7290000188355', "אבקת כביסה": '7296073733805', "מרכך כביסה": '7290020269003',
    "אקונומיקה": '7290019841845', "שמפו": '7296073722571', "משחת שיניים": '7891024030974',
    "דאודורנט": '7791293048574'
  },
};
const _gpLastPrice = p => p?.lastPrices?.[_gpChain()] ?? (_gpChain() === 'hatzi-hinam' ? p?.lastPrice : undefined);
function _gpSetLastPrice(p, price) {
  p.lastPrices = { ...(p.lastPrices || {}), [_gpChain()]: price };
  if (_gpChain() === 'hatzi-hinam') p.lastPrice = price;
}
const _gpProductName = p => p?.productNames?.[_gpChain()] || (p?.barcode && _gpBarcode(p) === p.barcode ? p.productName : '');
function _gpPoolCodes() { return [...new Set(S.groceryPool.map(p => _gpBarcode(p)).filter(Boolean))]; }

async function _gpFetch(op, params = {}, body) {
  const qs = new URLSearchParams({ op, chain: params.chain || _gpChain(), ...params }).toString();
  const r = await fetch(GP_URL + '?' + qs, body
    ? { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) }
    : {});
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.error) throw new Error(d.error || ('HTTP ' + r.status));
  return d;
}
// Prices of every linked pool item, fetched again after 30 minutes or when a new barcode appears
function _gpRefresh(force) {
  if (!_gpOn() || _gpLoading) return _gpLoading;
  const store = _gpChain() + ':' + _gpCfg().store, codes = _gpPoolCodes();
  const fresh = _gpMeta?.store === store && Date.now() - _gpLoadedAt < 30 * 60e3 && codes.every(c => _gpAsked.has(c));
  if (fresh && !force) return null;
  _gpLoading = _gpFetch('prices', { store: _gpCfg().store }, { codes })
    .then(d => {
      if (_gpMeta?.store !== store) _gpPrices = {};
      Object.assign(_gpPrices, d.prices || {});
      _gpMeta = { store, fileTime: d.fileTime, fetchedAt: d.fetchedAt };
      _gpAsked = new Set(codes); _gpLoadedAt = Date.now(); _gpError = null;
    })
    .catch(e => { console.warn('grocery prices:', e); _gpError = String(e.message || e); _gpLoadedAt = Date.now(); _gpAsked = new Set(codes); })
    .finally(() => {
      _gpLoading = null;
      if (S.tab === 'grocery' && _grocerySection === 'shopping') renderShoppingList();
      if (S.tab === 'grocery' && _grocerySection === 'stats' && _gstatItem) renderGroceryStats(); // today's price
      _gpEstimate();
    });
  return _gpLoading;
}
// Products on the list the family's branch doesn't list: an estimated price — the average across
// the family's comparison branches (or, by default or when none of them has it, every branch in
// the city). Real barcodes only (a chain's own codes mean nothing elsewhere).
let _gpEst = {}, _gpEstAsked = new Set(), _gpEstFor = '', _gpEstLoading = false;
function _gpEstimate() {
  const cfg = _gpCfg();
  if (!_gpOn() || _gpEstLoading || !cfg) return;
  const own = cfg.compare?.mode === 'mine' ? (cfg.compare.stores || []).map(st => ({ chain: st.chain, id: st.id })) : [];
  const sig = _gpChain() + ':' + cfg.store + '|' + own.map(st => st.chain + ':' + st.id).join(',');
  if (sig !== _gpEstFor) { _gpEst = {}; _gpEstAsked = new Set(); _gpEstFor = sig; }
  const codes = [...new Set([...S.shoppingList, ...S.inCart].map(x => _gpBarcode(S.groceryPool.find(p => p.id === x.poolId))).filter(Boolean))]
    .filter(c => !_gpPrices[c] && _gpAsked.has(c) && !_gpLocalCode(c) && !_gpEstAsked.has(c));
  if (!codes.length) return;
  codes.forEach(c => _gpEstAsked.add(c));
  _gpEstLoading = true;
  _gpFetch('estimate', { store: cfg.store }, { codes, stores: own })
    .then(d => { if (_gpEstFor === sig) Object.assign(_gpEst, d.estimates || {}); })
    .catch(e => console.warn('price estimate:', e))
    .finally(() => { _gpEstLoading = false; if (S.tab === 'grocery' && _grocerySection === 'shopping') renderShoppingList(); });
}
// Typical weight of one unit (grams), for products sold by weight but listed in units. Matched
// against the item's name, then the product's — the first match wins, so "תפוח אדמה" before "תפוח".
// The family can set its own per item (pool item field unitGrams).
const GP_UNIT_GRAMS = [
  ['תפוח אדמה', 200], ['תפוחי אדמה', 200], ['בטטה', 300], ['עגבני', 150], ['מלפפון', 120], ['בצל', 150],
  ['תפוח', 180], ['בננ', 150], ['אבוקדו', 200], ['לימון', 100], ['פלפל', 200], ['חציל', 350], ['קישוא', 200],
  ['תפוז', 200], ['קלמנטינ', 80], ['אשכולית', 300], ['גזר', 100], ['סלק', 200], ['אגס', 180], ['אפרסק', 150],
  ['נקטרינ', 150], ['שזיף', 60], ['מנגו', 350], ['קיווי', 80], ['רימון', 300], ['כרובית', 800], ['ברוקולי', 400],
  ['כרוב', 1200], ['מלון', 1500], ['חזה עוף', 250], ['שוק עוף', 200], ['פרגית', 120],
];
function _gpUnitGrams(pool, pr) {
  if (pool?.unitGrams > 0) return pool.unitGrams;
  for (const txt of [pool?.name, pr?.name]) {
    const hit = txt && GP_UNIT_GRAMS.find(([w]) => String(txt).includes(w));
    if (hit) return hit[1];
  }
  return 0;
}
const _gpKg = kg => (Math.round(kg * 10) / 10 || Math.round(kg * 100) / 100).toString();
// One list (or cart) entry's price: { state: 'priced' | 'unlinked' | 'missing' | 'loading' | 'needWeight', … }
// ── Promotions ── (from the branch's Promo files, attached by the server as pr.promos)
// The family's customer clubs: familyData.groceryPrices.clubs = [chain…] — club-only deals count there
const _gpClubs = () => _gpCfg()?.clubs || [];
// What a deal makes qty units cost (functions/chain-prices-helpers.js promoCost, the same rules):
// DiscountedPrice is for MinQty units together; per kilo when sold by weight; a rate takes a share off
function _gpPromoCost(deal, price, qty) {
  const [, minQty, dprice, rate, weighted] = deal;
  const regular = price * qty;
  // Some chains (Keshet Teamim, Bina's portal) give the rate in hundredths of a percent: 2000 is 20%
  const pct = Math.min(100, rate > 100 ? rate / 100 : rate);
  if (!(dprice > 0) && pct >= 100 && !(minQty > 1)) return { total: regular, applied: false, short: 0 }; // "X free" (a gift coupon): no price change
  if (dprice > 0 && (weighted || minQty < 1)) return { total: dprice * qty, applied: dprice < price, short: 0 };
  if (dprice > 0) {
    const n = Math.max(1, Math.round(minQty));
    if (qty < n) return { total: regular, applied: false, short: Math.ceil(n - qty) };
    const groups = Math.floor(qty / n), total = groups * dprice + (qty - groups * n) * price;
    return { total, applied: total < regular - 0.001, short: 0 };
  }
  if (pct > 0) {
    const n = Math.max(1, Math.round(minQty || 1));
    if (qty < n) return { total: regular, applied: false, short: Math.ceil(n - qty) };
    // MinQty 1: that much off every unit. More ("3+1" is MinQty 4 at 100%, "the second at half price" is
    // MinQty 2 at 50%): that much off one unit in every n
    if (n === 1) return { total: regular * (1 - pct / 100), applied: true, short: 0 };
    return { total: regular - Math.floor(qty / n) * price * pct / 100, applied: true, short: 0 };
  }
  return { total: regular, applied: false, short: 0 };
}
// The best deal for this quantity in this chain: { total, deal: { desc, end, applied, short, club, clubOk } }
function _gpBestDeal(pr, qty, chain) {
  const regular = pr.price * qty;
  let best = null, pending = null, clubOnly = null;
  (pr.promos || []).forEach(p => {
    if (!p.deal || /קופון|שובר/.test(p.desc || '')) return;
    const ok = !p.club || _gpClubs().includes(chain);
    const c = _gpPromoCost(p.deal, pr.price, qty);
    if (!(c.total >= 0) || c.total > pr.price * qty + 0.001) return; // a deal we misread: never a negative or higher price
    const info = { desc: p.desc, end: p.end, club: p.club, clubOk: ok, applied: c.applied, short: c.short, total: c.total };
    if (!ok) { if (c.applied && (!clubOnly || c.total < clubOnly.total)) clubOnly = info; return; }
    if (c.applied) { if (!best || c.total < best.total) best = info; }
    else if (c.short && (!pending || c.short < pending.short)) pending = info;
    else if (!c.applied && !c.short && !pending && p.minAmt) pending = { ...info, gift: true };
  });
  if (best) return { total: best.total, regular, deal: best };
  return { total: regular, regular, deal: pending || clubOnly || null };
}
// ── Deals across products ── "2 for ₪12" counts any mix of the products in the promotion, so the units
// of every line in it are pooled. entries: [{ pr, qty, units } | null]; units: counted in whole units (not
// by weight, not an estimate). → per entry { total, regular, deal, shared: { key, units, total, regular,
// members } | null, short: { key: units missing } }
const _gpDealKey = p => [p.id || p.desc, Math.round(p.deal[1]), p.deal[2], p.deal[3], p.club ? 1 : 0].join('|');
function _gpGroupDeals(entries, chain) {
  const out = entries.map(e => e ? { ..._gpBestDeal(e.pr, e.qty, chain), shared: null, short: {} } : null);
  const groups = new Map(); // deal key → { p, members: [entry index] }
  entries.forEach((e, i) => {
    if (!e?.units || !Number.isInteger(e.qty)) return;
    (e.pr.promos || []).forEach(p => {
      if (!p.deal || /קופון|שובר/.test(p.desc || '') || (p.club && !_gpClubs().includes(chain))) return;
      const [, minQty, dprice, rate, weighted] = p.deal;
      if (Math.round(minQty) < 2 || weighted || !(dprice > 0 || rate > 0)) return;
      const key = _gpDealKey(p), g = groups.get(key) || { p, members: [] };
      if (!g.members.includes(i)) g.members.push(i);
      groups.set(key, g);
    });
  });
  // What the deal makes these lines cost together: the dearer units go into the bundles, the rest at full price
  const price = (g, members) => {
    const n = Math.round(g.p.deal[1]), lines = new Map(members.map(i => [i, { total: 0, units: 0 }]));
    const units = members.flatMap(i => Array(entries[i].qty).fill(i)).sort((a, b) => entries[b].pr.price - entries[a].pr.price);
    const bundled = units.length - units.length % n;
    for (let k = 0; k < bundled; k += n) {
      const b = units.slice(k, k + n), regular = b.reduce((a, i) => a + entries[i].pr.price, 0);
      const cost = Math.min(regular, _gpPromoCost(g.p.deal, entries[b[n - 1]].pr.price, n).total + (g.p.deal[2] > 0 ? 0 : regular - n * entries[b[n - 1]].pr.price));
      b.forEach(i => { const l = lines.get(i); l.total += entries[i].pr.price * cost / regular; if (cost < regular - 0.001) l.units++; });
    }
    units.slice(bundled).forEach(i => { lines.get(i).total += entries[i].pr.price; });
    return { lines, saves: members.reduce((a, i) => a + out[i].total - lines.get(i).total, 0) };
  };
  // The pool that saves the most over each line's own best deal, then the next one among the lines left
  const taken = new Set();
  for (;;) {
    let best = null;
    groups.forEach((g, key) => {
      let members = g.members.filter(i => !taken.has(i));
      if (members.length < 2) return;
      let res = price(g, members);
      for (let better = true; better && members.length > 2;) { // a line with a better deal of its own stays out
        better = false;
        for (const i of members) {
          const rest = members.filter(x => x !== i), r2 = price(g, rest);
          if (r2.saves > res.saves + 0.001) { members = rest; res = r2; better = true; break; }
        }
      }
      if (res.saves > 0.001 && (!best || res.saves > best.res.saves + 0.001)) best = { key, g, members, res };
    });
    if (!best) break;
    const { key, g, members, res } = best, inDeal = members.filter(i => res.lines.get(i).units);
    const shared = { key, members: inDeal, units: inDeal.reduce((a, i) => a + res.lines.get(i).units, 0),
      total: inDeal.reduce((a, i) => a + res.lines.get(i).total, 0), regular: inDeal.reduce((a, i) => a + out[i].regular, 0) };
    members.forEach(i => {
      taken.add(i);
      const l = res.lines.get(i), applied = l.units > 0;
      out[i].total = l.total;
      out[i].deal = { desc: g.p.desc, end: g.p.end, club: g.p.club, clubOk: true, applied, short: 0, total: l.total, key };
      out[i].shared = applied ? shared : null;
    });
  }
  // How many more units reach each deal, counting the other lines that are in it (or free to join it)
  groups.forEach((g, key) => {
    const n = Math.round(g.p.deal[1]);
    const free = g.members.filter(i => out[i].deal?.key === key || !out[i].deal?.applied);
    const short = (n - free.reduce((a, i) => a + entries[i].qty, 0) % n) % n;
    free.forEach(i => { if (!(out[i].deal?.key === key && out[i].deal.applied)) out[i].short[key] = short; });
  });
  out.forEach((o, i) => {
    if (!o || o.deal?.applied) return;
    const near = Object.entries(o.short).filter(([, v]) => v > 0).sort((a, b) => a[1] - b[1])[0];
    if (!near) return;
    const p = groups.get(near[0]).p;
    o.deal = { desc: p.desc, end: p.end, club: p.club, clubOk: true, applied: false, short: near[1], total: o.total, key: near[0] };
  });
  return out;
}
// Every entry's price, with deals counted across the entries → Map(entry → line). Default: list and cart
// together, the cart first — what's already taken gets the deal before what isn't
function _gpLines(items = [...S.inCart, ...S.shoppingList]) {
  const lines = items.map(_gpLine);
  const deals = _gpGroupDeals(lines.map((l, i) => l.state === 'priced' && !l.pr.estimated
    ? { pr: l.pr, qty: l.kg || Number(items[i].qty ?? 1) || 1, units: !l.pr.weighted && items[i].qtyType !== 'kg' } : null), _gpChain());
  return new Map(items.map((x, i) => {
    const d = deals[i];
    if (!d) return [x, lines[i]];
    const shared = d.shared && { ...d.shared, names: d.shared.members.map(k => items[k].name) };
    return [x, { ...lines[i], total: d.total, regular: d.regular, deal: d.deal, shared, short: d.short }];
  }));
}
// One entry on its own (its deals by its own quantity) — _gpLines for the real price
function _gpLine(item) {
  const pool = S.groceryPool.find(p => p.id === item.poolId);
  const code = _gpBarcode(pool);
  if (!code) return { state: 'unlinked', pool };
  let pr = _gpPrices[code];
  if (!pr && _gpEst[code]) { const e = _gpEst[code]; pr = { code, name: _gpProductName(pool) || e.name, price: e.avg, weighted: e.weighted, estimated: true, n: e.n, min: e.min, max: e.max, source: e.source }; }
  if (!pr) return { state: _gpLoading || !_gpAsked.has(code) || (!_gpLocalCode(code) && (_gpEstLoading || !_gpEstAsked.has(code))) ? 'loading' : 'missing', pool, code };
  const qty = Number(item.qty ?? 1) || 1;
  const last = _gpLastPrice(pool);
  const delta = last && Math.abs(pr.price - last) >= 0.05 ? pr.price - last : 0;
  // Sold by weight (price per kilo) but listed in units: units × the weight of one unit
  if (pr.weighted && item.qtyType !== 'kg') {
    const grams = _gpUnitGrams(pool, pr);
    if (!grams) return { state: 'needWeight', pool, code, pr };
    const kg = qty * grams / 1000;
    const bd = _gpBestDeal(pr, kg, _gpChain());
    return { state: 'priced', pool, code, pr, total: bd.total, regular: bd.regular, deal: bd.deal, est: true, kg, delta };
  }
  const bd = pr.estimated ? { total: pr.price * qty, regular: pr.price * qty, deal: null } : _gpBestDeal(pr, qty, _gpChain());
  return { state: 'priced', pool, code, pr, total: bd.total, regular: bd.regular, deal: bd.deal, est: !!pr.weighted || !!pr.estimated, delta };
}
// The deal under an item: applied (green), a few more to reach it, or club only
function _gpDealHtml(line, itemId) {
  const d = line?.deal;
  if (!d) return '';
  const until = d.end ? ` · עד ${new Date(d.end).getDate()}.${new Date(d.end).getMonth() + 1}` : '';
  const cls = d.applied && d.clubOk ? 'on' : !d.clubOk ? 'club' : 'pending';
  const extra = !d.clubOk ? ' · לחברי מועדון' : d.short ? ` · עוד ${d.short} למבצע` : d.gift ? '' : '';
  const tap = itemId != null ? ` onclick="_gpDealInfo(${itemId});event.stopPropagation()" role="button"` : '';
  return `<div class="gp-deal ${cls}"${tap} title="${esc(d.desc)}${until}">🏷️ ${esc(d.desc)}${extra}${d.applied && d.clubOk ? until : ''}</div>`;
}
// What a deal is, in words: "2 ב-₪12 (₪6.00 ליחידה)", "3+1 — אחת מכל 4 בחינם", "20% הנחה"…
function _gpDealWords(deal, pr) {
  const [, minQty, dprice, rate, weighted] = deal;
  const pct = Math.min(100, rate > 100 ? rate / 100 : rate);
  const n = Math.max(1, Math.round(minQty || 1));
  if (dprice > 0 && (weighted || minQty < 1)) return `${_gpMoney(dprice)} לק"ג במקום ${_gpMoney(pr.price)}`;
  if (dprice > 0 && n > 1) return `${n} ב-${_gpMoney(dprice)} · ${_gpMoney(dprice / n)} ליחידה במקום ${_gpMoney(pr.price)}`;
  if (dprice > 0) return `${_gpMoney(dprice)} במקום ${_gpMoney(pr.price)}`;
  if (pct >= 100 && n > 1) return `קונים ${n}, משלמים על ${n - 1} — אחת מכל ${n} בחינם`;
  if (pct > 0 && n > 1) return `${Math.round(pct)}% הנחה על יחידה אחת מכל ${n}`;
  if (pct > 0) return `${Math.round(pct)}% הנחה`;
  return '';
}
const _gpDate = ms => { const d = new Date(ms); return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`; };
// Tapping a deal: every deal on the product, in full — what it is, until when, and what it does for
// the quantity on the list (with a button to add the units that are missing for it)
function _gpDealInfo(itemId) {
  const item = S.shoppingList.find(i => i.id === itemId);
  const line = item && _gpLines().get(item);
  if (!line?.pr?.promos?.length) return;
  const pr = line.pr, chain = _gpChain(), member = _gpClubs().includes(chain);
  const qty = line.kg || Number(item.qty ?? 1) || 1;
  const chainName = _gpCfg().chainName || '';
  const deals = pr.promos.filter(p => p.deal && !/קופון|שובר/.test(p.desc || ''));
  if (!deals.length) return;
  const rows = deals.map(p => {
    const key = _gpDealKey(p), sh = line.shared?.key === key && line.shared.members.length > 1 ? line.shared : null;
    const c = { ..._gpPromoCost(p.deal, pr.price, qty) };
    if (!c.applied && line.short?.[key] != null) c.short = line.short[key]; // other products on the list count too
    const ok = !p.club || member;
    const status = !ok ? `🔒 לחברי מועדון ${esc(chainName)}. אם אתם חברים, סמנו את הרשת ב⚙️ ← מועדוני לקוחות`
      : sh ? `✅ חל על ${sh.units} יח' יחד: ${esc(sh.names.join(', '))} · חוסכים ${_gpMoney(sh.regular - sh.total)}`
      : c.applied ? `✅ חל על ${line.kg ? _gpKg(qty) + ' ק"ג' : qty + " יח'"} ברשימה: ${_gpMoney(c.total)} במקום ${_gpMoney(pr.price * qty)} · חוסכים ${_gpMoney(pr.price * qty - c.total)}`
      : c.short ? `חסרות עוד ${c.short} יח' כדי לקבל את המבצע`
      : 'לא משנה את המחיר לכמות ברשימה';
    const add = ok && !sh && c.short && !line.kg ? `<button class="gp-deal-add" onclick="_gpDealAdd(${itemId}, ${c.short})">➕ הוסיפו ${c.short} לרשימה</button>` : '';
    return `<div class="gp-deal-card">
      <div class="gp-deal-desc">🏷️ ${esc(p.desc)}</div>
      ${_gpDealWords(p.deal, pr) ? `<div class="gp-deal-what">${esc(_gpDealWords(p.deal, pr))}</div>` : ''}
      <div class="gp-deal-meta">${p.club ? '💳 מבצע מועדון · ' : ''}${p.end ? `בתוקף עד ${_gpDate(p.end)}` : ''}</div>
      <div class="gp-deal-status">${status}</div>${add}
    </div>`;
  }).join('');
  _alert(`<div class="gp-deal-info"><div class="gp-deal-prod">${esc(pr.name)}</div>
    <div class="gp-deal-reg">${esc(chainName)} · מחיר רגיל ${_gpMoney(pr.price)}${pr.weighted ? ' לק"ג' : ''}</div>
    ${rows}
    <div class="gp-deal-foot">לפי קובץ המבצעים שהרשת מפרסמת. בקופה ייתכנו הבדלים.</div></div>`.replace(/\n\s*/g, '')); // the modal keeps line breaks
}
function _gpDealAdd(itemId, n) {
  const item = S.shoppingList.find(i => i.id === itemId);
  _cmodalClose(true);
  if (!item) return;
  const q = (Number(item.qty ?? 1) || 1) + n;
  item.qty = q; item.requestedQty = Math.max(Number(item.requestedQty ?? 0) || 0, q);
  saveGrocery(); renderShoppingList();
}
function _gpProductLine(line, poolId) {
  const pick = `onclick="openGpPicker(${poolId});event.stopPropagation()"`;
  if (line.state === 'unlinked') return `<button class="gp-link-btn" ${pick}>בחר מוצר</button>`;
  if (line.state === 'loading') return `<div class="gp-prod gp-muted">טוען מחיר…</div>`;
  if (line.state === 'missing') return `<div class="gp-prod gp-muted" ${pick} role="button">המוצר לא נמצא בסניף · בחר אחר</div>`;
  const pr = line.pr;
  if (line.state === 'needWeight') return `<div class="gp-prod" ${pick} role="button">${esc(pr.name)} · ${_gpMoney(pr.price)} לק"ג</div>
    <button class="gp-link-btn" onclick="openGpWeight(${poolId});event.stopPropagation()">הוסף משקל ליחידה</button>`;
  const weigh = line.kg ? `<span class="gp-kg" onclick="openGpWeight(${poolId});event.stopPropagation()" role="button">≈${_gpKg(line.kg)} ק"ג</span> · ` : '';
  const per = pr.weighted ? ` · ${_gpMoney(pr.price)} לק"ג` : '';
  if (weigh) return `<div class="gp-prod">${weigh}<span ${pick} role="button">${esc(pr.name)}${per}</span></div>`;
  return `<div class="gp-prod" ${pick} role="button">${esc(pr.name)}${per}</div>`;
}
function _gpPriceHtml(line, qty) {
  if (line.state !== 'priced') return '';
  const d = line.delta;
  const badge = d ? `<span class="gp-delta ${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d).toFixed(2)}</span>` : '';
  const mult = !line.est && qty > 1 ? `<span class="gp-mult">${qty} × ${line.pr.price.toFixed(2)}</span>` : '';
  // the branch doesn't list it: the average elsewhere, marked (tap for where it comes from)
  const estChip = line.pr.estimated ? `<span class="gp-estchip" onclick="_gpEstInfo('${esc(String(line.pr.code))}');event.stopPropagation()" role="button">מחיר משוער</span>` : '';
  const was = line.deal?.applied && line.deal.clubOk && line.regular > line.total + 0.004 ? `<s class="gp-was">${_gpMoney(line.regular)}</s>` : '';
  return `<div class="gp-price"><b class="${line.est ? 'gp-est' : ''}">${line.est ? '~' : ''}${_gpMoney(line.total)}</b>${was || estChip || badge || mult}</div>`;
}
// The card above the list: the estimated total, what is already in the cart, and the branch
function _gpTotalHtml(all = _gpLines()) {
  const cfg = _gpCfg();
  const lines = [...S.shoppingList, ...S.inCart].map(x => ({ x, l: all.get(x), cart: S.inCart.includes(x) }));
  const priced = lines.filter(o => o.l.state === 'priced');
  const sum = priced.reduce((s, o) => s + o.l.total, 0);
  const cartSum = priced.filter(o => o.cart).reduce((s, o) => s + o.l.total, 0);
  const left = lines.filter(o => o.l.state !== 'priced' && o.l.state !== 'loading');
  const loading = lines.some(o => o.l.state === 'loading');
  const est = priced.some(o => o.l.est && !o.l.pr.estimated);
  const estimated = priced.filter(o => o.l.pr.estimated).length;
  const when = _gpMeta?.fileTime ? new Date(_gpMeta.fileTime) : null;
  const whenTxt = when ? `מחירים מ-${when.getUTCDate()}.${when.getUTCMonth() + 1}` : '';
  const notes = [];
  if (left.length) notes.push(left.length === 1 ? `${left[0].x.name} לא בחשבון` : `${left.length} פריטים לא בחשבון`);
  if (est) notes.push('~ לפי משקל');
  if (estimated) notes.push(estimated === 1 ? 'פריט אחד במחיר משוער' : `${estimated} פריטים במחיר משוער`);
  const saved = priced.reduce((a, o) => a + (o.l.deal?.applied && o.l.deal.clubOk ? Math.max(0, (o.l.regular || 0) - o.l.total) : 0), 0);
  if (saved >= 0.5) notes.unshift(`🏷️ חוסכים ${_gpMoney(saved)} במבצעים`);
  return `<div class="gp-total-card">
    <div class="gp-total-row">
      <div><div class="gp-total-lbl">סה"כ משוער</div>
        <div class="gp-total-big">${_gpError && !priced.length ? '—' : _gpMoney(sum).replace('.00', '')}${loading ? ' <span class="gp-muted" style="font-size:12px">…</span>' : ''}</div></div>
      <button class="gp-store-chip" onclick="openGpSettings()" title="${_gpWhereQuestion()}">📍 <b class="gp-nb">${esc(cfg.chainName || 'חצי חינם')}</b> <span class="${String(cfg.storeLabel || '').length <= 26 ? 'gp-nb' : ''}">${esc(cfg.storeLabel || '')}</span></button>
    </div>
    ${sum ? `<div class="gp-meter"><i style="width:${Math.round(cartSum / sum * 100)}%"></i></div>` : ''}
    ${priced.length ? `<div class="gp-cmp-row"><button class="gp-cmp-btn" onclick="openGpCompare()">⚖️ השוואה בין סניפים</button></div>` : ''}
    <div class="gp-total-note"><span>${cartSum ? `בעגלה ${_gpMoney(cartSum)}` : ''}${cartSum && notes.length ? ' · ' : ''}${notes.join(' · ')}</span><span>${_gpError ? 'לא הצלחנו לטעון מחירים' : whenTxt}</span></div>
  </div>`;
}
// Feature on but the family hasn't chosen: a one-time invitation
function _gpInviteHtml() {
  const cfg = _gpCfg();
  if (cfg?.on || cfg?.dismissed) return '';
  return `<div class="gp-invite">
    <div class="gp-invite-t">💰 מחירים ברשימת הקניות <span class="gp-new">חדש</span></div>
    <div class="gp-invite-s">בוחרים סניף של חצי חינם, ורואים ליד כל פריט כמה הוא עולה, וכמה תעלה כל הקנייה.</div>
    <div class="gp-invite-btns"><button class="gp-btn" onclick="openGpSettings()">בחירת סניף</button>
      <button class="gp-btn2" onclick="_gpSaveCfg({ dismissed: true })">לא עכשיו</button></div>
  </div>`;
}
async function _gpSaveCfg(patch) {
  if (!S.uid || !fbDb) return;
  const next = { ...(_gpCfg() || {}), ...patch };
  if (familyData) familyData.groceryPrices = next;
  renderShoppingList();
  if (!el('grocerySettingsPanel')?.classList.contains('hidden')) renderGsPrices();
  try { await fbDb.collection('families').doc(S.uid).update({ groceryPrices: next }); }
  catch (e) { console.error('groceryPrices save:', e); }
}

// ── Bottom sheet (product picker, settings) ──
function _gpSheet(html) {
  let ov = el('gpSheetOv');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'gpSheetOv'; ov.className = 'gp-sheet-ov';
    ov.addEventListener('click', e => { if (e.target === ov) _gpCloseSheet(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && el('gpSheetOv')?.classList.contains('open')) _gpCloseSheet(); });
    document.body.appendChild(ov);
  }
  // A close button that stays at the top while the sheet scrolls (long branch lists); the
  // buttons at the bottom stay in view too (CSS)
  ov.innerHTML = `<div class="gp-sheet" dir="rtl"><div class="gp-sheet-top"><div class="gp-grab"></div>
    <button class="gp-sheet-x" onclick="_gpCloseSheet()" aria-label="סגירה">✕</button></div>${html}</div>`;
  requestAnimationFrame(() => ov.classList.add('open'));
  return ov;
}
function _gpCloseSheet() { el('gpSheetOv')?.classList.remove('open'); _gpPickFor = null; _gpSheetKind = null; _gpCmp = null; _gpFindQ = ''; _gpFindRes = null; }

// Product picker: choose which product a list item is, once — the item keeps its own name
function openGpPicker(poolId) {
  const p = S.groceryPool.find(x => x.id === poolId);
  if (!p || !_gpOn()) return;
  _gpPickFor = poolId; _gpSheetKind = 'picker';
  const cfg = _gpCfg(), code = _gpBarcode(p);
  _gpSheet(`
    <div class="gp-sheet-h">איזה ${esc(p.name)}?</div>
    <div class="gp-sheet-sub">${esc(cfg.chainName || 'חצי חינם')} · ${esc(cfg.storeLabel || '')}</div>
    <div class="gp-search-row">
      <input class="g-input gp-search" id="gpSearch" value="${esc(p.name)}" placeholder="שם המוצר, מותג, גודל — או מספר הברקוד"
        oninput="_gpSearchSoon()" onkeydown="if(event.key==='Enter')_gpSearchNow()">
      <button class="gp-scan-btn" onclick="el('gpScanCam').click()" aria-label="צילום ברקוד" title="צילום ברקוד">📷</button>
      <button class="gp-scan-btn" onclick="el('gpScanIn').click()" aria-label="ברקוד מתמונה בגלריה" title="ברקוד מתמונה בגלריה">🖼️</button>
      <input type="file" id="gpScanCam" accept="image/*" capture="environment" style="display:none" onchange="_gpScanPhoto(this)">
      <input type="file" id="gpScanIn" accept="image/*" style="display:none" onchange="_gpScanPhoto(this)">
    </div>
    <div id="gpResults" class="gp-results"><div class="gp-muted gp-center">מחפש…</div></div>
    <div class="gp-sheet-note">השם ברשימה נשאר "${esc(p.name)}" — אפשר לשנות אותו מתי שרוצים בעריכת הפריט במאגר, והמוצר יישאר מקושר.</div>
    ${code && _gpPrices[code]?.weighted ? `<div class="gp-sheet-note">⚖️ נמכר במשקל · ${_gpUnitGrams(p, _gpPrices[code]) ? `יחידה ≈ ${_gpUnitGrams(p, _gpPrices[code])} גרם` : 'אין משקל ליחידה'} <button class="gp-link-btn" onclick="openGpWeight(${poolId})">משקל ליחידה</button></div>` : ''}
    <div class="gp-sheet-btns">
      ${code ? `<button class="gp-btn2" onclick="_gpUnlink(${poolId}, false)">הסרת הקישור</button>` : ''}
      ${!p.barcodeSkip ? `<button class="gp-btn2" onclick="_gpUnlink(${poolId}, true)">בלי מוצר</button>` : ''}
      <button class="gp-btn2" onclick="_gpCloseSheet()">ביטול</button>
    </div>`);
  _gpSearchNow();
}
// "100מיליליטר" → '-100 מ"ל', "1ליטר" → 'ליטר' (for "₪2.28 ל-100 מ"ל")
function _gpUnit(u) {
  const m = /^\s*([\d.]+)?\s*(.*)$/.exec(String(u)) || [];
  const name = ({ 'מיליליטר': 'מ"ל', 'גרם': 'גרם', 'ליטר': 'ליטר', 'קילוגרם': 'ק"ג', 'יחידות': 'יחידה', 'יחידה': 'יחידה' })[(m[2] || '').trim()] || (m[2] || '').trim();
  return !m[1] || m[1] === '1' ? name : `-${m[1]} ${name}`;
}
// A photo of a barcode → its number, into the search. The browser's own reader where there is one
// (Chrome on Android), else ZXing (loaded the first time it's needed).
async function _gpScanPhoto(input) {
  const file = input.files && input.files[0];
  input.value = '';
  if (!file) return;
  const box = el('gpAddCode') ? el('gpAddInfo') : el('gpResults');
  if (box) box.innerHTML = '<div class="gp-muted gp-center">קורא את הברקוד…</div>';
  let code = null;
  try { code = await _readBarcode(file); } catch (e) { console.warn('barcode:', e); }
  if (!code) { if (box) box.innerHTML = '<div class="gp-muted gp-center">לא הצלחנו לקרוא ברקוד בתמונה. צלמו מקרוב, עם הקווים לרוחב ובאור טוב — או הקלידו את המספר.</div>'; return; }
  const a = el('gpAddCode');
  if (a) { a.value = code; _gpAddLookup(); return; }
  const s = el('gpSearch');
  if (s) { s.value = code; _gpSearchNow(); }
}
let _zxingLoading = null;
async function _readBarcode(file) {
  const formats = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'itf'];
  if ('BarcodeDetector' in window) {
    try {
      const supported = await BarcodeDetector.getSupportedFormats?.() || formats;
      const det = new BarcodeDetector({ formats: formats.filter(f => supported.includes(f)) });
      const found = await det.detect(await createImageBitmap(file));
      if (found[0]?.rawValue) return found[0].rawValue.replace(/\D/g, '') || found[0].rawValue;
    } catch (e) { console.warn('BarcodeDetector:', e); }
  }
  if (!window.ZXing) {
    _zxingLoading ||= new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
      sc.onload = res; sc.onerror = () => { _zxingLoading = null; rej(new Error('zxing failed to load')); };
      document.head.appendChild(sc);
    });
    await _zxingLoading;
  }
  const url = URL.createObjectURL(file);
  try {
    const hints = new Map([[window.ZXing.DecodeHintType.TRY_HARDER, true]]);
    const r = await new window.ZXing.BrowserMultiFormatReader(hints).decodeFromImageUrl(url);
    return r?.getText ? r.getText() : r?.text || null;
  } finally { URL.revokeObjectURL(url); }
}
function _gpSearchSoon() { clearTimeout(_gpSearchTimer); _gpSearchTimer = setTimeout(_gpSearchNow, 350); }
async function _gpSearchNow() {
  clearTimeout(_gpSearchTimer);
  const q = el('gpSearch')?.value.trim(), box = el('gpResults'), poolId = _gpPickFor;
  if (!box || !q) { if (box) box.innerHTML = ''; return; }
  const seq = ++_gpSearchSeq;
  try {
    const d = await _gpFetch('search', { store: _gpCfg().store, q });
    if (seq !== _gpSearchSeq || _gpPickFor !== poolId) return;
    const pool = S.groceryPool.find(x => x.id === poolId), cur = _gpBarcode(pool);
    // The linked product first (the item's own name often doesn't find it), then the results
    const linked = cur && (_gpPrices[cur] || (d.results || []).find(r => String(r.code) === String(cur))
      || (_gpProductName(pool) ? { code: cur, name: _gpProductName(pool), price: null } : null));
    const res = [...(linked ? [linked] : []), ...(d.results || []).filter(r => String(r.code) !== String(cur))];
    // "Cheapest" by the price per unit, among the products measured in the most common unit
    // whose name starts with what was searched (not the wafers when looking for chocolate milk)
    const first = q.split(/\s+/)[0];
    const comparable = res.filter(r => !r.weighted && r.unitPrice && r.unit && String(r.name).trim().startsWith(first));
    const units = {}; comparable.forEach(r => { units[r.unit] = (units[r.unit] || 0) + 1; });
    const unit = Object.keys(units).sort((x, y) => units[y] - units[x])[0];
    const cheapest = comparable.filter(r => r.unit === unit).sort((a, b) => a.unitPrice - b.unitPrice)[0];
    window._gpLastResults = Object.fromEntries(res.map(r => [String(r.code), r]));
    if (d.byCode && !(d.results || []).length) { // a barcode the branch doesn't sell
      const sim = d.similar || [];
      if (!d.seenAs) { box.innerHTML = `<div class="gp-muted gp-center">הברקוד ${esc(q)} לא נמצא בסניף הזה. נסו לחפש לפי השם.</div>${_gpAddBtn(q.replace(/\D/g, ''))}`; return; }
      window._gpLastResults = Object.fromEntries(sim.map(r => [String(r.code), r]));
      box.innerHTML = `<div class="gp-barcode-miss">הברקוד הוא של <b>${esc(d.seenAs.name)}</b>${d.seenAs.chainName ? ` (נמכר ב${esc(d.seenAs.chainName)})` : ''} — אבל לא בסניף הזה.</div>
        <button class="gp-opt gp-opt-elsewhere" onclick="_gpPickElsewhere(${poolId}, '${esc(q.replace(/\D/g, ''))}', this.dataset.name)" data-name="${esc(d.seenAs.name)}">
          <span class="gp-radio"></span>
          <span class="gp-opt-main"><span class="gp-opt-n">🔗 בכל זאת המוצר הזה</span><span class="gp-opt-m">במחיר משוער — הממוצע בסניפים אחרים</span></span>
        </button>
        ${sim.length ? '<div class="gp-sheet-sec gp-other">או מוצר דומה בסניף שלכם:</div>' : ''}`
        + sim.map(r => `
        <button class="gp-opt${String(r.code) === String(cur) ? ' sel' : ''}" onclick="_gpPick(${poolId}, '${esc(String(r.code))}')">
          <span class="gp-radio"></span>
          <span class="gp-opt-main"><span class="gp-opt-n">${esc(r.name)}</span><span class="gp-opt-m">${esc(r.maker || '')}</span></span>
          <span class="gp-opt-p">${_gpMoney(r.price)}<span>${r.weighted ? 'לק"ג' : r.unitPrice && r.unit ? `${_gpMoney(r.unitPrice)} ל${esc(_gpUnit(r.unit))}` : ''}</span></span>
        </button>`).join('');
      return;
    }
    box.innerHTML = res.length ? res.map(r => `
      <button class="gp-opt${String(r.code) === String(cur) ? ' sel' : ''}" onclick="_gpPick(${poolId}, '${esc(String(r.code))}')">
        <span class="gp-radio"></span>
        <span class="gp-opt-main"><span class="gp-opt-n">${esc(r.name)}${cheapest && r === cheapest && res.length > 1 ? ' <span class="gp-tag">הכי זול</span>' : ''}</span>
          <span class="gp-opt-m">${esc(r.maker || '')}</span></span>
        <span class="gp-opt-p">${r.price != null ? _gpMoney(r.price) : ''}<span>${r.weighted ? 'לק"ג' : r.unitPrice && r.unit ? `${_gpMoney(r.unitPrice)} ל${esc(_gpUnit(r.unit))}` : ''}</span></span>
      </button>${linked && r === linked ? `<div class="gp-sheet-sec gp-other">${res.length > 1 ? 'מוצרים אחרים' : 'לא נמצאו מוצרים אחרים בשם הזה — חפשו מילה אחרת כדי להחליף'}</div>` : ''}`).join('') + _gpAddBtn()
      : `<div class="gp-muted gp-center">לא נמצאו מוצרים. נסו מילה אחרת.</div>${_gpAddBtn()}`;
  } catch (e) {
    if (seq === _gpSearchSeq) box.innerHTML = `<div class="gp-muted gp-center">החיפוש לא הצליח. נסו שוב.</div>`;
  }
}
function _gpEstInfo(code) {
  const e = _gpEst[code];
  if (!e) return;
  const where = e.source === 'chosen' ? 'הסניפים שבחרתם להשוואה' : 'הסניפים בעיר שלכם';
  _alert(`💡 מחיר משוער\n\nהסניף שלכם לא מפרסם את המוצר הזה, אז המחיר הוא הממוצע ב${e.n === 1 ? 'סניף אחד' : e.n + ' סניפים'} מ${where}: ${_gpMoney(e.avg)}${e.n > 1 ? ` (בין ${_gpMoney(e.min)} ל-${_gpMoney(e.max)})` : ''}${e.weighted ? ' לק"ג' : ''}.`);
}
// A product the branch's file doesn't list (it isn't found by name): add it by its barcode and a name.
// It's linked like any product; the price is the estimate (the average in other branches)
const _gpAddBtn = (code = '') => `<button class="gp-add-own" onclick="_gpAddOwn('${esc(code)}')">➕ לא מצאתם? הוסיפו מוצר לפי ברקוד</button>`;
let _gpAddTimer = null, _gpAddSeq = 0, _gpAddFound = null;
function _gpAddOwn(code = '') {
  const box = el('gpResults'), p = S.groceryPool.find(x => x.id === _gpPickFor);
  if (!box || !p) return;
  _gpAddFound = null;
  box.innerHTML = `<div class="gp-add-form">
    <div class="gp-sheet-sec">הוספת מוצר לפי ברקוד</div>
    <div class="gp-add-lbl">ברקוד (המספר מתחת לקווים)</div>
    <div class="gp-search-row">
      <input class="g-input" id="gpAddCode" inputmode="numeric" dir="ltr" placeholder="7290000000000" value="${esc(code)}" oninput="_gpAddLookupSoon()">
      <button class="gp-scan-btn" onclick="el('gpScanCam').click()" aria-label="צילום ברקוד" title="צילום ברקוד">📷</button>
    </div>
    <div class="gp-add-lbl">שם המוצר</div>
    <input class="g-input" id="gpAddName" placeholder="למשל: גבינה צהובה עמק 200 גרם" value="" oninput="this.dataset.typed='1'">
    <div id="gpAddInfo" class="gp-add-info"></div>
    <div class="gp-sheet-btns">
      <button class="gp-btn" onclick="_gpAddSave()">שמירה</button>
      <button class="gp-btn2" onclick="_gpSearchNow()">חזרה לחיפוש</button>
    </div>
  </div>`;
  (code ? el('gpAddName') : el('gpAddCode'))?.focus();
  if (code) _gpAddLookup();
}
function _gpAddLookupSoon() { clearTimeout(_gpAddTimer); _gpAddTimer = setTimeout(_gpAddLookup, 400); }
// What the barcode is: sold at the branch after all, known in other chains (its name), or unknown
async function _gpAddLookup() {
  clearTimeout(_gpAddTimer);
  const code = (el('gpAddCode')?.value || '').replace(/\D/g, ''), info = el('gpAddInfo');
  _gpAddFound = null;
  if (!info) return;
  if (code.length < 8) { info.innerHTML = ''; return; }
  const seq = ++_gpAddSeq;
  info.innerHTML = '<span class="gp-muted">בודק את הברקוד…</span>';
  try {
    const d = await _gpFetch('search', { store: _gpCfg().store, q: code });
    if (seq !== _gpAddSeq || !el('gpAddInfo')) return;
    const here = d.byCode && (d.results || [])[0];
    const name = here?.name || d.seenAs?.name;
    const nameIn = el('gpAddName');
    if (name && nameIn && !nameIn.dataset.typed) nameIn.value = name;
    _gpAddFound = { code, here: here || null, seenAs: d.seenAs || null };
    info.innerHTML = here ? `✅ הסניף שלכם מוכר את המוצר: <b>${esc(here.name)}</b> · ${_gpMoney(here.price)}`
      : d.seenAs ? `💡 נמכר ב${esc(d.seenAs.chainName || 'רשתות אחרות')} — יקבל <b>מחיר משוער</b> (הממוצע בסניפים אחרים)`
      : 'לא מצאנו את הברקוד באף רשת. אפשר לשמור בכל זאת — בלי מחיר.';
  } catch (e) { if (seq === _gpAddSeq && el('gpAddInfo')) el('gpAddInfo').innerHTML = '<span class="gp-muted">לא הצלחנו לבדוק את הברקוד — אפשר לשמור בכל זאת.</span>'; }
}
function _gpAddSave() {
  const poolId = _gpPickFor, code = (el('gpAddCode')?.value || '').replace(/\D/g, ''), name = (el('gpAddName')?.value || '').trim();
  const info = el('gpAddInfo');
  if (!/^\d{6,14}$/.test(code)) { if (info) info.innerHTML = '<span class="gp-warn">הקלידו את מספר הברקוד (6–14 ספרות) או צלמו אותו.</span>'; return; }
  if (!name) { if (info) info.innerHTML = '<span class="gp-warn">כתבו את שם המוצר.</span>'; el('gpAddName')?.focus(); return; }
  const f = _gpAddFound?.code === code ? _gpAddFound : null;
  if (f?.here) { window._gpLastResults = { [code]: f.here }; return _gpPick(poolId, code); }
  _gpPickElsewhere(poolId, code, name);
}
// From the barcode search: link a product the branch doesn't sell — priced by the estimate
function _gpPickElsewhere(poolId, code, name) {
  const p = S.groceryPool.find(x => x.id === poolId);
  if (!p) return;
  const chain = _gpChain();
  p.barcodes = { ...(p.barcodes || {}), [chain]: String(code) };
  p.productNames = { ...(p.productNames || {}), [chain]: name };
  if (chain === 'hatzi-hinam') { p.barcode = String(code); p.productName = name; }
  delete p.barcodeSkip;
  _gpAsked.add(String(code)); _gpEstAsked.delete(String(code));
  saveGrocery(); _gpCloseSheet(); renderShoppingList(); renderPool();
  _gpEstimate();
}
function _gpPick(poolId, code) {
  const p = S.groceryPool.find(x => x.id === poolId), r = window._gpLastResults?.[code];
  if (!p || !r) return;
  const chain = _gpChain();
  p.barcodes = { ...(p.barcodes || {}), [chain]: String(code) };
  p.productNames = { ...(p.productNames || {}), [chain]: r.name };
  if (chain === 'hatzi-hinam') { p.barcode = String(code); p.productName = r.name; }
  delete p.barcodeSkip;
  _gpPrices[String(code)] = r; _gpAsked.add(String(code));
  saveGrocery(); _gpCloseSheet(); renderShoppingList(); renderPool();
}
function _gpUnlink(poolId, skip) {
  const p = S.groceryPool.find(x => x.id === poolId);
  if (!p) return;
  const chain = _gpChain();
  // Unlinked in this chain on purpose ('' — no fallback to the default pool's product)
  p.barcodes = { ...(p.barcodes || {}), [chain]: '' };
  if (p.productNames) { delete p.productNames[chain]; if (!Object.keys(p.productNames).length) delete p.productNames; }
  if (chain === 'hatzi-hinam' || (p.barcode && !_gpLocalCode(p.barcode))) { delete p.barcode; delete p.productName; }
  if (skip) p.barcodeSkip = true; else delete p.barcodeSkip;
  saveGrocery(); renderShoppingList(); renderPool();
  if (skip) _gpCloseSheet();
  else openGpPicker(poolId); // stay in the picker to choose another product
}
// ── Compare branches: the list's cost in every chain's branches in the family branch's city ──
// Each branch's products come from the server (op=basket): by barcode there (the family's choice
// for that chain, or a real barcode), else by name. An item a branch doesn't have is counted at the
// family branch's price, so totals stay comparable; the row says how many it found.
let _gpCmp = null;
function _gpQty(pr, item, pool) { // in the product's own unit (kilos when sold by weight), or null
  let qty = Number(item.qty ?? 1) || 1;
  if (pr.weighted && item.qtyType !== 'kg') {
    const g = _gpUnitGrams(pool, pr);
    if (!g) return null;
    qty = qty * g / 1000;
  }
  return qty;
}
async function openGpCompare() {
  const cfg = _gpCfg();
  if (!_gpOn()) return;
  const all = _gpLines();
  const items = [...S.shoppingList, ...S.inCart].map(x => ({ x, pool: S.groceryPool.find(p => p.id === x.poolId), line: all.get(x) }));
  const mine = cfg.chain + ':' + cfg.store;
  const key = Date.now();
  _gpCmp = { key, city: '', stores: null, res: {}, open: null, items, mine, error: null };
  _gpSheetKind = 'compare'; _gpPickFor = null;
  _gpSheet(`
    <div class="gp-sheet-h">השוואה בין סניפים</div>
    <div class="gp-sheet-sub" id="gpCmpSub">${items.length} פריטים ברשימה · מחפש סניפים בעיר…</div>
    <div id="gpCmpList" class="gp-cmp-list"><div class="gp-muted gp-center">טוען…</div></div>
    <div class="gp-sheet-note">מחירים לפי הקובץ היומי של כל סניף. הסכום כולל רק מוצרים שיש להם מחיר בסניף שלכם, ומוצר שלא נמצא בסניף אחר מחושב שם לפי המחיר אצלכם — כך ההפרשים של הפריטים מצטברים להפרש הכולל. ומוצר שלא נמצא לפי ברקוד אלא לפי שם מסומן „מוצר דומה” — ייתכן שזה לא בדיוק אותו מוצר. ליד כל פריט — כמה הוא זול או יקר יותר מהסניף שלכם.</div>
    <div class="gp-sheet-btns"><button class="gp-btn2" onclick="openGpCompareSettings()">⚙️ הסניפים להשוואה</button><button class="gp-btn" onclick="_gpCloseSheet()">סגירה</button></div>`);
  try {
    const own = cfg.compare?.mode === 'mine' && cfg.compare.stores?.length ? cfg.compare.stores : null;
    const d = own ? { city: '', stores: own.map(st => ({ ...st })) } : await _gpFetch('city', { store: cfg.store });
    if (_gpCmp?.key !== key) return;
    _gpCmp.city = d.city;
    const stores = d.stores || [];
    if (!stores.some(st => st.chain + ':' + st.id === mine)) stores.push({ chain: cfg.chain, chainName: cfg.chainName, id: cfg.store, label: cfg.storeLabel });
    _gpCmp.stores = stores;
    el('gpCmpSub') && (el('gpCmpSub').textContent = `${items.length} פריטים ברשימה · ${own ? `הסניף שלכם ועוד ${own.length === 1 ? 'סניף אחד שבחרתם' : own.length + ' שבחרתם'}` : `${stores.length} סניפים ב${d.city}`}`);
  } catch (e) {
    if (_gpCmp?.key !== key) return;
    _gpCmp.error = 'לא הצלחנו למצוא את הסניפים בעיר. נסו שוב.'; _gpRenderCmp(); return;
  }
  // the family's branch from what's already loaded; the rest from the server, four at a time
  _gpCmp.res[mine] = _gpCmpResult(items.map(o => o.line.state === 'priced' ? { ...o.line.pr, how: 'code' } : null), cfg.chain);
  _gpRenderCmp();
  const queue = _gpCmp.stores.filter(st => st.chain + ':' + st.id !== mine);
  const worker = async () => {
    while (queue.length && _gpCmp?.key === key) {
      const st = queue.shift(), k = st.chain + ':' + st.id;
      try {
        const body = { items: items.map(o => ({ code: _gpBarcode(o.pool, st.chain), product: o.line.pr?.name || '', name: o.x.name,
          weighted: o.line.pr ? !!o.line.pr.weighted : null, price: o.line.pr?.price || null,
          home: _gpBarcode(o.pool) || null, chosen: !!o.pool?.barcodes?.[st.chain] })) };
        const d = await _gpFetch('basket', { chain: st.chain, store: st.id }, body);
        if (_gpCmp?.key !== key) return;
        _gpCmp.res[k] = _gpCmpResult(d.matches || [], st.chain);
      } catch (e) {
        if (_gpCmp?.key !== key) return;
        _gpCmp.res[k] = { error: true };
      }
      _gpRenderCmp();
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}
// A branch's matches → its total (missing items at the family branch's price) and per item lines
function _gpCmpResult(matches, chain) {
  let total = 0, found = 0, counted = 0;
  // With that chain's deals, across the products that count in the totals; the others each on its own
  const entry = (o, m) => { const qty = m ? _gpQty(m, o.x, o.pool) : null; return qty == null ? null : { pr: m, qty, units: !m.weighted && o.x.qtyType !== 'kg' && !m.estimated && o.line.state === 'priced' }; };
  const costs = _gpGroupDeals(_gpCmp.items.map((o, i) => entry(o, matches[i])), chain);
  const lines = _gpCmp.items.map((o, i) => {
    const m = matches[i];
    const mineCost = o.line.state === 'priced' ? o.line.total : null;
    const cost = costs[i] ? costs[i].total : null;
    // Only what the family's branch prices too counts in the totals — otherwise a branch that
    // found more would look pricier just for that (and the items' differences wouldn't add up)
    if (cost != null && mineCost == null) { found++; return { m, cost, how: m.how, excluded: true }; }
    if (cost != null) { total += cost; found++; counted++; return { m, cost, how: m.how }; }
    if (mineCost != null) { total += mineCost; counted++; }
    return { m: null, cost: mineCost, fallback: mineCost != null };
  });
  return { total, found, counted, lines };
}
function _gpRenderCmp() {
  const box = el('gpCmpList');
  if (!box || !_gpCmp) return;
  if (_gpCmp.error) { box.innerHTML = `<div class="gp-muted gp-center">${esc(_gpCmp.error)}</div>`; return; }
  if (!_gpCmp.stores) return;
  const mine = _gpCmp.res[_gpCmp.mine], n = _gpCmp.items.length;
  const rows = _gpCmp.stores.map(st => ({ st, k: st.chain + ':' + st.id, r: _gpCmp.res[st.chain + ':' + st.id] }));
  const done = rows.filter(o => o.r && !o.r.error).sort((a, b) => a.r.total - b.r.total);
  const cheapest = done[0]?.k;
  const order = [...done, ...rows.filter(o => !o.r), ...rows.filter(o => o.r?.error)];
  box.innerHTML = order.map(({ st, k, r }) => {
    const isMine = k === _gpCmp.mine, open = _gpCmp.open === k;
    const diff = r && !r.error && mine && !isMine ? r.total - mine.total : 0;
    const right = !r ? '<span class="gp-muted">…</span>' : r.error ? '<span class="gp-muted">לא זמין</span>'
      : `<b>${_gpMoney(r.total)}</b>${Math.abs(diff) >= 0.5 ? `<span class="gp-delta ${diff > 0 ? 'up' : 'down'}" dir="ltr">${diff > 0 ? '+' : '−'}${_gpMoney(Math.abs(diff))}</span>` : ''}`;
    const order_ = _gpCmp.items.map((o, i) => i).sort((a, b) => !!r?.lines?.[a]?.excluded - !!r?.lines?.[b]?.excluded);
    const detail = open && r && !r.error ? `<div class="gp-cmp-detail">${order_.map(i => { const o = _gpCmp.items[i], l = r.lines[i];
        const ml = mine && !isMine ? mine.lines[i] : null, d = l.m && ml?.m && l.cost != null && ml.cost != null ? l.cost - ml.cost : 0;
        return `<div class="gp-cmp-item"><span>${esc(o.x.name)}${l.m ? `<small>${esc(l.m.name)}${l.how === 'name' ? ' · <em title="לא אותו ברקוד — זה מוצר דומה">מוצר דומה</em>' : ''}</small>` : `<small class="gp-muted">${l.fallback ? 'לא נמצא — לפי המחיר אצלכם' : 'לא נמצא'}</small>`}${l.excluded ? '<small class="gp-cmp-excl">אין מחיר בסניף שלכם — לא נכלל בסכום</small>' : ''}</span>
          <span class="gp-cmp-price"><b class="${l.m && !l.excluded ? '' : 'gp-muted'}">${l.cost != null ? _gpMoney(l.cost) : '—'}</b>${Math.abs(d) >= 0.05 ? `<span class="gp-delta ${d > 0 ? 'up' : 'down'}" dir="ltr">${d > 0 ? '+' : '−'}${_gpMoney(Math.abs(d))}</span>` : ''}</span></div>`; }).join('')}
        ${!isMine ? `<button class="gp-btn gp-cmp-switch" onclick="_gpCmpSwitch('${esc(st.chain)}','${esc(st.id)}')">לעבור לסניף הזה</button>` : ''}</div>` : '';
    return `<div class="gp-cmp-row-wrap${isMine ? ' mine' : ''}${open ? ' open' : ''}">
      <button class="gp-cmp-store" onclick="_gpCmpToggle('${esc(k)}')" ${!r || r.error ? 'disabled' : ''}>
        <span class="gp-cmp-name"><b>${esc(st.chainName || '')}</b> ${esc(_gpCmpLabel(st.label))}
          <small>${isMine ? '<span class="gp-tag gp-tag-mine">הסניף שלכם</span> ' : ''}${k === cheapest && done.length > 1 ? '<span class="gp-tag">הכי זול</span> ' : ''}${r && !r.error ? `נמצאו ${r.found} מתוך ${n}` : ''}</small></span>
        <span class="gp-cmp-total">${right}</span>
      </button>${detail}</div>`;
  }).join('');
}
// Within one city, the city in front of each branch name says nothing ("פתח תקווה · דיל יכין סנטר")
const _gpCmpLabel = label => { const c = _gpCmp?.city || ''; const l = String(label || '');
  return c && l.startsWith(c + ' · ') ? l.slice(c.length + 3) : l === c ? 'סניף ' + c : l; };
function _gpCmpToggle(k) { if (!_gpCmp) return; _gpCmp.open = _gpCmp.open === k ? null : k; _gpRenderCmp(); }
function _gpCmpSwitch(chain, id) {
  const st = _gpCmp?.stores?.find(s => s.chain === chain && s.id === id);
  if (!st) return;
  _gpPrices = {}; _gpAsked = new Set(); _gpMeta = null;
  _gpSaveCfg({ on: true, chain, store: id, storeLabel: st.label, chainName: st.chainName });
  _gpRefresh(true);
  _gpCloseSheet();
}

// Weight of one unit, for an item sold by weight that the family lists in units
function openGpWeight(poolId) {
  const p = S.groceryPool.find(x => x.id === poolId);
  if (!p) return;
  const code = _gpBarcode(p), pr = code && _gpPrices[code];
  const typical = _gpUnitGrams({ name: p.name }, pr);
  _gpSheetKind = 'weight'; _gpPickFor = null;
  _gpSheet(`
    <div class="gp-sheet-h">כמה שוקלת יחידה של ${esc(p.name)}?</div>
    <div class="gp-sheet-sub">${pr ? `${esc(pr.name)} · ${_gpMoney(pr.price)} לק"ג` : 'נמכר במשקל'}</div>
    <div class="gp-weight-row">
      <input class="g-input" id="gpWeightIn" type="number" inputmode="numeric" min="1" max="20000" step="10"
        value="${p.unitGrams || typical || ''}" placeholder="למשל 150" onkeydown="if(event.key==='Enter')_gpSaveWeight(${poolId})">
      <span>גרם</span>
    </div>
    <div class="gp-sheet-note">כשהפריט ברשימה ביחידות (למשל 4 ${esc(p.name)}), המחיר מחושב לפי המשקל הזה.${typical ? ` משקל רגיל: ${typical} גרם.` : ''} פריטים ברשימה בק"ג מחושבים כרגיל.</div>
    <div class="gp-sheet-btns">
      <button class="gp-btn" onclick="_gpSaveWeight(${poolId})">שמירה</button>
      ${p.unitGrams ? `<button class="gp-btn2" onclick="_gpSaveWeight(${poolId}, true)">חזרה למשקל הרגיל</button>` : ''}
      <button class="gp-btn2" onclick="_gpCloseSheet()">ביטול</button>
    </div>`);
  setTimeout(() => el('gpWeightIn')?.focus(), 250);
}
function _gpSaveWeight(poolId, reset) {
  const p = S.groceryPool.find(x => x.id === poolId);
  if (!p) return;
  if (reset) delete p.unitGrams;
  else {
    const g = Math.round(Number(el('gpWeightIn')?.value));
    if (!(g > 0 && g <= 20000)) return;
    p.unitGrams = g;
  }
  saveGrocery(); _gpCloseSheet(); renderShoppingList(); renderPool();
}
// Under the pool item's edit row: which product it is, and a way to change it
function _gpPoolLinkHtml(p) {
  if (!_gpOn()) return '';
  const code = _gpBarcode(p), pr = code && _gpPrices[code];
  const what = code ? esc(pr?.name || _gpProductName(p) || 'מוצר מקושר') : (p.barcodeSkip ? 'בלי מוצר' : 'לא מקושר למוצר');
  const grams = pr?.weighted ? _gpUnitGrams(p, pr) : 0;
  return `<div class="gp-pool-link">🏷️ ${what}${pr ? ` · ${_gpMoney(pr.price)}${pr.weighted ? ' לק"ג' : ''}` : ''} <button class="gp-link-btn" onclick="openGpPicker(${p.id})">${code ? 'שינוי מוצר' : 'בחר מוצר'}</button>
    ${pr?.weighted ? `<button class="gp-link-btn" onclick="openGpWeight(${p.id})">⚖️ ${grams ? `יחידה ≈ ${grams} גרם` : 'משקל ליחידה'}</button>` : ''}</div>`;
}

// Which branches the comparison uses: every branch in the family branch's city (the default), or the
// family's own regular branches — familyData.groceryPrices.compare = { mode: 'city' | 'mine', stores }
let _gpCmpSetChain = null, _gpCmpSetFilter = '';
async function openGpCompareSettings(chain) {
  const cfg = _gpCfg() || {};
  const cmp = cfg.compare || { mode: 'city', stores: [] };
  const ch = _gpCmpSetChain = chain || _gpCmpSetChain || cfg.chain || 'hatzi-hinam';
  const chosen = new Set((cmp.stores || []).map(st => st.chain + ':' + st.id));
  const render = () => {
    const chains = _gpChains || GP_CHAINS_FALLBACK; // read when drawn: the list may arrive after opening
    const data = _gpStoresBy[ch], f = _gpCmpSetFilter.trim();
    const all = data?.stores, list = all && f ? all.filter(st => (st.label + ' ' + (st.city || '')).includes(f)) : all;
    _gpSheet(`
      <div class="gp-sheet-h">⚖️ הסניפים להשוואה</div>
      <div class="gp-sheet-sub">באילו סניפים להשוות את מחיר הרשימה. הסניף שלכם (${esc(cfg.chainName || '')} · ${esc(cfg.storeLabel || '')}) תמיד בהשוואה.</div>
      <label class="gp-radio-row"><input type="radio" name="gpCmpMode" ${cmp.mode !== 'mine' ? 'checked' : ''} onchange="_gpSetCompareMode('city')">
        <span>כל הסניפים בעיר שלכם<small>ברירת המחדל</small></span></label>
      <label class="gp-radio-row"><input type="radio" name="gpCmpMode" ${cmp.mode === 'mine' ? 'checked' : ''} onchange="_gpSetCompareMode('mine')">
        <span>רק הסניפים שבחרתי<small>${(cmp.stores || []).length ? `${cmp.stores.length} נבחרו` : 'בחרו למטה'}</small></span></label>
      ${(cmp.stores || []).length ? `<div class="gp-cmp-chosen">${cmp.stores.map(st => `<span class="gp-cmp-chip"><b>${esc(st.chainName || '')}</b> ${esc(st.label || '')}
        <button onclick="_gpToggleCompareStore('${esc(st.chain)}','${esc(st.id)}')" aria-label="הסרה">✕</button></span>`).join('')}</div>` : ''}
      <div class="gp-sheet-sec">הוספת סניף</div>
      ${_gpFindHtml('cmpset')}
      <div class="gp-chains">${chains.filter((c, i) => _gpAllChains || i < 8 || c.id === ch).map(c => `<button class="gp-chain${c.id === ch ? ' sel' : ''}" onclick="_gpCmpSetFilter='';openGpCompareSettings('${esc(c.id)}')">${esc(c.name)}</button>`).join('')}
        ${!_gpAllChains && chains.length > 8 ? `<button class="gp-chain gp-chain-more" onclick="_gpAllChains=true;openGpCompareSettings()">עוד ${chains.length - 8} רשתות</button>` : ''}</div>
      ${all && all.length > 15 ? `<input class="g-input gp-search" id="gpCmpStoreSearch" value="${esc(_gpCmpSetFilter)}" placeholder="חיפוש לפי עיר או שם הסניף" oninput="_gpCmpSetFilter=this.value;_gpRenderCmpStores()">` : ''}
      <div class="gp-store-list" id="gpCmpStoreList">${all ? _gpCmpStoresHtml(list, chosen, ch) : `<div class="gp-muted gp-center">${data === false ? 'לא הצלחנו לטעון את הסניפים. נסו שוב.' : 'טוען סניפים…'}</div>`}</div>
      <div class="gp-sheet-btns"><button class="gp-btn" onclick="_gpCloseSheet()">סגירה</button></div>`);
  };
  window._gpRenderCmpStores = () => {
    const all = _gpStoresBy[ch]?.stores, f = _gpCmpSetFilter.trim(), box = el('gpCmpStoreList');
    if (all && box) box.innerHTML = _gpCmpStoresHtml(f ? all.filter(st => (st.label + ' ' + (st.city || '')).includes(f)) : all, chosen, ch);
  };
  render();
  _gpSheetKind = 'cmpset'; _gpPickFor = null;
  const jobs = [];
  if (!_gpChains) jobs.push(_gpFetch('chains').then(d => { _gpChains = d.chains; }).catch(() => {}));
  if (!_gpStoresBy[ch]) jobs.push(_gpFetch('stores', { chain: ch }).then(d => { _gpStoresBy[ch] = d; }).catch(() => { _gpStoresBy[ch] = false; }));
  if (jobs.length) {
    await Promise.all(jobs);
    if (_gpSheetKind === 'cmpset' && _gpCmpSetChain === ch) render();
    if (_gpStoresBy[ch] === false) delete _gpStoresBy[ch];
  }
}
function _gpCmpStoresHtml(stores, chosen, ch) {
  if (!stores.length) return `<div class="gp-muted gp-center">אין סניף כזה</div>`;
  const cfg = _gpCfg() || {};
  const list = [...stores.filter(st => chosen.has(ch + ':' + st.id)), ...stores.filter(st => !chosen.has(ch + ':' + st.id))].slice(0, 120);
  return list.map(st => { const k = ch + ':' + st.id, on = chosen.has(k), home = ch === cfg.chain && st.id === cfg.store;
    return `<button class="gp-store${on ? ' sel' : ''}" ${home ? 'disabled' : ''} onclick="_gpToggleCompareStore('${esc(ch)}','${esc(st.id)}')">
      <span>${esc(st.label)}${home ? ' <small class="gp-muted">· הסניף שלכם</small>' : ''}</span><span class="gp-check">${on || home ? '✓' : '+'}</span></button>`; }).join('')
    + (stores.length > list.length ? `<div class="gp-muted gp-center">ועוד ${stores.length - list.length} — חפשו לפי עיר</div>` : '');
}
function _gpSetCompareMode(mode) {
  const cmp = { mode: 'city', stores: [], ...(_gpCfg()?.compare || {}) };
  _gpSaveCfg({ compare: { ...cmp, mode } });
  openGpCompareSettings();
}
function _gpToggleCompareStore(chain, id) {
  const cmp = { mode: 'city', stores: [], ...(_gpCfg()?.compare || {}) };
  const k = chain + ':' + id, has = cmp.stores.some(st => st.chain + ':' + st.id === k);
  let stores;
  if (has) stores = cmp.stores.filter(st => st.chain + ':' + st.id !== k);
  else {
    const st = _gpStoresBy[chain]?.stores?.find(s => s.id === id);
    if (!st) return;
    stores = [...cmp.stores, { chain, chainName: _gpStoresBy[chain].chainName || '', id, label: st.label }];
  }
  // choosing a branch means comparing the chosen ones; removing the last goes back to the city
  _gpSaveCfg({ compare: { mode: stores.length ? (has ? cmp.mode : 'mine') : 'city', stores } });
  openGpCompareSettings();
}

// The chains whose customer club the family is in: their club-only deals count in the prices
async function openGpClubs() {
  const render = () => {
    const clubs = new Set(_gpClubs()), chains = _gpChains || GP_CHAINS_FALLBACK;
    _gpSheet(`
      <div class="gp-sheet-h">מועדוני לקוחות</div>
      <div class="gp-sheet-sub">באילו רשתות אתם חברי מועדון? מבצעים לחברי מועדון ייכנסו למחיר רק ברשתות שתסמנו.</div>
      <div class="gp-chains gp-clubs">${chains.map(c => `<button class="gp-chain${clubs.has(c.id) ? ' sel' : ''}" onclick="_gpToggleClub('${esc(c.id)}')">${clubs.has(c.id) ? '✓ ' : ''}${esc(c.name)}</button>`).join('')}</div>
      <div class="gp-sheet-btns"><button class="gp-btn" onclick="_gpCloseSheet()">סגירה</button></div>`);
  };
  render();
  _gpSheetKind = 'clubs';
  if (!_gpChains) { try { _gpChains = (await _gpFetch('chains')).chains; } catch (e) {} if (_gpSheetKind === 'clubs') render(); }
}
function _gpToggleClub(id) {
  const clubs = new Set(_gpClubs());
  clubs.has(id) ? clubs.delete(id) : clubs.add(id);
  _gpSaveCfg({ clubs: [...clubs] });
  openGpClubs();
}

// Settings: prices on/off, the chain and the branch
const GP_CHAINS_FALLBACK = [{ id: 'hatzi-hinam', name: 'חצי חינם' }];
// Find a branch by name, street or city in every chain at once — some shops publish their prices in
// another chain's files (מחסני מזון and מחסני להב are in פרש מרקט's), so their name isn't a chain here
let _gpFindQ = '', _gpFindRes = null, _gpFindSeq = 0, _gpFindTimer = null;
function _gpFindHtml(kind) {
  return `<input class="g-input gp-search gp-find" id="gpFindInput" value="${esc(_gpFindQ)}" placeholder="🔍 חיפוש סניף בכל הרשתות — שם, רחוב או עיר"
      oninput="_gpFindInput(this.value,'${kind}')">
    <div class="gp-store-list gp-find-res" id="gpFindRes">${_gpFindResHtml(kind)}</div>`;
}
function _gpFindResHtml(kind) {
  const q = _gpFindQ.trim();
  if (q.length < 2) return '';
  if (!_gpFindRes || _gpFindRes.q !== q) return `<div class="gp-muted gp-center">מחפש בכל הרשתות…</div>`;
  if (_gpFindRes.error) return `<div class="gp-muted gp-center">החיפוש נכשל. נסו שוב.</div>`;
  if (!_gpFindRes.stores.length) return `<div class="gp-muted gp-center">לא נמצא סניף כזה</div>`;
  const cfg = _gpCfg() || {};
  const chosen = new Set(((cfg.compare || {}).stores || []).map(st => st.chain + ':' + st.id));
  return _gpFindRes.stores.map(st => {
    const k = st.chain + ':' + st.id, home = st.chain === (cfg.chain || 'hatzi-hinam') && st.id === cfg.store, on = kind === 'cmpset' && chosen.has(k);
    const mark = home ? '✓' : kind === 'cmpset' ? (on ? '✓' : '+') : '';
    return `<button class="gp-store${home || on ? ' sel' : ''}" ${kind === 'cmpset' && home ? 'disabled' : ''} onclick="_gpFindPick('${kind}','${esc(st.chain)}','${esc(st.id)}')">
      <span><b>${esc(st.chainName)}</b> · ${esc(st.label)}${home ? ' <small class="gp-muted">· הסניף שלכם</small>' : ''}</span>${mark ? `<span class="gp-check">${mark}</span>` : ''}</button>`;
  }).join('') + (_gpFindRes.more ? `<div class="gp-muted gp-center">ועוד ${_gpFindRes.more} — דייקו את החיפוש</div>` : '');
}
function _gpFindInput(v, kind) {
  _gpFindQ = v;
  clearTimeout(_gpFindTimer);
  const box = () => el('gpFindRes');
  if (v.trim().length < 2) { if (box()) box().innerHTML = ''; return; }
  if (box() && _gpFindRes?.q !== v.trim()) box().innerHTML = _gpFindResHtml(kind);
  _gpFindTimer = setTimeout(async () => {
    const q = v.trim(), seq = ++_gpFindSeq;
    let res;
    try { const d = await _gpFetch('findStore', { q }); res = { q, stores: d.stores || [], more: d.more || 0 }; }
    catch (e) { res = { q, stores: [], error: true }; }
    if (seq !== _gpFindSeq) return; // a newer search is running
    _gpFindRes = res;
    if (box()) box().innerHTML = _gpFindResHtml(kind);
  }, 450);
}
async function _gpFindPick(kind, chain, id) {
  if (!_gpStoresBy[chain]) {
    try { _gpStoresBy[chain] = await _gpFetch('stores', { chain }); } catch (e) { _alert('לא הצלחנו לטעון את הסניף. נסו שוב.'); return; }
  }
  if (kind === 'settings') {
    _gpSettingsChain = chain;
    _gpFindQ = ''; _gpFindRes = null;
    _gpSetStore(id);
  } else {
    _gpCmpSetChain = chain; _gpCmpSetFilter = '';
    _gpToggleCompareStore(chain, id); // re-opens the sheet, with the search and its results kept
  }
}
// "Where do you usually shop?" — in the member's gender (את / אתה; את/ה when not set)
function _gpWhereQuestion() {
  const g = getMembers().find(m => m.name === S.user)?.gender;
  return g === 'female' || g === 'girl' ? 'היכן את בדרך כלל קונה?' : g === 'male' || g === 'boy' ? 'היכן אתה בדרך כלל קונה?' : 'היכן את/ה בדרך כלל קונה?';
}
async function openGpSettings(chain) {
  const cfg = _gpCfg() || {};
  _gpSettingsChain = chain || _gpSettingsChain || cfg.chain || 'hatzi-hinam';
  const ch = _gpSettingsChain;
  const render = () => {
    const data = _gpStoresBy[ch], all = data?.stores;
    const f = _gpStoreFilter.trim();
    const stores = all && f ? all.filter(st => (st.label + ' ' + (st.city || '') + ' ' + (st.sub || '')).includes(f)) : all;
    const many = all && all.length > 15;
    const chains = _gpChains || GP_CHAINS_FALLBACK;
    const mine = st => ch === (cfg.chain || 'hatzi-hinam') && st.id === cfg.store;
    _gpSheet(`
      <div class="gp-sheet-h">${_gpWhereQuestion()}</div>
      <div class="gp-sheet-sub">המחירים ברשימה יהיו לפי הסניף הזה (מהקובץ היומי שהרשת מפרסמת לפי חוק שקיפות המחירים)</div>
      ${_gpFindHtml('settings')}
      <div class="gp-sheet-sec">רשת</div>
      <div class="gp-chains">${chains.filter((c, i) => _gpAllChains || i < 8 || c.id === ch).map(c => `<button class="gp-chain${c.id === ch ? ' sel' : ''}" onclick="_gpStoreFilter='';openGpSettings('${esc(c.id)}')">${esc(c.name)}</button>`).join('')}
        ${!_gpAllChains && chains.length > 8 ? `<button class="gp-chain gp-chain-more" onclick="_gpAllChains=true;openGpSettings()">עוד ${chains.length - 8} רשתות</button>` : ''}</div>
      <div class="gp-sheet-sec">סניף · ${esc(data?.chainName || chains.find(c => c.id === ch)?.name || '')}</div>
      ${many ? `<input class="g-input gp-search" id="gpStoreSearch" value="${esc(_gpStoreFilter)}" placeholder="חיפוש לפי עיר או שם הסניף" oninput="_gpStoreFilter=this.value;_gpRenderStores()">` : ''}
      <div class="gp-store-list" id="gpStoreList">${all ? _gpStoresHtml(stores, mine) : `<div class="gp-muted gp-center">${data === false ? 'לא הצלחנו לטעון את הסניפים. נסו שוב.' : 'טוען סניפים…'}</div>`}</div>
      <div class="gp-sheet-btns"><button class="gp-btn" onclick="_gpCloseSheet()">סגירה</button></div>`);
  };
  window._gpRenderStores = () => {
    const all = _gpStoresBy[ch]?.stores, f = _gpStoreFilter.trim(), box = el('gpStoreList');
    if (!all || !box) return;
    const mine = st => ch === (cfg.chain || 'hatzi-hinam') && st.id === cfg.store;
    box.innerHTML = _gpStoresHtml(f ? all.filter(st => (st.label + ' ' + (st.city || '') + ' ' + (st.sub || '')).includes(f)) : all, mine);
  };
  render();
  _gpSheetKind = 'settings'; _gpPickFor = null;
  const jobs = [];
  if (!_gpChains) jobs.push(_gpFetch('chains').then(d => { _gpChains = d.chains; }).catch(() => {}));
  if (!_gpStoresBy[ch]) jobs.push(_gpFetch('stores', { chain: ch }).then(d => { _gpStoresBy[ch] = d; })
    .catch(e => { console.warn('grocery stores:', e); _gpStoresBy[ch] = false; }));
  if (jobs.length) {
    await Promise.all(jobs);
    if (_gpSheetKind === 'settings' && _gpSettingsChain === ch) render();
    if (_gpStoresBy[ch] === false) delete _gpStoresBy[ch]; // try again next time
  }
}
function _gpStoresHtml(stores, mine) {
  if (!stores.length) return `<div class="gp-muted gp-center">אין סניף כזה</div>`;
  // the family's branch first
  const list = [...stores.filter(mine), ...stores.filter(st => !mine(st))].slice(0, 120);
  return list.map(st => `
    <button class="gp-store${mine(st) ? ' sel' : ''}" onclick="_gpSetStore('${esc(st.id)}')">
      <span>${esc(st.label)}</span>${mine(st) ? '<span class="gp-check">✓</span>' : ''}</button>`).join('')
    + (stores.length > list.length ? `<div class="gp-muted gp-center">ועוד ${stores.length - list.length} — חפשו לפי עיר</div>` : '');
}
function _gpSetOn(on) {
  if (on && !_gpCfg()?.store) { openGpSettings(); return; } // a branch first (choosing one turns prices on)
  _gpSaveCfg({ on });
  if (on) _gpRefresh(true);
}
function _gpSetStore(id) {
  const ch = _gpSettingsChain || 'hatzi-hinam', data = _gpStoresBy[ch];
  const st = data?.stores?.find(s => s.id === id);
  if (!st) return;
  _gpPrices = {}; _gpAsked = new Set(); _gpMeta = null;
  _gpSaveCfg({ on: true, store: id, storeLabel: st.label, chainName: data.chainName || '', chain: ch });
  _gpRefresh(true);
  _gpStoreFilter = '';
  _gpCloseSheet(); // done — back to the list, now with this branch's prices
}

// ════════════════════════════════════════
//  SHOPPING INSIGHTS
// ════════════════════════════════════════
// Running statistics per item, kept forever and apart from the shopping history (whose period
// is an admin setting): every "done shopping" updates them, nothing ever expires.
// families/{uid}/stats/purchases =
//   { v: 2, trips: { n, first, last, byMonth: { 'YYYY-MM': n } },
//     items: { <key>: { name, n, first, last, gaps: [days…last 12], qtys: [last 12],
//                       byMonth: { '01'..'12': n } } } }   — calendar month, all years together
// Started from the existing history the first time (or from the earlier raw log). From it:
// "maybe you forgot" suggestions and the statistics view.
const PL_RECENT = 12;
let _purchaseLog = null, _purchaseLogLoading = null;
const _plKey = name => String(name || '').replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').trim().toLowerCase()
  .replace(/[\u05F4\u201C\u201D"]/g, '"').replace(/[\u05F3\u2018\u2019']/g, "'").replace(/\s+/g, ' ');
const _plRef = () => fbDb.collection('families').doc(S.uid).collection('stats').doc('purchases');
const _plMonth = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
const _plEmpty = () => ({ v: 2, trips: { n: 0, first: 0, last: 0, byMonth: {} }, items: {} });
// With shopping-list prices on, bought items carry price / total / chainName; then per item
// prices: [[ts, price, chainName], …last 24] and spent (₪), and per month trips.spend / spendTrips.
const PL_PRICES = 24;
const _r2 = n => Math.round(n * 100) / 100;
function _plAdd(log, trip) {
  const ts = trip.ts || Date.now();
  if (ts <= (log.trips.last || 0)) return; // already counted (or older than what's counted)
  const T = log.trips;
  let tripSpend = 0;
  T.n++; T.first = T.first || ts; T.last = ts;
  T.byMonth[_plMonth(ts)] = (T.byMonth[_plMonth(ts)] || 0) + 1;
  const seen = new Set();
  (trip.bought || []).forEach(b => {
    const k = _plKey(b.name);
    if (!k || seen.has(k)) return;
    seen.add(k);
    // Bought before under another name (renamed in the pool)? The barcode says it's the same item
    if (b.code && !log.items[k]) {
      const was = Object.keys(log.items).find(kk => (log.items[kk].codes || []).includes(String(b.code)));
      if (was && !seen.has(was)) { log.items[k] = log.items[was]; delete log.items[was]; seen.add(was); }
    }
    const it = (log.items[k] ||= { name: b.name, n: 0, first: ts, last: 0, gaps: [], qtys: [] });
    if (b.code) it.codes = [String(b.code), ...(it.codes || []).filter(c => c !== String(b.code))].slice(0, 5);
    if (it.last) {
      const gap = Math.round((ts - it.last) / 864e5);
      if (gap > 0) it.gaps = [...it.gaps, gap].slice(-PL_RECENT);
    }
    it.n++; it.last = ts; it.name = b.name;
    it.qtys = [...it.qtys, Number(b.qty) || 1].slice(-PL_RECENT);
    if (b.qtyType) it.qtyType = b.qtyType; // units or kg, as last bought
    const mm = _plMonth(ts).slice(5);
    it.byMonth = { ...(it.byMonth || {}), [mm]: ((it.byMonth || {})[mm] || 0) + 1 };
    if (b.price != null && Number.isFinite(Number(b.price))) {
      const total = Number(b.total ?? Number(b.price) * (Number(b.qty) || 1)) || 0;
      it.prices = [...(it.prices || []), [ts, Number(b.price), b.chainName || b.chain || '']].slice(-PL_PRICES);
      it.spent = _r2((it.spent || 0) + total);
      tripSpend += total;
    }
  });
  if (trip.paid != null) tripSpend = Number(trip.paid) || 0; // what was actually paid, when it was entered
  if (tripSpend) {
    const ym = _plMonth(ts);
    T.spend = { ...(T.spend || {}), [ym]: _r2(((T.spend || {})[ym] || 0) + tripSpend) };
    T.spendTrips = { ...(T.spendTrips || {}), [ym]: ((T.spendTrips || {})[ym] || 0) + 1 };
  }
}
// The earlier format (a year of raw purchases) → running statistics
function _plFromRaw(raw) {
  const log = _plEmpty();
  const byTs = {};
  (raw.trips || []).forEach(t => { byTs[t] ||= { ts: t, bought: [] }; });
  Object.values(raw.items || {}).forEach(it => (it.buys || []).forEach(([t, q]) => { (byTs[t] ||= { ts: t, bought: [] }).bought.push({ name: it.name, qty: q }); }));
  Object.values(byTs).sort((a, b) => a.ts - b.ts).forEach(t => _plAdd(log, t));
  return log;
}
// The database takes no arrays inside arrays: prices are kept there as {t, p, c} (time, price, chain).
// (Saved as [[t, p, c]…] from 27 Nov 2026, every save failed, and trips since then weren't counted —
// _plCatchUp counts them again from the shopping history.)
function _plToDb(log) {
  const items = {};
  Object.entries(log.items || {}).forEach(([k, it]) => {
    items[k] = it.prices ? { ...it, prices: it.prices.map(p => Array.isArray(p) ? { t: p[0], p: p[1], c: p[2] || '' } : p) } : it;
  });
  return { ...log, items };
}
function _plFromDb(d) {
  Object.values(d.items || {}).forEach(it => {
    if (it.prices) it.prices = it.prices.map(p => Array.isArray(p) ? p : [p.t, p.p, p.c || '']);
  });
  return d;
}
const _plSave = log => _plRef().set(_plToDb(log));
// Trips in the shopping history the statistics haven't counted (a save that failed, or another
// device's trip on a log loaded earlier) → counted now, oldest first. True when any was.
function _plCatchUp(log) {
  const last = log.trips.last || 0;
  const missing = (S.shoppingHistory || []).filter(t => t.ts > last).sort((a, b) => a.ts - b.ts);
  missing.forEach(t => _plAdd(log, t));
  return missing.length > 0;
}
async function _loadPurchaseLog() {
  if (_purchaseLog) return _purchaseLog;
  if (_purchaseLogLoading) return _purchaseLogLoading;
  _purchaseLogLoading = (async () => {
    let log = null, d = null;
    try { d = (await _plRef().get()).data(); } catch (e) { console.warn('[insights] load:', e.message); }
    if (d?.v === 2) log = _plFromDb(d);
    else if (d && Array.isArray(d.trips)) { log = _plFromRaw(d); _plSave(log).catch(() => {}); }
    else { // first time: start from the shopping history (prices included)
      log = { ..._plEmpty(), pricesFrom: Date.now() };
      [...(S.shoppingHistory || [])].sort((a, b) => a.ts - b.ts).forEach(t => _plAdd(log, t));
      _plSave(log).catch(() => {});
    }
    if (_plCatchUp(log)) _plSave(log).catch(e => console.warn('[insights] catch up:', e.message));
    // Once: prices from trips the log counted before it kept prices (shopping history has them)
    if (!log.pricesFrom) {
      log.pricesFrom = Date.now();
      [...(S.shoppingHistory || [])].sort((a, b) => a.ts - b.ts).forEach(t => {
        let tripSpend = 0;
        const seen = new Set();
        (t.bought || []).forEach(b => {
          const it = log.items[_plKey(b.name)];
          if (b.price == null || !it || seen.has(_plKey(b.name)) || (it.prices || []).some(p => p[0] === t.ts)) return;
          seen.add(_plKey(b.name));
          const total = Number(b.total ?? Number(b.price) * (Number(b.qty) || 1)) || 0;
          it.prices = [...(it.prices || []), [t.ts, Number(b.price), b.chainName || b.chain || '']].sort((x, y) => x[0] - y[0]).slice(-PL_PRICES);
          it.spent = _r2((it.spent || 0) + total);
          tripSpend += total;
        });
        if (t.paid != null && tripSpend) tripSpend = Number(t.paid) || 0;
        if (tripSpend) {
          const ym = _plMonth(t.ts), T = log.trips;
          T.spend = { ...(T.spend || {}), [ym]: _r2(((T.spend || {})[ym] || 0) + tripSpend) };
          T.spendTrips = { ...(T.spendTrips || {}), [ym]: ((T.spendTrips || {})[ym] || 0) + 1 };
        }
      });
      _plSave(log).catch(() => {});
    }
    _purchaseLog = log;
    _purchaseLogLoading = null;
    return _purchaseLog;
  })();
  return _purchaseLogLoading;
}
async function _logPurchases(trip) {
  try {
    const log = await _loadPurchaseLog();
    _plCatchUp(log); // other devices' trips since this log was loaded
    _plAdd(log, trip);
    await _plSave(log);
  } catch (e) { console.warn('[insights] save:', e.message); }
}
const _median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Per item: how often it's bought, how much, when last, and whether it's due again
// Time of year. Per calendar month: the item's purchases per month of shopping (months with trips,
// all years together). season = its rate in this month and the two around it ÷ its rate over the
// whole year — 1 normal, < 1 off season (ice lollies in winter), > 1 in season. Needs shopping in at
// least 6 different calendar months and 4 purchases; otherwise 1 (not enough to tell yet).
const WINTER_MM = ['11', '12', '01', '02', '03'], SUMMER_MM = ['06', '07', '08', '09'];
function _plSeason(log, it, now = Date.now()) {
  const tripMonths = {};
  Object.entries(log.trips.byMonth || {}).forEach(([ym, c]) => { if (c) { const mm = ym.slice(5); tripMonths[mm] = (tripMonths[mm] || 0) + 1; } });
  const observed = Object.keys(tripMonths);
  const res = { factor: 1, label: '' };
  if (observed.length < 6 || (it.n || 0) < 4 || !it.byMonth) return res;
  const rate = mm => tripMonths[mm] ? (it.byMonth[mm] || 0) / tripMonths[mm] : null;
  const all = observed.map(rate), avg = all.reduce((a, b) => a + b, 0) / all.length;
  if (!avg) return res;
  const cur = new Date(now).getMonth();
  const win = [-1, 0, 1].map(d => String(((cur + d + 12) % 12) + 1).padStart(2, '0')).map(rate).filter(r => r !== null);
  if (win.length) res.factor = (win.reduce((a, b) => a + b, 0) / win.length) / avg;
  // "mostly winter / summer": that season's average rate at least twice the other's
  const seasonRate = mms => { const r = mms.map(rate).filter(x => x !== null); return r.length ? r.reduce((a, b) => a + b, 0) / r.length : null; };
  const w = seasonRate(WINTER_MM), su = seasonRate(SUMMER_MM);
  if (w !== null && su !== null) res.label = w >= su * 2 && w > 0 ? 'winter' : su >= w * 2 && su > 0 ? 'summer' : '';
  return res;
}

function _groceryStats(log, now = Date.now()) {
  if (!log?.items) return [];
  return Object.values(log.items).filter(it => it.n).map(it => {
    const gap = _median(it.gaps || []);
    const season = _plSeason(log, it, now);
    const since = (now - it.last) / 864e5;
    const spanMonths = Math.max(1, (now - Math.min(log.trips.first || it.first, it.first)) / (30.4 * 864e5));
    return {
      name: it.name, n: it.n, last: it.last, since, gap,
      perMonth: it.n / spanMonths,
      qty: _median(it.qtys || []) || 1,
      // Due: its usual interval has passed — and it isn't off season now (half its usual rate or less)
      due: it.n >= 3 && gap >= 1 && since >= gap * 0.85 && season.factor >= 0.5,
      score: (gap ? since / gap : 0) * Math.min(2, Math.max(0.5, season.factor)),
      season: season.label, seasonFactor: season.factor,
      lastPrice: it.prices?.length ? it.prices[it.prices.length - 1][1] : null, spent: it.spent || 0, codes: it.codes || [],
    };
  });
}
// Suggestions: due items that aren't on the list or in the cart, and weren't dismissed this trip
const _plDismissKey = () => 'familyhub_grocery_dismiss_' + S.uid;
function _grocerySuggestions() {
  if (!_purchaseLog) return [];
  const inList = new Set([...S.shoppingList, ...S.inCart].map(x => _plKey(x.name)));
  let dismissed = {};
  try { dismissed = JSON.parse(localStorage.getItem(_plDismissKey()) || '{}'); } catch (e) {}
  const trip = _purchaseLog.trips.n;
  const listPools = new Set([...S.shoppingList, ...S.inCart].map(x => x.poolId).filter(Boolean));
  const onList = x => inList.has(_plKey(x.name)) || listPools.has(_poolForName(x.name, x.codes)?.id); // renamed, same product
  return _groceryStats(_purchaseLog)
    .filter(x => x.due && !onList(x) && dismissed[_plKey(x.name)] !== trip && !_smartSkip().has(_plKey(x.name))) // (unticked in the smart fill)
    .sort((a, b) => b.score - a.score).slice(0, 6);
}
const _fmtEvery = g => g < 1.5 ? 'כל יום' : g < 6.5 ? `כל ~${Math.round(g)} ימים` : g < 10.5 ? 'בערך פעם בשבוע'
  : g < 17 ? 'בערך פעם בשבועיים' : g < 45 ? 'בערך פעם בחודש' : `כל ~${Math.round(g / 30)} חודשים`;
const _fmtAgo = d => d < 1 ? 'היום' : d < 2 ? 'אתמול' : `לפני ${Math.round(d)} ימים`;
// What wasn't bought on the last trip ("missed" in the newest history entry), minus what's on the
// list or in the cart now; hidden after "add all" / ✕ until the next trip
const _missedDismissKey = () => 'familyhub_grocery_missed_' + S.uid;
function _lastTripMissed() {
  const last = (S.shoppingHistory || [])[0];
  if (!last?.missed?.length) return { trip: null, items: [] };
  try { if (localStorage.getItem(_missedDismissKey()) === String(last.ts)) return { trip: last, items: [] }; } catch (e) {}
  const inList = new Set([...S.shoppingList, ...S.inCart].map(x => _plKey(x.name)));
  const listPools = new Set([...S.shoppingList, ...S.inCart].map(x => x.poolId).filter(Boolean));
  const seen = new Set(), skip = _smartSkip(); // (unticked in the smart fill: not offered until the next trip)
  const items = last.missed.filter(m => { const k = _plKey(m.name); if (!k || inList.has(k) || seen.has(k) || skip.has(k)) return false;
    if (m.code && listPools.has(_poolForName(m.name, [m.code])?.id)) return false; seen.add(k); return true; });
  return { trip: last, items };
}
function _grocerySuggestHtml() {
  const list = isParent() ? _grocerySuggestions() : [];
  const missed = isParent() ? _lastTripMissed() : { items: [] };
  // an item in both lists shows once, under "not bought last time"
  const missedKeys = new Set(missed.items.map(m => _plKey(m.name)));
  const regular = list.filter(x => !missedKeys.has(_plKey(x.name)));
  if (!regular.length && !missed.items.length) return '';
  const when = missed.trip ? _fmtAgo((Date.now() - missed.trip.ts) / 864e5) : '';
  return `<div class="gsugg-card" data-n="${missed.items.length + regular.length}">
    <div class="gsugg-title">💡 אולי שכחתם?</div>
    ${missed.items.length ? `<div class="gsugg-missed">
      <div class="gsugg-missed-head">
        <div><div class="gsugg-missed-title">🛒 לא נקנו בפעם הקודמת</div><div class="gsugg-sub">בקנייה של ${esc(when)}</div></div>
        <button class="gsugg-add" onclick="addMissedItems()">+ להוסיף הכל (${missed.items.length})</button>
        <button class="gsugg-skip" onclick="dismissMissedItems()" aria-label="לא הפעם">✕</button>
      </div>
      <div class="gsugg-chips">${missed.items.map(m => `<button class="gsugg-chip" data-name="${esc(m.name)}" onclick="addMissedItems(this.dataset.name)">+ ${esc(m.name)}${(m.qty || 1) !== 1 ? ` <span>${fmtQty(m.qty, m.qtyType)}</span>` : ''}</button>`).join('')}</div>
    </div>` : ''}
    ${regular.length ? `<div class="gsugg-sub">${missed.items.length ? 'ועוד, ' : ''}לפי מה שאתם קונים בדרך כלל</div>` : ''}
    ${regular.map(x => `<div class="gsugg-row">
      <div class="gsugg-info">
        <div class="gsugg-name">${esc(x.name)}</div>
        <div class="gsugg-why">${x.seasonFactor >= 1.2 ? (x.season === 'winter' ? '❄️ עונת החורף · ' : x.season === 'summer' ? '☀️ עונת הקיץ · ' : '') : ''}נקנה ${_fmtEvery(x.gap)} · לאחרונה ${_fmtAgo(x.since)}</div>
      </div>
      <button class="gsugg-add" data-key="${esc(_plKey(x.name))}" onclick="addSuggestedItem(this.dataset.key)">+ להוסיף</button>
      <button class="gsugg-skip" data-key="${esc(_plKey(x.name))}" onclick="dismissSuggestedItem(this.dataset.key)" aria-label="לא הפעם">✕</button>
    </div>`).join('')}
  </div>`;
}
// "Maybe you forgot?" lives in a drawer under the list's title: a 💡 next to the title (with how many
// there are) opens and closes it; no suggestions — no bulb. New ones since the last look make it glow.
let _gsuggOpen = false;
const _gsuggSeenKey = () => 'familyhub_grocery_sugg_seen_' + S.uid;
function _syncGrocerySuggest() {
  const bulb = el('gsuggBulb'), drawer = el('gsuggDrawer');
  if (!bulb || !drawer) return;
  const card = document.querySelector('#grocerySuggestEl .gsugg-card');
  // nothing to remind about while the list is empty — the empty text offers the auto list instead
  const n = !(S.shoppingList?.length || S.inCart?.length) ? 0 : Number(card?.dataset.n || 0);
  if (!n) _gsuggOpen = false;
  bulb.style.display = n ? '' : 'none';
  el('gsuggBadge').textContent = n || '';
  bulb.classList.toggle('open', _gsuggOpen);
  bulb.setAttribute('aria-expanded', String(_gsuggOpen));
  drawer.classList.toggle('open', _gsuggOpen);
  // glow when what's suggested changed since the drawer was last opened
  const sig = card ? [...card.querySelectorAll('[data-key],[data-name]')].map(b => b.dataset.key || b.dataset.name).sort().join('|') : '';
  let seen = '';
  try { seen = localStorage.getItem(_gsuggSeenKey()) || ''; } catch (e) {}
  if (_gsuggOpen && sig) { try { localStorage.setItem(_gsuggSeenKey(), sig); } catch (e) {} seen = sig; }
  bulb.classList.toggle('fresh', !!sig && sig !== seen);
}
function toggleGrocerySuggest(force) {
  _gsuggOpen = force ?? !_gsuggOpen;
  _syncGrocerySuggest();
}
// Add the last trip's missed items: one (by name) or all of them, with the quantities asked for then
function addMissedItems(name) {
  const { trip, items } = _lastTripMissed();
  const pick = name ? items.filter(m => m.name === name) : items;
  if (!pick.length) return;
  pick.forEach((m, i) => {
    const pool = _poolForName(m.name, m.code ? [m.code] : _purchaseLog?.items[_plKey(m.name)]?.codes);
    const qty = m.qty || pool?.lastQty || 1;
    S.shoppingList.push({ id: Date.now() + i, ...(pool ? { poolId: pool.id, category: pool.category } : {}),
      name: pool?.name || m.name, qty, qtyType: m.qtyType || pool?.qtyType || 'count', requestedQty: qty });
  });
  if (!name && trip) { try { localStorage.setItem(_missedDismissKey(), String(trip.ts)); } catch (e) {} }
  saveGrocery();
  renderShoppingList();
  renderPool();
  showToast(pick.length === 1 ? `✓ ${pick[0].name} נוסף לרשימה` : `✓ ${pick.length} פריטים נוספו לרשימה`, 'success');
}
function dismissMissedItems() {
  const { trip } = _lastTripMissed();
  if (trip) { try { localStorage.setItem(_missedDismissKey(), String(trip.ts)); } catch (e) {} }
  renderShoppingList();
}
// ── Smart fill: one tap fills the list with what the family will probably need this trip ──
// From the purchase statistics: an item is in if it will run out before the next trip — its usual
// interval has passed, or will by then (the family's usual time between trips) — and it isn't
// off season; staples bought on nearly every trip fall out of the same rule. Plus what wasn't
// bought last time. Quantity: the usual one. Only items not already on the list or in the cart.
let _smartJustAdded = new Set(), _smartUndo = null;
function _poolForName(name, codes) {
  // By barcode first: a pool item linked to one of these products (in any chain), whatever its name now
  const cs = new Set((codes || []).filter(Boolean).map(String));
  if (cs.size) {
    const byCode = S.groceryPool.find(p => !p.barcodeSkip && [p.barcode, ...Object.values(p.barcodes || {}), _gpBarcode(p)]
      .some(c => c && cs.has(String(c))));
    if (byCode) return byCode;
  }
  const k = _plKey(name);
  if (!k) return null;
  const exact = S.groceryPool.find(p => _plKey(p.name) === k);
  if (exact) return exact;
  const near = S.groceryPool.filter(p => { const pk = _plKey(p.name); return pk.length >= 3 && (pk.includes(k) || k.includes(pk)); });
  return near.sort((a, b) => Math.abs(_plKey(a.name).length - k.length) - Math.abs(_plKey(b.name).length - k.length))[0] || null;
}
// List items that lost their link to the pool (added by name when it didn't match): attach them
// again — the pool item's category, unit and product — once the name finds one
function _relinkLooseItems() {
  let changed = false;
  [...S.shoppingList, ...S.inCart].forEach(x => {
    if (x.poolId && S.groceryPool.some(p => p.id === x.poolId)) return;
    const pool = S.groceryPool.find(p => _plKey(p.name) === _plKey(x.name)); // exact (invisible marks aside) — no guessing here
    if (!pool || [...S.shoppingList, ...S.inCart].some(y => y !== x && y.poolId === pool.id)) return;
    x.poolId = pool.id; x.category = pool.category;
    if (pool.qtyType) x.qtyType = pool.qtyType;
    changed = true;
  });
  return changed;
}
function _smartFillPlan() {
  const log = _purchaseLog;
  if (!log?.trips?.n) return [];
  const T = log.trips, now = Date.now();
  const tripGap = T.n > 1 ? Math.max(1, (T.last - T.first) / 864e5 / (T.n - 1)) : 7; // days between trips
  const sinceTrip = (now - (T.last || now)) / 864e5;
  const inList = new Set([...S.shoppingList, ...S.inCart].map(x => _plKey(x.name)));
  const plan = new Map();
  _lastTripMissed().items.forEach(m => {
    const k = _plKey(m.name);
    if (!inList.has(k)) plan.set(k, { name: m.name, codes: m.code ? [m.code] : _purchaseLog.items[k]?.codes, qty: m.qty || 1, qtyType: m.qtyType, why: 'לא נקנה בפעם הקודמת' });
  });
  _groceryStats(log, now).forEach(x => {
    const k = _plKey(x.name);
    if (inList.has(k) || plan.has(k) || !x.gap || x.seasonFactor < 0.5) return;
    const share = x.n / T.n; // on how many of the trips it was bought
    if (x.n < 3 && !(x.n >= 2 && share >= 0.5)) return; // not enough to tell
    const runsOut = x.since + Math.max(tripGap - sinceTrip, tripGap * 0.5) >= x.gap * 0.9;
    if (!runsOut) return;
    plan.set(k, { name: x.name, codes: x.codes, qty: Math.round(x.qty * 1000) / 1000 || 1, qtyType: _purchaseLog.items[k]?.qtyType,
      why: share >= 0.7 ? 'נקנה כמעט בכל קנייה' : `נקנה ${_fmtEvery(x.gap)} · לאחרונה ${_fmtAgo(x.since)}` });
  });
  return [...plan.values()];
}
// What a tap would add: the plan, as list items (each pool item once, nothing already listed)
// Items the family unticked in the smart-fill popup: not offered again until "סיימתי לקנות"
// (familyData.smartFillSkip — names as _plKey, shared by the family)
const _smartSkip = () => new Set(familyData?.smartFillSkip || []);
function _saveSmartSkip(keys) {
  if (!familyData) return;
  familyData.smartFillSkip = keys;
  if (S.uid && fbDb) fbDb.collection('families').doc(S.uid).update({ smartFillSkip: keys }).catch(e => console.error('smartFillSkip:', e));
}
function _smartFillItems() {
  const listed = new Set([...S.shoppingList, ...S.inCart].map(y => y.poolId).filter(Boolean));
  const seen = new Set(), skip = _smartSkip();
  return _smartFillPlan().filter(it => !skip.has(_plKey(it.name))).map((it, i) => {
    const pool = _poolForName(it.name, it.codes);
    const qty = pool?.lastQty || it.qty || 1;
    return { id: Date.now() + i, ...(pool ? { poolId: pool.id, category: pool.category } : {}), name: pool?.name || it.name,
      qty, qtyType: pool?.qtyType || it.qtyType || 'count', requestedQty: qty, smart: true, smartWhy: it.why, _key: _plKey(it.name) };
  }).filter(x => !x.poolId || (!listed.has(x.poolId) && !seen.has(x.poolId) && seen.add(x.poolId)));
}
const _smartFillReady = () => isParent() && !!_purchaseLog && (_purchaseLog.trips?.n || 0) >= 3 && _smartFillItems().length > 0;
// The smart fill as a link: on top of a list that has items (nothing to add: nothing shown)…
function _smartFillBtnHtml() {
  if (!_smartFillReady()) return '';
  return `<div class="gfill-bar"><button class="gfill-link" onclick="smartFillList()">✨ ${getLang() === 'he' ? 'השלמה אוטומטית' : 'Auto-fill the list'}</button></div>`;
}
// …and in the empty list's text, next to "add from the pool" (which opens the pool)
function _groceryEmptyHtml() {
  const he = getLang() === 'he';
  const pool = `<button class="gempty-link" onclick="switchGrocerySection('pool')">${he ? 'מהמאגר' : 'the pool'}</button>`;
  const fill = _smartFillReady() ? `<div class="gempty-line">${he ? 'או' : 'or'} <button class="gempty-link gfill-link" onclick="smartFillList()">✨ ${he ? 'הרכבת רשימה אוטומטית' : 'build the list automatically'}</button>${he ? ' לפי מה שאתם קונים בדרך כלל' : ' from what you usually buy'}</div>` : '';
  return `<div class="empty gempty"><div class="gempty-line">${he ? 'הרשימה ריקה — הוסיפו פריטים ' + pool : 'List is empty — add items from ' + pool}</div>${fill}</div>`;
}
// The tap: a popup of everything it would add, all ticked. Untick what isn't needed — those aren't
// offered again until "סיימתי לקנות"
async function smartFillList() {
  const items = _smartFillItems();
  if (!items.length) { renderShoppingList(); return; } // (the button is only shown when there's something)
  const hidden = _smartSkip().size;
  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box gfill-pick" onclick="event.stopPropagation()">
    <div class="cmodal-msg">✨ מה להוסיף לרשימה?</div>
    <div class="gfill-sub">בטלו את הסימון ממה שלא צריך. לא נציע אותו שוב עד שתקישו "סיימתי לקנות".</div>
    <button class="gfill-all" onclick="_smartPickAll()">ניקוי הכל</button>
    <div class="gfill-list">${items.map((x, i) => `
      <label class="gfill-row"><input type="checkbox" checked data-i="${i}" onchange="_smartPickCount()">
        <span class="gfill-row-main"><span class="gfill-row-n">${esc(x.name)} <span class="gfill-q">${fmtQty(x.qty, x.qtyType)}</span></span>
        ${x.smartWhy ? `<span class="gfill-row-why">${esc(x.smartWhy)}</span>` : ''}</span>
      </label>`).join('')}</div>
    ${hidden ? `<div class="gfill-hidden">🙈 ${hidden === 1 ? 'פריט אחד שהסרתם לא מוצע' : hidden + ' פריטים שהסרתם לא מוצעים'} עד "סיימתי לקנות" · <button onclick="_cmodalClose('reset')">להציע שוב</button></div>` : ''}
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok" id="gfillGo" onclick="_cmodalClose('go')">הוספה (${items.length})</button>
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(false)">ביטול</button>
    </div>
  </div>`.replace(/\n\s*/g, ' ');
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  const ans = await new Promise(res => { _cmodalResolve = res; });
  if (ans === 'reset') { _saveSmartSkip([]); renderShoppingList(); return smartFillList(); }
  if (ans !== 'go') return; // cancelled: nothing added, nothing remembered
  const ticked = new Set([...ov.querySelectorAll('.gfill-row input')].filter(c => c.checked).map(c => +c.dataset.i));
  const dropped = items.filter((x, i) => !ticked.has(i));
  if (dropped.length) _saveSmartSkip([...new Set([..._smartSkip(), ...dropped.map(x => x._key)])]);
  const chosen = items.filter((x, i) => ticked.has(i)).map(({ _key, ...x }) => x);
  if (!chosen.length) { renderShoppingList(); showToast(`לא נוסף כלום. לא נציע את ${dropped.length === 1 ? 'הפריט' : 'הפריטים'} שוב עד "סיימתי לקנות"`); return; }
  _smartAdd(chosen);
}
function _smartPickCount() {
  const boxes = [...document.querySelectorAll('.gfill-row input')], n = boxes.filter(c => c.checked).length;
  const go = el('gfillGo'); if (go) go.textContent = n ? `הוספה (${n})` : 'שמירה';
  const all = document.querySelector('.gfill-all'); if (all) all.textContent = n ? 'ניקוי הכל' : 'סימון הכל';
}
function _smartPickAll() {
  const boxes = [...document.querySelectorAll('.gfill-row input')], on = !boxes.some(c => c.checked);
  boxes.forEach(c => { c.checked = on; });
  _smartPickCount();
}
function _smartAdd(added) {
  const before = S.shoppingList.map(x => x.id);
  S.shoppingList.push(...added);
  _smartJustAdded = new Set(added.map(x => x.id));
  _smartUndo = before;
  saveGrocery(); renderShoppingList(); renderPool();
  setTimeout(() => { _smartJustAdded = new Set(); }, 2500);
  _undoToast(`✨ נוספו ${added.length === 1 ? 'פריט אחד' : added.length + ' פריטים'} לרשימה`, () => {
    if (!_smartUndo) return;
    const keep = new Set(_smartUndo), ids = new Set(added.map(x => x.id));
    S.shoppingList = S.shoppingList.filter(x => keep.has(x.id) || !ids.has(x.id));
    _smartUndo = null;
    saveGrocery(); renderShoppingList(); renderPool();
  });
}
// A toast with an "undo" button (6 seconds)
function _undoToast(msg, onUndo) {
  const wrap = _toastWrap();
  const t = document.createElement('div');
  t.className = 'undo-toast';
  t.innerHTML = `<span>${esc(msg)}</span><button>ביטול</button>`;
  t.querySelector('button').onclick = () => { onUndo(); t.remove(); };
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 280); }, 6000);
}
function addSuggestedItem(key) {
  const st = _groceryStats(_purchaseLog).find(x => _plKey(x.name) === key);
  if (!st) return;
  const pool = _poolForName(st.name, st.codes);
  const qty = pool?.lastQty || Math.round(st.qty * 1000) / 1000 || 1;
  S.shoppingList.push({ id: Date.now(), ...(pool ? { poolId: pool.id, category: pool.category } : {}),
    name: pool?.name || st.name, qty, qtyType: pool?.qtyType || 'count', requestedQty: qty });
  saveGrocery();
  renderShoppingList();
  if (pool) renderPool();
  showToast(`✓ ${pool?.name || st.name} נוסף לרשימה`, 'success');
}
function dismissSuggestedItem(key) {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(_plDismissKey()) || '{}'); } catch (e) {}
  d[key] = _purchaseLog?.trips.n || 0; // hidden until the next shopping trip
  try { localStorage.setItem(_plDismissKey(), JSON.stringify(d)); } catch (e) {}
  renderShoppingList();
}

// Statistics tab
let _gstatItem = null, _gstatQuery = '';
function openItemStats(key) { _gstatItem = key; renderGroceryStats(); el('grocerySec-stats')?.scrollIntoView({ block: 'start' }); }
function closeItemStats() { _gstatItem = null; renderGroceryStats(); }
function onGstatSearch(v) {
  _gstatQuery = v;
  const q = _plKey(v);
  document.querySelectorAll('#groceryStatsEl .gstat-row').forEach(r => { r.style.display = !q || (r.dataset.key || '').includes(q) ? '' : 'none'; });
}
// One item: its numbers, a year-round chart by calendar month, recent purchases and when it's next due
function _itemStatsHtml(log, key, now) {
  const it = log.items[key];
  const x = _groceryStats({ ...log, items: { [key]: it } }, now)[0];
  if (!it || !x) return `<div class="empty">המוצר לא נמצא</div>`;
  const fmtD = ts => new Date(ts).toLocaleDateString('he-IL', { day: 'numeric', month: 'short', year: 'numeric' });
  // recent purchase dates, from the last one back through the recent gaps
  const dates = [it.last];
  [...(it.gaps || [])].reverse().forEach(g => dates.push(dates[dates.length - 1] - g * 864e5));
  const recent = dates.slice(0, Math.min(dates.length, (it.qtys || []).length || dates.length));
  const qtys = [...(it.qtys || [])].reverse();
  const mm = ['01','02','03','04','05','06','07','08','09','10','11','12'];
  const vals = mm.map(m => (it.byMonth || {})[m] || 0), maxV = Math.max(1, ...vals);
  const curM = String(new Date(now).getMonth() + 1).padStart(2, '0');
  const next = x.gap ? it.last + x.gap * 864e5 : null;
  const nextTxt = !next ? '—' : next <= now ? 'עכשיו' : (() => { const d = Math.ceil((next - now) / 864e5); return d <= 1 ? 'מחר' : `בעוד ${d} ימים`; })();
  const seasonTxt = x.season === 'winter' ? '❄️ בעיקר בחורף' : x.season === 'summer' ? '☀️ בעיקר בקיץ' : 'כל השנה';
  return `<div class="gitem">
    <div class="gitem-head"><div class="gitem-name">${esc(it.name)}</div>${x.due ? '<span class="gstat-due">כדאי לקנות</span>' : ''}</div>
    <div class="gstat-summary gitem-nums">
      <div><b>${it.n}</b><span>פעמים נקנה</span></div>
      <div><b>${x.gap ? Math.round(x.gap) : '—'}</b><span>ימים בין קניות</span></div>
      <div><b>${Math.round(x.qty * 10) / 10}</b><span>יח׳ בכל קנייה</span></div>
    </div>
    <div class="gitem-facts">
      <div><span>קנייה אחרונה</span><b>${fmtD(it.last)} (${_fmtAgo(x.since)})</b></div>
      <div><span>הקנייה הבאה צפויה</span><b>${nextTxt}</b></div>
      <div><span>בכמה זמן</span><b>${x.gap ? _fmtEvery(x.gap) : 'עוד אין מספיק קניות'}</b></div>
      <div><span>עונה</span><b>${seasonTxt}</b></div>
      <div><span>נקנה לראשונה</span><b>${fmtD(it.first)}</b></div>
    </div>
    ${_itemPriceHtml(it, fmtD)}
    <div class="gstat-label">קניות לפי חודשי השנה</div>
    <div class="gstat-bars gitem-bars">${mm.map((m, i) => `<div class="gstat-bar${m === curM ? ' cur' : ''}"><span class="gstat-bar-n">${vals[i] || ''}</span>
      <div class="gstat-bar-fill" style="height:${Math.round(vals[i] / maxV * 100)}%"></div>
      <span class="gstat-bar-m">${new Date(2026, i, 1).toLocaleDateString('he-IL', { month: 'narrow' })}</span></div>`).join('')}</div>
    <div class="gstat-label">קניות אחרונות</div>
    <div class="gitem-recent">${recent.map((t, i) => { const pr = (it.prices || []).find(p => Math.abs(p[0] - t) < 864e5 / 2);
      return `<div><span>${fmtD(t)}</span><b>${qtys[i] != null ? qtys[i] + ' יח׳' : ''}${pr ? ` · ₪${pr[1].toFixed(2)}` : ''}</b></div>`; }).join('')}</div>
  </div>`;
}

// An item's prices: last / average / range, total spent, a chart over its purchases (oldest on the
// left, like the other timelines), and today's price at the family's branch when it's linked
function _itemPriceHtml(it, fmtD) {
  const ps = it.prices || [];
  const pool = S.groceryPool.find(p => _plKey(p.name) === _plKey(it.name));
  const today = _gpOn() && pool ? _gpPrices[_gpBarcode(pool)] : null;
  if (!ps.length && !today) return '';
  const vals = ps.map(p => p[1]);
  const last = ps[ps.length - 1];
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  const lo = Math.min(...vals), hi = Math.max(...vals);
  let chart = '';
  if (ps.length >= 2) {
    const W = 300, H = 90, P = 14, x0 = ps[0][0], span = Math.max(1, last[0] - x0), rng = Math.max(0.01, hi - lo);
    const pt = p => [P + (p[0] - x0) / span * (W - 2 * P), H - P - (p[1] - lo) / rng * (H - 2 * P)];
    const pts = ps.map(pt);
    chart = `<svg class="gitem-pchart" viewBox="0 0 ${W} ${H}" dir="ltr">
      <polyline points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" />
      ${pts.map((q, i) => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3"><title>${fmtD(ps[i][0])} · ₪${ps[i][1].toFixed(2)}${ps[i][2] ? ' · ' + esc(ps[i][2]) : ''}</title></circle>`).join('')}
    </svg>
    <div class="gitem-pchart-axis" dir="ltr"><span dir="rtl">${fmtD(ps[0][0])}</span><span>₪${lo.toFixed(2)}–₪${hi.toFixed(2)}</span><span dir="rtl">${fmtD(last[0])}</span></div>`;
  }
  const chainNames = [...new Set(ps.map(p => p[2]).filter(Boolean))];
  return `<div class="gstat-label">💰 מחירים</div>
    <div class="gitem-facts">
      ${last ? `<div><span>מחיר בקנייה האחרונה</span><b>₪${last[1].toFixed(2)}${last[2] ? ' · ' + esc(last[2]) : ''}</b></div>` : ''}
      ${today ? `<div><span>מחיר היום · ${esc(_gpCfg()?.storeLabel || '')}</span><b>₪${today.price.toFixed(2)}${today.weighted ? ' לק"ג' : ''}${last && Math.abs(today.price - last[1]) >= 0.05 ? ` <span class="gp-delta ${today.price > last[1] ? 'up' : 'down'}">${today.price > last[1] ? '▲' : '▼'} ${Math.abs(today.price - last[1]).toFixed(2)}</span>` : ''}</b></div>` : ''}
      ${vals.length >= 2 ? `<div><span>מחיר ממוצע</span><b>₪${avg.toFixed(2)}</b></div><div><span>הכי זול / הכי יקר</span><b>₪${lo.toFixed(2)} / ₪${hi.toFixed(2)}</b></div>` : ''}
      ${it.spent ? `<div><span>סה״כ הוצאה (${vals.length} קניות עם מחיר)</span><b>₪${it.spent.toFixed(2)}</b></div>` : ''}
      ${chainNames.length > 1 ? `<div><span>נקנה ב</span><b>${chainNames.map(esc).join(', ')}</b></div>` : ''}
    </div>${chart}`;
}
// Spending, from purchases made with prices on: this month, per trip, the last 6 months, top items
function _spendHtml(log, now) {
  const sp = log.trips.spend || {};
  if (!Object.keys(sp).length) {
    // No priced trips yet: say why, rather than show nothing
    if (!_gpFeature()) return '';
    return `<div class="gstat-label">💰 הוצאות</div>
      <div class="gstat-empty-spend">${_gpOn()
        ? 'עוד אין קניות עם מחירים. מהפעם הבאה שתלחצו ״סיימתי לקנות״, יופיעו כאן ההוצאות של כל קנייה ומחיר כל מוצר.'
        : 'כדי לראות כאן כמה עולה כל קנייה וכל מוצר, הפעילו מחירים ברשימת הקניות (⚙️ בכרטיס המחירים).'}</div>`;
  }
  const months = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(now); d.setDate(1); d.setMonth(d.getMonth() - i); months.push(d); }
  const vals = months.map(m => sp[_plMonth(m.getTime())] || 0), maxV = Math.max(1, ...vals);
  const cur = _plMonth(now), prevD = new Date(now); prevD.setDate(1); prevD.setMonth(prevD.getMonth() - 1);
  const prev = _plMonth(prevD.getTime());
  const allTrips = Object.values(log.trips.spendTrips || {}).reduce((a, b) => a + b, 0);
  const allSpend = Object.values(sp).reduce((a, b) => a + b, 0);
  const top = Object.values(log.items).filter(it => it.spent).sort((a, b) => b.spent - a.spent).slice(0, 5);
  const fmt = n => '₪' + Math.round(n).toLocaleString('he-IL');
  return `<div class="gstat-label">💰 הוצאות</div>
    <div class="gstat-summary">
      <div><b>${fmt(sp[cur] || 0)}</b><span>החודש</span></div>
      <div><b>${sp[prev] ? fmt(sp[prev]) : '—'}</b><span>חודש שעבר</span></div>
      <div><b>${allTrips ? fmt(allSpend / allTrips) : '—'}</b><span>בממוצע לקנייה</span></div>
    </div>
    <div class="gstat-bars">${months.map((m, i) => `<div class="gstat-bar${_plMonth(m.getTime()) === cur ? ' cur' : ''}"><span class="gstat-bar-n">${vals[i] ? Math.round(vals[i]) : ''}</span>
      <div class="gstat-bar-fill gstat-bar-spend" style="height:${Math.round(vals[i] / maxV * 100)}%"></div>
      <span class="gstat-bar-m">${m.toLocaleDateString('he-IL', { month: 'short' })}</span></div>`).join('')}</div>
    ${top.length ? `<div class="gstat-sub">הכי הרבה כסף הולך על</div>
    <div class="gstat-top">${top.map(it => `<div class="gstat-top-row" data-key="${esc(_plKey(it.name))}" onclick="openItemStats(this.dataset.key)">
      <span>${esc(it.name)}</span><b>${fmt(it.spent)}</b></div>`).join('')}</div>` : ''}
    <div class="gstat-hint gstat-spend-note">לפי המחירים בסניף שבחרתם, מהקניות שנעשו כשהמחירים מופעלים. פריטים במשקל — הערכה.</div>`;
}

async function renderGroceryStats() {
  const box = el('groceryStatsEl');
  if (!box) return;
  if (_gpOn()) _gpRefresh(); // today's prices, for the item view
  if (!_purchaseLog) { box.innerHTML = `<div class="empty">⏳ טוען…</div>`; await _loadPurchaseLog(); }
  const log = _purchaseLog, now = Date.now();
  if (_gstatItem && log.items[_gstatItem]) {
    box.innerHTML = `<button class="hist-stats-btn gitem-back" onclick="closeItemStats()">‹ כל המוצרים</button>` + _itemStatsHtml(log, _gstatItem, now);
    return;
  }
  const stats = _groceryStats(log, now).sort((a, b) => b.perMonth - a.perMonth);
  if (!log.trips.n || !stats.length) {
    box.innerHTML = `<div class="empty">עוד אין מספיק קניות. אחרי כמה קניות (״סיימתי קניות״) יופיעו כאן הנתונים.</div>`;
    return;
  }
  // trips per month, last 6 months
  const months = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); months.push(d); }
  const counts = months.map(m => log.trips.byMonth[_plMonth(m.getTime())] || 0);
  const maxC = Math.max(1, ...counts);
  const fmtRate = r => r >= 1.5 ? `${Math.round(r * 10) / 10} פעמים בחודש` : r >= 0.75 ? 'בערך פעם בחודש'
    : r >= 0.2 ? `פעם ב-${Math.max(2, Math.round(1 / r))} חודשים` : 'לעתים רחוקות';
  box.innerHTML = `
    <div class="gstat-summary">
      <div><b>${log.trips.n}</b><span>קניות</span></div>
      <div><b>${(log.trips.n / Math.max(1, (now - log.trips.first) / (30.4 * 864e5))).toFixed(1).replace('.0', '')}</b><span>קניות בחודש</span></div>
      <div><b>${stats.length}</b><span>מוצרים שונים</span></div>
    </div>
    ${_spendHtml(log, now)}
    <div class="gstat-label">קניות בחודש</div>
    <div class="gstat-bars">${months.map((m, i) => `<div class="gstat-bar"><span class="gstat-bar-n">${counts[i] || ''}</span>
      <div class="gstat-bar-fill" style="height:${Math.round(counts[i] / maxC * 100)}%"></div>
      <span class="gstat-bar-m">${m.toLocaleDateString('he-IL', { month: 'short' })}</span></div>`).join('')}</div>
    <div class="gstat-label">המוצרים שלכם <span class="gstat-hint">· לחצו על מוצר לפרטים</span></div>
    <input class="pool-search gstat-search" type="search" placeholder="חיפוש מוצר..." value="${esc(_gstatQuery)}" oninput="onGstatSearch(this.value)">
    <div class="gstat-list">${stats.map(x => `<div class="gstat-row" data-key="${esc(_plKey(x.name))}" onclick="openItemStats(this.dataset.key)">
      <div class="gstat-name">${esc(x.name)}${x.season === 'winter' ? ' <span class="gstat-season">❄️ בעיקר בחורף</span>' : x.season === 'summer' ? ' <span class="gstat-season">☀️ בעיקר בקיץ</span>' : ''}${x.due ? ' <span class="gstat-due">כדאי לקנות</span>' : ''}</div>
      <div class="gstat-meta">${fmtRate(x.perMonth)}${x.n >= 3 && x.gap ? ' · ' + _fmtEvery(x.gap) : ''} · בד״כ ${Math.round(x.qty * 10) / 10} יח׳ · לאחרונה ${_fmtAgo(x.since)}${x.lastPrice != null ? ` · ₪${x.lastPrice.toFixed(2)}` : ''}</div>
    </div>`).join('')}</div>`;
  if (_gstatQuery) onGstatSearch(_gstatQuery);
}

function _histEntryHtml(entry, searchTerm) {
  const d = new Date(entry.ts);
  const timeStr = d.toLocaleTimeString(t('locale'), { hour:'2-digit', minute:'2-digit' });
  const datePrefix = searchTerm
    ? `<span class="hist-search-date">${d.toLocaleDateString(t('locale'), { day:'numeric', month:'short', year:'numeric' })} · </span>`
    : '';
  const emoji = getEmoji(entry.by) || '🛒';

  const hl = name => {
    if (!searchTerm) return esc(name);
    const lo = name.toLowerCase(), idx = lo.indexOf(searchTerm);
    if (idx === -1) return esc(name);
    return esc(name.slice(0, idx))
      + `<mark>${esc(name.slice(idx, idx + searchTerm.length))}</mark>`
      + esc(name.slice(idx + searchTerm.length));
  };

  const boughtHtml = entry.bought.map(x =>
    `<span class="hist-item"><bdi>${hl(x.name)}</bdi><span class="hist-qty">${fmtQty(x.qty, x.qtyType)}</span></span>`
  ).join('<span class="hist-sep"> · </span>');
  const missedHtml = entry.missed.length
    ? `<div class="hist-missed-text"><span class="hist-missed-label">${t('historyMissed')}:</span> `
      + entry.missed.map(x => hl(x.name)).join(', ')
      + `</div>`
    : '';

  const money = entry.paid != null ? `<span class="hist-paid">🧾 ₪${Number(entry.paid).toFixed(2)}</span>`
    : entry.est != null ? `<span class="hist-paid hist-est">~₪${Number(entry.est).toFixed(2)}</span>` : '';
  return `<div class="hist-entry">
    <div class="hist-header">
      <span class="hist-who">${emoji} ${esc(entry.by)}</span>
      <span class="hist-when">${datePrefix}${timeStr}${money}</span>
    </div>
    <div class="hist-items-text">${boughtHtml}</div>
    ${missedHtml}
  </div>`;
}

function renderShoppingHistory() {
  const list = el('historyList');
  if (!list) return;
  if (!S.shoppingHistory.length) {
    list.innerHTML = `<div class="empty">${t('shoppingHistoryEmpty')}</div>`;
    return;
  }

  const search = _historySearch;

  // ── Search mode: flat results ──────────────────────────
  if (search) {
    const results = S.shoppingHistory.filter(e =>
      [...e.bought, ...e.missed].some(x => x.name.toLowerCase().includes(search))
    );
    if (!results.length) {
      list.innerHTML = `<div class="empty">לא נמצא "${esc(search)}" בהיסטוריה</div>`;
      return;
    }
    list.innerHTML = `<div class="hist-search-count">${results.length} תוצאות</div>`
      + results.map(e => _histEntryHtml(e, search)).join('');
    return;
  }

  // ── Grouped by date ────────────────────────────────────
  const groups = new Map();
  S.shoppingHistory.forEach(entry => {
    const key = new Date(entry.ts).toLocaleDateString(t('locale'), { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  });

  let html = '';
  groups.forEach((entries, key) => {
    const expanded = _expandedHistoryDates.has(key);
    const count = entries.length;
    html += `<div class="hist-date-header" data-datekey="${esc(key)}" onclick="toggleHistoryDate(this)">
      <span class="cat-chevron">${expanded ? '▾' : '▴'}</span>
      <span class="hist-date-label">${key}</span>
      <span class="hist-date-count">${count} ${count > 1 ? 'קניות' : 'קנייה'}</span>
    </div>`;
    if (expanded) html += entries.map(e => _histEntryHtml(e, '')).join('');
  });
  list.innerHTML = html;
}

// ════════════════════════════════════════
//  HOMEWORK
// ════════════════════════════════════════
let _hwHistOpen = false;
let _hwSearch = '';
let _hwSubjectFilter = null;
let _hwScope = 'personal'; // 'personal' | 'class' — class only selectable when Webtop isn't managing class homework
let _hwAddOpen = false; // add-homework form is collapsed behind a FAB, like Lists/Community

function hwFabClick() {
  // The FAB shows ✕ while the add form is open: tapping it closes the form (both with and
  // without the class/personal picker — it used to reopen the form when Webtop sync was on)
  if (_hwAddOpen) { _hwAddOpen = false; _hwHidePicker(); renderHomework(); return; }
  if (!S.child || !(isParent() || S.child === S.user)) return;
  const scopeAllowed = isParent() && !_classHwSynced(S.child);
  if (!scopeAllowed) { _hwScopePick('personal'); _hwOpenAddForm(); return; }
  const picker = el('hwFabPicker');
  if (!picker) return;
  if (picker.classList.contains('open')) { _hwHidePicker(); return; }
  picker.innerHTML = `
    <button class="comm-fab-pick-item" onclick="_hwFabPick('class')">🏫 שיעורי בית כיתתיים</button>
    <button class="comm-fab-pick-item" onclick="_hwFabPick('personal')">שיעורים אישיים</button>
  `;
  picker.classList.add('open');
  el('hwFab')?.classList.add('chore-fab-open');
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!el('hwFabWrap')?.contains(e.target)) { _hwHidePicker(); document.removeEventListener('click', _h); }
    });
  }, 0);
}

function _hwFabPick(scope) {
  _hwHidePicker();
  _hwScopePick(scope);
  _hwOpenAddForm();
}

function _hwHidePicker() {
  el('hwFabPicker')?.classList.remove('open');
  el('hwFab')?.classList.remove('chore-fab-open');
}

function _hwOpenAddForm() {
  _hwAddOpen = true;
  renderHomework();
  setTimeout(() => {
    el('addHwForm')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    el('hwDesc')?.focus();
  }, 50);
}

function fmtDoneAt(ts) {
  if (!ts) return '';
  const d = new Date(ts), now = new Date();
  if (d.toDateString() === now.toDateString())
    return d.toLocaleTimeString(t('locale'), {hour:'2-digit', minute:'2-digit'});
  return d.toLocaleDateString(t('locale'), {month:'short', day:'numeric'});
}

// Synced homework that arrived while the homework tab is open (another parent's sync reaches the
// class, or this phone's own sync) emerges: an animation, a "חדש" tag for a minute, and a toast.
// The first render of a kid's list only records what's there.
const _hwSyncedSeen = {};   // kid → Set of sync ids already shown
const _hwSyncedNewAt = {};  // sync id → when it emerged
function _hwFreshSynced(kid, list) {
  const ids = list.map(_hwSyncId);
  const seen = _hwSyncedSeen[kid];
  const now = Date.now();
  let added = [];
  if (seen) {
    added = ids.filter(id => !seen.has(id));
    added.forEach(id => { _hwSyncedNewAt[id] = now; seen.add(id); });
    if (added.length && S.tab === 'homework') {
      showToast(added.length === 1 ? '📥 נוסף שיעור בית חדש' : `📥 נוספו ${added.length} שיעורי בית חדשים`, 'success');
    }
  } else {
    _hwSyncedSeen[kid] = new Set(ids);
  }
  // emerge: animate now (this render only); tagged: "חדש" for a minute (re-renders keep it, still)
  return { emerge: new Set(added), tagged: new Set(ids.filter(id => now - (_hwSyncedNewAt[id] || 0) < 60000)) };
}

function setHwSearch(val) { _hwSearch = val; renderHomework(); }

// ── Each kid's school system ──
// Which system (Webtop / Mashov) a kid's homework comes from: their own mapping; else a
// sibling at the same school whose system is known; else what the kid's class syncs from.
const _SYS = {
  webtop: { icon: '📡', name: 'Webtop', from: 'מ-Webtop', to: 'ל-Webtop' },
  mashov: { icon: '📘', name: 'משו״ב', from: 'ממשו״ב', to: 'למשו״ב' },
};
const _sysOn = sys => featureOn(sys === 'mashov' ? 'mashovConnection' : 'webtopConnection');
function _kidSystem(kidName) {
  const m = getMembers().find(x => x.name === kidName);
  if (!m) return null;
  const own = x => (x.mashovChildId && _sysOn('mashov')) ? 'mashov' : (x.webtopClassCode && _sysOn('webtop')) ? 'webtop' : null;
  if (own(m)) return own(m);
  const norm = v => String(v || '').trim().replace(/\s+/g, ' ');
  const sameSchool = x => x !== m && x.role === 'kid' && x.school && m.school
    && norm(x.school.city) === norm(m.school.city) && norm(x.school.name) && norm(x.school.name) === norm(m.school.name);
  const sib = getMembers().find(x => sameSchool(x) && own(x));
  if (sib) return own(sib);
  const cid = m.school ? classIdFor(m.school) : null;
  const src = (_commCache[cid]?.syncedHw || []).map(h => h.source).find(x => x === 'mashov' || x === 'webtop');
  return src && _sysOn(src) ? src : null;
}

// ── Kid's school details from the school system ──
// After a Webtop / Mashov sync (Android app), the kid's school is known by its Ministry code,
// and their grade and class number come with it. The server turns the code into the official
// school name and city (resolveSchoolCode — which also adds them to the pickers with no approval);
// when that differs from the kid's school details, the parent gets a one-tap card to update them.
const _schoolByCode = {};   // semel → {name, city} | null (not in the official list)
function _kidSyncedSchool(kidName) {
  if (!_isNativeApp()) return null;
  const m = getMembers().find(x => x.name === kidName);
  const sys = m && _kidSystem(kidName);
  let semel = '', grade = null, classNum = '';
  if (sys === 'mashov' && m.mashovChildId) {
    const c = _msLoad('children', {})[String(m.mashovChildId).toLowerCase()];
    if (!c) return null;
    semel = c.semel || ''; grade = _gradeToNum(c.classCode); classNum = c.classNum || '';
  } else if (sys === 'webtop' && m.webtopClassCode) {
    const w = _wtLoad('school', {});
    semel = w.semel || ''; grade = _gradeToNum(m.webtopClassCode); classNum = w.classes?.[m.webtopClassCode]?.classNum ?? '';
  }
  if (!semel) return null;
  return { sys, semel: String(semel), grade: grade ? GRADE_OPTIONS[grade] || '' : '', classNum: String(classNum || '') };
}
async function _resolveSchoolCode(semel, extra) {
  const r = (await fbFunctions.httpsCallable('resolveSchoolCode')({ semel, ...(extra || {}) })).data || {};
  _schoolByCode[semel] = r.found ? { name: r.name, city: r.city } : null;
  return _schoolByCode[semel];
}
const _schoolSuggestKey = kidName => `familyhub_schoolsugg_${S.uid}_${kidName}`;
// The word for this kid's gender: male / female / both ("לומד/ת") when it isn't set
const _kidG = name => { const x = getMembers().find(m => m.name === name)?.gender;
  return (male, female, both) => x === 'boy' || x === 'male' ? male : x === 'girl' || x === 'female' ? female : both; };
function _renderHwSchoolSuggest(kidName) {
  const box = el('hwSchoolSuggest');
  if (!box) return;
  const hide = () => { box.style.display = 'none'; box.innerHTML = ''; };
  const sync = isParent() && kidName ? _kidSyncedSchool(kidName) : null;
  if (!sync) return hide();
  const g = _kidG(kidName);
  if (!(sync.semel in _schoolByCode)) {
    hide();
    _resolveSchoolCode(sync.semel).then(() => { if (S.child === kidName) _renderHwSchoolSuggest(kidName); }).catch(() => {});
    return;
  }
  const off = _schoolByCode[sync.semel];
  if (!off) return hide();
  const m = getMembers().find(x => x.name === kidName);
  const cur = m?.school || {};
  const next = { city: off.city, name: off.name, grade: sync.grade || cur.grade || '', classNum: sync.classNum || cur.classNum || '' };
  const same = cur.city === next.city && cur.name === next.name && (cur.grade || '') === next.grade && (cur.classNum || '') === next.classNum;
  const sig = [sync.semel, next.grade, next.classNum].join('|');
  let dismissed = '';
  try { dismissed = localStorage.getItem(_schoolSuggestKey(kidName)) || ''; } catch (e) {}
  if ((same && !m?.schoolPending) || dismissed === sig) return hide();
  const cls = next.grade ? ` · כיתה ${esc(next.grade)}${next.classNum ? "'" + esc(next.classNum) : ''}` : '';
  const kind = _schoolChangeKind(cur, next);
  const clsTxt = x => x.grade ? x.grade + (x.classNum ? "'" + x.classNum : '') : '—';
  const rows = !cur.city ? [] : [
    ['עיר', cur.city, next.city, _placeKey(cur.city) === _placeKey(next.city)],
    ['בית ספר', cur.name, next.name, _placeKey(cur.name) === _placeKey(next.name)],
    ['כיתה', clsTxt(cur), clsTxt(next), clsTxt(cur) === clsTxt(next)],
  ].filter(([, a, b]) => (a || '') !== (b || ''));
  const sysName = _SYS[sync.sys].name;
  box.style.display = '';
  box.innerHTML = `<div class="hw-school-sugg">
    <div class="hw-school-sugg-txt">🏫 לפי ${sysName}, ${esc(kidName)} ${g('לומד','לומדת','לומד/ת')} ב<b>${esc(next.name)}</b>, ${esc(next.city)}${cls}</div>
    ${rows.length ? `<div class="hw-school-diff">
      <div class="hw-school-diff-h"><span></span><span>רשום אצלנו</span><span>ב-${esc(sysName)}</span></div>
      ${rows.map(([l, a, b, spell]) => `<div class="hw-school-diff-r${spell ? ' spell' : ''}"><span>${l}</span><span>${esc(a || '—')}</span><b>${esc(b || '—')}</b></div>`).join('')}
    </div>` : ''}
    <div class="hw-school-sugg-sub">${cur.city ? (kind === 'spelling' ? 'אותו בית ספר ואותה כיתה — רק כתוב אחרת. לעדכן?' : 'זה שונה ממה שרשום אצלנו — לעדכן?') : `לעדכן את פרטי בית הספר? כך ${esc(kidName)} ${g('מצטרף','מצטרפת','מצטרף/ת')} לכיתה ב-FamilyHub.`}
      <button class="hw-school-why" onclick="_schoolChangeWhy('${esc(kidName)}')">מה זה אומר?</button></div>
    ${kind === 'spelling' ? '' : _classNoticeHtml()}
    <div class="hw-school-sugg-btns">
      <button class="hw-resync-btn" onclick="_applySyncedSchool('${esc(kidName)}')">✓ עדכון</button>
      <button class="hw-wiz-later" onclick="_dismissSchoolSuggest('${esc(kidName)}','${esc(sig)}')">לא עכשיו</button>
    </div>
  </div>`;
}
// What "update" would change: 'new' (no school yet), 'spelling' (written differently, the same class
// in the app — spaces), 'similar' (same city and class, a school name that looks like another spelling
// of the same one — which in the app is another class) or 'move' (another school or class)
function _schoolChangeKind(cur, next) {
  if (!cur?.city) return 'new';
  const sameCls = (cur.grade || '') === (next.grade || '') && (cur.classNum || '') === (next.classNum || '');
  const sameCity = _placeKey(cur.city) === _placeKey(next.city);
  if (classIdFor(cur) && classIdFor(cur) === classIdFor(next)) return 'spelling'; // the same class in the app too
  if (sameCls && sameCity && _namesAlike(cur.name, next.name)) return 'similar';   // incl. ע"ש / ע״ש: in the app, another class
  return 'move';
}
// Two school names that differ by a letter or two (אינשטיין / איינשטיין), or one inside the other
// ("אריק איינשטיין" / "בית ספר אריק איינשטיין")
function _namesAlike(a, b) {
  const n = s => _placeKey(s).replace(/^(בית ספר|בי"ס|ביה"ס|בית הספר)\s*/, '').replace(/[\s"'-]/g, '');
  const x = n(a), y = n(b);
  if (!x || !y) return false;
  if (x.includes(y) || y.includes(x)) return true;
  if (Math.abs(x.length - y.length) > 2) return false;
  let prev = Array.from({ length: y.length + 1 }, (_, i) => i);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[y.length] <= 2;
}
function _schoolChangeWhy(kidName) {
  const sync = _kidSyncedSchool(kidName), off = sync && _schoolByCode[sync.semel];
  const m = getMembers().find(x => x.name === kidName);
  if (!off || !m) return;
  const cur = m.school || {};
  const next = { city: off.city, name: off.name, grade: sync.grade || cur.grade || '', classNum: sync.classNum || cur.classNum || '' };
  const kind = _schoolChangeKind(cur, next), k = esc(kidName), sysName = _SYS[sync.sys].name, g = _kidG(kidName);
  const li = a => `<ul class="hw-why-list">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const keep = `שיעורי הבית שהוספתם בעצמכם, ושיעורים שכבר סומנו כבוצעו — נשארים.`;
  const moveList = [
    `${k} ${g('עובר','עוברת','עובר/ת')} לכיתה החדשה בקהילה — עם ההודעות והמשפחות שלה. משפחות בכיתה הקודמת כבר לא יראו את ${k} אצלן.`,
    `שיעורי הבית שהגיעו מ-${sysName} לכיתה הקודמת יורדו מהרשימה; של הכיתה החדשה יגיעו בסנכרון הבא.`,
    keep,
  ];
  const body = {
    new: `<b>מה יקרה?</b>${li([`פרטי בית הספר של ${k} יירשמו לפי ${sysName}.`, `${k} ${g('יצטרף','תצטרף','יצטרף/תצטרף')} לכיתה בקהילה — עם ההודעות, המשפחות ושיעורי הבית המשותפים שלה.`, keep])}`,
    spelling: `<b>רק כתיב שונה</b><p class="hw-why-p">זה אותו בית ספר ואותה כיתה, רק כתובים קצת אחרת (למשל רווחים).</p>${li([`הפרטים יירשמו בכתיב של ${sysName}.`, `${k} ${g('נשאר','נשארת','נשאר/ת')} באותה כיתה בקהילה, עם אותן משפחות.`, `שיעורי הבית לא משתנים.`])}<p class="hw-why-p">אפשר לעדכן בלי חשש.</p>`,
    similar: `<b>נראה כמו כתיב אחר של אותו בית ספר</b><p class="hw-why-p">אבל באפליקציה כל כתיב הוא כיתה נפרדת, ולכן העדכון יעביר את ${k} לכיתה כפי שהיא כתובה ב-${sysName} — שם נמצאות המשפחות שמסונכרנות מ-${sysName}:</p>${li(moveList)}`,
    move: `<b>${k} ${g('יעבור','תעבור','יעבור/תעבור')} לכיתה אחרת</b>${li(moveList)}<p class="hw-why-p">אם ${sysName} צודק — עדכנו. אם מה שרשום אצלכם נכון — "לא עכשיו", וההודעה לא תופיע שוב עד שהפרטים ב-${sysName} ישתנו.</p>`,
  }[kind];
  _alert(`<div class="hw-why">${body}</div>`, { okLabel: 'הבנתי' });
}
function _dismissSchoolSuggest(kidName, sig) {
  try { localStorage.setItem(_schoolSuggestKey(kidName), sig); } catch (e) {}
  _renderHwSchoolSuggest(kidName);
}
async function _applySyncedSchool(kidName) {
  const sync = _kidSyncedSchool(kidName);
  const old = getMembers().find(x => x.name === kidName);
  if (!sync || !old) return;
  try {
    const off = await _resolveSchoolCode(sync.semel, old.schoolPending ? { dropPendingId: old.schoolPending, kidName } : null);
    if (!off) return;
    const oldSchool = old.school;
    const school = { city: off.city, name: off.name, grade: sync.grade || oldSchool?.grade || '', classNum: sync.classNum || oldSchool?.classNum || '' };
    const members = getMembers().map(m => {
      if (m.name !== kidName) return m;
      const u = { ...m, school, schoolSemel: sync.semel };
      delete u.schoolPending;
      return u;
    });
    const hwPurgeExtra = _classChanged(oldSchool, school) ? purgeKidHomework(kidName, members, old.webtopClassCode) : {};
    if (familyData) familyData.members = members;
    await fbDb.collection('families').doc(S.uid).update({ members, homework: S.homework, ...hwPurgeExtra });
    _cachedCities = null; _cachedSchools = {}; // the official school was just added to the pickers
    await syncKidClass(kidName, school, oldSchool, 'kid');
    showToast(`✓ פרטי בית הספר של ${kidName} עודכנו`, 'success');
    renderMgmtMembers(); renderAll();
  } catch (e) {
    console.error('applySyncedSchool:', e);
    showToast('העדכון נכשל — נסו שוב', 'error');
  }
}

// ── "Homework isn't syncing" banner ──
// A class's synced homework doesn't depend on one family: the server stamps the class whenever any
// family in it syncs (lastSyncAt). When that's older than HW_STALE_HOURS, every parent of a kid in
// the class sees this banner, and whoever notices can connect their own Webtop / Mashov login and
// carry on syncing for the whole class. Also when this phone's own login expired (Android app).
// Kids without a class (no school details) fall back to the family's own last sync.
const HW_STALE_HOURS = 48;
function _kidSyncProblem(kidName) {
  const m = getMembers().find(x => x.name === kidName);
  const sys = m && _kidSystem(kidName);
  if (!sys) return null;
  const linked = sys === 'mashov'
    ? !!(m.mashovChildId && familyData?.mashovStudents?.[m.mashovChildId])
    : !!(m.webtopClassCode && (familyData?.webtopLinkedAt || Object.keys(familyData?.webtopStudents || {}).length));
  const stale = t => !t || Date.now() - t > HW_STALE_HOURS * 3600e3;
  const expired = linked && _isNativeApp() && (sys === 'mashov' ? _msLoad('expired', false) : _wtLoad('expired', false));
  const own = (sys === 'mashov' ? _mashovUpdatedAt : _webtopUpdatedAt)?.getTime?.() || null;
  const cid = m.school ? classIdFor(m.school) : null;
  const c = cid ? _commCache[cid] : null;
  if (c && c.loadedAt != null && (c.syncConnected || (c.syncedHw || []).length)) {
    // The class syncs: judge by the class (newest of its stamp and this family's own sync)
    const at = Math.max(c.lastSyncAt || 0, linked ? (own || 0) : 0) || null;
    if (!at && !linked) return null; // no stamp yet (before this was tracked) — don't guess
    if (expired || stale(at)) return { sys, expired, at: at ? new Date(at) : null, linked, cls: true };
    return null;
  }
  if (!linked) return null; // not connected at all — the "connect your class" card covers that
  return (expired || stale(own)) ? { sys, expired, at: own ? new Date(own) : null, linked, cls: false } : null;
}
function _renderHwResync(kidName) {
  const box = el('hwResyncBanner');
  if (!box) return;
  const p = isParent() && kidName ? _kidSyncProblem(kidName) : null;
  box.style.display = p ? '' : 'none';
  if (!p) { box.innerHTML = ''; return; }
  const S_ = _SYS[p.sys];
  const when = p.at ? p.at.toLocaleString(t('locale'), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  const msg = p.expired
    ? `ההתחברות ${S_.to} פגה — שיעורי הבית של ${esc(kidName)} לא מתעדכנים`
    : p.cls
      ? `שיעורי הבית של הכיתה של ${esc(kidName)} ${S_.from} לא התעדכנו${when ? ' מאז ' + when : ''}. אפשר להתחבר ולהמשיך את הסנכרון לכל הכיתה.`
    : when ? `שיעורי הבית של ${esc(kidName)} ${S_.from} לא סונכרנו מאז ${when}`
    : `שיעורי הבית של ${esc(kidName)} ${S_.from} עוד לא סונכרנו`;
  const btn = p.linked ? `התחברות מחדש ${S_.to}` : `התחברות ${S_.to}`;
  box.innerHTML = `<div class="hw-resync">
    <div class="hw-resync-txt">⚠️ ${msg}</div>
    <button class="hw-resync-btn" onclick="_hwResync('${p.sys}')">${_isNativeApp() ? '🔄' : '🔗'} ${btn}</button>
  </div>`;
}
// Android app: try a sync with the saved login first; open the login screen if it has expired.
// Website: the connection is made from the app or the Chrome extension — open connected apps.
async function _hwResync(sys) {
  if (!_isNativeApp()) return openConnectedApps(sys);
  const ms = sys === 'mashov', load = ms ? _msLoad : _wtLoad;
  const known = Object.keys(load(ms ? 'children' : 'students', {})).length > 0;
  if (known && !load('expired', false)) await (ms ? mashovAppSync({ manual: true }) : webtopAppSync({ manual: true }));
  if (!known || load('expired', false)) await (ms ? mashovAppConnect() : webtopAppConnect());
  renderHomework();
}

// ── "Connect your class" wizard ──
// One family's Webtop / Mashov connection syncs homework for the whole class (shared via
// onFamilySyncedHomework). While no family in a kid's class has connected, parents see this
// card on the homework tab; it goes away once anyone in the class connects — themselves included.
const _hwWizardSnoozed = {}; // cid → true: "later" hides it until the app is reopened
let _hwWizardPick = null;     // 'webtop' | 'mashov' once a system was chosen, 'ask' to choose again
let _hwWizardKid = null;      // the pick belongs to this kid
function _classSyncCovered(kidName) {
  const m = getMembers().find(x => x.name === kidName);
  const cid = m?.school ? classIdFor(m.school) : null;
  if (!cid) return true;                       // no class to share with — nothing to offer
  const c = _commCache[cid];
  if (!c || c.loadedAt == null) return true;   // not loaded yet: don't flash the card
  if (c.syncConnected || (c.syncedHw || []).length) return true;
  const linked = !!(familyData?.webtopLinkedAt || Object.keys(familyData?.webtopStudents || {}).length
    || Object.keys(familyData?.mashovStudents || {}).length);
  return linked && !!_kidSyncCodeByName(kidName);
}
function _renderHwConnectWizard(kidName) {
  const box = el('hwConnectWizard');
  if (!box) return;
  if (kidName !== _hwWizardKid) { _hwWizardKid = kidName; _hwWizardPick = null; } // each kid has their own system
  const m = kidName ? getMembers().find(x => x.name === kidName) : null;
  const cid = m?.school ? classIdFor(m.school) : null;
  const systems = [
    featureOn('webtopConnection') && { key: 'webtop', icon: '📡', name: 'Webtop' },
    featureOn('mashovConnection') && { key: 'mashov', icon: '📘', name: 'משו״ב' },
  ].filter(Boolean);
  const show = isParent() && cid && systems.length && !_hwWizardSnoozed[cid] && !_classSyncCovered(kidName);
  box.style.display = show ? '' : 'none';
  if (!show) { box.innerHTML = ''; return; }
  const native = _isNativeApp();
  // The kid's own school system when known (e.g. a sibling at the same school is on Mashov)
  const pick = systems.find(x => x.key === _hwWizardPick)
    || (_hwWizardPick === null && systems.find(x => x.key === _kidSystem(kidName)))
    || (systems.length === 1 ? systems[0] : null);
  const cls = m.school.grade ? `כיתה ${esc(m.school.grade)}${m.school.classNum ? "'" + esc(m.school.classNum) : ''}` : 'הכיתה';
  let step;
  if (!pick) {
    step = `<div class="hw-wiz-q">באיזו מערכת בית הספר משתמש?</div>
      <div class="hw-wiz-choices">${systems.map(x =>
        `<button class="hw-wiz-choice" onclick="_hwWizardChoose('${x.key}')">${x.icon} ${x.name}</button>`).join('')}</div>`;
  } else {
    const how = native
      ? (pick.key === 'webtop'
          ? 'נפתח את Webtop — התחברו כרגיל ופתחו את דף שיעורי הבית של כל ילד/ה פעם אחת.'
          : 'נפתח את משו״ב — התחברו עם פרטי ההורה.')
      : 'החיבור נעשה מאפליקציית FamilyHub לאנדרואיד, או מהמחשב עם תוסף FamilyHub ל-Chrome. פרטים באפליקציות מחוברות.';
    step = `<div class="hw-wiz-q">${pick.icon} חיבור ${pick.name}</div>
      <div class="hw-wiz-how">${how}</div>
      <div class="hw-wiz-choices">
        <button class="hw-wiz-go" onclick="_hwWizardConnect('${pick.key}')">${native ? '🔗 התחברות' : '🔗 לאפליקציות מחוברות'}</button>
        ${systems.length > 1 ? `<button class="hw-wiz-back" onclick="_hwWizardChoose(null)">החלפת מערכת</button>` : ''}
      </div>`;
  }
  box.innerHTML = `<div class="card hw-wiz">
    <div class="hw-wiz-title">🔗 חברו את ${cls} לשיעורי הבית של בית הספר</div>
    <div class="hw-wiz-text">אף הורה ב${cls} של ${esc(kidName)} עוד לא חיבר את מערכת בית הספר. מספיק שהורה אחד יתחבר —
      ושיעורי הבית יסונכרנו אוטומטית לכל המשפחות בכיתה, וכל משפחה מסמנת לעצמה.</div>
    ${step}
    <button class="hw-wiz-later" onclick="_hwWizardSnooze('${esc(cid)}')">אחר כך</button>
  </div>`;
}
function _hwWizardChoose(key) { _hwWizardPick = key || 'ask'; _renderHwConnectWizard(S.child); }
function _hwWizardSnooze(cid) { _hwWizardSnoozed[cid] = true; _renderHwConnectWizard(S.child); }
function _hwWizardConnect(key) {
  if (_isNativeApp()) return key === 'mashov' ? mashovAppConnect() : webtopAppConnect();
  openConnectedApps(key);
}

function renderHomework(){
  if (!isParent() && S.child !== S.user) { S.child = S.user; }
  const kids=isParent()?getKids():getKids().filter(k=>k===S.user);
  const childTabsEl=el('childTabsContainer');
  const showKidChips = kids.length >= 2;
  childTabsEl.style.display = showKidChips ? '' : 'none';
  if (showKidChips) { childTabsEl.innerHTML = _hwKidChipsHtml(kids); _applyChipsSpread('childTabsContainer'); }

  // Scope toggle: parents only, and only when Webtop isn't the source of class homework
  const scopeEl = el('hwScopeSeg');
  const scopeAllowed = isParent() && !_classHwSynced(S.child);
  if (scopeEl) scopeEl.style.display = scopeAllowed ? '' : 'none';
  if (!scopeAllowed) _hwScope = 'personal';

  _renderHwConnectWizard(S.child);
  _renderHwResync(S.child);
  _renderHwSchoolSuggest(S.child);

  // Search bar
  const searchBar = el('hwSearchBar');
  const searchInput = el('hwSearchInput');
  if (searchBar) {
    searchBar.style.display = '';
    if (searchInput && searchInput !== document.activeElement) searchInput.value = _hwSearch;
  }
  const sq = _hwSearch.toLowerCase();

  // Build full (unfiltered) lists first for subject chip computation
  const childMember = S.child ? getMembers().find(m=>m.name===S.child) : null;
  // Class homework is shared cross-family per actual class (city+school+grade+classNum),
  // not family-wide — a kid only ever sees their own class's homework, not a sibling's.
  const classCid = childMember?.school ? classIdFor(childMember.school) : null;
  if (classCid && !_commCache[classCid]) {
    loadCommunityData([childMember]).then(() => { if (S.tab === 'homework') renderHomework(); });
  }
  let classHw = classCid ? (_commCache[classCid]?.homework || []).filter(h => !_classHwExpired(h)) : [];
  const _wtLive = _syncedHw().filter(h => !_classHwExpired(h));
  const allPending=S.child
    ? S.homework.filter(h=>(!h.scope||h.scope==='personal')&&h.child===S.child&&!h.done)
    : [];

  // Base webtop list filtered by child/classCode only (no subject/search yet)
  const childClassCode = _kidSyncCode(childMember);
  const childOnMashov = String(childClassCode || '').startsWith(_MASHOV_PREFIX);
  const anyMapped = getKids().some(k => _kidSyncCodeByName(k));
  // This family's checks: done synced items move to the "done homework" section
  const allWtHw = _syncedHwForChild(S.child, _wtLive).filter(h => !_syncedDoneVal(h));

  // Subject filter chips — union of subjects across active AND history (all three sections)
  const subjChipsEl=el('hwSubjectChips');
  if(subjChipsEl){
    const allPersonal=S.child
      ? S.homework.filter(h=>(!h.scope||h.scope==='personal')&&h.child===S.child)
      : [];
    const _subjByKey=new Map();
    [...classHw,...allPersonal,..._syncedHwForChild(S.child, _wtLive)].forEach(h=>{const k=_hwSubjShownKey(h.subject);if(k&&!_subjByKey.has(k))_subjByKey.set(k,String(h.subject).trim());});
    const allSubjs=[..._subjByKey.values()];
    if(allSubjs.length>1){
      if(_hwSubjectFilter&&!_subjByKey.has(_hwSubjShownKey(_hwSubjectFilter)))_hwSubjectFilter=null;
      subjChipsEl.style.display='';
      subjChipsEl.innerHTML=allSubjs.map(s=>
        `<div class="hw-subj-chip${_hwSubjectFilter===s?' active':''}" style="${webtopSubjectStyle(s)}" onclick="switchHwSubject('${esc(s)}')">${esc(subjectLabel(s))}</div>`
      ).join('');
    } else {
      subjChipsEl.style.display='none';
      _hwSubjectFilter=null;
    }
  }

  // Apply subject filter + text search to all three sections
  if(_hwSubjectFilter) classHw=classHw.filter(h=>_hwSameSubj(h.subject,_hwSubjectFilter));
  let pending=_hwSubjectFilter ? allPending.filter(h=>_hwSameSubj(h.subject,_hwSubjectFilter)) : allPending;
  let wtHw=_hwSubjectFilter ? allWtHw.filter(h=>_hwSameSubj(h.subject,_hwSubjectFilter)) : allWtHw;

  if (sq) {
    classHw = classHw.filter(h =>
      (h.desc||'').toLowerCase().includes(sq) ||
      subjectLabel(h.subject).toLowerCase().includes(sq)
    );
    pending = pending.filter(h =>
      (h.desc||'').toLowerCase().includes(sq) ||
      subjectLabel(h.subject).toLowerCase().includes(sq)
    );
    wtHw = wtHw.filter(h =>
      (h.text||'').toLowerCase().includes(sq) ||
      (h.subject||'').toLowerCase().includes(sq) ||
      (h.context||'').toLowerCase().includes(sq)
    );
  }

  // Once the current child has marked a class item done, it belongs in history only —
  // not left inline (struck-through) in the active class list.
  if (classCid && S.child) {
    const myDoneKey = classMemberId(S.uid, S.child);
    classHw = classHw.filter(h => !(h.doneBy && h.doneBy[myDoneKey]));
  }

  // Undated homework is assumed due at the subject's next lesson in this kid's class schedule
  const hwSchedule = classCid ? _commCache[classCid]?.schedule : null;
  classHw = _hwSmartSort(classHw, hwSchedule);
  // Personal homework: like the synced list — newest first, by the day it was added
  pending = _hwSortByAdded(pending);
  // Synced (Webtop / Mashov) homework: by the date it was given — the lesson date the school
  // system reports — newest first. Not by when it was imported; same-day items keep their order.
  wtHw = _hwSortByGiven(wtHw);

  // Webtop homework section
  const webtopSec=el('hwWebtopSection');
  const webtopListEl=el('hwWebtopList');
  if(webtopSec&&webtopListEl){
    // Header names the source: Mashov, Webtop, or both (parent view of kids on each).
    const hdrEl=el('hwWebtopHdr')?.querySelector('span');
    if(hdrEl){
      const hasM=wtHw.some(_isMashovItem), hasW=wtHw.some(h=>!_isMashovItem(h));
      hdrEl.textContent = (hasM&&!hasW)||(childOnMashov&&!wtHw.length) ? '📘 משו״ב — שיעורי בית מסונכרנים'
        : (hasM&&hasW) ? '📡 שיעורי בית מסונכרנים (Webtop · משו״ב)'
        : '📡 Webtop — שיעורי בית מסונכרנים';
    }
    if(!_anySyncEnabled()){
      webtopSec.style.display='none';
      const syncTimeEl=el('hwWebtopSyncTime');
      if(syncTimeEl) syncTimeEl.textContent='';
    } else {
      // Show a hint when homework exists but this child has no classCode mapping
      const noMapping = S.child && !childClassCode && anyMapped && _wtLive.length > 0;
      if(!wtHw.length && !noMapping){
        webtopSec.style.display='none';
        const syncTimeEl=el('hwWebtopSyncTime');
        if(syncTimeEl) syncTimeEl.textContent='';
      } else if (noMapping) {
        webtopSec.style.display='';
        const syncTimeEl=el('hwWebtopSyncTime');
        if(syncTimeEl) syncTimeEl.textContent='';
        webtopListEl.innerHTML = `<div class="empty" style="font-size:13px;padding:8px 0">לא משויך לכיתה — הגדר בהגדרות</div>`;
      } else {
        webtopSec.style.display='';
        const syncTimeEl=el('hwWebtopSyncTime');
        const _syncAt = childOnMashov ? _mashovUpdatedAt
          : (wtHw.every(_isMashovItem) ? _mashovUpdatedAt : _webtopUpdatedAt);
        if(syncTimeEl&&_syncAt){
          syncTimeEl.textContent=_syncAt.toLocaleString(t('locale'),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
        }
        // Items that arrived while this list was on screen (e.g. another parent's sync) emerge
        const fresh = _hwFreshSynced(S.child, wtHw);
        webtopListEl.innerHTML=wtHw.map(h=>{
          const isDone = !!_syncedDoneVal(h);
          const canToggle = _canToggleSynced(h);
          const sid = _hwSyncId(h), isNew = fresh.tagged.has(sid);
          return `<div class="hw-item hw-webtop-item${isDone?' hw-webtop-done':''}${fresh.emerge.has(sid)?' hw-emerge':''}">
            <div class="hw-head">
              ${canToggle
                ? `<div class="check-box${isDone?' done':''}" onclick="${_syncedToggleCall(h)}"></div>`
                : `<span class="hw-webtop-icon">${_isMashovItem(h)?'📘':'📡'}</span>`}
              <div class="hw-desc-text${isDone?' done':''}">${isNew?'<span class="hw-new-tag">חדש</span>':''}${_linkify(h.text)}</div>
              ${h.subject?`<span class="badge" style="${webtopSubjectStyle(h.subject)}">${esc(h.subject)}</span>`:''}
            </div>
            ${h.context?`<div class="hw-webtop-context">${esc(h.context)}</div>`:''}
            ${h.files?`<div class="hw-webtop-context">📎 ${h.files>1?`${h.files} קבצים מצורפים`:'קובץ מצורף'} — לצפייה במשו״ב</div>`:''}
            ${h.date?`<div class="hw-due">${fmtDate(h.date.slice(0,10))}</div>`:''}
          </div>`;
        }).join('');
      }
    }
  }

  // Class homework section — shared cross-family; done-state keyed per real kid (familyUid__kidName)
  const classSec=el('hwClassSection');
  const classListEl=el('hwClassList');
  if(classSec&&classListEl){
    if(!classHw.length){
      classSec.style.display='none';
    } else {
      classSec.style.display='';
      const child=S.child;
      const myKey = (classCid && child) ? classMemberId(S.uid, child) : null;
      const classmatesCount = (_commCache[classCid]?.classmates || []).length;
      const myKidsInClass = getKids().filter(k => classIdFor(getMembers().find(m=>m.name===k)?.school) === classCid).length;
      const totalInClass = classmatesCount + myKidsInClass;
      classListEl.innerHTML=classHw.map(h=>{
        const myDone=!!(myKey && h.doneBy && h.doneBy[myKey]);
        const can=child&&(isParent()||child===S.user);
        const doneCount=h.doneBy ? Object.values(h.doneBy).filter(Boolean).length : 0;
        const canDelete = isParent() && (isAdmin() || h.createdBy?.familyUid === S.uid);
        return `<div class="hw-item hw-class-item ${myDone?'hw-class-done':''}" data-hw-id="${h.id}">
          <div class="hw-head">
            <div class="check-box ${myDone?'done':''} ${can&&!myDone?'':'readonly'}" ${can&&!myDone?`onclick="toggleClassHW('${classCid}','${h.id}')"`:''}>
            </div>
            <div class="hw-desc-text ${myDone?'done':''}">${_linkify(h.desc)}</div>
            ${doneCount>0?`<span class="hw-done-count">${doneCount}/${totalInClass||1}</span>`:''}
            ${_hwSubjectCol(h)}
            ${canDelete?`<button class="del-btn" onclick="deleteClassHW('${classCid}','${h.id}')">${_ico.x}</button>`:''}
          </div>
          ${h.due?`<div class="hw-due">${t('hwDueLabel',fmtDate(h.due))}</div>`:''}
        </div>`;
      }).join('');
    }
  }

  if(!S.child){
    el('hwCardTitle').textContent=t('hwTitle','');
    el('hwList').innerHTML=`<div class="empty">${t('noKids')}</div>`;
    el('addHwForm').style.display='none';
    el('hwHistoryWrap').innerHTML='';
    const _hfw0=el('hwFabWrap'); if(_hfw0) _hfw0.style.display='none';
    _hwHidePicker();
    return;
  }
  el('hwCardTitle').textContent=t('hwTitle',S.child);
  const canAdd=isParent()||S.child===S.user;
  const _hfw=el('hwFabWrap');
  if(_hfw) _hfw.style.display=(S.tab==='homework'&&canAdd)?'':'none';
  el('hwFab')?.classList.toggle('chore-fab-open', !!_hwAddOpen);
  if(!canAdd){ _hwAddOpen=false; _hwHidePicker(); }
  el('addHwForm').style.display=(canAdd&&_hwAddOpen)?'':'none';

  el('hwList').innerHTML=pending.length?pending.map(h=>{
    const can=isParent()||h.child===S.user;
    return `<div class="hw-item" data-hw-id="${h.id}">
      <div class="hw-head">
        <div class="check-box ${can?'':'readonly'}" ${can?`onclick="toggleHW(${h.id})"`:''}>
        </div>
        <div class="hw-desc-text">${_linkify(h.desc)}</div>
        ${_hwSubjectCol(h)}
        ${isParent()?`<button class="del-btn" onclick="deleteHW(${h.id})">${_ico.x}</button>`:''}</div>
      ${h.due?`<div class="hw-due">${t('hwDueLabel',fmtDate(h.due))}</div>`:''}</div>`;
  }).join(''):`<div class="empty">${t('noHw')}</div>`;

  renderHwHistory(S.child);
}

// When a homework item was added (ms). Class items carry a Firestore timestamp; personal items
// use their creation time as their id.
function _hwCreatedMs(h) {
  const c = h?.createdAt;
  if (c?.toMillis) return c.toMillis();
  if (typeof c?.seconds === 'number') return c.seconds * 1000;
  if (typeof c === 'number') return c;
  if (typeof h?.id === 'number' && h.id > 1e12) return h.id;
  return null; // e.g. a class item just written here, before the server stamps it
}
const _hwLocalDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Subject names compared loosely: case, punctuation and spacing are ignored, and so are the
// Hebrew letters that spellings add or drop ("מתמטיקה" / "מתימטיקה").
const _hwSubjKey = x => String(x || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '').replace(/[יו]/g, '');
const _hwSubjShownKey = x => _hwSubjKey(subjectLabel(String(x || '').trim()));
const _hwSameSubj = (a, b) => _hwSubjShownKey(a) === _hwSubjShownKey(b);
// Does a schedule cell (free text typed by a parent) hold this homework subject's lesson?
function _hwLessonMatches(cell, subject) {
  const c = _hwSubjKey(cell);
  if (c.length < 2) return false;
  const known = getSubjects().find(x => x.name === subject || x.nameHe === subject);
  return [subject, known?.name, known?.nameHe].map(_hwSubjKey).filter(k => k.length >= 2)
    .some(k => c === k || c.includes(k) || k.includes(c));
}
const _HW_DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
// The first day after `fromMs` on which the class schedule has a lesson in `subject`
// (within a week — the schedule repeats weekly). null when the schedule doesn't say.
function _hwNextLessonDay(subject, fromMs, schedule) {
  if (!subject || !schedule?.grid) return null;
  const d = new Date(fromMs);
  for (let i = 1; i <= 7; i++) {
    d.setDate(d.getDate() + 1);
    if ((schedule.grid[_HW_DAY_KEYS[d.getDay()]] || []).some(cell => _hwLessonMatches(cell, subject))) return _hwLocalDay(d);
  }
  return null;
}
// Without a schedule to go by, homework with no due date is treated as due this many days after it was added.
const HW_ASSUMED_DAYS = 3;
// The day an item should be done by: its due date; for undated homework, the subject's next
// lesson after it was added, or failing that HW_ASSUMED_DAYS later.
function _hwTargetDay(h, schedule) {
  if (h.due) return h.due;
  const created = _hwCreatedMs(h) ?? Date.now();
  const lesson = _hwNextLessonDay(h.subject, created, schedule);
  if (lesson) return lesson;
  const d = new Date(created);
  d.setDate(d.getDate() + HW_ASSUMED_DAYS);
  return _hwLocalDay(d);
}
// Default order of open homework: soonest target day first, so overdue items lead, undated
// homework sits among the dated items around its next lesson, and the longer an undated item
// waits the higher it climbs. On the same day a real due date goes before an assumed one,
// then older before newer.
function _hwSmartSort(list, schedule) {
  return list
    .map(h => ({ h, day: _hwTargetDay(h, schedule), assumed: h.due ? 0 : 1, created: _hwCreatedMs(h) ?? Date.now() }))
    .sort((a, b) => a.day.localeCompare(b.day) || a.assumed - b.assumed || a.created - b.created)
    .map(x => x.h);
}
const _hwGivenDay = h => String(h?.date || '').slice(0, 10);
// Personal homework, newest first by when it was added (its id is its creation time)
function _hwSortByAdded(list) {
  return list.map((h, i) => ({ h, i, t: _hwCreatedMs(h) }))
    .sort((a, b) => (a.t === b.t ? a.i - b.i : a.t == null ? -1 : b.t == null ? 1 : b.t - a.t))
    .map(x => x.h);
}
function _hwSortByGiven(list) {
  return list.map((h, i) => ({ h, i, d: _hwGivenDay(h) }))
    .sort((a, b) => (a.d === b.d ? a.i - b.i : !a.d ? 1 : !b.d ? -1 : b.d.localeCompare(a.d)))
    .map(x => x.h);
}
// Subject badge with the date the homework was added underneath
function _hwSubjectCol(h) {
  const ms = _hwCreatedMs(h);
  const added = ms ? new Date(ms).toLocaleDateString(t('locale'), { day: 'numeric', month: 'short' }) : '';
  return `<div class="hw-subj-col">
    <span class="badge" style="${subjectBadgeStyle(h.subject)}">${esc(subjectLabel(h.subject))}</span>
    ${added ? `<span class="hw-created" title="${getLang() === 'he' ? 'נוסף ב‑' : 'Added '}${added}">${added}</span>` : ''}
  </div>`;
}

// Class homework done by `child` is stored on the shared class doc, keyed by familyUid__kidName
function _classDoneForChild(child) {
  const member = getMembers().find(m => m.name === child);
  const cid = member?.school ? classIdFor(member.school) : null;
  if (!cid) return [];
  const key = classMemberId(S.uid, child);
  return (_commCache[cid]?.homework || [])
    .filter(h => h.doneBy && h.doneBy[key])
    .map(h => ({...h, _doneAt: h.doneAtBy && h.doneAtBy[key], _isClass: true, _cid: cid}));
}

function renderHwHistory(child) {
  const wrap = el('hwHistoryWrap');
  if (!wrap || !child) return;
  const personalDone=S.homework
    .filter(h=>(!h.scope||h.scope==='personal')&&h.child===child&&h.done)
    .map(h=>({...h,_doneAt:h.doneAt,_isClass:false}));
  const classDone = _classDoneForChild(child);
  const allDone=[...personalDone,...classDone,..._syncedDoneForChild(child)]
    .sort((a,b)=>(b._sortAt??b._doneAt??0)-(a._sortAt??a._doneAt??0));
  if (!allDone.length) { wrap.innerHTML = ''; return; }

  const q = _hwSearch.toLowerCase();
  const filtered = allDone.filter(h=>{
    if(_hwSubjectFilter&&!_hwSameSubj(h.subject,_hwSubjectFilter))return false;
    if(!q)return true;
    return (h.desc||'').toLowerCase().includes(q)||subjectLabel(h.subject).toLowerCase().includes(q)||(h.context||'').toLowerCase().includes(q);
  });
  const visibleCount = filtered.length;

  wrap.innerHTML = `<div class="card" style="margin-top:10px">
    <div class="hw-hist-hdr" onclick="toggleHwHistory()">
      <span style="color:#a0aec0;font-size:12px;margin-inline-end:6px">${_hwHistOpen?'▲':'▼'}</span>
      <span class="hw-hist-title">${t('hwHistory')}</span>
      <span class="hw-hist-count">${visibleCount}</span>
    </div>
    ${_hwHistOpen ? `<div id="hwHistList">${hwHistListHTML(filtered)}</div>` : ''}
  </div>`;
}

function hwHistListHTML(filtered) {
  const canToggleClass = S.child && (isParent() || S.child === S.user);
  return filtered.length ? filtered.map(h=>{
    const canDeleteClass = h._isClass && isParent() && (isAdmin() || h.createdBy?.familyUid === S.uid);
    if (h._isSynced) {
      const canUndo = _canToggleSynced(h);
      const when = h._doneAt ? fmtDoneAt(h._doneAt) : (h.date ? fmtDate(_hwGivenDay(h)) : '');
      return `
    <div class="hw-hist-item">
      <span class="hw-class-badge" title="${_isMashovItem(h) ? 'משו״ב' : 'Webtop'}">${_isMashovItem(h) ? '📘' : '📡'}</span>
      <div class="hw-hist-desc">${_linkify(h.desc)}</div>
      ${h.subject ? `<span class="badge" style="${webtopSubjectStyle(h.subject)}">${esc(h.subject)}</span>` : ''}
      <span class="hw-hist-ts">${when}</span>
      ${canUndo ? `<button class="del-btn" title="בטל סימון" onclick="${_syncedToggleCall(h)}">${_ico.undo}</button>` : ''}
    </div>`;
    }
    return `
    <div class="hw-hist-item" data-hw-id="${h.id}">
      ${h._isClass?`<span class="hw-class-badge">כיתה</span>`:''}
      <div class="hw-hist-desc">${_linkify(h.desc)}</div>
      <span class="badge" style="${subjectBadgeStyle(h.subject)}">${esc(subjectLabel(h.subject))}</span>
      <span class="hw-hist-ts">${fmtDoneAt(h._doneAt)}</span>
      ${isParent()&&!h._isClass?`<button class="del-btn" title="בטל סימון" onclick="toggleHW(${h.id})">${_ico.undo}</button>`:''}
      ${h._isClass&&canToggleClass?`<button class="del-btn" title="בטל סימון" onclick="toggleClassHW('${h._cid}','${h.id}')">${_ico.undo}</button>`:''}
      ${!h._isClass&&isParent()?`<button class="del-btn" onclick="deleteHW(${h.id})">${_ico.x}</button>`:''}
      ${canDeleteClass?`<button class="del-btn" onclick="deleteClassHW('${h._cid}','${h.id}')">${_ico.x}</button>`:''}
    </div>`;
  }).join('')
  : `<div class="empty" style="padding:8px 0">${t('hwHistoryEmpty')}${_hwSubjectFilter ? ' ב' + esc(subjectLabel(_hwSubjectFilter)) : ''}</div>`;
}
function filterHwHistory(child) {
  const listEl = el('hwHistList');
  if (!listEl) return;
  const personalDone=S.homework
    .filter(h=>(!h.scope||h.scope==='personal')&&h.child===child&&h.done)
    .map(h=>({...h,_doneAt:h.doneAt,_isClass:false}));
  const classDone = _classDoneForChild(child);
  const allDone=[...personalDone,...classDone,..._syncedDoneForChild(child)]
    .sort((a,b)=>(b._sortAt??b._doneAt??0)-(a._sortAt??a._doneAt??0));
  const q = _hwSearch.toLowerCase();
  const filtered = allDone.filter(h=>{
    if(_hwSubjectFilter&&!_hwSameSubj(h.subject,_hwSubjectFilter))return false;
    if(!q)return true;
    return (h.desc||'').toLowerCase().includes(q)||subjectLabel(h.subject).toLowerCase().includes(q);
  });
  listEl.innerHTML = hwHistListHTML(filtered);
}
function toggleHwHistory() {
  _hwHistOpen = !_hwHistOpen;
  renderHwHistory(S.child);
}

function switchChild(c){if(!isParent()&&c!==S.user)return;S.child=c;_hwSubjectFilter=null;_hwSearch='';renderHomework();}
function switchHwSubject(s){_hwSubjectFilter=(_hwSubjectFilter===s)?null:s;renderHomework();}
function _hwScopePick(val) {
  _hwScope = val;
  document.querySelectorAll('#hwScopeSeg .hw-scope-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.val === val));
  const childTabsEl = el('childTabsContainer');
  if (childTabsEl) {
    const kids = isParent() ? getKids() : getKids().filter(k => k === S.user);
    childTabsEl.style.display = kids.length >= 2 ? '' : 'none';
  }
  const hwDescEl = el('hwDesc');
  if (hwDescEl) hwDescEl.placeholder = val === 'class' ? 'שיעור בית לכל הכיתה...' : t('hwPlaceholder');
}

// doneKey: "hw:<content id>"; legacyKey: the pre-sharing classCode|date|subject key, which
// still marks an item done and is cleared on undo
async function toggleWebtopDone(doneKey, legacyKey) {
  if (!fbDb || !S.uid) return;
  if (!familyData.webtopHomeworkDone) familyData.webtopHomeworkDone = {};
  const map = familyData.webtopHomeworkDone;
  const isDone = !!(map[doneKey] || (legacyKey && map[legacyKey]));
  const update = {};
  if (isDone) {
    for (const k of [doneKey, legacyKey].filter(Boolean)) {
      update[`webtopHomeworkDone.${k}`] = firebase.firestore.FieldValue.delete();
      delete map[k];
    }
  } else {
    map[doneKey] = Date.now();
    update[`webtopHomeworkDone.${doneKey}`] = map[doneKey];
  }
  renderHomework();
  await fbDb.collection('families').doc(S.uid).update(update);
}

// Class homework lives in schoolClasses/{cid}/homework (shared cross-family), keyed by
// familyUid__kidName so each family's own kid(s) track done-state independently.
async function toggleClassHW(cid, id, kidName){
  const h = _commCache[cid]?.homework?.find(x => x.id === id);
  if(!h) return;
  const child = kidName || S.child;
  if(!child || (!isParent() && child !== S.user)) return;
  const key = classMemberId(S.uid, child);
  const isDone = !!(h.doneBy && h.doneBy[key]);
  const ref = fbDb.collection('schoolClasses').doc(cid).collection('homework').doc(id);
  const finish = async () => {
    try {
      if(!isDone){
        await ref.update({ [`doneBy.${key}`]: true, [`doneAtBy.${key}`]: Date.now() });
        _hwHistOpen = true;
      } else {
        await ref.update({
          [`doneBy.${key}`]: firebase.firestore.FieldValue.delete(),
          [`doneAtBy.${key}`]: firebase.firestore.FieldValue.delete(),
        });
      }
    } catch(e) { console.error('toggleClassHW:', e); showToast('שגיאה: ' + e.message, 'error'); }
  };
  if(!isDone){
    const row=document.querySelector(`.hw-item[data-hw-id="${id}"]`);
    if(row){ row.classList.add('hw-fly-out'); setTimeout(finish,270); return; }
  } else {
    const histRow=document.querySelector(`.hw-hist-item[data-hw-id="${id}"]`);
    if(histRow){ histRow.classList.add('hw-fly-out-hist'); setTimeout(finish,270); return; }
  }
  await finish();
}
async function deleteClassHW(cid, id){
  const h = _commCache[cid]?.homework?.find(x => x.id === id);
  if(!isParent() || !(isAdmin() || h?.createdBy?.familyUid === S.uid)) return;
  try {
    await fbDb.collection('schoolClasses').doc(cid).collection('homework').doc(id).delete();
  } catch(e) { console.error('deleteClassHW:', e); showToast('שגיאה: ' + e.message, 'error'); }
}

function toggleHW(id){
  const h=S.homework.find(x=>x.id===id);
  if(!h)return;
  // Personal item
  if(!isParent()&&h.child!==S.user)return;
  if(!h.done){
    const row=document.querySelector(`.hw-item[data-hw-id="${id}"]`);
    if(row){
      row.classList.remove('hw-fly-in-active');
      void row.offsetWidth;
      row.classList.add('hw-fly-out');
      setTimeout(()=>{
        h.done=true;h.doneAt=Date.now();
        _hwHistOpen=true;save();renderHomework();renderHome();
        requestAnimationFrame(()=>{
          const hist=document.querySelector(`.hw-hist-item[data-hw-id="${id}"]`);
          if(hist)hist.classList.add('hw-fly-in');
        });
      },270);return;
    }
    h.done=true;h.doneAt=Date.now();_hwHistOpen=true;
  } else {
    const histRow=document.querySelector(`.hw-hist-item[data-hw-id="${id}"]`);
    if(histRow){
      histRow.classList.add('hw-fly-out-hist');
      setTimeout(()=>{
        h.done=false;delete h.doneAt;
        save();renderHomework();renderHome();
        requestAnimationFrame(()=>{
          const active=document.querySelector(`.hw-item[data-hw-id="${id}"]`);
          if(active)active.classList.add('hw-fly-in-active');
        });
      },270);return;
    }
    h.done=false;delete h.doneAt;
  }
  save();renderHomework();renderHome();
}

// Homework with no kid attached is invisible in the Homework tab (listed per kid), so the
// home widget is the only place a parent can remove it.
function deleteUnassignedHW(id){
  if(!isParent()) return;
  const h = S.homework.find(x=>x.id===id);
  if(!h || h.child) return;
  const he = getLang()==='he';
  if(!confirm((he?'למחוק את שיעורי הבית הזה?\n\n':'Delete this homework?\n\n') + (h.desc||''))) return;
  deleteHW(id);
}
function deleteHW(id){if(!isParent())return;S.homework=S.homework.filter(x=>x.id!==id);save();renderHomework();renderHome();}
async function addHomework(){
  const descEl=el('hwDesc');
  const desc=descEl.value.trim();
  if(!desc){descEl.focus();descEl.classList.add('input-shake');setTimeout(()=>descEl.classList.remove('input-shake'),500);return;}
  if(_hwScope==='class'){
    if(!isParent()||_classHwSynced(S.child))return;
    const childMember = S.child ? getMembers().find(m=>m.name===S.child) : null;
    const cid = childMember?.school ? classIdFor(childMember.school) : null;
    if(!cid){ showToast('יש לשייך את הילד/ה לבית ספר ולכיתה לפני הוספת שיעור בית לכיתה', 'error'); return; }
    try {
      await fbDb.collection('schoolClasses').doc(cid).collection('homework').add({
        subject: el('hwSubject').value, desc, due: el('hwDue').value,
        createdBy: { familyUid: S.uid, name: S.user },
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        doneBy: {}, doneAtBy: {},
      });
    } catch(e) { console.error('addHomework (class):', e); showToast('שגיאה: ' + e.message, 'error'); return; }
  } else {
    if(!S.child)return;
    if(!isParent()&&S.child!==S.user)return;
    S.homework.push({id:Date.now(),scope:'personal',child:S.child,subject:el('hwSubject').value,desc,due:el('hwDue').value,done:false});
    save();
  }
  el('hwDesc').value='';_hwAddOpen=false;renderHomework();renderHome();
}

// ════════════════════════════════════════
//  CALENDAR
// ════════════════════════════════════════
let _calClassEventsOn = {}; // { [kidName]: bool }
let _calFilter = 'all'; // 'all' | 'class' | 'family'
let _syncedClassEvents = {}; // { [firestoreEventId]: gcalId }

function loadSyncedClassEvents(){
  try { _syncedClassEvents=JSON.parse(localStorage.getItem('familyhub_class_gcal_'+S.uid)||'{}'); } catch(e){ _syncedClassEvents={}; }
}
function saveSyncedClassEvents(){
  localStorage.setItem('familyhub_class_gcal_'+S.uid, JSON.stringify(_syncedClassEvents));
}
async function syncClassEventToGcal(evId, title, date, time){
  if(!gcalConnected()||!isParent())return;
  const gcalId=await gcalCreateEvent({title,date,time});
  if(gcalId){ _syncedClassEvents[evId]=gcalId; saveSyncedClassEvents(); renderCalendar(); }
}
async function unsyncClassEvent(evId){
  const gcalId=_syncedClassEvents[evId];
  if(!gcalId)return;
  await gcalDeleteEvent(gcalId);
  delete _syncedClassEvents[evId];
  saveSyncedClassEvents();
  renderCalendar();
}

function _calEventVisibleToKid(ev, kidName) {
  if (ev.gcal) return true;
  const ps = eventPersons(ev);
  return ps.includes('All') || ps.includes(kidName);
}

function allCalEvents(){
  const anyClassOn=Object.values(_calClassEventsOn).some(Boolean);
  const classEvs=[];
  const _seenClassEvKeys=new Set();
  getKids().forEach(name=>{
    if(!isParent() && name !== S.user) return; // kids only see their own class
    if(!_calClassEventsOn[name])return;
    const member=getMembers().find(m=>m.name===name);
    if(!member?.school)return;
    const cid=classIdFor(member.school);
    if(!cid)return;
    const cache=_commCache[cid];
    if(!cache)return;
    [...(cache.events||[]),...(cache.gradeEvents||[]),...(cache.schoolEvents||[])].forEach(ev=>{
      if(!ev.date)return;
      if(!matchesGenderFilter(ev,name))return;
      const key=`${ev.id}_${name}`;
      if(_seenClassEvKeys.has(key))return;
      _seenClassEvKeys.add(key);
      classEvs.push({...ev,classEvent:true,classKid:name,_cid:cid});
    });
  });
  if(anyClassOn&&_calFilter==='class') return classEvs;
  const syncedIds=new Set(S.events.filter(e=>e.gcalId).map(e=>e.gcalId));
  let personalEvs=[...S.events.filter(e=>!e.gcalId),...S.events.filter(e=>e.gcalId),...gcal.events.filter(e=>!syncedIds.has(e.gcalId))];
  personalEvs=personalEvs.filter(e=>!_listEventHidden(e));
  if(!isParent()) personalEvs=personalEvs.filter(e=>_calEventVisibleToKid(e,S.user));
  if(_calFilter==='family') return personalEvs;
  return [...personalEvs,...classEvs];
}

function renderCalClassToggles(){
  const wrap=el('calClassToggles');
  if(!wrap)return;
  const isHe=getLang()==='he';

  if(!isParent()){
    // Kid view: just "All events" / "Class only" seg control
    const member=getMembers().find(m=>m.name===S.user);
    if(!member?.school?.city||!member?.school?.grade){wrap.innerHTML='';return;}
    wrap.innerHTML=`<div class="cal-view-seg" style="margin-bottom:8px">
      <div class="cal-view-seg-btn ${_calFilter==='all'?'active':''}"    onclick="kidCalViewAll()">${isHe?'הכל':'All'}</div>
      <div class="cal-view-seg-btn ${_calFilter==='class'?'active':''}"  onclick="kidCalViewClass()">${isHe?'כיתה':'כיתה'}</div>
      <div class="cal-view-seg-btn ${_calFilter==='family'?'active':''}" onclick="kidCalViewFamily()">${isHe?'משפחה':'Family'}</div>
    </div>`;
    // Auto-enable class events for this kid if not yet on
    if(!_calClassEventsOn[S.user]) kidCalViewAll();
    return;
  }

  const kids=getKids()
    .map(name=>getMembers().find(m=>m.name===name))
    .filter(m=>m?.school?.city&&m?.school?.grade);
  if(!kids.length){wrap.innerHTML='';return;}
  const anyOn=Object.values(_calClassEventsOn).some(Boolean);
  const segControl=anyOn?`<div class="cal-view-seg">
    <div class="cal-view-seg-btn ${_calFilter==='all'?'active':''}"    onclick="setCalFilter('all')">${isHe?'הכל':'All'}</div>
    <div class="cal-view-seg-btn ${_calFilter==='class'?'active':''}"  onclick="setCalFilter('class')">${isHe?'כיתה':'Class'}</div>
    <div class="cal-view-seg-btn ${_calFilter==='family'?'active':''}" onclick="setCalFilter('family')">${isHe?'משפחה':'Family'}</div>
  </div>`:'';
  wrap.innerHTML=`<div class="cal-class-toggles">${kids.map(m=>{
    const on=_calClassEventsOn[m.name];
    const col=getPersonColor(m.name);
    const s=m.school;
    const classLabel='כיתה '+s.grade+(s.classNum?'\''+s.classNum:'');
    return `<div class="cal-class-toggle"
      style="${on?`background:${col};border-color:${col};color:white`:`border-color:${col};color:${col}`}"
      onclick="toggleCalClassEvents('${esc(m.name)}')">
      <span>${getAvatar(m.name,14)}</span><span>${esc(m.name)}</span><span style="opacity:0.75">🏫 ${esc(classLabel)}</span>
    </div>`;
  }).join('')}</div>${segControl}`;
}

async function _ensureKidClassLoaded(){
  if(!_calClassEventsOn[S.user]){
    _calClassEventsOn[S.user]=true;
    const member=getMembers().find(m=>m.name===S.user);
    if(member?.school){
      const cid=classIdFor(member.school);
      if(cid&&(!_commCache[cid]||(Date.now()-(_commCache[cid].loadedAt||0))>120000))
        await loadCommunityData([member]);
    }
  }
}
async function kidCalViewAll()   { await _ensureKidClassLoaded(); _calFilter='all';    renderCalendar(); }
async function kidCalViewClass() { await _ensureKidClassLoaded(); _calFilter='class';  renderCalendar(); }
async function kidCalViewFamily(){ _calFilter='family'; renderCalendar(); }

function setCalFilter(val){
  _calFilter=val;
  renderCalendar();
}

async function toggleCalClassEvents(kidName){
  _calClassEventsOn[kidName]=!_calClassEventsOn[kidName];
  if(_calClassEventsOn[kidName]){
    const member=getMembers().find(m=>m.name===kidName);
    if(member?.school){
      const cid=classIdFor(member.school);
      if(cid&&(!_commCache[cid]||(Date.now()-_commCache[cid].loadedAt)>120000))
        await loadCommunityData([member]);
    }
  }
  renderCalendar();
}
function renderCalendar(){
  const yr=S.calYear,mo=S.calMonth;
  el('calMonthLabel').textContent=`${t('months')[mo]} ${yr}`;
  const di=el('newEventDate');if(di&&!di.value)di.value=S.calSelected;
  renderCalClassToggles();
  const events=allCalEvents();
  const dotMap={};
  events.forEach(ev=>{
    if(!dotMap[ev.date])dotMap[ev.date]=[];
    const col=ev.classEvent?getPersonColor(ev.classKid):ev.gcal?'#4285f4':getPersonColor(eventPersons(ev).includes('All')?'All':eventPersons(ev)[0]);
    dotMap[ev.date].push(col);
  });
  let html=t('dows').map(d=>`<div class="cal-dow">${d}</div>`).join('');
  const firstDay=new Date(yr,mo,1).getDay(),daysInMo=new Date(yr,mo+1,0).getDate(),daysInPrev=new Date(yr,mo,0).getDate();
  for(let i=firstDay-1;i>=0;i--) html+=dayCell(`${yr}-${String(mo).padStart(2,'0')}-${String(daysInPrev-i).padStart(2,'0')}`,daysInPrev-i,true,dotMap);
  for(let d=1;d<=daysInMo;d++)   html+=dayCell(`${yr}-${String(mo+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,d,false,dotMap);
  const rem=(firstDay+daysInMo)%7===0?0:7-(firstDay+daysInMo)%7;
  for(let d=1;d<=rem;d++)        html+=dayCell(`${yr}-${String(mo+2).padStart(2,'0')}-${String(d).padStart(2,'0')}`,d,true,dotMap);
  el('calGrid').innerHTML=html;
  renderDayPanel(events);
}
function dayCell(dateStr,num,other,dotMap){
  const isTod=dateStr===today,isSel=dateStr===S.calSelected;
  const dots=(dotMap[dateStr]||[]).slice(0,5);
  const cls=['cal-day',other?'other-month':'',isTod?'today':'',isSel?'selected':''].filter(Boolean).join(' ');
  return `<div class="${cls}" onclick="selectDay('${dateStr}')">
    <span class="cal-day-num">${num}</span>
    <div class="cal-dots">${dots.map(c=>`<span class="cal-dot" style="background:${c}"></span>`).join('')}</div>
  </div>`;
}
function selectDay(dateStr){S.calSelected=dateStr;const di=el('newEventDate');if(di)di.value=dateStr;renderCalendar();}
function renderDayPanel(events){
  const evs=(events||allCalEvents()).filter(e=>e.date===S.calSelected).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const title=S.calSelected===today?t('todayLabel'):fmtDateLong(S.calSelected);
  let html=`<div class="day-panel-title"><span style="display:inline-flex;vertical-align:middle;width:16px;height:16px;margin-inline-end:5px">${TAB_ICONS.calendar}</span>${title}</div>`;
  if(!evs.length){html+=`<div class="empty" style="padding:12px">${t('noEvents')}</div>`;}
  else html+=evs.map(e=>{
    if(e.classEvent){
      const col=getPersonColor(e.classKid);
      const synced=!!_syncedClassEvents[e.id];
      const gcalBtn=gcalConnected()&&isParent()
        ? synced
          ? `<button class="gcal-class-btn synced" title="הסר מ-Google Calendar" onclick="unsyncClassEvent('${e.id}')">G ✓</button>`
          : `<button class="gcal-class-btn" title="הוסף ל-Google Calendar" onclick="syncClassEventToGcal('${e.id}','${esc(e.title).replace(/'/g,"\\'")}','${e.date}','${e.time||''}')">+ G</button>`
        : '';
      const payBtn=_eventLinkHtml(e.payboxUrl);
      return `<div class="event-item" style="border-inline-start-color:${col};flex-wrap:wrap">
        <div class="event-body" style="width:100%">
          <div class="event-title">${eventTypeIcon(e.type)} ${esc(e.title)}</div>
          <div class="event-meta">${e.time?_ico.clock+' '+e.time:t('allDay')}${e.location?' · '+_ico.pin+' '+esc(e.location):''}${e.note?` · ${esc(e.note)}`:''}</div>
          ${payBtn}${_eventListLinkHtml(e)}
        </div>
        <span class="event-person-chip" style="background:${col}22;color:${col}">🏫 ${esc(e.classKid)}</span>
        ${gcalBtn}
      </div>`;
    }
    const ps=eventPersons(e);
    const isAll=ps.includes('All');
    const color=e.gcal?'#4285f4':getPersonColor(isAll?'All':ps[0]);
    const personLabel=e.gcal?'':isAll
      ?`👨‍👩‍👧‍👧 ${t('everyone')}`
      :ps.map(n=>getEmoji(n)+' '+n).join(' · ');
    const canDel=(isAll&&isParent()&&(!e.gcal||gcalConnected()))||(!isAll&&ps.includes(S.user));
    return `<div class="event-item ${e.gcal?'gcal-event':''}" style="border-inline-start-color:${color}">
      <div class="event-body">
        <div class="event-title">${e.gcal?'<span class="g-badge">G</span>':''}${e.icon?e.icon+' ':''}${esc(e.title)}</div>
        <div class="event-meta">${e.time?_ico.clock+' '+e.time:t('allDay')}${e.location?' · '+_ico.pin+' '+esc(e.location):''}${e.gcal?' '+t('gcalSource'):''}</div>
      </div>
      ${personLabel?`<span class="event-person-chip" style="background:${color}22;color:${color}">${personLabel}</span>`:''}
      ${canDel?`<button class="del-btn" onclick="deleteEvent(${e.id},'${e.gcalId||''}')">${_ico.x}</button>`:''}</div>`;
  }).join('');
  el('dayPanel').innerHTML=html;
}
function calShift(d){S.calMonth+=d;if(S.calMonth>11){S.calMonth=0;S.calYear++;}if(S.calMonth<0){S.calMonth=11;S.calYear--;}renderCalendar();}
async function addEvent(){
  const title=el('newEventTitle').value.trim(),date=el('newEventDate').value;
  if(!title||!date)return;
  const person = _eventPersons.includes('All') ? 'All' : [...new Set([..._eventPersons, S.user])];
  const location=el('newEventLocation')?.value.trim()||'';
  const ev={id:Date.now(),title,date,time:el('newEventTime').value,person,...(location&&{location})};
  const syncGcal=gcalConnected()&&isParent()&&el('gcalSyncCheck').checked;
  if(syncGcal){const gcalId=await gcalCreateEvent(ev);if(gcalId)ev.gcalId=gcalId;}
  S.events.push(ev);el('newEventTitle').value='';el('newEventTime').value='';if(el('newEventLocation'))el('newEventLocation').value='';
  _eventPersons=['All']; renderEventPersonPicker();
  S.calSelected=date;const d2=new Date(date+'T00:00:00');S.calYear=d2.getFullYear();S.calMonth=d2.getMonth();
  save();if(syncGcal)await fetchGCalEvents();else renderCalendar();
}
async function deleteEvent(id,gcalId){
  const ev=typeof id==='number'?S.events.find(x=>x.id===id):null;
  if(ev?.commEvId)_commSkipAdd(ev.commEvId);
  if(ev){
    const ps=eventPersons(ev);
    if(!ps.includes('All')){
      // personal event — remove self only
      const remaining=ps.filter(n=>n!==S.user);
      if(remaining.length===0){
        if(gcalId&&gcalConnected())await gcalDeleteEvent(gcalId);
        S.events=S.events.filter(x=>x.id!==id);
      } else {
        ev.person=remaining;
      }
      save();if(gcalConnected())await fetchGCalEvents();else renderCalendar();
      return;
    }
  }
  // 'All' event or legacy — full delete, parents only
  if(!isParent())return;
  if(gcalId&&gcalConnected())await gcalDeleteEvent(gcalId);
  if(typeof id==='number')S.events=S.events.filter(x=>x.id!==id);
  save();if(gcalConnected())await fetchGCalEvents();else renderCalendar();
}

// ════════════════════════════════════════
//  TABS & FILTER
// ════════════════════════════════════════
const ALL_TABS = [
  { id:'home',      icon:'🏡', adminOnly: false },
  { id:'chores',    icon:'✅', adminOnly: false },
  { id:'grocery',   icon:'🛒', adminOnly: false },
  { id:'homework',  icon:'📚', adminOnly: false },
  { id:'calendar',  icon:'📅', adminOnly: false },
  { id:'community', icon:'🏫', adminOnly: false },
  { id:'lists',     icon:'📋', adminOnly: false },
  { id:'analytics', icon:'📊', adminOnly: true },
];

// SVG icon library (Phosphor-style, 2px stroke, rounded caps)
const TAB_ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>`,
  chores: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-4.5"/></svg>`,
  grocery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6L18 2z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`,
  homework: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  community: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`,
  lists: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg>`,
  more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>`,
};

// Filled icon variants for active state
const TAB_ICONS_FILLED = {
  home:      `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7A1 1 0 003 11h1v9a1 1 0 001 1h5v-5h4v5h5a1 1 0 001-1v-9h1a1 1 0 00.707-1.707l-7-7z"/></svg>`,
  chores:    `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path fill-rule="evenodd" d="M12 2a10 10 0 100 20A10 10 0 0012 2zm4.707 8.293a1 1 0 00-1.414 0L10.5 15.086l-1.793-1.793a1 1 0 00-1.414 1.414l2.5 2.5a1 1 0 001.414 0l5.5-5.5a1 1 0 000-1.414z" clip-rule="evenodd"/></svg>`,
  grocery:   `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19 7H5L3.5 3H1v2h1.22L5.5 16.2A2 2 0 007.46 18h9.07a2 2 0 001.96-1.6L20.78 7H19zm-3 8a1 1 0 110 2 1 1 0 010-2zm-8 0a1 1 0 110 2 1 1 0 010-2z"/><rect x="8" y="10" width="8" height="2" rx="1"/></svg>`,
  homework:  `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-.75L9 9V4zm9 16H6V4h1v9l3-2.25L13 13V4h5v16z"/></svg>`,
  calendar:  `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"/></svg>`,
  community: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>`,
  lists:     `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M5 3a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2H5zm2 5h10a1 1 0 010 2H7a1 1 0 010-2zm0 4h10a1 1 0 010 2H7a1 1 0 010-2zm0 4h6a1 1 0 010 2H7a1 1 0 010-2z"/></svg>`,
};

function tabIcon(id, active = false) {
  if (active && TAB_ICONS_FILLED[id]) return TAB_ICONS_FILLED[id];
  return TAB_ICONS[id] || '';
}

function scrollTabBar(dir) {
  const sc = el('tabScroll');
  if (!sc) return;
  // dir: -1 = scroll left (more tabs in RTL), +1 = scroll right (back to start in RTL)
  sc.scrollBy({ left: dir * -160, behavior: 'smooth' });
}

function updateTabArrows() {
  const sc = el('tabScroll');
  const prev = el('tabArrowPrev');
  const next = el('tabArrowNext');
  if (!sc || !prev || !next) return;
  const sl = Math.abs(sc.scrollLeft); // RTL scrollLeft can be negative in Chrome
  const max = sc.scrollWidth - sc.clientWidth;
  prev.classList.toggle('tab-arrow-hidden', sl <= 4);
  next.classList.toggle('tab-arrow-hidden', sl >= max - 4);
}
const TAB_IDX = { home:0, chores:1, grocery:2, homework:3, calendar:4, community:5, lists:6, analytics:7 };
function tabLabel(id) { return t('tabs')[TAB_IDX[id]] || id; }

function getActiveTabs() {
  const visible = ALL_TABS.filter(t => !t.adminOnly || (isAdmin() && !isKid()));
  if (!S.uid || !S.user) return visible.map(t => t.id);
  // Prefer Firestore-synced prefs (available after familyData loads)
  const firestorePrefs = familyData?.tabPrefs?.[S.user];
  const raw = firestorePrefs
    || (() => { try { return JSON.parse(localStorage.getItem('familyhub_tabs_' + S.uid + '_' + S.user)); } catch(e) { return null; } })();
  if (raw) {
    const ids = raw.filter(id => visible.find(t => t.id === id));
    if (ids.length > 0) return ids;
  }
  return visible.map(t => t.id);
}
function saveActiveTabs(ids) {
  if (!S.uid || !S.user || !fbDb) return;
  // Update local cache immediately
  if (familyData) {
    if (!familyData.tabPrefs) familyData.tabPrefs = {};
    familyData.tabPrefs[S.user] = ids;
  }
  localStorage.setItem('familyhub_tabs_' + S.uid + '_' + S.user, JSON.stringify(ids));
  // Persist to Firestore so other devices pick it up
  fbDb.collection('families').doc(S.uid)
    .update(new firebase.firestore.FieldPath('tabPrefs', S.user), ids)
    .catch(e => console.error('[tabs] Firestore write failed — tabs will not sync to other devices:', e.message, e.code));
}

function renderTabBar() {
  const active = getActiveTabs();
  if (!active.includes(S.tab)) {
    S.tab = active[0];
    document.querySelectorAll('.tab-content').forEach(e => e.classList.remove('active'));
    el('tab-' + S.tab)?.classList.add('active');
    _syncCommFab();
  }

  const tabsHtml = active.map(id => {
    const tab = ALL_TABS.find(t => t.id === id);
    if (!tab) return '';
    const isActive = S.tab === id;
    const badge = (id === 'community' && _pendingCount > 0 && isCommittee() && !isKid())
      ? `<span class="tab-comm-badge">${_pendingCount}</span>` : '';
    return `<button class="tab${isActive ? ' active' : ''}" data-tab="${id}" onclick="switchTab('${id}')">
      <span class="tab-icon">${tabIcon(id, isActive)}</span>
      <span class="tab-label">${tabLabel(id)}</span>
      ${badge}
    </button>`;
  }).join('');

  el('tabBar').innerHTML = `
    <button class="tab-arrow tab-arrow-hidden" id="tabArrowPrev" onclick="scrollTabBar(-1)" aria-label="הקודם">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
    <div class="tab-scroll" id="tabScroll">${tabsHtml}</div>
    <button class="tab-arrow tab-arrow-hidden" id="tabArrowNext" onclick="scrollTabBar(1)" aria-label="הבא">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
    </button>`;

  const sc = el('tabScroll');
  sc.addEventListener('scroll', updateTabArrows, { passive: true });
  // Scroll active tab into view and update arrows after layout
  requestAnimationFrame(() => {
    sc.querySelector('.tab.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
    updateTabArrows();
  });
}

function navToCalendarDate(dateStr, src, kid) {
  const [yr, mo] = dateStr.split('-').map(Number);
  S.calYear = yr;
  S.calMonth = mo - 1;
  S.calSelected = dateStr;
  if (src === 'class' && kid) {
    _calClassEventsOn[kid] = true;  // ensure kid's class events toggle is on
  } else {
    _calFilter = 'all';              // ensure personal events aren't hidden
  }
  switchTab('calendar');
  renderCalendar();
}

function switchTab(tab) {
  const active = getActiveTabs();
  const oldIdx = active.indexOf(S.tab);
  const newIdx = active.indexOf(tab);
  const enterClass = newIdx >= oldIdx ? 'tab-enter-right' : 'tab-enter-left';

  S.tab = tab;
  const _titleEl = el('headerTabTitleText');
  if (_titleEl) _titleEl.textContent = tabLabel(tab);
  _updateTabCog();
  // Synchronous scroll reset — window.scrollTo is async on mobile Safari
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  el('tabBar').querySelectorAll('.tab').forEach(e =>
    e.classList.toggle('active', e.dataset.tab === tab));
  document.querySelectorAll('.tab-content').forEach(e =>
    e.classList.remove('active', 'tab-enter-right', 'tab-enter-left'));
  const newContent = el('tab-' + tab);
  if (newContent) {
    // Keep new content invisible while display:block takes effect (prevents
    // a one-frame flash at the final position before the animation's from-keyframe kicks in)
    newContent.style.opacity = '0';
    newContent.classList.add('active');
    requestAnimationFrame(() => {
      newContent.style.opacity = '';   // hand off to the animation's from { opacity:0 }
      newContent.classList.add(enterClass);
      setTimeout(() => newContent.classList.remove('tab-enter-right', 'tab-enter-left'), 220);
    });
  }
  // Scroll active tab button into view
  el('tabScroll')?.querySelector('.tab.active')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  updateTabArrows();
  _updateScrollTopBtn();
  if (tab !== 'chores') el('choreFabWrap')?.style.setProperty('display', 'none');
  if (tab === 'chores') renderChores();
  if (tab === 'home') renderHome();
  if (tab === 'community') renderCommunity();
  if (tab === 'analytics') renderAnalytics();
  if (tab === 'lists') renderLists();
  const _lf = el('listsFabWrap'); if (_lf) _lf.style.display = tab === 'lists' ? '' : 'none'; if (tab !== 'lists') _listsHidePicker();
  if (tab !== 'homework') { const _hfw = el('hwFabWrap'); if (_hfw) _hfw.style.display = 'none'; _hwHidePicker(); }
  if (tab !== 'community') { _commHidePicker(); el('commFabWrap')?.style.setProperty('display', 'none'); }
  _updatePoolFab();
  if (tab === 'homework' && getKids().includes(S.filter)) S.child = S.filter;
  if (tab === 'homework') renderHomework();
  if (_tutDefs()[tab]) setTimeout(() => _tutMaybeTrigger(tab), 700);
  // Stop presence auto-refresh when leaving analytics
  if (tab !== 'analytics' && _presenceRefreshTimer) {
    clearInterval(_presenceRefreshTimer);
    _presenceRefreshTimer = null;
  }
}

// ════════════════════════════════════════
//  ANALYTICS DASHBOARD (admin only)
// ════════════════════════════════════════

let _analyticsCharts = {};
let _presenceRefreshTimer = null;
let _presencePrevOnline   = new Set();
let _presenceOnline       = [];
let _presenceOffline      = [];
let _presenceOfflineTotal = 0;
let _presenceStats        = null;
let _presenceSearchQ      = '';
let _presenceSearchData   = [];
let _presenceSearchTotal  = 0;
let _presenceSearchPage   = 0;
let _presenceLoadingMore  = false;
let _presenceExpanded     = { online: false, offline: false };
let _presenceSearchTimer  = null;

function _destroyCharts() {
  Object.values(_analyticsCharts).forEach(c => { try { c.destroy(); } catch(e){} });
  _analyticsCharts = {};
}

function _fmtDuration(ms) {
  if (!ms) return '0 דק׳';
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `${mins} דק׳`;
  const hours = Math.floor(mins / 60);
  const rem   = mins % 60;
  return rem ? `${hours}ש׳ ${rem}ד׳` : `${hours} שע׳`;
}

function _presenceTimeAgo(ms) {
  if (!ms) return 'מעולם';
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return 'הרגע';
  if (mins < 60) return `לפני ${mins} דק׳`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `לפני ${hours} שע׳`;
  return `לפני ${Math.floor(hours/24)} ימים`;
}

async function loadPresenceSection() {
  const container = el('presenceGrid');
  if (!container) return;
  try {
    const fn = firebase.functions().httpsCallable('getPresence');
    const { data } = await fn({ mode: 'default' });
    _presenceOnline       = data.online || [];
    _presenceOffline      = data.offlineSlice || [];
    _presenceOfflineTotal = data.offlineTotal || 0;
    _presenceStats        = data.stats || null;
    _presenceSearchQ      = '';
    _presenceSearchData   = [];
    _presenceSearchTotal  = 0;
    _presenceSearchPage   = 0;
    if (el('presenceSearch')) el('presenceSearch').value = '';
    _renderPresenceGroups();
  } catch(e) {
    const c = el('presenceGrid');
    if (c) c.innerHTML = `<div style="color:#e53e3e;font-size:12px;padding:8px">${esc(e.message)}</div>`;
  }
}

async function _refreshPresenceOnline() {
  if (!el('presenceGrid')) return;
  try {
    const fn = firebase.functions().httpsCallable('getPresence');
    const { data } = await fn({ mode: 'online' });
    _presenceOnline = data.online || [];
    if (_presenceStats) {
      _presenceStats.pOnline = _presenceOnline.filter(m => m.role !== 'kid').length;
      _presenceStats.kOnline = _presenceOnline.filter(m => m.role === 'kid').length;
    }
    _renderPresenceGroups();
  } catch(_) {}
}

function _schedulePresenceSearch() {
  const q = (el('presenceSearch')?.value || '').trim();
  clearTimeout(_presenceSearchTimer);
  if (!q) {
    _presenceSearchQ    = '';
    _presenceSearchData = [];
    _presenceSearchTotal = 0;
    _presenceSearchPage  = 0;
    _renderPresenceGroups();
    return;
  }
  _presenceSearchTimer = setTimeout(() => _runPresenceSearch(q), 400);
}

async function _runPresenceSearch(q) {
  _presenceSearchQ     = q;
  _presenceSearchData  = [];
  _presenceSearchTotal = 0;
  _presenceSearchPage  = 0;
  const container = el('presenceGrid');
  if (!container) return;
  container.innerHTML = `<div style="color:#a0aec0;font-size:12px;padding:8px">מחפש...</div>`;
  try {
    const fn = firebase.functions().httpsCallable('getPresence');
    const { data } = await fn({ mode: 'search', search: q, page: 0 });
    _presenceSearchData  = data.members || [];
    _presenceSearchTotal = data.total   || 0;
    _presenceSearchPage  = 0;
    _renderPresenceGroups();
  } catch(e) {
    if (el('presenceGrid')) el('presenceGrid').innerHTML = `<div style="color:#e53e3e;font-size:12px;padding:8px">${esc(e.message)}</div>`;
  }
}

async function loadMorePresence() {
  if (_presenceLoadingMore) return;
  _presenceLoadingMore = true;
  _renderPresenceGroups();
  try {
    const fn = firebase.functions().httpsCallable('getPresence');
    if (_presenceSearchQ) {
      const nextPage = _presenceSearchPage + 1;
      const { data } = await fn({ mode: 'search', search: _presenceSearchQ, page: nextPage });
      _presenceSearchData  = [..._presenceSearchData, ...(data.members || [])];
      _presenceSearchPage  = nextPage;
    } else {
      const nextPage = Math.floor(_presenceOffline.length / 50);
      const { data } = await fn({ mode: 'browse', page: nextPage });
      _presenceOffline = [..._presenceOffline, ...(data.members || [])];
    }
  } finally {
    _presenceLoadingMore = false;
    _renderPresenceGroups();
  }
}

function togglePresenceGroup(group) {
  _presenceExpanded[group] = !_presenceExpanded[group];
  _renderPresenceGroups();
}

function _renderPresenceGroups() {
  const container = el('presenceGrid');
  if (!container) return;

  // Update header count
  const countEl = el('presenceOnlineCount');
  if (countEl && _presenceStats) {
    const total = _presenceStats.pOnline + _presenceStats.kOnline + _presenceStats.pOffline + _presenceStats.kOffline;
    countEl.textContent = `${_presenceStats.pOnline + _presenceStats.kOnline} מחוברים מתוך ${total}`;
  }

  const newOnline = new Set(_presenceOnline.map(m => m.familyUid + '_' + m.memberName));

  function memberCard(m) {
    const key        = m.familyUid + '_' + m.memberName;
    const justOnline = m.online && !_presencePrevOnline.has(key) && _presencePrevOnline.size > 0;
    const isKidRole  = m.role === 'kid';
    const badgeClass = isKidRole ? 'role-badge-kid' : 'role-badge-parent';
    const badgeLabel = isKidRole ? t('roleKid') : t('roleParent');
    const timeLabel  = m.online ? 'מחובר/ת' : _presenceTimeAgo(m.lastSeenMs);
    const clickable  = isAdmin() && !isKidRole;
    return `<div class="presence-card${justOnline ? ' just-online' : ''}${clickable ? ' presence-card-clickable' : ''}"
      ${clickable ? `onclick="openFamilyDetails('${m.familyUid}','${esc(m.memberName)}')"` : ''}>
      <div class="presence-dot ${m.online ? 'online' : 'offline'}"></div>
      <div class="presence-name">${esc(m.memberName)}<span>${esc(m.familyName)}</span></div>
      <span class="role-badge ${badgeClass}" style="font-size:9px;padding:1px 6px;flex-shrink:0">${badgeLabel}</span>
      <div class="presence-time ${m.online ? 'online' : ''}" style="font-size:11px;flex-shrink:0">${timeLabel}</div>
    </div>`;
  }

  function loadMoreBtn(remaining) {
    return remaining <= 0 ? '' : `
      <div style="text-align:center;padding:12px 0 4px">
        <button class="analytics-refresh-btn" style="padding:6px 18px;font-size:12px;font-weight:700"
          onclick="loadMorePresence()" ${_presenceLoadingMore ? 'disabled' : ''}>
          ${_presenceLoadingMore ? 'טוען...' : `+ ${remaining} נוספים`}
        </button>
      </div>`;
  }

  // ── Search mode ──────────────────────────────────────────
  if (_presenceSearchQ) {
    const remaining = _presenceSearchTotal - _presenceSearchData.length;
    container.innerHTML = `
      <div style="font-size:11px;color:#a0aec0;font-weight:700;padding:4px 0 8px">
        ${_presenceSearchTotal} תוצאות עבור &ldquo;${esc(_presenceSearchQ)}&rdquo;
      </div>
      <div class="presence-cards-grid">${_presenceSearchData.map(memberCard).join('')}</div>
      ${loadMoreBtn(remaining)}`;
    _presencePrevOnline = newOnline;
    return;
  }

  // ── Normal mode ──────────────────────────────────────────
  const onlineExp = _presenceExpanded.online;
  const onlineBody = onlineExp
    ? (_presenceOnline.length === 0
        ? `<div style="color:#a0aec0;font-size:12px;padding:10px 14px">אין משתמשים מחוברים כרגע</div>`
        : `<div class="presence-cards-grid">${_presenceOnline.map(memberCard).join('')}</div>`)
    : '';

  const offlineExp = _presenceExpanded.offline;
  const offlineRemaining = _presenceOfflineTotal - _presenceOffline.length;
  const offlineSection = _presenceOfflineTotal === 0 ? '' : `
    <div class="presence-group" style="margin-top:12px">
      <div class="presence-group-header presence-group-header-clickable" onclick="togglePresenceGroup('offline')">
        <span class="presence-group-chevron">${offlineExp ? '▾' : '◂'}</span>
        <span class="presence-group-label" style="color:#718096">לא מחוברים</span>
        <span class="presence-group-count">
          <span style="color:#a0aec0;font-weight:800">${_presenceOfflineTotal}</span>
          ${_presenceOffline.length < _presenceOfflineTotal ? `<span style="color:#a0aec0"> · מוצגים ${_presenceOffline.length}</span>` : ''}
        </span>
      </div>
      ${offlineExp ? `<div class="presence-cards-grid">${_presenceOffline.map(memberCard).join('')}</div>${loadMoreBtn(offlineRemaining)}` : ''}
    </div>`;

  container.innerHTML = `
    <div class="presence-group">
      <div class="presence-group-header presence-group-header-clickable" onclick="togglePresenceGroup('online')">
        <span class="presence-group-chevron">${onlineExp ? '▾' : '◂'}</span>
        <span class="presence-group-label">מחוברים עכשיו</span>
        <span class="presence-group-count">
          <span style="color:${_presenceOnline.length > 0 ? 'var(--primary-500)' : 'var(--gray-400)'};font-weight:800">${_presenceOnline.length}</span>
        </span>
      </div>
      ${onlineBody}
    </div>
    ${offlineSection}`;

  _presencePrevOnline = newOnline;
}

// ── Family Details Panel (admin) ─────────────────────────

async function openFamilyDetails(familyUid, clickedMemberName) {
  const panel = el('familyDetailsPanel');
  if (!panel) return;
  panel.classList.remove('hidden');
  panel.classList.add('mc-open');
  el('familyDetailsBody').innerHTML = '<div style="color:#a0aec0;font-size:13px;padding:16px">טוען...</div>';
  try {
    const { data } = await fbFunctions.httpsCallable('getFamilyDetails')({ familyUid });
    el('familyDetailsPanelTitle').textContent = `👨‍👩‍👧 משפחת ${data.familyName || ''}`;
    renderFamilyDetails(data, familyUid, clickedMemberName);
  } catch(e) {
    el('familyDetailsBody').innerHTML = `<div style="color:#e53e3e;font-size:13px">${esc(e.message)}</div>`;
  }
}

function closeFamilyDetails() {
  const panel = el('familyDetailsPanel');
  panel.classList.add('mc-closing');
  setTimeout(() => { panel.classList.add('hidden'); panel.classList.remove('mc-open','mc-closing'); }, 280);
}

function renderFamilyDetails(data, familyUid, clickedMemberName) {
  const members = data.members || [];
  const parents = members.filter(m => m.role !== 'kid');
  const kids    = members.filter(m => m.role === 'kid');

  function _classId(s) {
    if (!s?.city?.trim() || !s?.grade) return null;
    const n = v => (v||'').trim().replace(/\s+/g,' ').replace(/\//g,'-').replace(/~/g,'');
    return [n(s.city), n(s.name||''), s.grade, n(s.classNum||'')].join('~~');
  }
  function _classLabel(s) {
    if (!s?.city) return '';
    const grade = s.grade ? 'כיתה ' + s.grade + (s.classNum ? "'" + s.classNum : '') : '';
    return [s.name || s.city, grade].filter(Boolean).join(' · ');
  }

  // ── Parent nodes ───────────────────────────────────
  const kidClassIds = kids.map(k => ({ cid: _classId(k.school), label: _classLabel(k.school) })).filter(x => x.cid);

  const parentNodes = parents.map(p => {
    const isClicked   = p.name === clickedMemberName;
    const commClasses = p.committeeClasses || [];
    const anyComm     = commClasses.length > 0;

    const committeeSection = isAdmin() && kidClassIds.length ? `
      <div class="ftree-node-committee">
        ${kidClassIds.map(({ cid, label }) => {
          const on = commClasses.includes(cid) || commClasses.includes('*');
          return `<div class="ftree-node-comm-row">
            <span class="ftree-node-comm-class">${esc(label)}</span>
            <button class="ftree-comm-toggle${on ? ' on' : ''}"
              data-fam="${esc(familyUid)}" data-member="${esc(p.name)}" data-cid="${esc(cid)}" data-grant="${!on ? '1' : ''}"
              onclick="toggleCommitteeFromPanel(this.dataset.fam,this.dataset.member,!!this.dataset.grant,this.dataset.cid,this)">
              ${on ? '✓ ועד' : '+ ועד'}
            </button>
          </div>`;
        }).join('')}
      </div>` : '';

    return `<div class="ftree-node${isClicked ? ' highlighted' : ''}${p.roleUnset ? ' ftree-node-unset' : ''}">
      <div class="ftree-node-emoji">${esc(p.emoji)}</div>
      <div class="ftree-node-name">${esc(p.name)}</div>
      ${p.roleUnset ? `<span class="ftree-node-unset-badge" title="לחבר/ה הזה אין תפקיד שמור — לא הורה ולא ילד/ה">⚠️ תפקיד לא מוגדר</span>` : ''}
      ${anyComm ? `<span class="role-badge-committee" style="font-size:8px;padding:1px 5px;margin-top:1px">ועד</span>` : ''}
      ${committeeSection}
    </div>`;
  }).join('');

  // ── Kid nodes ───────────────────────────────────
  const kidNodes = kids.map(k => {
    const school = k.school?.city ? _classLabel(k.school) || k.school.city : null;
    return `<div class="ftree-kid-col">
      <div class="ftree-node">
        <div class="ftree-node-emoji">${esc(k.emoji)}</div>
        <div class="ftree-node-name">${esc(k.name)}</div>
        ${school ? `<div class="ftree-node-school">🏫 ${esc(school)}</div>` : ''}
        ${k.schoolPending ? `<span class="ftree-node-pending">⏳ ממתין</span>` : ''}
      </div>
    </div>`;
  }).join('');

  // ── Connecting lines ─────────────────────────────
  // Horizontal branch spans from center of first kid to center of last kid.
  // Each kid node is 90px wide + 12px gap. With N kids:
  // line left = 45/(N*90+(N-1)*12)*100%, right = same (symmetric)
  const N = kids.length;
  const branchLine = N > 1
    ? (() => {
        const nodeW = 116, gap = 18;
        const totalW = N * nodeW + (N - 1) * gap;
        const pct = (nodeW / 2 / totalW * 100).toFixed(1);
        return `<div class="ftree-branch-hline" style="left:${pct}%;right:${pct}%"></div>`;
      })()
    : '';

  const treeSection = (parents.length || kids.length) ? `
    <div class="ftree">
      ${parents.length ? `<div class="ftree-row">${parentNodes}</div>` : ''}
      ${parents.length && kids.length ? `<div class="ftree-trunk"></div>` : ''}
      ${kids.length ? `
        <div class="ftree-branch" style="width:${Math.min(kids.length * 102, 400)}px">
          ${branchLine}
          <div class="ftree-kids-row">${kidNodes}</div>
        </div>` : ''}
    </div>` : `<div style="font-size:13px;color:#a0aec0;padding:24px;text-align:center">אין נתונים למשפחה זו</div>`;

  el('familyDetailsBody').innerHTML =
    `<div style="font-size:11px;color:var(--gray-400);font-weight:600;margin-bottom:14px;display:flex;align-items:center;gap:6px">
       <span>UID:</span>
       <span style="font-family:monospace;letter-spacing:0.02em">${esc(familyUid)}</span>
       <button onclick="navigator.clipboard.writeText('${familyUid}').then(()=>showToast('UID הועתק','success'))"
         style="border:none;background:var(--gray-100);color:var(--gray-500);border-radius:6px;padding:2px 7px;font-size:10px;cursor:pointer;font-family:inherit;font-weight:700">העתק</button>
     </div>` + treeSection;
}

async function toggleCommitteeFromPanel(familyUid, memberName, grant, cid, btn) {
  btn.disabled = true;
  btn.textContent = '...';
  try {
    await setCommitteeRole(familyUid, memberName, grant, cid);
    // Re-fetch and re-render the panel with updated data
    const { data } = await fbFunctions.httpsCallable('getFamilyDetails')({ familyUid });
    renderFamilyDetails(data, familyUid, memberName);
  } catch(e) {
    console.error('toggleCommitteeFromPanel:', e);
    btn.disabled = false;
    btn.textContent = grant ? '+ ועד' : '✓ ועד';
    _alert('העדכון נכשל: ' + (e?.message || e));
  }
}

function _loadChartJs() {
  return new Promise(resolve => {
    if (window.Chart) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js';
    s.onload = resolve;
    document.head.appendChild(s);
  });
}

async function renderAnalytics(forceRefresh) {
  if (!isAdmin()) return;
  const container = el('analyticsContent');
  if (!container) return;

  if (_presenceRefreshTimer) { clearInterval(_presenceRefreshTimer); _presenceRefreshTimer = null; }
  // Chart.js and the numbers load in parallel. Meanwhile the last result saved on this device
  // is shown right away with an "updating" note, so the dashboard opens instantly.
  const chartsP = _loadChartJs();
  const dataP = firebase.functions().httpsCallable('getAnalytics')().then(r => r.data);
  const cached = _analyticsCacheLoad();
  let showingCached = false;
  if (cached) {
    try {
      await chartsP;
      _destroyCharts();
      _renderAnalyticsUI(container, cached.d);
      container.insertAdjacentHTML('afterbegin', `<div class="analytics-updating" id="analyticsUpdating">🔄 מעדכן נתונים… <span>(מוצג: ${new Date(cached.at).toLocaleString(t('locale'), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })})</span></div>`);
      showingCached = true;
    } catch (_) { /* fall through to the normal load */ }
  }
  if (!showingCached) {
    container.innerHTML = `<div style="color:#a0aec0;text-align:center;padding:60px 0;font-size:14px;font-weight:700">טוען נתונים...</div>`;
    _destroyCharts();
  }

  try {
    const [, d] = await Promise.all([chartsP, dataP]);
    if (S.tab !== 'analytics') return; // left the dashboard meanwhile
    _destroyCharts();
    _renderAnalyticsUI(container, d);
    _analyticsCacheSave(d);
    // Load presence section and start auto-refresh every 30s
    await loadPresenceSection();
    _presenceRefreshTimer = setInterval(_refreshPresenceOnline, 30 * 1000);
  } catch(e) {
    console.error('renderAnalytics:', e);
    if (showingCached) {
      const u = el('analyticsUpdating');
      if (u) { u.classList.add('analytics-updating-error'); u.textContent = '⚠️ לא ניתן לעדכן — מוצגים הנתונים האחרונים ששמורים במכשיר'; }
    } else {
      container.innerHTML = `<div class="card" style="color:#e53e3e;padding:20px;text-align:center;font-size:13px;font-weight:700">שגיאה בטעינת נתונים: ${esc(e.message||String(e))}</div>`;
    }
  }
}
// Last dashboard result on this device (admin only), shown instantly next time
const _ANALYTICS_CACHE_KEY = 'familyhub_analytics_cache_v1';
function _analyticsCacheLoad() {
  try { const c = JSON.parse(localStorage.getItem(_ANALYTICS_CACHE_KEY) || 'null'); return c?.d && c.at ? c : null; } catch (_) { return null; }
}
function _analyticsCacheSave(d) {
  try { localStorage.setItem(_ANALYTICS_CACHE_KEY, JSON.stringify({ at: Date.now(), d })); } catch (_) {}
}

function _renderAnalyticsUI(container, d) {
  const HE_MONTHS = ['ינו','פבר','מרץ','אפר','מאי','יוני','יולי','אוג','ספט','אוק','נוב','דצמ'];

  // Build month labels for the last 6 months
  const monthLabels = d.eventsByMonth.map(([key]) => {
    const [y, m] = key.split('-');
    return HE_MONTHS[parseInt(m,10)-1] + ' ' + y.slice(2);
  });
  const monthValues = d.eventsByMonth.map(([,v]) => v);

  // Class labels (shorten)
  const classLabels = d.eventsByClass.map(([cid]) => {
    const parts = cid.split('~~');
    return (parts[1] || parts[0]) + ' · כיתה ' + (parts[2]||'') + (parts[3] ? "'" + parts[3] : '');
  });
  const classValues = d.eventsByClass.map(([,v]) => v);

  container.innerHTML = `
    <div style="padding:0 0 8px;display:flex;align-items:center;justify-content:space-between">
      <div style="font-size:15px;font-weight:900;color:#1a202c">📊 לוח מחוונים</div>
      <div style="display:flex;align-items:center;gap:8px">
        <a href="https://console.firebase.google.com/project/familyhub-7fdd5/usage" target="_blank" rel="noopener noreferrer"
           style="font-size:11px;font-weight:800;color:#6a11cb;text-decoration:none;background:#f0e8ff;padding:3px 9px;border-radius:8px">📈 שימוש</a>
        <a href="https://console.firebase.google.com/project/familyhub-7fdd5/settings/billing" target="_blank" rel="noopener noreferrer"
           style="font-size:11px;font-weight:800;color:var(--primary-600);text-decoration:none;background:var(--primary-50);padding:3px 9px;border-radius:8px">💳 חיוב</a>
        <button class="analytics-refresh-btn" onclick="renderAnalytics(true)" title="רענן">↻</button>
      </div>
    </div>

    <div class="analytics-cards">
      <div class="analytics-card">
        <div class="analytics-card-icon">🏠</div>
        <div class="analytics-card-value">${d.familyCount}</div>
        <div class="analytics-card-label">משפחות</div>
      </div>
      <div class="analytics-card">
        <div class="analytics-card-icon">👨‍👩‍👧</div>
        <div class="analytics-card-value">${d.parentCount + d.kidCount}</div>
        <div class="analytics-card-label">${d.parentCount} הורים · ${d.kidCount} ילדים</div>
      </div>
      <div class="analytics-card">
        <div class="analytics-card-icon">🏫</div>
        <div class="analytics-card-value">${d.classCount}</div>
        <div class="analytics-card-label">כיתות פעילות</div>
      </div>
      <div class="analytics-card">
        <div class="analytics-card-icon">✅</div>
        <div class="analytics-card-value">${d.approvedCount}</div>
        <div class="analytics-card-label">אירועים אושרו</div>
      </div>
    </div>

    <div class="analytics-section">
      <div class="analytics-section-title">
        🟢 נוכחות משתמשים
        <span id="presenceOnlineCount" style="margin-right:auto;font-size:10px;color:#a0aec0;font-weight:700"></span>
        <button class="analytics-refresh-btn" onclick="loadPresenceSection()" title="רענן">↻</button>
      </div>
      <input id="presenceSearch" type="search" placeholder="חיפוש משתמש..." class="presence-search"
        oninput="_schedulePresenceSearch()" />
      <div id="presenceGrid" class="presence-grid">
        <div style="color:#a0aec0;font-size:12px;padding:8px">טוען...</div>
      </div>
    </div>

    <div class="analytics-section">
      <div class="analytics-section-title">🏆 לוח מובילים <span style="font-size:10px;color:#a0aec0;font-weight:700;margin-right:auto">${d.leaderboardDays} ימים אחרונים</span></div>
      <div class="leaderboard-cards">
        <div class="leaderboard-card">
          <div class="lb-info">i<span class="lb-tooltip">העיר עם הכי הרבה ילדים רשומים באפליקציה</span></div>
          <div class="leaderboard-icon">🏙️</div>
          <div class="leaderboard-title">עיר מובילה</div>
          <div class="leaderboard-value">${d.topCity ? esc(d.topCity[0]) : '—'}</div>
          <div class="leaderboard-sub">${d.topCity ? d.topCity[1] + ' ילדים' : ''}</div>
        </div>
        <div class="leaderboard-card">
          <div class="lb-info">i<span class="lb-tooltip">בית הספר עם הכי הרבה ילדים רשומים באפליקציה</span></div>
          <div class="leaderboard-icon">🏫</div>
          <div class="leaderboard-title">בית ספר מוביל</div>
          <div class="leaderboard-value">${d.topSchool ? esc(d.topSchool[0]) : '—'}</div>
          <div class="leaderboard-sub">${d.topSchool ? d.topSchool[1] + ' ילדים' : ''}</div>
        </div>
        <div class="leaderboard-card">
          <div class="lb-info">i<span class="lb-tooltip">המשתמש שבילה הכי הרבה זמן באפליקציה ב-${d.leaderboardDays} הימים האחרונים</span></div>
          <div class="leaderboard-icon">⭐</div>
          <div class="leaderboard-title">משתמש פעיל ביותר</div>
          <div class="leaderboard-value">${d.topUser ? esc(d.topUser.memberName) : '—'}</div>
          <div class="leaderboard-sub">${d.topUser ? _fmtDuration(d.topUser.durationMs) + ' · ' + esc(d.topUser.familyName) : ''}</div>
        </div>
      </div>
    </div>

    <div class="analytics-charts-row">
      <div class="analytics-section">
        <div class="analytics-section-title">📈 אירועים שאושרו לפי חודש</div>
        <div class="chart-wrap"><canvas id="chartMonthly"></canvas></div>
      </div>
      <div class="analytics-section">
        <div class="analytics-section-title">🏫 כיתות הכי פעילות</div>
        <div class="chart-wrap"><canvas id="chartClasses"></canvas></div>
      </div>
    </div>

    <div class="analytics-charts-row">
      <div class="analytics-section">
        <div class="analytics-section-title">👥 מועמדויות ועד</div>
        <div class="chart-wrap" style="height:140px"><canvas id="chartApps"></canvas></div>
        <div style="text-align:center;font-size:11px;color:#718096;margin-top:6px;font-weight:700">
          ${d.appsPending} ממתינות · ${d.appsApproved} אושרו · ${d.appsDenied} נדחו
        </div>
      </div>
      <div class="analytics-section">
        <div class="analytics-section-title">🏫 בקשות בתי ספר</div>
        <div class="chart-wrap" style="height:140px"><canvas id="chartSchools"></canvas></div>
        <div style="text-align:center;font-size:11px;color:#718096;margin-top:6px;font-weight:700">
          ${d.schoolsPending} ממתינות · ${d.schoolsApproved} אושרו · ${d.schoolsDenied} נדחו
        </div>
      </div>
    </div>

    ${d.recentLog.length ? `
    <div class="analytics-section">
      <div class="analytics-section-title">🕓 פעילות אחרונה</div>
      ${d.recentLog.map(e => {
        const approved = e.action === 'approved';
        const dt = e.actionAt ? new Date(e.actionAt).toLocaleDateString('he-IL',{day:'numeric',month:'short'}) : '';
        return `<div class="analytics-log-row">
          <span class="analytics-log-action ${approved?'approved':'rejected'}">${approved?'אושר':'נדחה'}</span>
          <div>
            <div style="font-weight:800;color:#1a202c">${esc(e.eventTitle||'אירוע')}</div>
            <div class="analytics-log-meta">${esc(e.className||'')}${dt ? ' · ' + dt : ''}</div>
          </div>
        </div>`;
      }).join('')}
    </div>` : ''}
  `;

  // Chart 1: Monthly events (line)
  if (monthLabels.length) {
    _analyticsCharts.monthly = new Chart(el('chartMonthly'), {
      type: 'line',
      data: {
        labels: monthLabels,
        datasets: [{
          label: 'אירועים',
          data: monthValues,
          borderColor: '#6a11cb',
          backgroundColor: 'rgba(106,17,203,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#6a11cb',
          pointRadius: 4,
          fill: true,
          tension: 0.35,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { font: { size: 10, family: 'Heebo' } }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { precision: 0, font: { size: 10 } } },
        },
      },
    });
  } else {
    el('chartMonthly').parentElement.innerHTML = '<div style="text-align:center;padding:40px 0;color:#a0aec0;font-size:13px;font-weight:700">אין נתונים עדיין</div>';
  }

  // Chart 2: Events per class (horizontal bar)
  if (classLabels.length) {
    _analyticsCharts.classes = new Chart(el('chartClasses'), {
      type: 'bar',
      data: {
        labels: classLabels,
        datasets: [{
          label: 'אירועים',
          data: classValues,
          backgroundColor: 'rgba(106,17,203,0.75)',
          borderRadius: 6,
          maxBarThickness: 28,
        }],
      },
      options: {
        indexAxis: 'y',
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, ticks: { precision: 0, font: { size: 10 } } },
          y: { ticks: { font: { size: 10, family: 'Heebo' } } },
        },
      },
    });
  } else {
    el('chartClasses').parentElement.innerHTML = '<div style="text-align:center;padding:40px 0;color:#a0aec0;font-size:13px;font-weight:700">אין נתונים עדיין</div>';
  }

  // Chart 3: Applications doughnut
  const appTotal = d.appsPending + d.appsApproved + d.appsDenied;
  if (appTotal > 0) {
    _analyticsCharts.apps = new Chart(el('chartApps'), {
      type: 'doughnut',
      data: {
        labels: ['ממתינות', 'אושרו', 'נדחו'],
        datasets: [{
          data: [d.appsPending, d.appsApproved, d.appsDenied],
          backgroundColor: ['#fef3c7', '#d1fae5', '#fee2e2'],
          borderColor: ['#f59e0b', '#10b981', '#f87171'],
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11, family: 'Heebo' }, boxWidth: 12 } } },
      },
    });
  } else {
    el('chartApps').parentElement.innerHTML = '<div style="text-align:center;padding:30px 0;color:#a0aec0;font-size:13px;font-weight:700">אין מועמדויות</div>';
  }

  // Chart 4: School requests doughnut
  const schoolTotal = d.schoolsPending + d.schoolsApproved + d.schoolsDenied;
  if (schoolTotal > 0) {
    _analyticsCharts.schools = new Chart(el('chartSchools'), {
      type: 'doughnut',
      data: {
        labels: ['ממתינות', 'אושרו', 'נדחו'],
        datasets: [{
          data: [d.schoolsPending, d.schoolsApproved, d.schoolsDenied],
          backgroundColor: ['#fef3c7', '#d1fae5', '#fee2e2'],
          borderColor: ['#f59e0b', '#10b981', '#f87171'],
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11, family: 'Heebo' }, boxWidth: 12 } } },
      },
    });
  } else {
    el('chartSchools').parentElement.innerHTML = '<div style="text-align:center;padding:30px 0;color:#a0aec0;font-size:13px;font-weight:700">אין בקשות</div>';
  }
}

// ════════════════════════════════════════
//  TAB EDITOR
// ════════════════════════════════════════
function openTabEditor() { renderTabEditor(); el('tabEditorScreen').classList.remove('hidden'); }
function closeTabEditor() { el('tabEditorScreen').classList.add('hidden'); }

function renderTabEditor() {
  const visible  = ALL_TABS.filter(t => !t.adminOnly || isAdmin());
  const active   = getActiveTabs();
  const inactive = visible.map(t => t.id).filter(id => !active.includes(id));

  el('tabEditorActive').innerHTML = active.map((id, i) => {
    const tab = ALL_TABS.find(t => t.id === id);
    const first = i === 0, last = i === active.length - 1, only = active.length === 1;
    return `<div class="tab-ed-row" data-drag-idx="${i}">
      <span class="tab-ed-handle" onpointerdown="tabDragDown(event,${i})">⠿</span>
      <span class="tab-ed-icon">${tab.icon}</span>
      <span class="tab-ed-label">${tabLabel(id)}</span>
      <div class="tab-ed-btns">
        <button class="tab-ed-arrow" onclick="tabMoveUp('${id}')"   ${first?'disabled':''}>↑</button>
        <button class="tab-ed-arrow" onclick="tabMoveDown('${id}')" ${last ?'disabled':''}>↓</button>
        <button class="tab-ed-remove" onclick="tabRemove('${id}')"  ${only ?'disabled':''}>×</button>
      </div>
    </div>`;
  }).join('');

  el('tabEditorPool').innerHTML = inactive.length
    ? inactive.map(id => {
        const tab = ALL_TABS.find(t => t.id === id);
        return `<div class="tab-ed-row">
          <span class="tab-ed-icon">${tab.icon}</span>
          <span class="tab-ed-label">${tabLabel(id)}</span>
          <button class="tab-ed-add" onclick="tabAdd('${id}')">+ הוסף</button>
        </div>`;
      }).join('')
    : '<div style="padding:12px 0;color:#a0aec0;font-size:13px;font-weight:700;text-align:center">כל הלשוניות פעילות ✓</div>';
}

// ────────────────────────────────────────
//  Drag-and-drop reorder
// ────────────────────────────────────────
const _drag = { on:false, timer:null, idx:-1, hoverIdx:-1, y0:0, rowH:48, tops:[], handle:null };

function tabDragDown(e, idx) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.stopPropagation();
  // Capture pointer so move/up events always fire on this element even when finger drifts
  const handle = e.currentTarget;
  handle.setPointerCapture(e.pointerId);
  // Attach move/up directly to the handle (captured events fire here, not on the scroll container)
  _drag.handle = handle;
  handle.addEventListener('pointermove',   tabDragMove);
  handle.addEventListener('pointerup',     tabDragUp);
  handle.addEventListener('pointercancel', tabDragUp);
  _drag.y0 = e.clientY;
  _drag.timer = setTimeout(() => {
    _drag.on = true;
    _drag.idx = idx;
    _drag.hoverIdx = idx;
    const rows = [...el('tabEditorActive').querySelectorAll('.tab-ed-row')];
    _drag.rowH = rows[0]?.offsetHeight || 48;
    // Cache absolute tops at drag-start so moves are stable
    _drag.tops = rows.map(r => r.getBoundingClientRect().top);
    rows[idx]?.classList.add('tab-ed-dragging');
    if (navigator.vibrate) navigator.vibrate(40);
  }, 350);
}

function tabDragMove(e) {
  const y = e.clientY;
  // Cancel long-press if finger moved too much — use 15px to tolerate natural tremor on mobile
  if (_drag.timer && Math.abs(y - _drag.y0) > 15) {
    clearTimeout(_drag.timer); _drag.timer = null;
  }
  if (!_drag.on) return;
  e.preventDefault();

  const dy = y - _drag.y0;
  const rows = [...el('tabEditorActive').querySelectorAll('.tab-ed-row')];

  // Translate the dragged row freely
  rows[_drag.idx].style.transform = `translateY(${dy}px)`;
  rows[_drag.idx].style.zIndex    = '10';

  // Determine insertion slot: snap by row-height increments from origin
  const raw = _drag.idx + dy / _drag.rowH;
  _drag.hoverIdx = Math.max(0, Math.min(rows.length - 1, Math.round(raw)));

  // Shift displaced rows to visualise the gap
  rows.forEach((r, i) => {
    if (i === _drag.idx) return;
    let shift = 0;
    if (_drag.hoverIdx > _drag.idx && i > _drag.idx && i <= _drag.hoverIdx) shift = -_drag.rowH;
    if (_drag.hoverIdx < _drag.idx && i >= _drag.hoverIdx && i < _drag.idx) shift = _drag.rowH;
    r.style.transform  = shift ? `translateY(${shift}px)` : '';
  });
}

function tabDragUp(e) {
  if (_drag.timer) { clearTimeout(_drag.timer); _drag.timer = null; }
  // Remove listeners we attached in tabDragDown
  if (_drag.handle) {
    _drag.handle.removeEventListener('pointermove',   tabDragMove);
    _drag.handle.removeEventListener('pointerup',     tabDragUp);
    _drag.handle.removeEventListener('pointercancel', tabDragUp);
    _drag.handle = null;
  }
  if (!_drag.on) { _drag.on = false; return; }
  _drag.on = false;
  // Clear all inline transforms before re-render
  el('tabEditorActive').querySelectorAll('.tab-ed-row').forEach(r => {
    r.style.transform = r.style.zIndex = r.style.transition = '';
    r.classList.remove('tab-ed-dragging');
  });

  if (_drag.hoverIdx >= 0 && _drag.hoverIdx !== _drag.idx) {
    const active = getActiveTabs();
    const [moved] = active.splice(_drag.idx, 1);
    active.splice(_drag.hoverIdx, 0, moved);
    saveActiveTabs(active);
    renderTabBar();
  }
  _drag.idx = _drag.hoverIdx = -1;
  renderTabEditor();
}

function tabMoveUp(id) {
  const active = getActiveTabs(), i = active.indexOf(id);
  if (i <= 0) return;
  [active[i-1], active[i]] = [active[i], active[i-1]];
  saveActiveTabs(active); renderTabBar(); renderTabEditor();
}
function tabMoveDown(id) {
  const active = getActiveTabs(), i = active.indexOf(id);
  if (i < 0 || i >= active.length - 1) return;
  [active[i], active[i+1]] = [active[i+1], active[i]];
  saveActiveTabs(active); renderTabBar(); renderTabEditor();
}
function tabRemove(id) {
  const active = getActiveTabs();
  if (active.length <= 1) return;
  const updated = active.filter(x => x !== id);
  saveActiveTabs(updated);
  if (S.tab === id) switchTab(updated[0]);
  renderTabBar(); renderTabEditor();
}
function tabAdd(id) {
  const active = getActiveTabs();
  if (active.includes(id)) return;
  saveActiveTabs([...active, id]);
  renderTabBar(); renderTabEditor();
}
// ════════════════════════════════════════
//  HOME EDITOR
// ════════════════════════════════════════
const HOME_SECTIONS = [
  { id:'chores',   icon:'✅', labelKey:'todayChores' },
  { id:'stars',    icon:'⭐', labelKey:'starChart'   },
  { id:'homework', icon:'📚', labelKey:'hwDueSoon'   },
  { id:'upcoming', icon:'📅', labelHe:'אירועים קרובים', labelEn:'Upcoming events' },
  { id:'schedule', icon:'🗓️', labelHe:'מערכת שעות', labelEn:'Class schedule' },
  { id:'shopping', icon:'🛒', labelHe:'הוסף לרשימת הקניות', labelEn:'Quick shopping' },
];

function _normaliseHomePrefs(p) {
  const allIds = HOME_SECTIONS.map(s => s.id);
  allIds.forEach(id => { if (!p.order.includes(id)) p.order.push(id); });
  p.order  = p.order.filter(id => allIds.includes(id));
  p.hidden = (p.hidden || []).filter(id => allIds.includes(id));
  return p;
}

function getHomePrefs() {
  const allIds = HOME_SECTIONS.map(s => s.id);
  const def = { order: [...allIds], hidden: [] };
  if (!S.uid || !S.user) return def;
  try {
    // Prefer Firestore-synced prefs (available after familyData loads)
    const firestorePrefs = familyData?.homePrefs?.[S.user];
    const raw = firestorePrefs
      || (() => { try { return JSON.parse(localStorage.getItem('familyhub_home_prefs_' + S.uid + '_' + S.user)); } catch(e) { return null; } })();
    if (!raw) return def;
    return _normaliseHomePrefs({ order: [...(raw.order||[])], hidden: [...(raw.hidden||[])] });
  } catch(e) { return def; }
}

function saveHomePrefs(prefs) {
  if (!S.uid || !S.user) return;
  // Update local cache immediately
  if (familyData) {
    if (!familyData.homePrefs) familyData.homePrefs = {};
    familyData.homePrefs[S.user] = prefs;
  }
  localStorage.setItem('familyhub_home_prefs_' + S.uid + '_' + S.user, JSON.stringify(prefs));
  // Persist to Firestore so other devices pick it up
  if (fbDb) fbDb.collection('families').doc(S.uid)
    .update(new firebase.firestore.FieldPath('homePrefs', S.user), prefs)
    .catch(e => console.error('[homePrefs] Firestore write failed:', e.message));
  applyHomePrefs();
}

function applyHomePrefs() {
  const { order, hidden } = getHomePrefs();
  order.forEach((id, i) => {
    const sec = el('homeSection-' + id);
    if (!sec) return;
    sec.style.order = i;
    if (id === 'stars' && !getKids().length) { sec.style.display = 'none'; return; }
    sec.style.display = hidden.includes(id) ? 'none' : '';
  });
}

function openHomeEditor()  { renderHomeEditor(); el('homeEditorScreen').classList.remove('hidden'); }
function closeHomeEditor() { el('homeEditorScreen').classList.add('hidden'); }

function _homeSectionLabel(s) {
  if (s.labelKey) return t(s.labelKey) || s.labelHe || s.id;
  return getLang() === 'he' ? (s.labelHe || s.id) : (s.labelEn || s.id);
}

function renderHomeEditor() {
  const { order, hidden } = getHomePrefs();
  const visible = HOME_SECTIONS.filter(s => s.id !== 'stars' || getKids().length > 0);
  const active   = order.filter(id => !hidden.includes(id) && visible.find(s => s.id === id));
  const inactive = order.filter(id =>  hidden.includes(id) && visible.find(s => s.id === id));
  el('homeEditorActive').innerHTML = active.length ? active.map((id, i) => {
    const s = HOME_SECTIONS.find(x => x.id === id);
    const first = i === 0, last = i === active.length - 1;
    return `<div class="tab-ed-row" data-drag-idx="${i}">
      <span class="tab-ed-handle" onpointerdown="homeDragDown(event,${i})">⠿</span>
      <span class="tab-ed-icon">${s.icon}</span>
      <span class="tab-ed-label">${_homeSectionLabel(s)}</span>
      <div class="tab-ed-btns">
        <button class="tab-ed-arrow" onclick="homeSectionMoveUp('${id}')"   ${first?'disabled':''}>↑</button>
        <button class="tab-ed-arrow" onclick="homeSectionMoveDown('${id}')" ${last ?'disabled':''}>↓</button>
        <button class="tab-ed-remove" onclick="homeSectionHide('${id}')">×</button>
      </div></div>`;
  }).join('') : `<div style="padding:12px 0;color:#a0aec0;font-size:13px;font-weight:700;text-align:center">הכל מוסתר</div>`;
  el('homeEditorHidden').innerHTML = inactive.length ? inactive.map(id => {
    const s = HOME_SECTIONS.find(x => x.id === id);
    return `<div class="tab-ed-row">
      <span class="tab-ed-icon">${s.icon}</span>
      <span class="tab-ed-label">${_homeSectionLabel(s)}</span>
      <button class="tab-ed-add" onclick="homeSectionShow('${id}')">+ הצג</button></div>`;
  }).join('') : `<div style="padding:12px 0;color:#a0aec0;font-size:13px;font-weight:700;text-align:center">כל הסקציות מוצגות ✓</div>`;
}

function homeSectionMoveUp(id) {
  const p = getHomePrefs();
  const vis = HOME_SECTIONS.filter(s => s.id !== 'stars' || getKids().length > 0);
  const activeIds = p.order.filter(i => !p.hidden.includes(i) && vis.find(s => s.id === i));
  const idx = activeIds.indexOf(id);
  if (idx <= 0) return;
  [activeIds[idx-1], activeIds[idx]] = [activeIds[idx], activeIds[idx-1]];
  let ai = 0;
  p.order = p.order.map(i => (!p.hidden.includes(i) && vis.find(s => s.id === i)) ? activeIds[ai++] : i);
  saveHomePrefs(p); renderHomeEditor(); renderHome();
}
function homeSectionMoveDown(id) {
  const p = getHomePrefs();
  const vis = HOME_SECTIONS.filter(s => s.id !== 'stars' || getKids().length > 0);
  const activeIds = p.order.filter(i => !p.hidden.includes(i) && vis.find(s => s.id === i));
  const idx = activeIds.indexOf(id);
  if (idx < 0 || idx >= activeIds.length - 1) return;
  [activeIds[idx], activeIds[idx+1]] = [activeIds[idx+1], activeIds[idx]];
  let ai = 0;
  p.order = p.order.map(i => (!p.hidden.includes(i) && vis.find(s => s.id === i)) ? activeIds[ai++] : i);
  saveHomePrefs(p); renderHomeEditor(); renderHome();
}
function homeSectionHide(id) {
  const p = getHomePrefs();
  if (!p.hidden.includes(id)) p.hidden.push(id);
  saveHomePrefs(p); renderHomeEditor();
}
function homeSectionShow(id) {
  const p = getHomePrefs();
  p.hidden = p.hidden.filter(x => x !== id);
  saveHomePrefs(p); renderHomeEditor();
}

// ────────────────────────────────────────
//  Drag-and-drop reorder — home editor
// ────────────────────────────────────────
const _homeDrag = { on:false, timer:null, idx:-1, hoverIdx:-1, y0:0, rowH:48, handle:null };

function homeDragDown(e, idx) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.stopPropagation();
  const handle = e.currentTarget;
  handle.setPointerCapture(e.pointerId);
  _homeDrag.handle = handle;
  handle.addEventListener('pointermove',   homeDragMove);
  handle.addEventListener('pointerup',     homeDragUp);
  handle.addEventListener('pointercancel', homeDragUp);
  _homeDrag.y0 = e.clientY;
  _homeDrag.timer = setTimeout(() => {
    _homeDrag.on = true;
    _homeDrag.idx = idx;
    _homeDrag.hoverIdx = idx;
    const rows = [...el('homeEditorActive').querySelectorAll('.tab-ed-row')];
    _homeDrag.rowH = rows[0]?.offsetHeight || 48;
    rows[idx]?.classList.add('tab-ed-dragging');
    if (navigator.vibrate) navigator.vibrate(40);
  }, 350);
}

function homeDragMove(e) {
  const y = e.clientY;
  if (_homeDrag.timer && Math.abs(y - _homeDrag.y0) > 15) {
    clearTimeout(_homeDrag.timer); _homeDrag.timer = null;
  }
  if (!_homeDrag.on) return;
  e.preventDefault();
  const dy = y - _homeDrag.y0;
  const rows = [...el('homeEditorActive').querySelectorAll('.tab-ed-row')];
  rows[_homeDrag.idx].style.transform = `translateY(${dy}px)`;
  rows[_homeDrag.idx].style.zIndex    = '10';
  const raw = _homeDrag.idx + dy / _homeDrag.rowH;
  _homeDrag.hoverIdx = Math.max(0, Math.min(rows.length - 1, Math.round(raw)));
  rows.forEach((r, i) => {
    if (i === _homeDrag.idx) return;
    let shift = 0;
    if (_homeDrag.hoverIdx > _homeDrag.idx && i > _homeDrag.idx && i <= _homeDrag.hoverIdx) shift = -_homeDrag.rowH;
    if (_homeDrag.hoverIdx < _homeDrag.idx && i >= _homeDrag.hoverIdx && i < _homeDrag.idx) shift = _homeDrag.rowH;
    r.style.transform = shift ? `translateY(${shift}px)` : '';
  });
}

function homeDragUp(e) {
  if (_homeDrag.timer) { clearTimeout(_homeDrag.timer); _homeDrag.timer = null; }
  if (_homeDrag.handle) {
    _homeDrag.handle.removeEventListener('pointermove',   homeDragMove);
    _homeDrag.handle.removeEventListener('pointerup',     homeDragUp);
    _homeDrag.handle.removeEventListener('pointercancel', homeDragUp);
    _homeDrag.handle = null;
  }
  if (!_homeDrag.on) { _homeDrag.on = false; return; }
  _homeDrag.on = false;
  el('homeEditorActive').querySelectorAll('.tab-ed-row').forEach(r => {
    r.style.transform = r.style.zIndex = '';
    r.classList.remove('tab-ed-dragging');
  });
  if (_homeDrag.hoverIdx >= 0 && _homeDrag.hoverIdx !== _homeDrag.idx) {
    const p = getHomePrefs();
    const vis = HOME_SECTIONS.filter(s => s.id !== 'stars' || getKids().length > 0);
    const activeIds = p.order.filter(id => !p.hidden.includes(id) && vis.find(s => s.id === id));
    const [moved] = activeIds.splice(_homeDrag.idx, 1);
    activeIds.splice(_homeDrag.hoverIdx, 0, moved);
    let ai = 0;
    p.order = p.order.map(id =>
      (!p.hidden.includes(id) && vis.find(s => s.id === id)) ? activeIds[ai++] : id
    );
    saveHomePrefs(p);
    renderHome();
  }
  _homeDrag.idx = _homeDrag.hoverIdx = -1;
  renderHomeEditor();
}

function setFilter(name){
  S.filter=(S.filter===name&&name!=='All')?'All':name;
  if (S.tab==='homework' && getKids().includes(S.filter)) S.child=S.filter;
  renderHeader();renderHome();renderChores();
  if (S.tab==='homework') renderHomework();
  if (S.tab==='community') renderCommunity();
}

// ════════════════════════════════════════
//  EXTERNAL SHARING
// ════════════════════════════════════════
// IMPORTANT — add these Firestore security rules in Firebase console:
// match /publicShares/{token} {
//   allow read: if true;
//   allow create: if request.auth != null;
//   allow update: if resource.data.mode == 'edit'; // guests toggle done state only
//   allow delete: if request.auth != null && request.auth.uid == resource.data.familyUid;
// }

function _copyShareLink(inputId) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  inp.select();
  inp.setSelectionRange(0, 9999);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(inp.value)
      .then(() => _showSnackbar('הקישור הועתק 📋'))
      .catch(() => _showSnackbar('סמן את הטקסט והעתק ידנית'));
  } else {
    try { document.execCommand('copy'); _showSnackbar('הקישור הועתק 📋'); }
    catch(_) { _showSnackbar('סמן את הטקסט והעתק ידנית'); }
  }
}

function _nameHue(name) {
  let h = 0;
  for (let i = 0; i < (name || '').length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffff;
  return h % 360;
}
// Share modes where guests write back to the share doc ('edit' = shared marking, 'claim' = who brings what)
const _isJointMode = m => m === 'edit' || m === 'claim';
const _hasClaimShare = list => (list.publicShares || []).some(s => s.mode === 'claim');
// One link per share type: every link of a list gets the owner's changes live, so a second
// link of the same type adds nothing. 'edit' (shared marking) and 'claim' (who brings what)
// each keep their own guest state, so a list has at most one of the two.
function _shareModeBlocked(list, mode) {
  const modes = (list.publicShares || []).map(s => s.mode);
  if (modes.includes(mode)) return 'exists';
  if (mode === 'edit'  && modes.includes('claim')) return 'conflict';
  if (mode === 'claim' && modes.includes('edit'))  return 'conflict';
  return null;
}

// A guest's claims carry a private id, so two guests with the same name still get different colors
const _badgeHue = (name, id) => _nameHue(id ? name + '#' + id : name);

function _checkerBadge(name, id, label) {
  if (!name) return '';
  const hue = _badgeHue(name, id);
  return `<span class="list-item-checker" style="background:hsl(${hue},60%,88%);color:hsl(${hue},50%,28%)">${esc(label || name)}</span>`;
}

function _genShareToken() {
  try { return crypto.randomUUID().replace(/-/g, ''); } catch(_) {}
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,'0')).join('');
}

// Share links are the parents' to make and manage (Play's rules for apps with kids: an adult controls
// what leaves the family). firestore.rules refuses a kid's account too.
function listOpenShareMenu(listId) {
  if (!isParent()) return;
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const shares = list.publicShares || [];
  const baseUrl = _publicAppUrl();

  let activeHtml = '';
  if (shares.length) {
    activeHtml = `<div class="share-active-section">
      <div class="share-section-label">קישורים פעילים</div>
      ${shares.map((s, i) => {
        const url = `${baseUrl}?share=${s.token}`;
        const modeLabel = s.mode === 'edit' ? '🤝 משותף' : s.mode === 'claim' ? '🙋 מי מביא מה' : s.mode === 'self' ? '✅ אישי' : '👁 צפייה';
        return `<div style="margin-bottom:10px">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
            <span class="share-link-badge">${modeLabel}</span>
            <button class="share-link-copy-btn" onclick="_copyShareLink('share-url-${i}')">📋 העתק</button>
            <button class="share-link-revoke-btn" onclick="listRevokeShare('${listId}','${s.token}')">בטל</button>
          </div>
          <input id="share-url-${i}" class="share-url-input" type="text" value="${url}" readonly
            onclick="this.select()" dir="ltr">
          ${_shareCanAllowEdits(list, s.mode) ? `<label class="share-edit-toggle">
            <input type="checkbox" ${s.allowEdits ? 'checked' : ''} onchange="listSetShareEdits('${listId}','${s.token}',this.checked)">
            ✏️ מי שיש לו את הקישור יכול לערוך פריטים
          </label>` : ''}
        </div>`;
      }).join('')}
    </div>`;
  }

  // Offer only the share types this list doesn't have yet (see _shareModeBlocked)
  const allOpts = [
    { mode: 'readonly', title: '👁 צפייה בלבד', desc: 'קריאה בלבד, ללא אפשרות סימון' },
    ...(list.type !== 'recipe' ? [{ mode: 'self', title: '✅ סימון אישי', desc: 'כל אחד מסמן לעצמו — הסימונים לא משותפים' }] : []),
    ...(list.type !== 'recipe' && !list.archived ? [
      { mode: 'edit',  title: '🤝 סימון משותף', desc: 'הסימונים גלויים לכל מי שיש לו את הקישור' },
      { mode: 'claim', title: '🙋 מי מביא מה',  desc: 'כל אחד בוחר פריטים שהוא מביא — פריט שנבחר נעול לאחרים' },
    ] : []),
  ];
  const available = allOpts.filter(o => !_shareModeBlocked(list, o.mode));
  const conflictOpt = allOpts.find(o => _shareModeBlocked(list, o.mode) === 'conflict');
  const conflictNote = conflictOpt
    ? `ℹ️ כדי לשתף כ"${conflictOpt.title.replace(/^\S+\s/, '')}" יש לבטל קודם את הקישור "${conflictOpt.mode === 'claim' ? 'סימון משותף' : 'מי מביא מה'}".`
    : '';

  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box share-modal" onclick="event.stopPropagation()">
    <div class="share-modal-title">🔗 שתף רשימה</div>
    <div class="share-modal-listname">${esc(list.name)}</div>
    ${activeHtml}
    ${available.length ? `
    <div class="share-section-label">צור קישור חדש</div>
    <div class="share-mode-col">
      ${available.map((o, i) => `
      <label class="share-mode-opt"><input type="radio" name="shareMode" value="${o.mode}"${i === 0 ? ' checked' : ''}
        onchange="const r=el('shareAllowEditsRow');if(r)r.style.display=${_shareCanAllowEdits(list, o.mode) ? "''" : "'none'"}">
        <div><div class="share-mode-title">${o.title}</div><div class="share-mode-desc">${o.desc}</div></div>
      </label>`).join('')}
    </div>
    ${conflictNote ? `<div class="share-mode-desc" style="margin:6px 2px 0">${conflictNote}</div>` : ''}
    ${available.some(o => _shareCanAllowEdits(list, o.mode)) ? `
    <label class="share-edit-toggle" id="shareAllowEditsRow" style="${_shareCanAllowEdits(list, available[0].mode) ? '' : 'display:none'}">
      <input type="checkbox" id="shareAllowEdits">
      <span><b>✏️ לאפשר עריכה?</b><br><span class="share-mode-desc">מי שיש לו את הקישור יוכל להוסיף, לשנות שם ולמחוק פריטים</span></span>
    </label>` : ''}` : ''}
    <div class="cmodal-btns">
      ${available.length ? `<button class="cmodal-btn cmodal-ok" onclick="listCreateShare('${listId}')">צור קישור</button>` : ''}
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(false)">סגור</button>
    </div>
  </div>`;
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  return new Promise(res => { _cmodalResolve = res; });
}

async function listCreateShare(listId) {
  if (!isParent()) return;
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list || !S.uid) return;
  const mode = document.querySelector('input[name="shareMode"]:checked')?.value;
  if (!mode || _shareModeBlocked(list, mode)) { _cmodalClose(false); setTimeout(() => listOpenShareMenu(listId), 100); return; }
  const allowEdits = _shareCanAllowEdits(list, mode) && !!el('shareAllowEdits')?.checked;
  try {
    await _createListShare(list, mode, allowEdits);
    _cmodalClose(false);
    setTimeout(() => listOpenShareMenu(listId), 100);
  } catch(e) {
    console.error('[share] create failed:', e);
    _showSnackbar('שגיאה ביצירת הקישור');
  }
}

// "Allow edits" (guests add / rename / delete items) — every type except view-only, never on recipes
const _shareCanAllowEdits = (list, mode) => mode !== 'readonly' && list.type !== 'recipe';

// Turn edits on/off on an existing link; the link (URL) stays the same
async function listSetShareEdits(listId, token, on) {
  if (!isParent()) return;
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list || !S.uid) return;
  const publicShares = (list.publicShares || []).map(s => {
    if (s.token !== token) return s;
    const { allowEdits, ...rest } = s;
    return on ? { ...rest, allowEdits: true } : rest;
  });
  try {
    await fbDb.collection('publicShares').doc(token).update({ allowEdits: !!on, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
      .update({ publicShares, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    list.publicShares = publicShares;
    _showSnackbar(on ? 'עריכה הופעלה לקישור ✏️' : 'עריכה בוטלה לקישור');
  } catch(e) {
    console.error('[share] edits toggle failed:', e);
    _showSnackbar('שגיאה בעדכון הקישור');
  }
}

// Creates a public share doc for a list and records it on the list; returns the token
async function _createListShare(list, mode, allowEdits = false) {
  const listId = list.id;
  const token = _genShareToken();
  const rawItems = JSON.parse(JSON.stringify(list.items || []));
  const shareItems = mode === 'readonly'
    ? rawItems.map(({ done, checkedBy, checkedById, ...rest }) => rest)
    : rawItems;
  const shareDoc = {
    familyUid: S.uid, listId, mode,
    sharedBy: S.user || localStorage.getItem('familyhub_member_' + S.uid) || null,
    type: list.type, name: list.name,
    ...(allowEdits ? { allowEdits: true } : {}),
    items: shareItems,
    meta:  JSON.parse(JSON.stringify(list.meta  || {})),
    ...(list.type === 'recipe' && list.steps ? { steps: JSON.parse(JSON.stringify(list.steps)).map(({ done, ...rest }) => rest) } : {}),
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
  };
  await fbDb.collection('publicShares').doc(token).set(shareDoc);
  const publicShares = [...(list.publicShares || []), { token, mode, ...(allowEdits ? { allowEdits: true } : {}) }];
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ publicShares, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  return token;
}

// ── Community event ↔ list link ──
// Lists a parent can attach to a community event: active (not archived) event-planning
// lists this member can see
function _eventLinkableLists() {
  return (S.lists || []).filter(l => l.type === 'event' && !l.archived && _listVisible(l));
}

// Events link the list's joint share: reuse its "who brings what" or shared-marking link
// (a list has at most one of the two), or create a "who brings what" one
async function _ensureEventListShare(listId) {
  const list = _eventLinkableLists().find(l => l.id === listId);
  if (!list) return null;
  const shares = list.publicShares || [];
  const existing = shares.find(s => s.mode === 'claim') || shares.find(s => s.mode === 'edit');
  if (existing) return { token: existing.token, mode: existing.mode, name: list.name };
  return { token: await _createListShare(list, 'claim'), mode: 'claim', name: list.name };
}

function _eventListLinkHtml(ev) {
  const ll = ev?.listLink;
  if (!ll?.token || !/^[a-zA-Z0-9]+$/.test(ll.token)) return '';
  const url = `${_publicAppUrl()}?share=${ll.token}`;
  const icon = ll.mode === 'claim' ? '🙋' : '📝';
  return `<a class="paybox-btn list-link-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon} ${esc(ll.name || t('commEventListOpen'))}</a>`;
}

async function listRevokeShare(listId, token) {
  if (!isParent()) return;
  _cmodalClose(false);
  const ok = await _confirm('לבטל את הקישור?\nהגישה תחסם מיד.', { danger: true, okLabel: 'בטל קישור' });
  if (!ok) return;
  try {
    await fbDb.collection('publicShares').doc(token).delete();
    const list = (S.lists || []).find(l => l.id === listId);
    if (list) {
      const publicShares = (list.publicShares || []).filter(s => s.token !== token);
      await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
        .update({ publicShares, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    }
    _showSnackbar('הקישור בוטל');
  } catch(e) {
    console.error('[share] revoke failed:', e);
    _showSnackbar('שגיאה בביטול הקישור');
  }
}

// ── Guest View ──────────────────────────
let _guestShare = null; // live snapshot of the current guest share doc

function _guestSelfKey(token)  { return `familyhub_self_${token}`; }
function _guestNameKey(token)  { return `familyhub_guest_name_${token}`; }
function _guestGetName(token)  { return localStorage.getItem(_guestNameKey(token)) || ''; }

function _guestSelfChecks(token) {
  try { return JSON.parse(localStorage.getItem(_guestSelfKey(token)) || '{}'); } catch(_) { return {}; }
}
function _guestSelfToggle(token, itemId) {
  const checks = _guestSelfChecks(token);
  checks[String(itemId)] = !checks[String(itemId)];
  localStorage.setItem(_guestSelfKey(token), JSON.stringify(checks));
}

function _guestSubmitName(token) {
  const inp = el('guestNameInput');
  const name = inp?.value.trim();
  if (!name) { inp?.focus(); inp?.classList.add('input-shake'); setTimeout(() => inp?.classList.remove('input-shake'), 500); return; }
  localStorage.setItem(_guestNameKey(token), name);
  if (_guestShare) _renderGuestShare(token, _guestShare);
}

function _showGuestPanel(token) {
  const panel = el('guestPanel');
  if (panel) panel.classList.remove('hidden');
  const cont = el('guestContent');
  if (cont) cont.innerHTML = `<div style="text-align:center;padding:40px;color:var(--gray-400)">⏳ טוען...</div>`;
  fbDb.collection('publicShares').doc(token).onSnapshot(snap => {
    if (!snap.exists) {
      const nameEl = el('guestListName'); if (nameEl) nameEl.textContent = '';
      if (cont) cont.innerHTML = `<div class="guest-error">
        <div style="font-size:48px;margin-bottom:12px">🔗</div>
        <div style="font-size:18px;font-weight:800;color:var(--gray-800);margin-bottom:8px">קישור לא תקין</div>
        <div style="font-size:14px;color:var(--gray-400)">הקישור הוסר על ידי הבעלים</div>
      </div>`;
      return;
    }
    _guestShare = { id: snap.id, ...snap.data() };
    _renderGuestShare(token, _guestShare);
  }, err => {
    console.error('[guest]', err);
    if (cont) cont.innerHTML = `<div class="guest-error"><div style="font-size:48px">⚠️</div><div style="font-size:18px;font-weight:800;margin-top:12px">שגיאת טעינה</div></div>`;
  });
}

function _renderGuestShare(token, share) {
  const nameEl = el('guestListName');
  const modeEl = el('guestModeBadge');
  const typeEmoji = { packing:'🎒', recipe:'👨‍🍳', event:'🎉' }[share.type] || '📋';
  if (nameEl) nameEl.innerHTML = `${typeEmoji} ${esc(share.name)}`;
  if (modeEl) {
    const modeInfo = { edit:'🤝 משותף', claim:'🙋 מי מביא מה', self:'✅ סימון אישי', readonly:'👁 צפייה בלבד' };
    modeEl.textContent = (modeInfo[share.mode] || modeInfo.readonly) + (_guestCanEdit(share) ? ' · ✏️ ניתן לעריכה' : '');
    modeEl.className = `guest-mode-badge${_isJointMode(share.mode) ? ' guest-mode-edit' : share.mode === 'self' ? ' guest-mode-self' : ''}`;
  }
  const cont = el('guestContent');
  if (!cont) return;

  const isSelf = share.mode === 'self';
  const isClaim = share.mode === 'claim';
  const isEdit = share.mode === 'edit' || isClaim;
  const canCheck = (isSelf || isEdit) && !isClaim;
  const canEdit  = _guestCanEdit(share);

  // Joint mode: require a name before allowing any interaction
  if (isEdit && !_guestGetName(token)) {
    cont.innerHTML = `<div class="guest-name-gate">
      <div class="guest-name-gate-icon">🤝</div>
      <div class="guest-name-gate-title">${isClaim ? 'מי מביא מה' : 'רשימה משותפת'}</div>
      <div class="guest-name-gate-sub">${isClaim ? 'הזן את שמך — הוא יופיע ליד הפריטים שתבחר להביא' : 'הזן את שמך — הוא יופיע ליד הפריטים שתסמן'}</div>
      <input class="guest-name-input" id="guestNameInput" type="text" placeholder="השם שלך..." maxlength="30" dir="rtl"
        onkeydown="if(event.key==='Enter')_guestSubmitName('${token}')">
      <button class="guest-name-btn" onclick="_guestSubmitName('${token}')">המשך ›</button>
    </div>`;
    setTimeout(() => el('guestNameInput')?.focus(), 80);
    return;
  }

  const guestName = isEdit ? _guestGetName(token) : '';
  const userNameEl = el('guestUserName');
  if (userNameEl) {
    if (guestName) {
      const hue = _nameHue(guestName);
      userNameEl.textContent = guestName;
      userNameEl.style.cssText = `background:hsl(${hue},60%,88%);color:hsl(${hue},50%,28%)`;
      userNameEl.style.display = '';
    } else {
      userNameEl.style.display = 'none';
    }
  }
  const selfChecks = isSelf ? _guestSelfChecks(token) : {};
  const chkSvg = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="2.5 8 6 11.5 13.5 4.5"/></svg>`;

  function itemDone(it) {
    if (isSelf) return !!selfChecks[String(it.id)];
    return !!it.done;
  }
  function checkerName(it) {
    return (isEdit && it.done && it.checkedBy) ? it.checkedBy : null;
  }

  let h = '';
  if (share.meta?.destination) h += `<div class="list-meta-chip">✈️ ${esc(share.meta.destination)}</div>`;
  if (share.meta?.tripDate)    h += `<div class="list-meta-chip">📅 ${fmtDate(share.meta.tripDate)}</div>`;
  if (share.meta?.eventDate)   h += `<div class="list-meta-chip">📅 ${fmtDate(share.meta.eventDate)}</div>`;
  if (share.meta?.location)    h += `<div class="list-meta-chip">📍 ${esc(share.meta.location)}</div>`;
  if (share.meta?.servings)    h += `<div class="list-meta-chip">👥 ${share.meta.servings} מנות</div>`;

  if (share.type === 'recipe') {
    const items = share.items || [], steps = share.steps || [];
    h += `<div class="card list-items-card"><div class="list-section-hdr">🧂 מצרכים</div>
      ${items.length ? items.map(it => `<div class="list-item">
        <span class="list-item-name">${_linkify(it.name)}</span>
        ${it.amount ? `<span class="list-item-qty">${esc(it.amount)}${it.unit?' '+esc(it.unit):''}</span>` : ''}
      </div>`).join('') : `<div class="list-empty-hint">אין מצרכים</div>`}
    </div>`;
    if (steps.length) h += `<div class="card list-items-card"><div class="list-section-hdr">📝 שלבי הכנה</div>
      ${steps.map((st, i) => `<div class="list-step">
        <div class="list-step-num">${i+1}</div>
        <span class="list-step-text">${_linkify(st.text)}</span>
      </div>`).join('')}
    </div>`;
  } else {
    if (isClaim) h += _guestClaimHtml(token, share);
    const items = isClaim ? [] : (share.items || []);
    const undone = items.filter(it => !itemDone(it));
    const done   = items.filter(it =>  itemDone(it));
    const checkBtn = (it, isDone) => canCheck && !it._pending
      ? `<button class="list-check-btn${isDone?' checked':''}" onclick="guestToggleItem('${token}','${it.id}')">${isDone?chkSvg:''}</button>`
      : `<div style="width:28px;flex-shrink:0"></div>`;
    // Only show the "empty" hint when there are no items at all; if everything is
    // checked off, the completed section below is all that's needed.
    if (!isClaim && (undone.length || !done.length)) h += `<div class="card list-items-card">
      ${undone.length ? undone.map(it => `<div class="list-item${it._pending ? ' guest-item-pending' : ''}">
        ${checkBtn(it, false)}
        <span class="list-item-name">${_linkify(it.name)}</span>
        ${it.qty ? `<span class="list-item-qty">${esc(it.qty)}</span>` : ''}
        ${canEdit ? _guestEditBtn(token, it) : ''}
      </div>`).join('') : `<div class="list-empty-hint">הרשימה ריקה</div>`}
    </div>`;
    if (done.length) h += `<div class="card list-items-card" style="margin-top:${undone.length ? 8 : 0}px">
      <div class="list-section-hdr">✓ ${done.length} הושלם</div>
      ${done.map(it => `<div class="list-item list-item-done">
        ${checkBtn(it, true)}
        <span class="list-item-name">${_linkify(it.name)}</span>
        ${it.qty ? `<span class="list-item-qty">${esc(it.qty)}</span>` : ''}
        ${_checkerBadge(checkerName(it))}
        ${canEdit ? _guestEditBtn(token, it) : ''}
      </div>`).join('')}
    </div>`;
    if (canEdit) h += `<div class="card guest-add-card">
      <input class="guest-add-input" id="guestAddName" type="text" maxlength="120" placeholder="➕ הוספת פריט..." dir="auto"
        onkeydown="if(event.key==='Enter')guestAddItem('${token}')">
      ${share.type === 'packing' ? `<input class="guest-add-input guest-add-qty" id="guestAddQty" type="text" maxlength="20" placeholder="כמות" dir="auto"
        onkeydown="if(event.key==='Enter')guestAddItem('${token}')">` : ''}
      <button class="guest-add-btn" onclick="guestAddItem('${token}')">הוסף</button>
    </div>`;
  }
  // Info disclaimer: who shared the link and when (older shares have no sharer name)
  const sharedAt = share.createdAt?.toDate?.();
  if (share.sharedBy || sharedAt) {
    const when = sharedAt
      ? sharedAt.toLocaleDateString('he-IL', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' +
        sharedAt.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
      : '';
    const who = share.sharedBy ? `שותף על ידי ${esc(share.sharedBy)}` : 'שותף';
    h += `<div class="guest-share-info">ℹ️ ${who}${when ? ' · ' + when : ''}</div>`;
  }
  cont.innerHTML = h;
  // "Add to my recipes" sits next to the title, for real (non-anonymous) logged-in visitors only
  const saveBtn = el('guestSaveRecipeBtn');
  if (saveBtn) {
    const show = share.type === 'recipe' && !!_guestRealUser();
    saveBtn.style.display = show ? '' : 'none';
    if (show && !saveBtn.dataset.saved) {
      saveBtn.disabled = false;
      saveBtn.textContent = '➕ הוסף למתכונים שלי';
      saveBtn.onclick = () => guestSaveRecipe(token);
    }
  }
}

// Real (non-anonymous) logged-in user → the family their lists belong to
function _guestRealUser() {
  const u = fbAuth?.currentUser;
  return u && !u.isAnonymous ? u : null;
}

async function guestSaveRecipe(token) {
  const u = _guestRealUser();
  if (!u || !_guestShare || _guestShare.type !== 'recipe') return;
  const btn = el('guestSaveRecipeBtn');
  if (btn) btn.disabled = true;
  const familyUid = localStorage.getItem('familyhub_family_uid_' + u.uid) || u.uid;
  const member = localStorage.getItem('familyhub_member_' + familyUid) || null;
  const clean = arr => (arr || []).map(({ done, checkedBy, checkedById, ...rest }) => ({ ...rest, done: false }));
  try {
    await fbDb.collection('families').doc(familyUid).collection('lists').add({
      type: 'recipe',
      name: _guestShare.name,
      meta: JSON.parse(JSON.stringify(_guestShare.meta || {})),
      sharedWith: 'all', canEdit: 'all',
      createdBy: member,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      items: clean(_guestShare.items),
      steps: clean(_guestShare.steps),
    });
    if (btn) { btn.dataset.saved = '1'; btn.textContent = '✓ נוסף למתכונים שלך'; }
  } catch(e) {
    console.error('[guest] save recipe failed:', e);
    if (btn) { btn.disabled = false; btn.textContent = 'שגיאה — נסה שוב'; }
  }
}

// Private per-browser id for a guest on a share link (tells apart guests who type the same name)
function _guestId(token) {
  const key = `familyhub_guest_id_${token}`;
  try {
    let id = localStorage.getItem(key);
    if (!id) { id = Math.random().toString(36).slice(2, 8); localStorage.setItem(key, id); }
    return id;
  } catch (_) { return ''; }
}

let _guestFilter = 'all';
function _setGuestFilter(v) { _guestFilter = v; if (_guestShare) _renderGuestShare(_guestShare.id, _guestShare); }

// "Who brings what" guest view: free items get an "I'll bring it" button; taken items show the taker
function _guestClaimHtml(token, share) {
  const me = _guestGetName(token);
  const items = share.items || [];
  const free = items.filter(i => !i.done);
  const taken = items.filter(i => i.done);
  const myId = _guestId(token);
  const isMineItem = i => i.checkedById ? i.checkedById === myId : i.checkedBy === me;
  const mine = taken.filter(isMineItem);
  const f = _guestFilter;
  const chip = (v, label, n) => `<button class="claim-chip${f === v ? ' active' : ''}" onclick="_setGuestFilter('${v}')">${label} <b>${n}</b></button>`;
  let h = `<div class="claim-summary">${taken.length} מתוך ${items.length} נבחרו</div>
    <div class="claim-chips">${chip('all', 'הכל', items.length)}${chip('free', 'פנוי', free.length)}${chip('mine', 'שלי', mine.length)}</div>`;
  const shown = f === 'free' ? free : f === 'mine' ? mine : [...free, ...taken];
  const editBtn = it => _guestCanEdit(share) ? _guestEditBtn(token, it) : '';
  const row = it => {
    const qty = it.qty ? `<span class="list-item-qty">${esc(it.qty)}</span>` : '';
    if (it._pending) return `<div class="list-item guest-item-pending"><span class="list-item-name">${_linkify(it.name)}</span>${qty}</div>`;
    if (!it.done) return `<div class="list-item"><span class="list-item-name">${_linkify(it.name)}</span>${qty}
      <button class="claim-btn" onclick="guestToggleItem('${token}','${it.id}')">🙋 אני אביא</button>${editBtn(it)}</div>`;
    const isMine = isMineItem(it);
    return `<div class="list-item list-item-done"><span class="list-item-name">${_linkify(it.name)}</span>${qty}
      ${_checkerBadge(it.checkedBy, it.checkedById, isMine ? it.checkedBy + ' (אני)' : null)}
      ${isMine ? `<button class="claim-x" title="ביטול" onclick="guestToggleItem('${token}','${it.id}')">×</button>` : ''}${editBtn(it)}</div>`;
  };
  h += `<div class="card list-items-card">${shown.length ? shown.map(row).join('')
    : `<div class="list-empty-hint">${f === 'mine' ? 'עוד לא בחרת פריטים' : f === 'free' ? 'הכל כבר נבחר 🎉' : 'הרשימה ריקה'}</div>`}</div>`;
  return h;
}

// ── Guest edits (link created with "allow edits") ──
// Changes show right away; the request goes to publicShares/{token}/edits, and the onShareEdit
// function applies it to the owner's list and every link of it — the share snapshot then confirms.
const _guestCanEdit = share => !!share?.allowEdits && share.mode !== 'readonly' && share.type !== 'recipe';
function _guestEditBtn(token, it) {
  if (it._pending) return '';
  return `<button class="guest-item-edit" title="עריכה" aria-label="עריכה" onclick="guestEditItem('${token}','${esc(String(it.id))}')">✏️</button>`;
}
async function _guestQueueEdit(token, edit) {
  const by = _isJointMode(_guestShare?.mode) ? _guestGetName(token).slice(0, 30) : '';
  await fbDb.collection('publicShares').doc(token).collection('edits').add(by ? { ...edit, by } : edit);
}
async function _guestApplyEdit(token, edit, optimistic) {
  if (!_guestShare) return;
  const before = _guestShare.items;
  _guestShare.items = optimistic(before || []);
  _renderGuestShare(token, _guestShare);
  try { await _guestQueueEdit(token, edit); }
  catch (e) {
    console.error('[guest] edit failed:', e);
    if (_guestShare) { _guestShare.items = before; _renderGuestShare(token, _guestShare); }
    showToast('השינוי לא נשמר — ייתכן שהבעלים ביטל את אפשרות העריכה', 'error', 6000);
  }
}
async function guestAddItem(token) {
  if (!_guestCanEdit(_guestShare)) return;
  const inp = el('guestAddName');
  const name = inp?.value.trim().slice(0, 120);
  if (!name) { inp?.focus(); return; }
  const qty = (el('guestAddQty')?.value || '').trim().slice(0, 20);
  const edit = { op: 'add', name, ...(qty ? { qty } : {}) };
  await _guestApplyEdit(token, edit, items => [...items, { id: 'pending-' + Date.now(), name, done: false, ...(qty ? { qty } : {}), _pending: true }]);
  setTimeout(() => el('guestAddName')?.focus(), 0);
}
async function guestEditItem(token, itemId) {
  if (!_guestCanEdit(_guestShare)) return;
  const it = (_guestShare.items || []).find(i => String(i.id) === String(itemId));
  if (!it) return;
  const withQty = _guestShare.type === 'packing';
  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box" onclick="event.stopPropagation()">
    <div class="cmodal-msg">✏️ עריכת פריט</div>
    <input id="_gEditName" class="add-input" type="text" maxlength="120" value="${esc(it.name || '')}" dir="auto"
      style="margin:8px 0 4px;font-size:15px;width:100%;box-sizing:border-box">
    ${withQty ? `<input id="_gEditQty" class="add-input" type="text" maxlength="20" value="${esc(it.qty || '')}" placeholder="כמות" dir="auto"
      style="margin:4px 0;font-size:15px;width:100%;box-sizing:border-box">` : ''}
    <div class="cmodal-btns">
      <button class="cmodal-btn cmodal-ok" onclick="_cmodalClose('save')">שמור</button>
      <button class="cmodal-btn cmodal-ok cmodal-danger" onclick="_cmodalClose('delete')">🗑 מחק</button>
      <button class="cmodal-btn cmodal-cancel" onclick="_cmodalClose(null)">ביטול</button>
    </div>
  </div>`;
  requestAnimationFrame(() => { ov.classList.add('cmodal-visible'); setTimeout(() => el('_gEditName')?.focus(), 80); });
  const action = await new Promise(res => { _cmodalResolve = res; });
  if (action === 'delete') {
    const taken = it.done && it.checkedBy && _guestShare.mode === 'claim' ? `\n${esc(it.checkedBy)} כבר בחר/ה להביא אותו.` : '';
    if (!await _confirm(`למחוק את "${esc(it.name)}" מהרשימה?${taken}`, { danger: true, okLabel: 'מחק' })) return;
    return _guestApplyEdit(token, { op: 'delete', itemId: String(it.id) }, items => items.filter(i => String(i.id) !== String(it.id)));
  }
  if (action !== 'save') return;
  const name = (el('_gEditName')?.value || '').trim().slice(0, 120);
  const qty  = withQty ? (el('_gEditQty')?.value || '').trim().slice(0, 20) : undefined;
  if (!name || (name === it.name && (qty === undefined || qty === (it.qty || '')))) return;
  const edit = { op: 'rename', itemId: String(it.id), name, ...(qty ? { qty } : {}) };
  return _guestApplyEdit(token, edit, items => items.map(i => String(i.id) === String(it.id) ? { ...i, name, ...(qty ? { qty } : {}) } : i));
}

async function guestToggleItem(token, itemId) {
  if (!_guestShare) return;
  if (_guestShare.mode === 'self') {
    _guestSelfToggle(token, itemId);
    _renderGuestShare(token, _guestShare);
    return;
  }
  if (_guestShare.mode === 'claim') {
    const me = _guestGetName(token);
    if (!me) return;
    const myId = _guestId(token);
    const ref = fbDb.collection('publicShares').doc(token);
    try {
      // Transaction: two guests tapping the same item at once can't both get it
      const res = await fbDb.runTransaction(async tx => {
        const snap = await tx.get(ref);
        const items = (snap.data()?.items || []).map(i => ({ ...i }));
        const it = items.find(i => String(i.id) === String(itemId));
        if (!it) return null;
        const mineNow = it.checkedById ? it.checkedById === myId : it.checkedBy === me;
        if (it.done && !mineNow) return { taken: it.checkedBy };
        it.done = !it.done;
        it.checkedBy = it.done ? me : null;
        it.checkedById = it.done ? myId : null;
        tx.update(ref, { items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        return null;
      });
      if (res?.taken) showToast(`הפריט כבר נבחר על ידי ${res.taken}`, 'info');
    } catch(e) { console.error('[guest] claim failed:', e); }
    return;
  }
  if (_guestShare.mode !== 'edit') return;
  const guestName = _guestGetName(token);
  const docRef = fbDb.collection('publicShares').doc(token);
  try {
    const items = (_guestShare.items || []).map(i => {
      if (String(i.id) !== String(itemId)) return i;
      const nowDone = !i.done;
      return { ...i, done: nowDone, checkedBy: nowDone ? guestName : null };
    });
    await docRef.update({ items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  } catch(e) { console.error('[guest] toggle failed:', e); }
}


// ════════════════════════════════════════
//  INIT
// ════════════════════════════════════════
// A personal account that joined a family is mapped to it in uidToFamily. On a device that
// doesn't know that yet (new device, or after sign-out) restore it — checked once per sign-in.
async function _restoreFamilyMapping(user) {
  if (localStorage.getItem('familyhub_family_uid_' + user.uid)) return;
  if (localStorage.getItem('familyhub_map_checked_' + user.uid)) return;
  try {
    const snap = await Promise.race([
      fbDb.collection('uidToFamily').doc(user.uid).get(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 6000)),
    ]);
    const d = snap.exists ? snap.data() : null;
    if (d && d.familyUid && d.familyUid !== user.uid) {
      localStorage.setItem('familyhub_family_uid_' + user.uid, d.familyUid);
      if (d.memberName) localStorage.setItem('familyhub_locked_member_' + user.uid, d.memberName);
    }
    localStorage.setItem('familyhub_map_checked_' + user.uid, '1');
  } catch(e) { console.warn('[uidToFamily] restore failed:', e.message); }
}

async function _enterApp(user) {
  await _restoreFamilyMapping(user);
  const familyUid = localStorage.getItem('familyhub_family_uid_' + user.uid) || user.uid;
  // Signed in again after "can't verify the fingerprint": protection off on this device
  try {
    if (localStorage.getItem(_fpResetKey(familyUid))) {
      localStorage.removeItem(_fpResetKey(familyUid));
      _fpClearAll(familyUid);
      setTimeout(() => showToast('🫆 ההגנה בטביעת אצבע בוטלה במכשיר הזה — אפשר להפעיל אותה מחדש בהגדרות'), 1500);
    }
  } catch (e) {}
  // Joined with the retired general family code: in the family, but not as any member
  if (familyUid !== user.uid && !localStorage.getItem('familyhub_locked_member_' + user.uid)) {
    const dn = user.displayName || '', pipe = dn.indexOf('|');
    const fromInvite = pipe > 0 ? dn.slice(pipe + 1) : '';
    if (fromInvite) localStorage.setItem('familyhub_locked_member_' + user.uid, fromInvite);
    else return _retiredFamilyCodeDevice(user);
  }
  S.uid = familyUid;
  S.lockedMember = localStorage.getItem('familyhub_locked_member_' + user.uid) || null;
  el('authScreen').classList.add('hidden');
  await _ensureUidFamilyMapping(familyUid);
  subscribeToFeatureFlags();
  subscribeToFamily(familyUid);
}

async function _retiredFamilyCodeDevice(user) {
  ['familyhub_family_uid_', 'familyhub_locked_member_', 'familyhub_map_checked_'].forEach(k => {
    try { localStorage.removeItem(k + user.uid); } catch (e) {}
  });
  _joining = true; // keep the sign-out callback from switching away from the message
  await fbAuth.signOut().catch(() => {});
  el('loadingScreen').classList.add('hidden');
  el('authScreen').classList.remove('hidden');
  setAuthMode('join');
  el('joinError').textContent = 'המכשיר הזה הצטרף עם הקוד המשפחתי הכללי, שכבר לא בשימוש. הזינו את הקוד האישי שלכם — ההורה יכול למצוא אותו בהגדרות, ליד השם שלכם.';
  setTimeout(() => { _joining = false; }, 300);
}

if (!FB_CONFIGURED) {
  // Firebase not configured — show helpful message
  el('loadingScreen').querySelector('.loading-txt').textContent = '⚠ Firebase לא מוגדר';
  el('loadingScreen').querySelector('.loading-emoji').textContent = '⚙️';
} else {
  const _guestShareToken = new URLSearchParams(location.search).get('share');
  if (_guestShareToken) {
    // Guest view — no family login required, but Firestore rules still need
    // request.auth != null. Wait for Firebase to resolve any persisted session
    // first (currentUser is unreliable before that), then sign in anonymously
    // only if the visitor truly has none — never replace a real logged-in session.
    el('loadingScreen').classList.add('hidden');
    new Promise(resolve => {
      const unsub = fbAuth.onAuthStateChanged(user => { unsub(); resolve(user); });
    })
      .then(user => user ? null : fbAuth.signInAnonymously())
      .then(() => _showGuestPanel(_guestShareToken))
      .catch(e => {
        console.error('[guest] anonymous sign-in failed:', e);
        _showGuestPanel(_guestShareToken);
      });
  } else {
    fbAuth.onAuthStateChanged(async user => {
      if (_registering || _joining || _googleFlow) return;
      if (user && user.isAnonymous) { await fbAuth.signOut().catch(() => {}); return; }
      if (user) {
        if (_svDraft(user.uid)) {
          // A sign-up started on this device that still waits for the email to be verified
          _registering = true;
          if (user.emailVerified) { const d = _svDraft(user.uid); return _createFamily(user.uid, d.familyName, d.email, d.members); }
          return _svShow(user);
        }
        await _maybeJoinFromLink(user);
        await _enterApp(user);
      } else {
        S.uid = null; familyData = null;
        el('loadingScreen').classList.add('hidden');
        el('authScreen').classList.remove('hidden');
        const joinParam = new URLSearchParams(location.search).get('join');
        if (joinParam) {
          setAuthMode('join');
          el('joinCode').value = joinParam.toUpperCase();
        } else {
          setAuthMode('welcome');
        }
      }
    });
  }
}

// ════════════════════════════════════════
//  TUTORIAL
// ════════════════════════════════════════
let _tutSteps  = [];
let _tutIdx    = 0;
let _tutTabKey = null;

function _tutIsMobile() { return window.innerWidth < 680; }

function _tutDefs() {
  const mob = _tutIsMobile();
  return {
    grocery: {
      steps: [
        {
          sel: '.grocery-subtabs',
          title: '3 לשוניות',
          text: '🏪 מאגר — רשימת המוצרים הקבועים שלכם.\n🛒 קניות — הרשימה שלוקחים לסופר.\n📋 היסטוריה — סיכומי קניות קודמות.',
        },
        {
          sel: '#poolFab',
          before: () => switchGrocerySection('pool'),
          title: 'הוספת מוצר למאגר',
          text: 'לחצו על ＋ כדי להוסיף מוצר חדש.\nניתן לבחור קטגוריה וסוג יחידה — יחידות (×) או משקל (ק"ג).',
        },
        {
          sel: '#grocerySec-pool .card',
          before: () => switchGrocerySection('pool'),
          title: 'שליחה לרשימת הקניות',
          text: 'לחיצה על מוצר מוסיפה אותו לרשימה הפעילה — לחיצה חוזרת מסירה אותו.\nשינוי הכמות כאן מעדכן אוטומטית את הכמות המבוקשת ברשימה.',
        },
        {
          sel: '#grocerySec-pool .card',
          before: () => switchGrocerySection('pool'),
          title: 'עריכה ומחיקה',
          text: mob
            ? 'החליקו מוצר שמאלה לחשיפת כפתורי עריכה ומחיקה.' + (_gpOn() ? '\nבעריכה אפשר גם לבחור את המוצר בסניף ואת משקל היחידה.' : '')
            : 'לחצו ⋮ ליד מוצר לתפריט עריכה ומחיקה.\nניתן גם להחליק שמאלה.' + (_gpOn() ? '\nבעריכה אפשר גם לבחור את המוצר בסניף ואת משקל היחידה.' : ''),
        },
        {
          sel: '.gfill-link',
          title: '✨ רשימה אוטומטית',
          text: 'לחיצה אחת מציעה למלא את הרשימה במה שכנראה צריך הפעם — לפי כל כמה זמן אתם קונים כל מוצר, עונות השנה ומה שלא נקנה בפעם הקודמת.\nכל פריט שנוסף מסומן ב-✨, ואפשר לבטל מיד.',
          before: () => switchGrocerySection('shopping'),
          when: () => !!_smartFillBtnHtml(),
        },
        {
          sel: '#gsuggBulb',
          title: '💡 אולי שכחתם?',
          text: 'כשיש הצעות, מופיעה נורה ליד "רשימת קניות" עם מספר ההצעות. לחיצה עליה פותחת מוצרים שבדרך כלל כבר הייתם קונים בשלב הזה, ומה שלא הובא בקנייה הקודמת — להוספה בלחיצה, או ✕ לדלג הפעם.',
          before: () => switchGrocerySection('shopping'),
          when: () => el('gsuggBulb')?.style.display !== 'none',
        },
        {
          sel: '.gp-invite',
          title: '💰 מחירים ברשימה',
          text: 'בוחרים רשת וסניף, ורואים ליד כל פריט כמה הוא עולה וכמה תעלה כל הקנייה.',
          before: () => switchGrocerySection('shopping'),
          when: () => _gpFeature() && !_gpOn(),
        },
        {
          sel: '.gp-total-card',
          title: '💰 סה״כ משוער',
          text: 'כמה תעלה הקנייה בסניף שלכם, וכמה כבר בעגלה.\nליד כל פריט — המחיר שלו (~ = לפי משקל). לחיצה על שם המוצר פותחת בחירת מוצר: חיפוש לפי שם, מספר ברקוד או צילום 📷.\n📍 — הסניף שבו אתם קונים (לחיצה להחלפה).',
          before: () => switchGrocerySection('shopping'),
          when: () => _gpOn(),
        },
        {
          sel: '.gp-cmp-btn',
          title: '⚖️ השוואה בין סניפים',
          text: 'כמה הייתה עולה אותה רשימה בסניפים אחרים — כל הסניפים בעיר, או רק הסניפים הקבועים שלכם (בוחרים בהגדרות).\nלחיצה על סניף מראה את המחיר של כל פריט שם, ואפשר לעבור אליו.',
          before: () => switchGrocerySection('shopping'),
          when: () => _gpOn(),
        },
        {
          sel: '#grocerySec-shopping .card',
          title: 'בזמן הקניה',
          text: () => 'ליד שם כל מוצר מוצגת הכמות המבוקשת.\nניתן לשנות את הכמות שהבאתם בפועל — אם פחות מהמבוקש, הצבע ישתנה לכתום.\nבסיום לחצו ✓ סיימתי לקנות: הקניה תישמר בהיסטוריה וההורים האחרים יקבלו התראה על פריטים שלא הובאו.'
            + (_gpOn() ? '\nעם מחירים — נשאל גם כמה יצא בקופה, כדי שההוצאות בסטטיסטיקה יהיו מדויקות.' : ''),
          before: () => switchGrocerySection('shopping'),
        },
        {
          sel: '#grocerySec-history .hist-stats-btn',
          title: '📊 סטטיסטיקה',
          text: () => 'בלשונית ההיסטוריה: כל כמה זמן קונים כל מוצר, באיזו כמות ובאיזו עונה — ולחיצה על מוצר מראה את כל הפרטים שלו.'
            + (_gpOn() ? '\nעם מחירים — גם כמה הוצאתם בכל חודש, על מה הולך הכי הרבה כסף, ואיך המחיר של כל מוצר השתנה.' : ''),
          before: () => switchGrocerySection('history'),
        },
        {
          sel: '#tabSettingsBtn',
          title: '⚙️ הגדרות סופרמרקט',
          text: () => 'קטגוריות המוצרים' + (_gpFeature() ? ', וגם המחירים: הצגת מחירים ברשימה, היכן אתם קונים והסניפים להשוואה.' : '.'),
        },
      ],
      onEnd: () => switchGrocerySection('pool'),
    },
  };
}

function _tutDoneKey()  { return 'fh_tut_' + (S.uid || '_'); }
function _tutIsDone(tab) {
  try { return JSON.parse(localStorage.getItem(_tutDoneKey()) || '[]').includes(tab); } catch { return false; }
}
function _tutMarkDone(tab) {
  try {
    const k = _tutDoneKey();
    const d = JSON.parse(localStorage.getItem(k) || '[]');
    if (!d.includes(tab)) { d.push(tab); localStorage.setItem(k, JSON.stringify(d)); }
  } catch {}
}

function _tutMaybeTrigger(tab) {
  if (!isParent() || _tutIsDone(tab)) return;
  startTutorial(tab);
}

function replayTutorial(tab) {
  // Clear done flag so tutorial can re-run
  try {
    const k = _tutDoneKey();
    const d = JSON.parse(localStorage.getItem(k) || '[]').filter(t => t !== tab);
    localStorage.setItem(k, JSON.stringify(d));
  } catch {}
  // Navigate to the right tab, then start
  if (S.tab !== tab) {
    switchTab(tab);
    setTimeout(() => startTutorial(tab), 750);
  } else {
    startTutorial(tab);
  }
}

function startTutorial(tab) {
  const def = _tutDefs()[tab];
  if (!def?.steps?.length) return;
  _tutTabKey = tab;
  _tutSteps  = def.steps.filter(st => { try { return !st.when || st.when(); } catch (e) { return false; } });
  _tutIdx    = 0;
  _tutShowStep(0);
}

function _tutShowStep(idx) {
  const step = _tutSteps[idx];
  if (!step) { _tutEnd(); return; }
  const expectedTab = _tutTabKey; // capture before any async gap
  if (step.before) step.before();
  setTimeout(() => {
    // Abort if tutorial ended, or user navigated away
    if (!_tutSteps.length || S.tab !== expectedTab) { if (_tutSteps.length) _tutEnd(); return; }

    const target = document.querySelector(step.sel);
    if (!target) { _tutIdx++; _tutShowStep(_tutIdx); return; }

    const rect = target.getBoundingClientRect();
    // If element is hidden (inside display:none parent), dimensions are zero — skip step
    if (rect.width === 0 && rect.height === 0) { _tutIdx++; _tutShowStep(_tutIdx); return; }

    const overlay = el('tutOverlay');
    if (!overlay) return;
    overlay.style.display = '';

    const pad  = 8;
    const spot = el('tutSpot');
    if (spot) {
      spot.style.top    = (rect.top    - pad) + 'px';
      spot.style.left   = (rect.left   - pad) + 'px';
      spot.style.width  = (rect.width  + pad * 2) + 'px';
      spot.style.height = (rect.height + pad * 2) + 'px';
    }

    const titleEl = el('tutTitle'); if (titleEl) titleEl.textContent = step.title;
    const textEl  = el('tutText');  if (textEl)  textEl.textContent  = typeof step.text === 'function' ? step.text() : step.text;
    const nextBtn = el('tutNextBtn'); if (nextBtn) nextBtn.textContent = idx === _tutSteps.length - 1 ? 'סיום ✓' : 'הבא ›';
    const dotsEl  = el('tutDots');
    if (dotsEl) dotsEl.innerHTML = _tutSteps.map((_, i) =>
      `<div class="tut-dot${i === idx ? ' active' : ''}"></div>`
    ).join('');

    const card  = el('tutCard');
    if (!card) return;
    const cardW = Math.min(300, window.innerWidth - 32);
    card.style.width     = cardW + 'px';
    card.style.transform = 'none'; // clear the default center transform
    const cardH = card.offsetHeight || 170;
    const vp    = window.innerHeight;
    let top  = rect.bottom + pad + 12;
    if (top + cardH > vp - 8) top = rect.top - pad - cardH - 12;
    top  = Math.max(8, Math.min(top, vp - cardH - 8));
    let left = rect.left + rect.width / 2 - cardW / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - cardW - 8));
    card.style.top  = top  + 'px';
    card.style.left = left + 'px';
  }, 80);
}

function tutNext() {
  _tutIdx++;
  if (_tutIdx >= _tutSteps.length) _tutEnd();
  else _tutShowStep(_tutIdx);
}

function tutSkip() { _tutEnd(); }

function _tutEnd() {
  const _ov = el('tutOverlay'); if (_ov) _ov.style.display = 'none';
  _tutMarkDone(_tutTabKey);
  const def = _tutDefs()[_tutTabKey];
  if (def?.onEnd) def.onEnd();
  _tutSteps = []; _tutIdx = 0; _tutTabKey = null;
}

// ════════════════════════════════════════
//  LISTS TAB
// ════════════════════════════════════════
let _listsUnsub = null;
let _listsSubscribedUid = null;
let _shareListUnsubs = {}; // token → unsub fn

function subscribeLists(uid) {
  if (_listsSubscribedUid === uid) return;
  if (_listsUnsub) { _listsUnsub(); _listsUnsub = null; }
  _listsSubscribedUid = uid;
  _listsUnsub = fbDb.collection('families').doc(uid).collection('lists')
    .orderBy('createdAt', 'desc')
    .onSnapshot(snap => {
      S.lists = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      _autoArchiveCheck(uid, S.lists);
      _subscribeActiveShares(S.lists);
      if (S.tab === 'lists') renderLists();
      if (_listDetailId) _renderListDetail();
    }, err => { console.error('[lists] subscription error:', err); });
}

function unsubscribeLists() {
  if (_listsUnsub) { _listsUnsub(); _listsUnsub = null; }
  _listsSubscribedUid = null;
  S.lists = [];
  Object.values(_shareListUnsubs).forEach(fn => fn());
  _shareListUnsubs = {};
}

// Subscribe to active edit-mode share docs so guest checks reflect in the owner's app.
// Uses token as key so we never re-subscribe to an already-live doc — re-subscribing
// would immediately fire with the current (stale) share state and undo the owner's checks.
function _subscribeActiveShares(lists) {
  const wantedTokens = new Set();
  for (const list of lists) {
    for (const share of (list.publicShares || []).filter(s => _isJointMode(s.mode))) {
      wantedTokens.add(share.token);
    }
  }
  // Unsubscribe tokens no longer in any list
  for (const token of Object.keys(_shareListUnsubs)) {
    if (!wantedTokens.has(token)) { _shareListUnsubs[token](); delete _shareListUnsubs[token]; }
  }
  // Subscribe only to tokens not yet subscribed
  for (const list of lists) {
    for (const share of (list.publicShares || []).filter(s => _isJointMode(s.mode))) {
      if (_shareListUnsubs[share.token]) continue;
      const listId = list.id;
      _shareListUnsubs[share.token] = fbDb.collection('publicShares').doc(share.token).onSnapshot(snap => {
        if (!snap.exists) return;
        const shareItems = snap.data().items || [];
        const targetList = (S.lists || []).find(l => l.id === listId);
        if (!targetList) return;
        const shareMap = Object.fromEntries(shareItems.map(i => [String(i.id), i]));
        let changed = false;
        targetList.items = (targetList.items || []).map(it => {
          const si = shareMap[String(it.id)];
          if (!si) return it;
          const d = !!si.done, cb = si.checkedBy || null, cid = si.checkedById || null;
          if (d !== !!it.done || cb !== (it.checkedBy || null) || cid !== (it.checkedById || null)) {
            changed = true;
            return { ...it, done: d, checkedBy: cb, checkedById: cid };
          }
          return it;
        });
        if (changed) {
          if (S.tab === 'lists') renderLists();
          if (_listDetailId === listId) _renderListDetail();
        }
      }, err => { console.warn('[share-sync]', err); });
    }
  }
}

function _autoArchiveCheck(uid, lists) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const toArchive = lists.filter(l => {
    if (l.archived || l.keepActive) return false;
    const d = l.meta?.tripDate || l.meta?.eventDate;
    return d && new Date(d) < today;
  });
  if (!toArchive.length) return;
  const batch = fbDb.batch();
  toArchive.forEach(l => batch.update(
    fbDb.collection('families').doc(uid).collection('lists').doc(l.id),
    { archived: true, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }
  ));
  batch.commit().catch(e => console.error('[lists] auto-archive failed:', e));
}

// ── Render ─────────────────────────────
let _listsQuery = '';
let _listsSearchOpen = false;

function toggleListsSearch() {
  _listsSearchOpen = !_listsSearchOpen;
  const bar = el('listsSearchInline');
  const toggle = el('listsSearchToggle');
  if (_listsSearchOpen) {
    if (bar) bar.classList.add('open');
    if (toggle) toggle.style.display = 'none';
    setTimeout(() => el('listsSearchInput')?.focus(), 50);
  } else {
    _listsQuery = '';
    if (bar) bar.classList.remove('open');
    if (toggle) toggle.style.display = '';
    renderLists();
  }
}

function _closeListsSearchOnBlur() {
  if (!_listsSearchOpen) return;
  const bar = el('listsSearchInline');
  const toggle = el('listsSearchToggle');
  if (bar?.contains(document.activeElement)) return;
  _listsSearchOpen = false;
  _listsQuery = '';
  if (bar) bar.classList.remove('open');
  if (toggle) toggle.style.display = '';
  renderLists();
}

function renderLists() {
  const cont = el('listsContent');
  if (!cont) return;
  const fab = el('listsFabWrap'); if (fab) fab.style.display = S.tab === 'lists' ? '' : 'none';
  const lists = S.lists || [];

  if (!lists.length) {
    cont.innerHTML = `
      <div class="lists-empty">
        <div class="lists-empty-icon">📋</div>
        <div class="lists-empty-title">אין רשימות עדיין</div>
        <div class="lists-empty-sub">צור רשימה חדשה — אריזה, מתכון, תכנון אירוע...</div>
        <button class="btn" style="margin-top:16px" onclick="openListWizard()">+ רשימה חדשה</button>
      </div>`;
    return;
  }

  const q = _listsQuery.trim().toLowerCase();

  // Sync topbar search input value and clear button visibility
  const sinp = el('listsSearchInput');
  if (sinp && sinp !== document.activeElement) sinp.value = _listsQuery;
  const clrBtn = el('listsSearchClearBtn');
  if (clrBtn) clrBtn.classList.toggle('visible', q.length > 0);

  const visible = lists.filter(_listVisible);
  const active   = visible.filter(l => !l.archived);
  const archived = visible.filter(l =>  l.archived);
  let html = '';

  if (q) {
    const pool = visible;
    const results = pool
      .map(l => ({ l, m: _listsSearchMatch(l, q) }))
      .filter(({ m }) => m !== null);
    if (!results.length) {
      html = `<div class="lists-empty" style="padding-top:32px">
        <div class="lists-empty-icon">🔍</div>
        <div class="lists-empty-title">לא נמצאו תוצאות</div>
        <div class="lists-empty-sub">נסה מילת חיפוש אחרת</div>
      </div>`;
    } else {
      html = `<div class="lists-grid">${results.map(({ l, m }) => _renderListTile(l, m)).join('')}</div>`;
    }
  } else {
    const TYPE_META = [
      { id:'packing', label:'🎒 רשימות אריזה' },
      { id:'recipe',  label:'👨‍🍳 מתכונים' },
      { id:'event',   label:'🎉 תכנון אירועים' },
    ];
    TYPE_META.forEach(({ id, label }) => {
      const typeLists = active.filter(l => l.type === id);
      if (!typeLists.length) return;
      const collapsed = _listsSectionCollapsed[id] || false;
      html += `<div class="lists-section">
        <div class="lists-section-title lists-section-hdr" onclick="_toggleListsSection('${id}',this)">
          <span>${label} <span class="lists-section-count">${typeLists.length}</span></span>
          <span class="lists-archive-chevron" style="transform:${collapsed ? '' : 'rotate(90deg)'}">›</span>
        </div>
        <div class="lists-section-body" style="${collapsed ? 'display:none' : ''}">
          <div class="lists-grid">${typeLists.map(l => _renderListTile(l, null)).join('')}</div>
        </div>
      </div>`;
    });
    if (!html && active.length) html = `<div class="lists-grid">${active.map(l => _renderListTile(l, null)).join('')}</div>`;
    if (archived.length) {
      html += `<div class="lists-archive-section">
        <div class="lists-archive-hdr" onclick="_toggleArchiveSection(this)">
          <span>📦 ארכיון (${archived.length})</span>
          <span class="lists-archive-chevron" style="transform:rotate(0deg)">›</span>
        </div>
        <div class="lists-archive-body" style="display:none">
          <div class="lists-grid">${archived.map(l => _renderListTile(l, null)).join('')}</div>
        </div>
      </div>`;
    }
  }

  cont.innerHTML = html;
  _initListTiles();
}

let _tileLongPressed = false;

function _initListTiles() {
  document.querySelectorAll('#listsContent .list-tile').forEach(tile => {
    if (tile._tileBound) return;
    tile._tileBound = true;
    const listId = tile.dataset.listId;

    tile.addEventListener('click', e => {
      if (e.target.closest('.list-tile-menu-btn')) return;
      if (_tileLongPressed) { _tileLongPressed = false; return; }
      openListDetail(listId);
    });

    let pressTimer = null;
    tile.addEventListener('touchstart', e => {
      const t = e.touches[0];
      const pt = t ? { x: t.clientX, y: t.clientY } : null;
      pressTimer = setTimeout(() => {
        pressTimer = null;
        _tileLongPressed = true;
        // The ⋮ button is hidden on touch devices (zero rect), so anchor to the press point
        _listTileMenu(listId, tile, pt);
      }, 500);
    }, { passive: true });
    tile.addEventListener('touchmove',   () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } }, { passive: true });
    tile.addEventListener('touchend',    () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } });
    tile.addEventListener('touchcancel', () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } });
  });
}

function _listsSearchMatch(list, q) {
  const inName = list.name.toLowerCase().includes(q);
  const inMeta = [list.meta?.destination, list.meta?.location, list.meta?.eventDate, list.meta?.tripDate]
    .some(v => v && String(v).toLowerCase().includes(q));
  const matchItems = (list.items || []).filter(i => i.name?.toLowerCase().includes(q));
  const matchSteps = (list.steps || []).filter(s => (s.text || s.name || '').toLowerCase().includes(q));
  if (!inName && !inMeta && !matchItems.length && !matchSteps.length) return null;
  const firstInside = matchItems[0]?.name || matchSteps[0]?.text || matchSteps[0]?.name || null;
  return { byName: inName || inMeta, firstInside, count: matchItems.length + matchSteps.length };
}

function _toggleArchiveSection(hdr) {
  const body = hdr.nextElementSibling;
  const chevron = hdr.querySelector('.lists-archive-chevron');
  const open = body.style.display !== 'none';
  body.style.display = open ? 'none' : '';
  if (chevron) chevron.style.transform = open ? '' : 'rotate(90deg)';
}

let _listsSectionCollapsed = (() => {
  try { return JSON.parse(localStorage.getItem('fh_lists_collapsed') || '{}'); } catch { return {}; }
})();

function _toggleListsSection(id, hdr) {
  const body = hdr.nextElementSibling;
  const chevron = hdr.querySelector('.lists-archive-chevron');
  const open = body.style.display !== 'none';
  body.style.display = open ? 'none' : '';
  if (chevron) chevron.style.transform = open ? '' : 'rotate(90deg)';
  _listsSectionCollapsed[id] = open;
  try { localStorage.setItem('fh_lists_collapsed', JSON.stringify(_listsSectionCollapsed)); } catch {}
}

function _listTileMenu(listId, btn, pt) {
  document.querySelector('.list-tile-popup')?.remove();
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const archiveLabel = list.archived ? '📤 הוצא מארכיון' : '📦 העבר לארכיון';
  const menu = document.createElement('div');
  menu.className = 'list-tile-popup';
  const mi = (ico, label, extra='') => `<button class="list-tile-popup-item${extra}" ><span class="mi-ico">${ico}</span><span>${label}</span></button>`;
  menu.innerHTML = `
    <button class="list-tile-popup-item" onclick="listRename('${listId}');_closeTileMenu()"><span class="mi-ico">✏️</span><span>שנה שם</span></button>
    <button class="list-tile-popup-item" onclick="_closeTileMenu();listOpenClone('${listId}')"><span class="mi-ico"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="9" height="11" rx="2" fill="#93c5fd"/><rect x="5" y="1" width="9" height="11" rx="2" fill="#3b82f6"/><line x1="7.5" y1="5" x2="12" y2="5" stroke="white" stroke-width="1.3" stroke-linecap="round"/><line x1="7.5" y1="7.5" x2="12" y2="7.5" stroke="white" stroke-width="1.3" stroke-linecap="round"/><line x1="7.5" y1="10" x2="12" y2="10" stroke="white" stroke-width="1.3" stroke-linecap="round"/></svg></span><span>שכפל</span></button>
    ${list.type === 'recipe' ? `<button class="list-tile-popup-item" onclick="listShowStats('${listId}');_closeTileMenu()"><span class="mi-ico">📊</span><span>סטטיסטיקות</span></button>` : ''}
    <button class="list-tile-popup-item" onclick="_closeTileMenu();listPickPhoto('${listId}')"><span class="mi-ico">📷</span><span>${list.photo ? 'החלף תמונה' : 'הוסף תמונה'}</span></button>
    ${list.photo ? `<button class="list-tile-popup-item" onclick="_closeTileMenu();listRemovePhoto('${listId}')"><span class="mi-ico">🖼️</span><span>הסר תמונה</span></button>` : ''}
    ${isParent() ? `<button class="list-tile-popup-item" onclick="_closeTileMenu();listOpenShareMenu('${listId}')"><span class="mi-ico">🔗</span><span>שתף</span></button>` : ''}
    <button class="list-tile-popup-item" onclick="listSetArchived('${listId}',${!list.archived});_closeTileMenu()"><span class="mi-ico">${list.archived ? '📤' : '📦'}</span><span>${list.archived ? 'הוצא מארכיון' : 'העבר לארכיון'}</span></button>
    ${isParent() && list.createdBy === S.user ? `<button class="list-tile-popup-item list-tile-popup-danger" onclick="_closeTileMenu();listDelete('${listId}')"><span class="mi-ico">🗑</span><span>מחק רשימה</span></button>` : ''}
  `;
  document.body.appendChild(menu);
  const rect = btn.getBoundingClientRect();
  const menuW = 170;
  const menuH = menu.offsetHeight;
  let left, top;
  if (pt) {
    left = pt.x - menuW / 2;
    top = pt.y + 8;
  } else {
    left = rect.right - menuW;
    top = rect.bottom + 4;
  }
  // Keep the menu fully on screen; flip above the anchor if it would overflow the bottom
  if (top + menuH > window.innerHeight - 8) top = Math.max(8, (pt ? pt.y - 8 : rect.top - 4) - menuH);
  left = Math.max(8, Math.min(left, window.innerWidth - menuW - 8));
  menu.style.cssText = `top:${top}px;left:${left}px;min-width:${menuW}px`;
  setTimeout(() => document.addEventListener('click', _closeTileMenu, { once: true }), 10);
  // The menu is fixed to the screen, so scrolling the lists would leave it hanging in place:
  // close it as soon as anything scrolls (capture, since scroll events don't bubble)
  setTimeout(() => document.addEventListener('scroll', _closeTileMenu, { capture: true, passive: true }), 150);
}

// ── Custom list cover photo ──────────────
// Photos are downscaled on-device and stored as a small JPEG data URL on the list doc
// (no Storage bucket needed; stays well under Firestore's 1MB doc limit).
function listPickPhoto(listId) {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.onchange = async () => {
    const file = inp.files && inp.files[0];
    if (!file) return;
    try {
      const dataUrl = await _resizeImageToDataUrl(await _toDecodableImage(file), 480);
      await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
        .update({ photo: dataUrl, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
      _showSnackbar('התמונה עודכנה');
    } catch(e) {
      console.error('[lists] photo upload failed:', e);
      _showSnackbar(e?.heic ? _heicFailedMsg(e) : 'שגיאה בהעלאת התמונה');
    }
  };
  inp.click();
}

async function listRemovePhoto(listId) {
  try {
    await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
      .update({ photo: firebase.firestore.FieldValue.delete(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    _showSnackbar('התמונה הוסרה');
  } catch(e) {
    console.error('[lists] photo remove failed:', e);
    _showSnackbar('שגיאה בהסרת התמונה');
  }
}

function _resizeImageToDataUrl(file, maxSide) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      let q = 0.8, out = c.toDataURL('image/jpeg', q);
      while (out.length > 200000 && q > 0.4) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image load failed')); };
    img.src = url;
  });
}

function _closeTileMenu() {
  document.querySelector('.list-tile-popup')?.remove();
  document.removeEventListener('scroll', _closeTileMenu, true);
}

async function listRename(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const newName = await _promptText('שנה שם רשימה', list.name);
  if (!newName || newName === list.name) return;
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ name: newName, updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .then(() => { const l = (S.lists || []).find(x => x.id === listId); if (l) { l.name = newName; _syncAllItemsToShares(l); syncListCalendarEvent(l); } })
    .catch(e => console.error('[lists] rename failed:', e));
}

async function listSetArchived(listId, archive) {
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    // Restoring by hand = keep it active even if its date has passed (until the date is changed)
    .update({ archived: archive, keepActive: !archive, updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .catch(e => console.error('[lists] archive failed:', e));
}

function listShowStats(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const log = [...(list.cookLog || [])].reverse(); // newest first

  let summaryHtml = '';
  if (log.length) {
    const lastDaysAgo = Math.round((Date.now() - new Date(log[0].date)) / 86400000);
    const lastLabel = lastDaysAgo === 0 ? 'היום' : lastDaysAgo === 1 ? 'אתמול' : `לפני ${lastDaysAgo} ימים`;
    summaryHtml = `<div class="stats-summary">
      <div class="stats-pill">👨‍🍳 <strong>${log.length}</strong> פעמים</div>
      <div class="stats-pill">🕐 ${lastLabel}</div>
    </div>`;
    const rows = log.map((e, i) => `<tr>
      <td class="stats-num">${log.length - i}</td>
      <td class="stats-date">${fmtDate(e.date)}</td>
      <td class="stats-by">${esc(e.by)}</td>
    </tr>`).join('');
    summaryHtml += `<div class="stats-table-wrap"><table class="stats-table">
      <thead><tr><th>#</th><th>תאריך</th><th>מי בישל</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>`;
  } else {
    summaryHtml = `<div class="stats-empty">עדיין לא בושל 🍽️<br><span style="font-size:12px;color:var(--gray-400)">לחץ "${_cookBtnLabel()}" כדי להתחיל לעקוב</span></div>`;
  }

  const ov = _cmodalEl();
  ov.innerHTML = `<div class="cmodal-box stats-box" onclick="event.stopPropagation()">
    <div class="stats-title">📊 ${esc(list.name)}</div>
    ${summaryHtml}
    <div class="cmodal-btns" style="margin-top:16px">
      <button class="cmodal-btn cmodal-ok" onclick="_cmodalClose(true)">סגור</button>
    </div>
    ${log.length ? `<div style="text-align:center;margin-top:10px"><button class="stats-clear-link" onclick="listClearStats('${listId}')">מחק היסטוריה</button></div>` : ''}
  </div>`;
  requestAnimationFrame(() => ov.classList.add('cmodal-visible'));
  return new Promise(res => { _cmodalResolve = res; });
}

async function listClearStats(listId) {
  _cmodalClose(false);
  const ok = await _confirm('למחוק את כל היסטוריית הבישול?', { danger: true, okLabel: 'מחק' });
  if (!ok) return;
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ cookLog: [], updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .catch(e => console.error('[lists] clear stats failed:', e));
  _showSnackbar('היסטוריית הבישול נמחקה');
}

function _listVisible(l) {
  if (!l.sharedWith || l.sharedWith === 'all') return true;
  if (Array.isArray(l.sharedWith)) return l.sharedWith.includes(S.user);
  return true;
}

const _TILE_PHOTOS = {
  recipe: [
    { kw:['עוגה','cake','שוקולד','chocolate','קצפת'], id:'1578985545062-69928b1d9587' },
    { kw:['פנקייק','pancake'],                         id:'1554520735-0a6b8b6ce8b7' },
    { kw:['פיצה','pizza'],                             id:'1565299624946-b28f40a0ae38' },
    { kw:['פסטה','pasta','ספגטי','spaghetti'],          id:'1555949258-eb67b1ef0ceb' },
    { kw:['סלט','salad'],                              id:'1512621776951-a57141f2eefd' },
    { kw:['מרק','soup'],                               id:'1547592166-23ac45744acd' },
    { kw:['עוגיות','cookie','biscuit'],                 id:'1499636136210-6f4ee915583e' },
    { kw:['עוף','chicken','turkey','הודו'],             id:'1501200291289-c5a76c232e5f' },
  ],
  _recipeDefault: '1556909114-f6e7ad7d3136',
  packing: [
    { kw:['ים','beach','חוף','surf','טרופי'],          id:'1507525428034-b723cf961d3e' },
    { kw:['סקי','ski','שלג','snow'],                   id:'1551698618-1dfe5d97d256' },
    { kw:['קמפינג','camp','אוהל','tent'],               id:'1504280390367-361c6d9f38f4' },
    { kw:['טיול','trip','נסיעה','travel','טיסה','flight'], src:'images.unsplash.com/photo-1469854523086-cc02fe5d8800' },
    { kw:['לילה','night','לינה','sleepover'],           src:'images.unsplash.com/photo-1556634202-129a046351c0' },
    { kw:['חופשה','vacation','holiday','נופש','חג'],          src:'plus.unsplash.com/premium_photo-1677343210638-5d3ce6ddbf85' },
    { kw:['הריון','היריון','pregnancy','לידה','maternity'], src:'images.unsplash.com/photo-1457342813143-a1ae27448a82' },
  ],
  _packingDefault: '1488646953014-85cb44e25828',
  event: [
    { kw:['חתונה','wedding'],                          id:'1519741497674-611481863552' },
    { kw:['ילדים','kids','ילד'],                        id:'1602631985686-1bb0e6a8696e' },
    { kw:['יום הולדת','birthday','birth','בירתדי'],    id:'1530103862676-de8c9debad1d' },
    { kw:['חגיגה','חגיגת','celebration','מסיבה','מסיבת'],        src:'plus.unsplash.com/premium_photo-1661344231470-10b4ec4cf094' },
  ],
  _eventDefault: '1492684223066-81342ee5ff30',
};

// Extra recipe categories. `src` is the Unsplash photo (host + path); the emoji gradient cover
// is only a fallback if the photo fails to load. Checked after the photo keywords above.
const _RECIPE_EMOJI_COVERS = [
  { kw:['מאפין','מאפינס','muffin','קאפקייק','cupcake'],            emoji:'🧁', src:'images.unsplash.com/photo-1607958996333-41aef7caefaa', c:['#fbcfe8','#f9a8d4'] },
  { kw:['לחם','bread','חלה','פיתה','לחמניה','בייגל'],      emoji:'🍞', src:'images.unsplash.com/photo-1598373182133-52452f7691ef', c:['#fde68a','#fbbf24'] },
  { kw:['דג','fish','סלמון','salmon','טונה','tuna'],       emoji:'🐟', src:'plus.unsplash.com/premium_photo-1693221705305-6eff5fa8e483', c:['#bae6fd','#7dd3fc'] },
  { kw:['המבורגר','burger','קבב','סטייק','steak','בשר','meat','שניצל','schnitzel'], emoji:'🥩', src:'images.unsplash.com/photo-1607623814075-e51df1bdc82f', c:['#fecaca','#f87171'] },
  { kw:['אורז','rice','סושי','sushi'],                    emoji:'🍚', src:'images.unsplash.com/photo-1536304993881-ff6e9eefa2a6', c:['#e7e5e4','#d6d3d1'] },
  { kw:['ביצ','egg','שקשוקה','חביתה','omelet'],            emoji:'🍳', src:'images.unsplash.com/photo-1533089860892-a7c6f0a88666', c:['#fef3c7','#fcd34d'] },
  { kw:['חומוס','hummus','פלאפל','falafel','טחינה'],       emoji:'🧆', src:'plus.unsplash.com/premium_photo-1672174773811-a483dacc407d', c:['#fed7aa','#fdba74'] },
  { kw:['גלידה','ice cream','סורבה','קינוח','dessert'],    emoji:'🍨', src:'images.unsplash.com/photo-1497034825429-c343d7c6a68f', c:['#fbcfe8','#c4b5fd'] },
  { kw:['שייק','smoothie','משקה','drink','לימונדה','מיץ','juice'], emoji:'🥤', src:'images.unsplash.com/photo-1551024709-8f23befc6f87', c:['#bbf7d0','#86efac'] },
  { kw:['ירק','ברוקולי','broccoli','veggie','vegetable','כרובית','קישוא'], emoji:'🥦', src:'images.unsplash.com/photo-1579113800032-c38bd7635818', c:['#bbf7d0','#4ade80'] },
  { kw:['תפוח אדמה','תפוחי אדמה','potato','צ\'יפס','fries','פירה'], emoji:'🍟', src:'images.unsplash.com/photo-1518977676601-b53f82aba655', c:['#fef08a','#facc15'] },
  { kw:['כריך','sandwich','טוסט','toast','טורטייה','wrap'], emoji:'🥪', src:'images.unsplash.com/photo-1553909489-cd47e0907980', c:['#fde68a','#fcd34d'] },
  { kw:['פאי','pie','טארט','tart','פשטידה','quiche'],      emoji:'🥧', src:'plus.unsplash.com/premium_photo-1663840344827-ee2d5d5cafb6', c:['#fed7aa','#fb923c'] },
  { kw:['קפה','coffee','קפוצ\'ינו'],                      emoji:'☕', src:'plus.unsplash.com/premium_photo-1675435644687-562e8042b9db', c:['#e7d5c4','#c4a484'] },
  { kw:['לביבות','סופגניה','דונט','donut','וופל','waffle'], emoji:'🍩', src:'plus.unsplash.com/premium_photo-1683121823310-121e5fe5a06d', c:['#fbcfe8','#f472b6'] },
  { kw:['תבשיל','stew','צ\'ילי','chili','קארי','curry','שקשוקה'], emoji:'🍲', src:'images.unsplash.com/photo-1608500219063-e5164085cd6f', c:['#fed7aa','#f97316'] },
];

function _emojiCoverUrl(emoji, [c1, c2]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><text x="150" y="150" font-size="130" text-anchor="middle" dominant-baseline="central">${emoji}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function _tilePhotoUrl(list) {
  if (list.photo) return list.photo; // user-uploaded cover wins over everything
  const n = (list.name || '').toLowerCase();
  const pool = _TILE_PHOTOS[list.type] || [];
  const defaultId = _TILE_PHOTOS[`_${list.type}Default`];
  if (!defaultId) return null;
  const match = pool.find(p => p.kw.some(k => n.includes(k.toLowerCase())));
  if (!match && list.type === 'recipe') {
    const cover = _RECIPE_EMOJI_COVERS.find(p => p.kw.some(k => n.includes(k.toLowerCase())));
    if (cover) return `https://${cover.src}?w=300&h=300&fit=crop&q=75&auto=format`;
  }
  if (match?.src) return `https://${match.src}?w=300&h=300&fit=crop&q=75&auto=format`;
  const id = match ? match.id : defaultId;
  return `https://images.unsplash.com/photo-${id}?w=300&h=300&fit=crop&q=75&auto=format`;
}

// Emoji cover used if a keyword photo fails to load (null when the list has none)
function _tilePhotoFallback(list) {
  if (list.photo || list.type !== 'recipe') return null;
  const n = (list.name || '').toLowerCase();
  if (_TILE_PHOTOS.recipe.some(p => p.kw.some(k => n.includes(k.toLowerCase())))) return null;
  const cover = _RECIPE_EMOJI_COVERS.find(p => p.kw.some(k => n.includes(k.toLowerCase())));
  return cover ? _emojiCoverUrl(cover.emoji, cover.c) : null;
}

function _renderListTile(l, matchInfo = null) {
  const items  = l.items || [];
  const steps  = l.steps || [];
  const total  = items.length + (l.type === 'recipe' ? steps.length : 0);
  const done   = items.filter(i => i.done).length + (l.type === 'recipe' ? steps.filter(s => s.done).length : 0);
  const left   = total - done;
  const pct    = total ? Math.round(done / total * 100) : 0;
  const typeEmoji = { packing:'🎒', recipe:'👨‍🍳', event:'🎉' }[l.type] || '📋';
  const photoUrl = _tilePhotoUrl(l);
  const dateStr = l.meta?.tripDate || l.meta?.eventDate || '';
  const matchHint = matchInfo && !matchInfo.byName && matchInfo.firstInside
    ? `<div class="list-tile-match">🔍 ${esc(matchInfo.firstInside)}</div>` : '';
  const hasJoint = (l.publicShares || []).some(s => _isJointMode(s.mode));
  if (photoUrl) {
    return `<div class="list-tile list-tile-has-photo${l.archived ? ' list-tile-archived' : ''}" data-list-id="${l.id}">
      <div class="list-tile-photo-wrap">
        <img class="list-tile-bg" src="${photoUrl}" alt="" loading="lazy"${_tilePhotoFallback(l) ? ` data-fb="${_tilePhotoFallback(l)}"` : ''} onerror="if(this.dataset.fb&&this.src!==this.dataset.fb){this.src=this.dataset.fb}else{this.closest('.list-tile-photo-wrap').remove()}">
        ${dateStr ? `<div class="list-tile-date">${fmtDate(dateStr)}</div>` : ''}
        <button class="list-tile-menu-btn" onclick="event.stopPropagation();_listTileMenu('${l.id}',this)" title="אפשרויות">⋮</button>
        ${l.type !== 'recipe' && left > 0 ? `<div class="list-tile-badge">${left}</div>` : (l.type !== 'recipe' && total > 0 ? `<div class="list-tile-done-badge">✓</div>` : '')}
      </div>
      <div class="list-tile-caption">
        <div class="list-tile-name">${esc(l.name)}</div>
        ${matchHint}
        ${l.type !== 'recipe' && !l.archived && done > 0 ? `<div class="list-tile-progress"><div class="list-tile-bar" style="width:${pct}%"></div></div>` : ''}
      </div>
      ${hasJoint ? `<div class="list-tile-joint">🤝</div>` : ''}
    </div>`;
  }
  return `<div class="list-tile${l.archived ? ' list-tile-archived' : ''}" data-list-id="${l.id}">
    ${dateStr ? `<div class="list-tile-date">${fmtDate(dateStr)}</div>` : ''}
    <button class="list-tile-menu-btn" onclick="event.stopPropagation();_listTileMenu('${l.id}',this)" title="אפשרויות">⋮</button>
    <div class="list-tile-icon">${typeEmoji}</div>
    <div class="list-tile-name">${esc(l.name)}</div>
    ${matchHint}
    ${left > 0 ? `<div class="list-tile-badge">${left}</div>` : (total > 0 ? `<div class="list-tile-done-badge">✓</div>` : '')}
    ${done > 0 ? `<div class="list-tile-progress"><div class="list-tile-bar" style="width:${pct}%"></div></div>` : ''}
    ${hasJoint ? `<div class="list-tile-joint">🤝</div>` : ''}
  </div>`;
}

// ── List Wizard ────────────────────────
let _wizStep = 1, _wizType = null, _wizData = {}, _wizCloneFrom = null, _wizFromFab = false;

const _LIST_TYPES = [
  { id:'packing', emoji:'🎒', label:'רשימת אריזה', desc:'לטיול, נסיעה או יציאה' },
  { id:'recipe',  emoji:'👨‍🍳', label:'מתכון',       desc:'מצרכים ושלבי הכנה' },
  { id:'event',   emoji:'🎉', label:'תכנון אירוע', desc:'מטלות ומשימות לאירוע' },
];

function listsFabClick() {
  const picker = el('listsFabPicker');
  if (!picker) return;
  if (picker.classList.contains('open')) { _listsHidePicker(); return; }
  picker.innerHTML = _LIST_TYPES.map(t =>
    `<button class="comm-fab-pick-item" onclick="_listsFabPick('${t.id}')">${t.emoji} ${t.label}</button>`).join('');
  picker.classList.add('open');
  el('listsFab')?.classList.add('chore-fab-open');
  setTimeout(() => {
    document.addEventListener('click', function _h(e) {
      if (!el('listsFabWrap')?.contains(e.target)) { _listsHidePicker(); document.removeEventListener('click', _h); }
    });
  }, 0);
}

function _listsHidePicker() {
  el('listsFabPicker')?.classList.remove('open');
  el('listsFab')?.classList.remove('chore-fab-open');
}

function _listsFabPick(type) {
  _listsHidePicker();
  _wizStep = 2; _wizType = type; _wizData = {}; _wizCloneFrom = null; _wizFromFab = true;
  el('listWizardPanel').classList.remove('hidden');
  _renderWizard();
}

function openListWizard() {
  _wizStep = 1; _wizType = null; _wizData = {}; _wizCloneFrom = null; _wizFromFab = false;
  el('listWizardPanel').classList.remove('hidden');
  _renderWizard();
}

function closeListWizard() { el('listWizardPanel').classList.add('hidden'); }

function listOpenClone(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  _wizCloneFrom = listId; _wizFromFab = false;
  _wizType = list.type;
  _wizStep = 2;
  _wizData = { name: 'עותק של ' + list.name, meta: { ...(list.meta || {}) } };
  el('listWizardPanel').classList.remove('hidden');
  _renderWizard();
}

function _renderWizard() {
  const _wizStep2Title = { packing:'פרטי האריזה', recipe:'פרטי המתכון', event:'פרטי האירוע' }[_wizType] || 'פרטי הרשימה';
  el('wizardTitle').textContent = _wizCloneFrom ? 'שכפול רשימה' : (['','בחר סוג', _wizStep2Title,'שיתוף'][_wizStep] || 'רשימה חדשה');
  const c = el('wizardContent');
  if (_wizStep === 1) _wizStep1(c);
  else if (_wizStep === 2) _wizStep2(c);
  else _wizStep3(c);
}

function _wizStep1(c) {
  const types = _LIST_TYPES;
  c.innerHTML = `<div class="wizard-step">
    <div class="wizard-hint">מה תרצה לארגן?</div>
    <div class="wizard-type-grid">
      ${types.map(t => {
        const photoId = _TILE_PHOTOS[`_${t.id}Default`];
        const photoUrl = photoId ? `https://images.unsplash.com/photo-${photoId}?w=300&h=300&fit=crop&q=75&auto=format` : '';
        return `<div class="wizard-type-tile" onclick="_wizPickType('${t.id}')">
          ${photoUrl ? `<img class="wizard-type-bg" src="${photoUrl}" alt="" loading="lazy">` : ''}
          <div class="wizard-type-overlay"></div>
          <div class="wizard-type-emoji">${t.emoji}</div>
          <div class="wizard-type-text">
            <div class="wizard-type-label">${t.label}</div>
            <div class="wizard-type-desc">${t.desc}</div>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function _wizPickType(type) { _wizType = type; _wizStep = 2; _renderWizard(); }

function _wizStep2(c) {
  const m = _wizData.meta || {};
  const meta = { packing:`
    <input class="add-input" id="wizDestination" type="text" placeholder="יעד (אופציונלי)" value="${esc(m.destination || '')}">
    <input class="add-input" id="wizTripDate" type="date" style="margin-top:8px" value="${m.tripDate || ''}">
  `, recipe:`
    <input class="add-input" id="wizServings" type="number" min="1" placeholder="מספר מנות (אופציונלי)" value="${m.servings || ''}">
  `, event:`
    <input class="add-input" id="wizEventDate" type="date" value="${m.eventDate || ''}">
    <input class="add-input" id="wizEventLocation" type="text" placeholder="מקום (אופציונלי)" style="margin-top:8px" value="${esc(m.location || '')}">
    <div class="wizard-hint" style="margin-top:14px">📋 הדבקת טקסט (למשל מוואטסאפ) – כל שורה תהפוך למשימה</div>
    <textarea class="add-input" id="wizEventPaste" rows="6" placeholder="הדבק כאן טקסט מועתק..." style="resize:vertical">${esc(_wizData.paste || '')}</textarea>
  ` }[_wizType] || '';
  const backBtn = (_wizCloneFrom || _wizFromFab)
    ? `<button class="btn-ghost" onclick="closeListWizard()">ביטול</button>`
    : `<button class="btn-ghost" onclick="_wizStep=1;_renderWizard()">‹ חזור</button>`;
  c.innerHTML = `<div class="wizard-step">
    <input class="add-input" id="wizName" type="text" placeholder="${{packing:'שם רשימת האריזה', recipe:'שם המתכון', event:'שם האירוע'}[_wizType] || 'שם הרשימה'} *" style="font-size:16px;font-weight:700" value="${esc(_wizData.name || '')}"
      onkeydown="if(event.key==='Enter')_wizGoStep3()">
    <div style="margin-top:12px">${meta}</div>
    <div class="wizard-nav">
      ${backBtn}
      <button class="btn" onclick="_wizGoStep3()">המשך ›</button>
    </div>
  </div>`;
  setTimeout(() => { const inp = el('wizName'); if (inp) { inp.focus(); inp.select(); } }, 80);
}

function _wizGoStep3() {
  const name = (el('wizName')?.value || '').trim();
  if (!name) { el('wizName')?.focus(); el('wizName')?.classList.add('input-error'); return; }
  _wizData.name = name;
  _wizData.meta = {};
  if (_wizType === 'packing') {
    _wizData.meta.destination = el('wizDestination')?.value || '';
    _wizData.meta.tripDate    = el('wizTripDate')?.value    || '';
  } else if (_wizType === 'recipe') {
    const sv = parseInt(el('wizServings')?.value || '0');
    if (sv > 0) _wizData.meta.servings = sv;
  } else if (_wizType === 'event') {
    _wizData.meta.eventDate = el('wizEventDate')?.value    || '';
    _wizData.meta.location  = el('wizEventLocation')?.value || '';
    _wizData.paste          = el('wizEventPaste')?.value    || '';
  }
  if (_wizCloneFrom) { _wizCreate(); return; }
  _wizStep = 3; _renderWizard();
}

function _wizStep3(c) {
  const members = getMembers().filter(m => m.name !== S.user);
  c.innerHTML = `<div class="wizard-step">
    <div class="wizard-hint">מי יכול לראות את הרשימה?</div>
    <div class="card" style="padding:12px;margin-bottom:12px">
      <label class="wizard-radio-row"><input type="radio" name="wizShare" value="all" checked onchange="_wizShareToggle(this)"> 🏠 כל המשפחה</label>
      ${members.length ? `<label class="wizard-radio-row" style="margin-top:8px">
        <input type="radio" name="wizShare" value="select" onchange="_wizShareToggle(this)"> 👤 אנשים ספציפיים
      </label>
      <div id="wizMemberPicks" style="display:none;flex-wrap:wrap;gap:6px;padding-top:8px">
        ${members.map(m => `<label class="wizard-member-chip"><input type="checkbox" value="${esc(m.name)}" checked> ${esc(m.name)}</label>`).join('')}
      </div>` : ''}
      <label class="wizard-radio-row" style="margin-top:8px"><input type="radio" name="wizShare" value="personal" onchange="_wizShareToggle(this)"> 🔒 רק אני</label>
    </div>
    <div id="wizEditSection" style="display:none">
      <div class="wizard-hint">מי יכול לערוך?</div>
      <div class="card" style="padding:12px;margin-bottom:16px">
        <label class="wizard-radio-row"><input type="radio" name="wizEdit" value="all" checked> כולם</label>
        <label class="wizard-radio-row" style="margin-top:8px"><input type="radio" name="wizEdit" value="parents"> הורים בלבד</label>
      </div>
    </div>
    <div class="wizard-nav">
      <button class="btn-ghost" onclick="_wizStep=2;_renderWizard()">‹ חזור</button>
      <button class="btn" onclick="_wizCreate()">צור רשימה ✓</button>
    </div>
  </div>`;
}

// Convert pasted text (e.g. copied from a WhatsApp group) into to-do items, one per line
function _parsePastedTasks(text) {
  const seen = new Set();
  const out = [];
  String(text || '').split(/\r?\n/).forEach(raw => {
    let line = raw.replace(/[\u200e\u200f\u202a-\u202e]/g, '').trim();
    // WhatsApp prefixes: "[12:30, 1/1/2025] Name: " or "1/1/25, 12:30 - Name: "
    line = line.replace(/^\[[^\]]{3,30}\]\s*[^:]{1,40}:\s*/, '')
               .replace(/^\d{1,2}[./]\d{1,2}[./]\d{2,4},?\s+\d{1,2}:\d{2}(:\d{2})?\s*(AM|PM)?\s*[-–]\s*[^:]{1,40}:\s*/i, '');
    // bullets / numbering / checkbox marks
    line = line.replace(/^(?:[-*•·▪◦✅☑☐✔️✓]+|\d{1,3}[.)])\s*/u, '').trim();
    if (!line || seen.has(line)) return;
    seen.add(line);
    out.push(line);
  });
  return out;
}

function _wizShareToggle(inp) {
  const picks = el('wizMemberPicks');
  if (picks) picks.style.display = inp.value === 'select' ? 'flex' : 'none';
  const editSection = el('wizEditSection');
  if (editSection) editSection.style.display = inp.value === 'personal' ? 'none' : 'block';
}

// ── Calendar sync: a list with a trip/event date gets a calendar event, shown to the same people ──
function _listCalDate(list) { return list?.meta?.tripDate || list?.meta?.eventDate || ''; }

// Events that belong to a list the current user can't see stay hidden (even from parents)
function _listEventHidden(ev) {
  if (!ev.listId) return false;
  const ps = eventPersons(ev);
  return !ps.includes('All') && !ps.includes(S.user);
}

function syncListCalendarEvent(list) {
  if (!list || !list.id || list.type === 'recipe') return;
  if (!Array.isArray(S.events)) S.events = [];
  const date = _listCalDate(list);
  const idx = S.events.findIndex(e => e.listId === list.id);
  const before = idx >= 0 ? JSON.stringify(S.events[idx]) : null;
  if (!date) {
    if (idx < 0) return;
    S.events.splice(idx, 1);
  } else {
    const person = (!list.sharedWith || list.sharedWith === 'all') ? 'All' : [...new Set(list.sharedWith)];
    const location = list.meta?.location || list.meta?.destination || '';
    const fields = { title: list.name, date, person, icon: list.type === 'packing' ? '🧳' : '🎉', listId: list.id };
    if (idx >= 0) {
      const ev = { ...S.events[idx], ...fields };
      if (location) ev.location = location; else delete ev.location;
      if (JSON.stringify(ev) === before) return;
      S.events[idx] = ev;
    } else {
      S.events.push({ id: Date.now(), time: '', ...fields, ...(location && { location }) });
    }
  }
  save();
  renderCalendar();
  renderHomeUpcoming();
}

function removeListCalendarEvent(listId) {
  const n = (S.events || []).length;
  S.events = (S.events || []).filter(e => e.listId !== listId);
  if (S.events.length === n) return;
  save();
  renderCalendar();
  renderHomeUpcoming();
}

async function _wizCreate() {
  if (!S.uid) return;
  let sharedWith, canEdit;
  if (_wizCloneFrom) {
    const src = (S.lists || []).find(l => l.id === _wizCloneFrom);
    sharedWith = src?.sharedWith || 'all';
    canEdit    = src?.canEdit    || 'all';
  } else {
    const shareVal = document.querySelector('input[name="wizShare"]:checked')?.value || 'all';
    if (shareVal === 'personal') {
      sharedWith = [S.user];
      canEdit = 'all';
    } else if (shareVal === 'select') {
      const picked = [...document.querySelectorAll('#wizMemberPicks input[type=checkbox]:checked')].map(i => i.value);
      sharedWith = picked.length ? [S.user, ...picked] : 'all';
      canEdit = document.querySelector('input[name="wizEdit"]:checked')?.value || 'all';
    } else {
      sharedWith = 'all';
      canEdit = document.querySelector('input[name="wizEdit"]:checked')?.value || 'all';
    }
  }
  const srcList = _wizCloneFrom ? (S.lists || []).find(l => l.id === _wizCloneFrom) : null;
  const cloneId = _wizCloneFrom;
  _wizCloneFrom = null;
  const doc = {
    type: _wizType,
    name: _wizData.name,
    meta: _wizData.meta || {},
    sharedWith, canEdit,
    createdBy: S.user,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
    items: [
      ...(srcList ? (srcList.items || []).map(i => ({ ...i, done: false })) : []),
      ...(_wizType === 'event' ? _parsePastedTasks(_wizData.paste).map((name, i) => ({ id: Date.now() + i, name, done: false })) : []),
    ],
    ...(_wizType === 'recipe' ? { steps: srcList ? (srcList.steps || []).map(s => ({ ...s, done: false })) : [] } : {}),
  };
  try {
    const ref = await fbDb.collection('families').doc(S.uid).collection('lists').add(doc);
    syncListCalendarEvent({ ...doc, id: ref.id });
    closeListWizard();
    openListDetail(ref.id);
    itemsToggleEditMode(); // a new list opens straight in items edit mode so items can be added right away
  } catch(e) {
    console.error('[lists] create failed:', e);
    _showSnackbar('שגיאה ביצירת הרשימה');
  }
}

// ── List Detail ────────────────────────
let _listDetailId = null, _listCookMode = false, _listEditMode = false; // _listEditMode = list details (title/place/date)
let _itemsEditMode = false; // items card: add / reorder / rename / delete
let _claimFilter = 'all'; // owner view of a "who brings what" list: 'all' | '__free' | <person name>

function _claimNames(list) { return [...new Set((list.items || []).filter(i => i.done && i.checkedBy).map(i => i.checkedBy))]; }
function _claimFilterItems(list, arr) {
  if (!_hasClaimShare(list) || _claimFilter === 'all') return arr;
  if (_claimFilter === '__free') return arr.filter(i => !i.done);
  return arr.filter(i => i.done && i.checkedBy === _claimFilter);
}
function _claimFilterHtml(list) {
  if (!_hasClaimShare(list)) return '';
  const chip = (v, label, hue) => {
    const style = hue == null ? '' : ` style="background:hsl(${hue},60%,88%);color:hsl(${hue},50%,28%);border-color:${_claimFilter === v ? `hsl(${hue},50%,28%)` : `hsl(${hue},60%,88%)`}"`;
    return `<button class="claim-chip${_claimFilter === v ? ' active' : ''}${hue == null ? '' : ' claim-chip-person'}" data-v="${esc(v)}"${style} onclick="_setClaimFilter(this.dataset.v)">${esc(label)}</button>`;
  };
  // Same color as the person's badge on their items
  const hueOf = n => { const it = (list.items || []).find(i => i.done && i.checkedBy === n); return _badgeHue(n, it?.checkedById); };
  return `<div class="claim-chips">${chip('all', 'הכל')}${chip('__free', 'פנוי')}${_claimNames(list).map(n => chip(n, n, hueOf(n))).join('')}</div>`;
}
function _setClaimFilter(v) { _claimFilter = v; _renderListDetail(); }

function openListDetail(listId) {
  _listDetailId = listId;
  _listCookMode = !!_cookGet(listId); // resume if this device was mid-cooking
  _listEditMode = false;
  _itemsEditMode = false;
  _claimFilter = 'all';
  el('listDetailPanel').classList.remove('hidden');
  _renderListDetail();
}

function closeListDetail() {
  el('listDetailPanel').classList.add('hidden');
  _listDetailId = null;
  _listEditMode = false;
  _itemsEditMode = false;
}

function listDetailBack() {
  if (_itemsEditMode) {
    itemsToggleEditMode();
  } else if (_listEditMode) {
    listToggleEditMode(); // exits edit mode (saves title, shows green ✓)
  } else {
    closeListDetail();
  }
}

// Pencil badge on the items card: edit only the items (add, drag to reorder, rename, delete)
function itemsToggleEditMode() {
  if (!_getOpenList()) return;
  _itemsEditMode = !_itemsEditMode;
  _renderListDetail();
  if (_itemsEditMode) setTimeout(() => el('listNewItem')?.focus(), 50);
}
function _itemsEditBadgeHtml(list) {
  if (!(list.canEdit === 'all' || isParent())) return '';
  return `<button class="list-edit-badge${_itemsEditMode ? ' active' : ''}" onclick="itemsToggleEditMode()" title="${_itemsEditMode ? 'סיום עריכה' : 'עריכת פריטים'}">${_itemsEditMode ? '✓' : '✏️'}</button>`;
}
// Wrapper (not the card itself, which clips overflow) so the badge can sit half outside the card
function _itemsCardWrap(list, cardHtml) {
  return `<div class="list-items-wrap">${_itemsEditBadgeHtml(list)}${cardHtml}</div>`;
}

function listToggleEditMode() {
  const list = _getOpenList();
  if (!list) return;
  const editBtn = el('listEditBtn');
  if (!_listEditMode) {
    _listEditMode = true;
    editBtn.textContent = '✓';
    editBtn.style.color = '#9CA3AF';
    _renderListDetail();
    setTimeout(() => { const inp = el('listTitleInput'); if (inp) { inp.focus(); inp.select(); } }, 50);
  } else {
    const inp = el('listTitleInput');
    const newName = (inp ? inp.value : '').trim();
    const upd = {};
    if (newName && newName !== list.name) upd.name = newName;
    const newMeta = _listReadMetaInputs(list);
    if (newMeta) {
      const oldMeta = list.meta || {};
      if (Object.keys(newMeta).some(k => (newMeta[k] || '') !== (oldMeta[k] || ''))) upd.meta = { ...oldMeta, ...newMeta };
      const f = _listMetaFields(list);
      if (f && (newMeta[f.date] || '') !== (oldMeta[f.date] || '')) {
        // Date changed: re-evaluate archiving from scratch
        upd.keepActive = false;
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (list.archived && (!newMeta[f.date] || new Date(newMeta[f.date]) >= today)) upd.archived = false;
      }
    }
    if (upd.name || upd.meta) syncListCalendarEvent({ ...list, ...upd });
    if (Object.keys(upd).length) {
      fbDb.collection('families').doc(S.uid).collection('lists').doc(list.id)
        .update({ ...upd, updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
        .catch(e => console.error('[lists] update failed:', e));
      (list.publicShares || []).forEach(sh => {
        const sUpd = { updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
        if (upd.name) sUpd.name = upd.name;
        if (upd.meta) sUpd.meta = upd.meta;
        fbDb.collection('publicShares').doc(sh.token).update(sUpd)
          .catch(e => console.warn('[share-sync] meta sync failed:', e));
      });
    }
    _listEditMode = false;
    _renderListDetail();
    editBtn.textContent = '✓';
    editBtn.style.color = 'var(--success)';
    setTimeout(() => { editBtn.textContent = '✏️'; editBtn.style.color = ''; }, 2000);
  }
}

// Place + date fields shown in edit mode (packing: destination/tripDate, event: location/eventDate)
function _listMetaFields(list) {
  if (list.type === 'packing') return { place: 'destination', date: 'tripDate', placeLabel: 'יעד', icon: '✈️' };
  if (list.type === 'event')   return { place: 'location',    date: 'eventDate', placeLabel: 'מקום', icon: '📍' };
  return null;
}
function _listMetaEditHtml(list) {
  const f = _listMetaFields(list); if (!f) return '';
  const m = list.meta || {};
  const place = el('listMetaPlace')?.value ?? (m[f.place] || '');
  const date  = el('listMetaDate')?.value  ?? (m[f.date]  || '');
  return `<div class="card list-meta-edit">
    <input class="add-input" id="listMetaPlace" type="text" placeholder="${f.icon} ${f.placeLabel} (אופציונלי)" value="${esc(place)}">
    <input class="add-input" id="listMetaDate" type="date" style="margin-top:8px" value="${esc(date)}">
  </div>`;
}
function _listReadMetaInputs(list) {
  const f = _listMetaFields(list);
  if (!f || !el('listMetaPlace')) return null;
  return { [f.place]: el('listMetaPlace').value.trim(), [f.date]: el('listMetaDate')?.value || '' };
}

function _getOpenList() { return (S.lists || []).find(l => l.id === _listDetailId) || null; }

function _renderListDetail() {
  const list = _getOpenList();
  if (!list) { closeListDetail(); return; }
  const titleEl = el('listDetailTitle');
  if (titleEl) {
    if (_listEditMode) {
      const curVal = el('listTitleInput')?.value ?? list.name;
      titleEl.innerHTML = `<input id="listTitleInput" class="list-title-input" type="text" value="${esc(curVal)}">`;
    } else {
      titleEl.textContent = list.name;
    }
  }
  const _ae = document.activeElement;
  const _keep = _ae && ['listNewItem', 'listNewItemQty', 'listNewStep'].includes(_ae.id)
    ? { id: _ae.id, v: _ae.value, s: _ae.selectionStart, e: _ae.selectionEnd } : null;
  const canEdit = _itemsEditMode;
  const showEditBtn = list.canEdit === 'all' || isParent();
  const editBtn = el('listEditBtn'); if (editBtn) editBtn.style.display = showEditBtn ? '' : 'none';
  const cloneBtn = el('listCloneBtn'); if (cloneBtn) cloneBtn.style.display = (showEditBtn && !_listEditMode && !_itemsEditMode) ? '' : 'none';
  const canDelete = isParent() && !_listEditMode && !_itemsEditMode && list.createdBy === S.user;
  const deleteBtn = el('listDeleteBtn'); if (deleteBtn) deleteBtn.style.display = canDelete ? '' : 'none';
  const cont = el('listDetailContent');
  if (!cont) return;
  if (list.type === 'packing')     _renderPackingDetail(cont, list, canEdit);
  else if (list.type === 'recipe') _renderRecipeDetail(cont, list, canEdit);
  else if (list.type === 'event')  _renderEventDetail(cont, list, canEdit);
  _initListItemSwipes();
  if (_keep) { // restore the add-item field the user is typing in (focus keeps the mobile keyboard open)
    const n = el(_keep.id);
    if (n) { n.value = _keep.v; n.focus(); try { n.setSelectionRange(_keep.s, _keep.e); } catch (_) {} }
  }
}

// Packing detail
function _renderPackingDetail(cont, list, canEdit) {
  const items = list.items || [];
  const done  = _claimFilterItems(list, items.filter(i => i.done));
  const undone = _claimFilterItems(list, items.filter(i => !i.done));
  let h = '';
  if (_listEditMode) h += _listMetaEditHtml(list);
  else {
    if (list.meta?.destination) h += `<div class="list-meta-chip">✈️ ${esc(list.meta.destination)}</div>`;
    if (list.meta?.tripDate)    h += `<div class="list-meta-chip">📅 ${fmtDate(list.meta.tripDate)}</div>`;
  }
  h += _claimFilterHtml(list);
  if (canEdit) h += _addItemFormHtml(list.id, 'packing', '+ הוסף פריט...');
  h += _itemsCardWrap(list, `<div class="card list-items-card">${undone.length
    ? undone.map(it => _listSwipeItemHtml(list.id, it, canEdit, {showQty:true})).join('')
    : `<div class="list-empty-hint">${items.length ? 'אין פריטים פתוחים' : (_itemsEditMode ? 'הוסף פריטים למעלה, ובסיום לחץ על ✓' : 'הרשימה ריקה — לחץ על ✏️ להוספת פריטים')}</div>`}</div>`);
  if (done.length) h += _doneSectionHtml(list.id, done, canEdit, 'פריטים שסומנו');
  cont.innerHTML = h;
}

const _LIST_REVEAL_W = 110;
const _listCheckSvg = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="2.5 8 6 11.5 13.5 4.5"/></svg>`;

// Unified swipe-enabled item row for packing, ingredients and event items
// Swipe reveals edit; × button always visible for delete
function _listSwipeItemHtml(listId, it, canEdit, opts = {}) {
  const { showQty = false, showAmount = false, arrayKey = 'items', checkable = true } = opts;
  const checkBtn = canEdit
    ? `<span class="list-drag-handle" title="גרור לשינוי סדר" ontouchstart="event.stopPropagation()" onpointerdown="listItemDragDown(event,'${listId}','${it.id}','${arrayKey}')">⠿</span>`
    : !checkable
    ? ''
    : `<button class="list-check-btn${it.done ? ' checked' : ''}" onclick="listToggleItem('${listId}','${it.id}','${arrayKey}')">${it.done ? _listCheckSvg : ''}</button>`;
  const inner = `<div class="list-item${it.done ? ' list-item-done' : ''}">
    ${checkBtn}
    <span class="list-item-name"${canEdit ? ` style="cursor:text" onclick="listStartItemEdit('${listId}','${it.id}','${arrayKey}')"` : ''}>${esc(it.name)}</span>
    ${showQty && it.qty ? `<span class="list-item-qty"${canEdit ? ` onclick="listStartItemEdit('${listId}','${it.id}','${arrayKey}')"` : ''}>${esc(it.qty)}</span>` : ''}
    ${showAmount && it.amount ? `<span class="list-item-qty"${canEdit ? ` onclick="listStartItemEdit('${listId}','${it.id}','${arrayKey}')"` : ''}>${esc(it.amount)}${it.unit ? ' ' + esc(it.unit) : ''}</span>` : ''}
    ${it.done ? _checkerBadge(it.checkedBy, it.checkedById) : ''}
    ${canEdit ? `<button class="list-item-del" onclick="listDeleteItem('${listId}','${it.id}','${arrayKey}')">×</button>` : ''}
  </div>`;
  if (!canEdit) return inner;
  return `<div class="list-item-row" data-item-id="${it.id}">
    <div class="list-item-reveal">
      <button class="chore-action-btn chore-action-edit" style="width:${_LIST_REVEAL_W}px" onclick="listStartItemEdit('${listId}','${it.id}','${arrayKey}')">${_ico.edit}</button>
    </div>
    <div class="list-item-slide">${inner}</div>
  </div>`;
}

function _addItemFormHtml(listId, type, placeholder) {
  const hasQty = type === 'packing' || type === 'ingredient';
  return `<div class="card list-add-card">
    <div class="mgmt-add-form">
      <input class="mgmt-input" id="listNewItem" type="text" placeholder="${placeholder}"
        onkeydown="if(event.key==='Enter')listAddItem('${listId}','${type}')">
      ${hasQty ? `<input class="mgmt-input" id="listNewItemQty" type="number" min="0" step="0.1" value="1" style="flex:0 0 64px"
        onkeydown="if(event.key==='Enter')listAddItem('${listId}','${type}')"
        oninput="this.value=this.value.replace(/[^0-9.]/g,'').replace(/(\\.[0-9])[0-9]*/,'$1')">` : ''}
      <button class="mgmt-add-btn" onclick="listAddItem('${listId}','${type}')">+</button>
    </div>
  </div>`;
}

function _doneSectionHtml(listId, done, canEdit, label) {
  return `<div class="card list-items-card list-done-section">
    <div class="list-done-hdr" onclick="_toggleDoneSection(this)">
      <span>✓ ${done.length} ${label}</span>
      <span class="list-done-chevron" style="transform:rotate(90deg)">›</span>
    </div>
    <div class="list-done-body">
      ${done.map(it => `<div class="list-item list-item-done">
        ${!canEdit ? `<button class="list-check-btn checked" onclick="listToggleItem('${listId}','${it.id}')">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="2.5 8 6 11.5 13.5 4.5"/></svg>
        </button>` : `<div style="width:28px;flex-shrink:0"></div>`}
        <span class="list-item-name">${_linkify(it.name)}</span>
        ${it.qty ? `<span class="list-item-qty">${esc(it.qty)}</span>` : ''}
        ${_checkerBadge(it.checkedBy, it.checkedById)}
        ${canEdit ? `<button class="list-item-del" onclick="listDeleteItem('${listId}','${it.id}')">×</button>` : ''}
      </div>`).join('')}
      ${canEdit ? `<button class="btn-ghost" style="width:100%;margin-top:8px;font-size:13px" onclick="listClearDone('${listId}')">נקה מסומנים</button>` : ''}
    </div>
  </div>`;
}

function _toggleDoneSection(hdr) {
  const body = hdr.nextElementSibling;
  const chevron = hdr.querySelector('.list-done-chevron');
  const open = body.style.display !== 'none';
  body.style.display = open ? 'none' : 'block';
  if (chevron) chevron.style.transform = open ? 'rotate(0deg)' : 'rotate(90deg)';
}

// ── List item swipe reveal ─────────────────
function _initListItemSwipes() {
  const REVEAL = _LIST_REVEAL_W;
  document.querySelectorAll('#listDetailContent .list-item-row').forEach(row => {
    const slide = row.querySelector('.list-item-slide');
    if (!slide || slide._swipeBound) return;
    slide._swipeBound = true;
    let startX = 0, startY = 0, curX = 0, active = false, locked = false, isOpen = false;
    slide.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      active = true; locked = false; slide.style.transition = 'none';
    }, { passive: true });
    slide.addEventListener('touchmove', e => {
      if (!active) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!locked) {
        if (Math.abs(dy) > Math.abs(dx)) { active = false; return; }
        locked = true;
      }
      const raw = isOpen ? dx + REVEAL : dx;
      curX = Math.max(0, Math.min(REVEAL, raw));
      slide.style.transform = `translateX(${curX}px)`;
    }, { passive: true });
    slide.addEventListener('touchend', () => {
      active = false; slide.style.transition = 'transform 0.22s ease';
      if (!isOpen && curX > REVEAL / 2) { slide.style.transform = `translateX(${REVEAL}px)`; isOpen = true; }
      else if (isOpen && curX < REVEAL / 2) { slide.style.transform = 'translateX(0)'; isOpen = false; }
      else { slide.style.transform = isOpen ? `translateX(${REVEAL}px)` : 'translateX(0)'; }
      curX = 0;
    });
    slide.addEventListener('click', () => {
      if (isOpen) { slide.style.transition = 'transform 0.22s ease'; slide.style.transform = 'translateX(0)'; isOpen = false; }
    });
  });
}

// ── Long-press drag to reorder items (edit mode) ──
const _ldrag = { on:false, timer:null, id:null, startIdx:-1, hoverIdx:-1, y0:0, rowH:48, rows:[], handle:null, listId:null, arrayKey:'items' };

function listItemDragDown(e, listId, itemId, arrayKey) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.stopPropagation();
  const handle = e.currentTarget;
  const row = handle.closest('.list-item-row');
  const rows = row ? [...row.parentElement.querySelectorAll(':scope > .list-item-row')] : [];
  const idx = rows.indexOf(row);
  if (idx < 0) return;
  handle.setPointerCapture(e.pointerId);
  Object.assign(_ldrag, { handle, rows, listId, arrayKey, id: itemId, startIdx: idx, hoverIdx: idx, y0: e.clientY, on: false });
  handle.addEventListener('pointermove', listItemDragMove);
  handle.addEventListener('pointerup', listItemDragUp);
  handle.addEventListener('pointercancel', listItemDragUp);
  _ldrag.timer = setTimeout(() => {
    _ldrag.timer = null;
    _ldrag.on = true;
    _ldrag.rowH = rows[idx].offsetHeight || 48;
    rows[idx].classList.add('list-item-dragging');
    if (navigator.vibrate) navigator.vibrate(40);
  }, 350);
}

function listItemDragMove(e) {
  if (_ldrag.timer && Math.abs(e.clientY - _ldrag.y0) > 15) { clearTimeout(_ldrag.timer); _ldrag.timer = null; }
  if (!_ldrag.on) return;
  e.preventDefault();
  const { rows, startIdx, rowH } = _ldrag;
  const dy = e.clientY - _ldrag.y0;
  rows[startIdx].style.transform = `translateY(${dy}px)`;
  const hover = Math.max(0, Math.min(rows.length - 1, Math.round(startIdx + dy / rowH)));
  _ldrag.hoverIdx = hover;
  rows.forEach((r, i) => {
    if (i === startIdx) return;
    let shift = 0;
    if (hover > startIdx && i > startIdx && i <= hover) shift = -rowH;
    if (hover < startIdx && i >= hover && i < startIdx) shift = rowH;
    r.style.transition = 'transform 0.15s ease';
    r.style.transform = shift ? `translateY(${shift}px)` : '';
  });
}

async function listItemDragUp() {
  if (_ldrag.timer) { clearTimeout(_ldrag.timer); _ldrag.timer = null; }
  const h = _ldrag.handle;
  if (h) {
    h.removeEventListener('pointermove', listItemDragMove);
    h.removeEventListener('pointerup', listItemDragUp);
    h.removeEventListener('pointercancel', listItemDragUp);
    _ldrag.handle = null;
  }
  if (!_ldrag.on) return;
  _ldrag.on = false;
  const { rows, startIdx, hoverIdx, listId, arrayKey } = _ldrag;
  rows.forEach(r => { r.style.transform = r.style.transition = ''; r.classList.remove('list-item-dragging'); });
  if (hoverIdx === startIdx) return;
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const arr = list[arrayKey] || [];
  // Reordered group = the not-done items shown in this card; done items keep their slots
  const slots = [], group = [];
  arr.forEach((it, i) => { if (!it.done) { slots.push(i); group.push(it); } });
  if (group.length !== rows.length) return;
  const [moved] = group.splice(startIdx, 1);
  group.splice(hoverIdx, 0, moved);
  slots.forEach((slot, k) => { arr[slot] = group[k]; });
  _renderListDetail();
  try {
    await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
      .update({ [arrayKey]: arr, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    if (arrayKey === 'items') _syncAllItemsToShares(list);
  } catch (err) { console.error('[lists] reorder failed:', err); }
}

function listStartItemEdit(listId, itemId, arrayKey = 'items') {
  const row = document.querySelector(`#listDetailContent .list-item-row[data-item-id="${itemId}"]`);
  if (!row) return;
  const slide = row.querySelector('.list-item-slide');
  if (slide) { slide.style.transition = 'none'; slide.style.transform = 'translateX(0)'; }
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const it = (list[arrayKey] || []).find(i => String(i.id) === String(itemId));
  if (!it) return;
  const isPacking = list.type === 'packing' && arrayKey === 'items';
  const isIngredient = list.type === 'recipe' && arrayKey === 'items';
  if (slide) slide.innerHTML = `<div class="list-item list-item-editing">
    <input class="list-edit-name" id="listEditName_${itemId}" type="text" value="${esc(it.name)}"
      onkeydown="if(event.key==='Enter')listSaveItemEdit('${listId}','${itemId}','${arrayKey}');if(event.key==='Escape')_renderListDetail()">
    ${isPacking ? `<input class="list-edit-qty" id="listEditQty_${itemId}" type="number" min="0" step="0.1" value="${esc(it.qty || '')}">` : ''}
    ${isIngredient ? `<input class="list-edit-qty" id="listEditQty_${itemId}" type="text" value="${esc(it.amount || '')}">` : ''}
    <button class="list-edit-save" onclick="listSaveItemEdit('${listId}','${itemId}','${arrayKey}')">✓</button>
    <button class="list-edit-cancel" onclick="_renderListDetail()">✗</button>
  </div>`;
  requestAnimationFrame(() => el(`listEditName_${itemId}`)?.focus());
}

async function listSaveItemEdit(listId, itemId, arrayKey = 'items') {
  const name = (el(`listEditName_${itemId}`)?.value || '').trim();
  if (!name) { el(`listEditName_${itemId}`)?.focus(); return; }
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const arr = list[arrayKey] || [];
  const it  = arr.find(i => String(i.id) === String(itemId));
  if (!it) return;
  it.name = name;
  const qtyEl = el(`listEditQty_${itemId}`);
  if (qtyEl) {
    if (list.type === 'packing') {
      const n = parseFloat(qtyEl.value);
      it.qty = qtyEl.value.trim() ? (isNaN(n) ? qtyEl.value.trim() : String(Math.round(n * 10) / 10)) : '';
    } else {
      it.amount = qtyEl.value.trim();
    }
  }
  _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ [arrayKey]: arr, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

// Recipe detail
function _renderRecipeDetail(cont, list, canEdit) {
  const items = list.items || []; // ingredients
  const steps = list.steps || [];
  let h = '';
  if (list.meta?.servings) h += `<div class="list-meta-chip">👥 ${list.meta.servings} מנות</div>`;
  // Recipes added through the Claude connector keep a link to the post they came from
  if (/^https?:\/\//i.test(list.meta?.sourceUrl || '')) h += `<a class="list-meta-chip" href="${esc(list.meta.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">🔗 למתכון המקורי</a>`;

  const cookLog = list.cookLog || [];
  const cookBadge = cookLog.length
    ? `<div class="recipe-cook-badge" title="הכנות קודמות">👨‍🍳 ×${cookLog.length}  <span class="recipe-cook-last">אחרון: ${fmtDate(cookLog[cookLog.length-1].date)}</span></div>`
    : '';
  h += cookBadge;
  if (!canEdit && (items.length || steps.length)) h += `<button class="btn${_listCookMode ? '' : ' btn-outline'} recipe-cook-btn" onclick="_toggleCookMode('${list.id}')">
    ${_listCookMode ? '🍳 מצב בישול פעיל — לחץ לסיום' : '🍳 ' + _cookBtnLabel()}
  </button>`;

  // Ingredients
  h += _itemsCardWrap(list, `<div class="card list-items-card">
    <div class="list-section-hdr">🧂 מצרכים</div>
    ${canEdit ? `<div class="mgmt-add-form">
      <input class="mgmt-input" id="listNewItem" type="text" placeholder="מצרך"
        onkeydown="if(event.key==='Enter')listAddItem('${list.id}','ingredient')">
      <input class="mgmt-input" id="listNewItemQty" type="text" placeholder="כמות" style="flex:0 0 76px;width:76px"
        onkeydown="if(event.key==='Enter')listAddItem('${list.id}','ingredient')">
      <button class="mgmt-add-btn" onclick="listAddItem('${list.id}','ingredient')">+</button>
    </div>` : ''}
    ${items.length ? items.map(it => _listSwipeItemHtml(list.id, { ...it, done: _listCookMode && _cookHas(list.id, 'items', it.id), checkedBy: null, checkedById: null }, canEdit, {showAmount:true, checkable: _listCookMode})).join('') : `<div class="list-empty-hint">הוסף מצרכים...</div>`}
  </div>`);

  // Steps
  const stepDone = (st, i) => _listCookMode && _cookHas(list.id, 'steps', _cookStepKey(st, i));
  const doneSteps = steps.filter(stepDone).length;
  const currentIdx = _listCookMode ? steps.findIndex((st, i) => !stepDone(st, i)) : -1;
  const stepProgress = _listCookMode && steps.length
    ? `<span class="list-cook-progress">${doneSteps === steps.length ? '✓ הושלם!' : `שלב ${doneSteps + 1} מתוך ${steps.length}`}</span>`
    : '';
  h += `<div class="card list-items-card">
    <div class="list-section-hdr" style="display:flex;align-items:center;justify-content:space-between">
      <span>📝 שלבי הכנה</span>${stepProgress}
    </div>
    ${canEdit ? `<div class="mgmt-add-form">
      <input class="mgmt-input" id="listNewStep" type="text" placeholder="תיאור השלב" style="flex:1"
        onkeydown="if(event.key==='Enter')listAddStep('${list.id}')">
      <button class="mgmt-add-btn" onclick="listAddStep('${list.id}')">+</button>
    </div>` : ''}
    ${steps.length ? steps.map((st, idx) => {
      const isCurrent = _listCookMode && idx === currentIdx;
      const isDone = stepDone(st, idx);
      return `<div class="list-step${isDone ? ' list-step-done' : ''}${isCurrent ? ' list-step-current' : ''}">
        <div class="list-step-num${isDone ? ' done' : ''}"
          onclick="${_listCookMode ? `listToggleStep('${list.id}',${idx})` : ''}"
          style="${_listCookMode ? 'cursor:pointer' : ''}">
          ${isDone ? `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="2.5 8 6 11.5 13.5 4.5"/></svg>` : idx + 1}
        </div>
        <span class="list-step-text" id="listStepText_${idx}"${canEdit ? ` style="cursor:text" onclick="listStartStepEdit('${list.id}',${idx})"` : ''}>${esc(st.text)}</span>
        ${canEdit ? `<button class="list-item-del" onclick="listDeleteStep('${list.id}',${idx})">×</button>` : ''}
      </div>`;
    }).join('') : `<div class="list-empty-hint">הוסף שלבי הכנה...</div>`}
  </div>`;

  cont.innerHTML = h;
}

// ── Cooking is personal ─────────────────────────────────────────
// Marks made while cooking live only on this device (localStorage) — never in the shared list doc or
// share links, so nobody else sees them and no name is attached. A record exists = cooking is active.
const _cookKey = listId => 'fh_cook_' + listId;
function _cookGet(listId) {
  try {
    const r = JSON.parse(localStorage.getItem(_cookKey(listId)) || 'null');
    return r && typeof r === 'object' ? { items: r.items || [], steps: r.steps || [] } : null;
  } catch (_) { return null; }
}
function _cookSet(listId, st) { try { localStorage.setItem(_cookKey(listId), JSON.stringify(st)); } catch (_) {} }
function _cookClear(listId)   { try { localStorage.removeItem(_cookKey(listId)); } catch (_) {} }
const _cookStepKey = (st, idx) => String(st.id ?? 'i' + idx);
function _cookHas(listId, kind, key) { return !!_cookGet(listId)?.[kind].includes(String(key)); }
function _cookToggle(listId, kind, key) {
  const st = _cookGet(listId) || { items: [], steps: [] };
  key = String(key);
  st[kind] = st[kind].includes(key) ? st[kind].filter(k => k !== key) : [...st[kind], key];
  _cookSet(listId, st);
}
// Older versions saved cooking marks (and who made them) in the shared list — wipe those once
function _cookStripSharedMarks(list) {
  const dirty = a => (a || []).some(x => x.done || x.checkedBy || x.checkedById);
  if (!dirty(list.items) && !dirty(list.steps)) return;
  const clean = a => (a || []).map(({ done, checkedBy, checkedById, ...rest }) => rest);
  list.items = clean(list.items); list.steps = clean(list.steps);
  fbDb.collection('families').doc(S.uid).collection('lists').doc(list.id)
    .update({ items: list.items, steps: list.steps, updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .then(() => _syncAllItemsToShares(list))
    .catch(e => console.error('[lists] clear old cooking marks failed:', e));
}

function _toggleCookMode(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (_listCookMode && list) {
    const steps = list.steps || [];
    if (steps.length > 0 && steps.every((st, i) => _cookHas(listId, 'steps', _cookStepKey(st, i)))) {
      _promptFinishCooking(listId);
      return;
    }
    // Ending without finishing: just drop this device's marks
    _cookClear(listId);
    _listCookMode = false;
  } else if (list) {
    _cookSet(listId, { items: [], steps: [] }); // start fresh
    _listCookMode = true;
    _cookStripSharedMarks(list);
  }
  _renderListDetail();
  if (_listCookMode) setTimeout(() => document.querySelector('.list-step-current')?.scrollIntoView({ behavior:'smooth', block:'center' }), 120);
}

// Event detail
function _renderEventDetail(cont, list, canEdit) {
  const items = list.items || [];
  const done  = items.filter(i => i.done);
  const undone = items.filter(i => !i.done);
  let h = '';
  const metaParts = [];
  if (list.meta?.eventDate) metaParts.push(`📅 ${fmtDate(list.meta.eventDate)}`);
  if (list.meta?.location)  metaParts.push(`📍 ${esc(list.meta.location)}`);
  if (_listEditMode) h += _listMetaEditHtml(list);
  else if (metaParts.length) h += `<div class="list-meta-chip">${metaParts.join('  ·  ')}</div>`;

  if (items.length) {
    const pct = Math.round(done.length / items.length * 100);
    h += `<div class="card" style="padding:12px">
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--gray-500);margin-bottom:6px">
        <span>התקדמות</span><span>${done.length}/${items.length}</span>
      </div>
      <div class="list-progress-track"><div class="list-progress-fill" style="width:${pct}%"></div></div>
    </div>`;
  }

  h += _claimFilterHtml(list);
  if (canEdit) h += _addItemFormHtml(list.id, 'event', '+ הוסף משימה...');

  const shownUndone = _claimFilterItems(list, undone);
  const shownDone   = _claimFilterItems(list, done);
  h += _itemsCardWrap(list, `<div class="card list-items-card">${shownUndone.length
    ? shownUndone.map(it => _listSwipeItemHtml(list.id, it, canEdit)).join('')
    : `<div class="list-empty-hint">${items.length ? 'אין פריטים פתוחים' : (_itemsEditMode ? 'הוסף פריטים למעלה, ובסיום לחץ על ✓' : 'הרשימה ריקה — לחץ על ✏️ להוספת פריטים')}</div>`}</div>`);

  if (shownDone.length) h += _doneSectionHtml(list.id, shownDone, canEdit, _hasClaimShare(list) ? 'פריטים שנבחרו' : 'משימות שהושלמו');

  cont.innerHTML = h;
}

// ── List CRUD ───────────────────────────
async function listToggleItem(listId, itemId, arrayKey = 'items') {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  if (list.type === 'recipe' && arrayKey === 'items') { // cooking tick: private to this device
    if (!_listCookMode) return;
    _cookToggle(listId, 'items', itemId);
    if (_listDetailId === listId) _renderListDetail();
    return;
  }
  const arr  = list[arrayKey] || [];
  const item = arr.find(i => String(i.id) === String(itemId));
  if (!item) return;
  if (arrayKey === 'items' && _hasClaimShare(list)) {
    // "Who brings what" list: the owner assigns an item to someone, or releases it
    if (item.done) {
      if (!await _confirm(`להסיר את השיוך של "${item.name}" מ-${item.checkedBy || 'מישהו'}?`)) return;
      item.done = false; item.checkedBy = null; item.checkedById = null;
    } else {
      const who = await _promptText(`מי מביא "${item.name}"?`, S.user || '');
      if (!who) return;
      item.done = true; item.checkedBy = who; item.checkedById = null;
    }
  } else {
    item.done = !item.done;
    item.checkedBy = item.done ? (S.user || null) : null;
    item.checkedById = null;
  }
  if (_listDetailId === listId) _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ [arrayKey]: arr, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  // Push change to active joint share docs so guests see it in real time
  _syncToggleToShares(list, itemId, item.done, item.checkedBy);
}

// Push the owner's current list content (name, meta, items, steps) to every share link,
// whatever its mode. On shared-marking links the guests' checks are kept.
function _syncAllItemsToShares(list) {
  for (const share of (list.publicShares || [])) {
    const docRef = fbDb.collection('publicShares').doc(share.token);
    docRef.get().then(snap => {
      if (!snap.exists) return;
      const shareItems = snap.data().items || [];
      const clone = o => JSON.parse(JSON.stringify(o));
      const items = (list.items || []).map(i => {
        if (_isJointMode(share.mode)) {
          const ex = shareItems.find(s => String(s.id) === String(i.id));
          return ex ? { ...clone(i), done: !!ex.done, checkedBy: ex.checkedBy || null, checkedById: ex.checkedById || null } : clone(i);
        }
        if (share.mode === 'readonly') { const { done, checkedBy, checkedById, ...rest } = clone(i); return rest; }
        return clone(i);
      });
      const upd = { name: list.name, meta: clone(list.meta || {}), items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
      if (list.type === 'recipe') upd.steps = clone(list.steps || []).map(({ done, ...rest }) => rest);
      return docRef.update(upd);
    }).catch(e => console.warn('[share-sync] full sync failed:', e));
  }
}

function _syncItemEditToShares(list, itemId, fields) {
  const editShares = (list.publicShares || []).filter(s => _isJointMode(s.mode));
  for (const share of editShares) {
    const docRef = fbDb.collection('publicShares').doc(share.token);
    docRef.get().then(snap => {
      if (!snap.exists) return;
      const items = (snap.data().items || []).map(i =>
        String(i.id) === String(itemId) ? { ...i, ...fields } : i
      );
      docRef.update({ items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    }).catch(e => console.warn('[share-sync] item edit push failed:', e));
  }
}

function _syncToggleToShares(list, itemId, done, checkedBy) {
  const editShares = (list.publicShares || []).filter(s => _isJointMode(s.mode));
  for (const share of editShares) {
    const docRef = fbDb.collection('publicShares').doc(share.token);
    docRef.get().then(snap => {
      if (!snap.exists) return;
      const items = (snap.data().items || []).map(i =>
        String(i.id) === String(itemId) ? { ...i, done, checkedBy: checkedBy || null, checkedById: null } : i
      );
      docRef.update({ items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    }).catch(e => console.warn('[share-sync] push failed:', e));
  }
}

async function listDeleteItem(listId, itemId, arrayKey = 'items') {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  list[arrayKey] = (list[arrayKey] || []).filter(i => String(i.id) !== String(itemId));
  if (_listDetailId === listId) _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ [arrayKey]: list[arrayKey], updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  if (arrayKey === 'items') _syncAllItemsToShares(list);
}

async function listAddItem(listId, type) {
  const nameEl = el('listNewItem');
  const name   = nameEl?.value.trim();
  if (!name) { nameEl?.focus(); return; }
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const qtyVal = el('listNewItemQty')?.value.trim() || '';
  const newItem = { id: Date.now(), name, done: false };
  if (type === 'packing' && qtyVal) {
    const n = parseFloat(qtyVal);
    newItem.qty = isNaN(n) ? qtyVal : String(Math.round(n * 10) / 10);
  }
  if (type === 'ingredient' && qtyVal) newItem.amount = qtyVal;
  list.items = [...(list.items || []), newItem];
  nameEl.value = '';
  if (el('listNewItemQty')) el('listNewItemQty').value = '1';
  _renderListDetail();
  el('listNewItem')?.focus(); // the field was re-created by the render, so look it up again
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ items: list.items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

async function listAddStep(listId) {
  const inp  = el('listNewStep');
  const text = inp?.value.trim();
  if (!text) { inp?.focus(); return; }
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  list.steps = [...(list.steps || []), { id: Date.now(), text, done: false }];
  inp.value = '';
  _renderListDetail();
  el('listNewStep')?.focus();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ steps: list.steps, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

function listToggleStep(listId, idx) {
  if (!_listCookMode) return;
  const list = (S.lists || []).find(l => l.id === listId);
  const steps = list?.steps || [];
  if (!steps[idx]) return;
  _cookToggle(listId, 'steps', _cookStepKey(steps[idx], idx)); // private to this device
  _renderListDetail();
  setTimeout(() => document.querySelector('.list-step-current')?.scrollIntoView({ behavior:'smooth', block:'center' }), 120);
  if (steps.every((st, i) => _cookHas(listId, 'steps', _cookStepKey(st, i)))) {
    setTimeout(() => _promptFinishCooking(listId), 400);
  }
}

async function _promptFinishCooking(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  const ok = await _confirm(`🎉 כל השלבים הושלמו!\nלסמן את "${esc(list.name)}" כהכנה שהסתיימה?`, { okLabel: 'כן, סיימתי!' });
  if (!ok) return;
  const now = new Date();
  const entry = { date: _ymd(now), by: S.user };
  const cookLog = [...(list.cookLog || []), entry];
  // Clear every cooking mark (ingredients and steps) and leave cooking mode
  _cookClear(listId);
  _listCookMode = false;
  _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ cookLog, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _showSnackbar(`בישול מספר ${cookLog.length} נרשם 👨‍🍳`);
}

function listStartStepEdit(listId, idx) {
  const list = (S.lists || []).find(l => l.id === listId);
  const st = list?.steps?.[idx];
  const span = el(`listStepText_${idx}`);
  if (!st || !span) return;
  span.outerHTML = `<input class="list-edit-name" id="listStepEdit_${idx}" type="text" value="${esc(st.text)}" style="flex:1"
    onkeydown="if(event.key==='Enter')listSaveStepEdit('${listId}',${idx});if(event.key==='Escape')_renderListDetail()"
    onblur="listSaveStepEdit('${listId}',${idx})">`;
  requestAnimationFrame(() => el(`listStepEdit_${idx}`)?.focus());
}

async function listSaveStepEdit(listId, idx) {
  const inp = el(`listStepEdit_${idx}`);
  if (!inp) return;
  const text = inp.value.trim();
  const list = (S.lists || []).find(l => l.id === listId);
  const st = list?.steps?.[idx];
  if (!st) return;
  if (!text || text === st.text) { _renderListDetail(); return; }
  st.text = text;
  _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ steps: list.steps, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

async function listDeleteStep(listId, idx) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  list.steps = (list.steps || []).filter((_, i) => i !== idx);
  _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ steps: list.steps, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

async function listClearDone(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!list) return;
  list.items = (list.items || []).filter(i => !i.done);
  _renderListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId)
    .update({ items: list.items, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  _syncAllItemsToShares(list);
}

async function listDelete(listId) {
  const list = (S.lists || []).find(l => l.id === listId);
  if (!isParent() || !list || list.createdBy !== S.user) return;
  const ok = await _confirm('למחוק את הרשימה לצמיתות?', { danger: true, okLabel: 'מחק' });
  if (!ok) return;
  if (_listDetailId === listId) closeListDetail();
  await fbDb.collection('families').doc(S.uid).collection('lists').doc(listId).delete();
  removeListCalendarEvent(listId);
}

// ── Unified date inputs ────────────────────────────────
// Every <input type="date"|"time"> gets a 📅/🕐 icon (opens the picker) and, unless it is
// marked data-required, a ✕ button that clears an already-picked value.
function _syncDateInput(inp) {
  const wrap = inp.parentElement;
  const clr = wrap && wrap.querySelector(':scope > .date-clear');
  if (!clr) return;
  clr.style.display = (inp.value && !inp.dataset.required && !inp.disabled) ? '' : 'none';
}
function _enhanceDateInput(inp) {
  if (inp.dataset.dateEnhanced) return;
  inp.dataset.dateEnhanced = '1';
  let wrap = inp.parentElement;
  if (!wrap || !wrap.classList.contains('date-icon-wrap')) {
    const cs = getComputedStyle(inp);
    wrap = document.createElement('div');
    wrap.className = 'date-icon-wrap';
    wrap.style.margin = cs.margin;
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);
  }
  const icon = document.createElement('span');
  icon.className = 'date-icon';
  icon.textContent = inp.type === 'time' ? '🕐' : '📅';
  icon.onclick = () => { try { inp.showPicker(); } catch (e) { inp.focus(); } };
  const clr = document.createElement('button');
  clr.type = 'button';
  clr.className = 'date-clear';
  clr.setAttribute('aria-label', inp.type === 'time' ? 'נקה שעה' : 'נקה תאריך');
  clr.textContent = '✕';
  clr.style.display = 'none';
  clr.onclick = e => {
    e.preventDefault(); e.stopPropagation();
    inp.value = '';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  };
  wrap.append(icon, clr);
  inp.addEventListener('click', () => { try { inp.showPicker(); } catch (e) {} });
  inp.addEventListener('input', () => _syncDateInput(inp));
  inp.addEventListener('change', () => _syncDateInput(inp));
  _syncDateInput(inp);
}
(function _initDateInputs() {
  const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  Object.defineProperty(HTMLInputElement.prototype, 'value', {
    get: d.get, configurable: true,
    set(v) { d.set.call(this, v); if ((this.type === 'date' || this.type === 'time') && this.dataset.dateEnhanced) _syncDateInput(this); }
  });
  const scan = root => (root.querySelectorAll ? root.querySelectorAll('input[type="date"],input[type="time"]') : []).forEach(_enhanceDateInput);
  const start = () => {
    scan(document);
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      if (n.matches && n.matches('input[type="date"],input[type="time"]')) _enhanceDateInput(n); else scan(n);
    }))).observe(document.body, { childList: true, subtree: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// iPhone Safari / home-screen app: after the keyboard closes, bars pinned to the bottom (the tab bar,
// "סיימתי לקנות", the floating buttons) can stay stuck where the keyboard's top was, mid-screen.
// While the keyboard is up they're hidden; when it closes they come back laid out afresh, at the bottom.
(function _kbWatch() {
  const vv = window.visualViewport;
  if (!vv) return;
  const typing = () => { const a = document.activeElement; return !!a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !/^(checkbox|radio|button|submit|range|file|color)$/.test(a.type || ''); };
  let open = false;
  const update = () => {
    const now = window.innerHeight - vv.height > 120 && typing();
    if (now === open) return;
    open = now;
    document.documentElement.classList.toggle('kb-open', now);
    if (!now) requestAnimationFrame(() => window.scrollTo(window.scrollX, window.scrollY)); // settles the page under the bars
  };
  vv.addEventListener('resize', update);
  vv.addEventListener('scroll', update);
  document.addEventListener('focusout', () => setTimeout(update, 350));
  document.addEventListener('focusin', () => setTimeout(update, 350));
})();
