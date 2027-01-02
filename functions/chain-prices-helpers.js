'use strict';
// Supermarket price-transparency files (Israel's food price transparency law): parsing helpers for
// the chainPrices trial (index.js). Chains publish, per branch, gzip-compressed XML files — Stores
// (the branch list), PriceFull (every product's price) and PromoFull — on their own portals.
//
// Hatzi Hinam's portal: https://shop.hazi-hinam.co.il/Prices?t=<1 prices | 2 promos | 3 stores>&p=<page>,
// a listing page whose download links point at unsigned blob storage. It answers Israeli addresses
// only, hence the Tel Aviv region. (Portal layout learned from the MIT-licensed israeli-prices
// package's adapter; no code taken from it.)

const zlib = require('zlib');

const HATZI_HINAM = { slug: 'hatzi-hinam', chainId: '7290700100008', base: 'https://shop.hazi-hinam.co.il' };

// The chains the app supports, and where each one lists its files. kind: prices (PriceFull),
// promos (PromoFull) or stores. byStore: the listing can be filtered to one branch.
//   Hatzi Hinam: /Prices?t=<1 prices | 2 promos | 3 stores>&p=<page>
//   Shufersal:   prices.shufersal.co.il/FileObject/UpdateCategory?catID=<2 PricesFull | 4 PromosFull |
//                5 Stores>&storeId=<branch, 0 = all>&page=<page> — download links are signed and expire
//                within minutes, so each file is downloaded right after its listing is read.
const CHAINS = {
  'hatzi-hinam': {
    ...HATZI_HINAM, name: 'חצי חינם', portal: 'listing',
    listUrl: (kind, page) => `${HATZI_HINAM.base}/Prices?t=${{ prices: 1, updates: 1, promos: 2, promoUpdates: 2, stores: 3 }[kind]}&p=${page}`,
  },
  shufersal: {
    slug: 'shufersal', chainId: '7290027600007', base: 'https://prices.shufersal.co.il', name: 'שופרסל', portal: 'listing', byStore: true,
    listUrl: (kind, page, storeId) => `https://prices.shufersal.co.il/FileObject/UpdateCategory?catID=${{ prices: 2, updates: 1, promos: 4, promoUpdates: 3, stores: 5 }[kind]}&storeId=${storeId || 0}&page=${page}`,
  },
};
// The other supermarket chains, by the shared portal they publish on (logins are public — listed on
// the government's price-transparency page). Pharmacies and convenience stores are left out.
//   cerberus  — url.publishedprices.co.il: a login per chain (CSRF token + session cookie), then
//               POST /file/json/dir lists every file, GET /file/d/<path> downloads
//   laib      — laibcatalog.co.il: GET /webapi/api/getfiles?edi=<chain id> lists, /webapi/<chain id>/<file>
//   bina      — <prefix>.binaprojects.com: POST /MainIO_Hok.aspx (WFileType 1 stores, 4 full prices;
//               WStore = branch) lists, /Download/<file>
//   carrefour — prices.carrefour.co.il: today's files are a JavaScript list in the page
const CERBERUS = 'https://url.publishedprices.co.il';
const cerb = (slug, name, chainId, user, pass = '', folder = '/') => [slug, { slug, name, chainId, portal: 'cerberus', user, pass, folder }];
const laib = (slug, name, chainId) => [slug, { slug, name, chainId, portal: 'laib' }];
const bina = (slug, name, chainId, prefix) => [slug, { slug, name, chainId, portal: 'bina', prefix, byStore: true }];
Object.assign(CHAINS, Object.fromEntries([
  cerb('rami-levy', 'רמי לוי', '7290058140886', 'RamiLevi'),
  cerb('yochananof', 'יוחננוף', '7290803800003', 'yohananof'),
  cerb('osher-ad', 'אושר עד', '7290103152017', 'osherad'),
  cerb('tiv-taam', 'טיב טעם', '7290873255550', 'TivTaam'),
  cerb('keshet-teamim', 'קשת טעמים', '7290785400000', 'Keshet'),
  cerb('stop-market', 'סטופ מרקט', '7290639000004', 'Stop_Market'),
  cerb('fresh-market', 'פרש מרקט', '7290876100000', 'freshmarket'),
  cerb('super-yuda', 'סופר יודה', '7290058177776', 'yuda_ho', 'Yud@147', '/Yuda'),
  cerb('politzer', 'פוליצר', '7291059100008', 'politzer'),
  cerb('salach-dabach', 'סאלח דבאח', '7290526500006', 'SalachD', '12345'),
  laib('victory', 'ויקטורי', '7290696200003'),
  laib('mahsanei-hashuk', 'מחסני השוק', '7290661400001'),
  laib('het-cohen', 'ח. כהן', '7290455000004'),
  ['carrefour', { slug: 'carrefour', name: 'קרפור', chainId: '7290055700007', portal: 'carrefour' }],
  bina('king-store', 'קינג סטור', '7290058108879', 'kingstore'),
  bina('shuk-hayir', 'שוק העיר', '7290058148776', 'shuk-hayir'),
  bina('zol-vebegadol', 'זול ובגדול', '7290058173198', 'zolvebegadol'),
  bina('super-bareket', 'סופר ברקת', '7290875100001', 'superbareket'),
  bina('maayan-2000', 'מעיין 2000', '7290058159628', 'maayan2000'),
  bina('super-sapir', 'סופר ספיר', '7290058156016', 'supersapir'),
  bina('city-market', 'סיטי מרקט', '7290058266241', 'citymarketkiryatgat'),
  bina('meshnat-yosef', 'משנת יוסף', '7290058289400', 'ktshivuk'),
  bina('shefa-birkat-hashem', 'שפע ברכת השם', '7290058134977', 'shefabirkathashem'),
]));
// Carrefour's page: const path = 'YYYYMMDD'; const files = [{ name: … }, …]
function carrefourFiles(html) {
  const day = (/const path = '(\d{8})'/.exec(html) || [])[1];
  const m = /const files = (\[[\s\S]*?\]);/.exec(html) || /const files = (\[[\s\S]*?\])\s*$/m.exec(html);
  if (!day || !m) return [];
  let rows = [];
  try { rows = JSON.parse(m[1]); } catch (e) { return []; }
  return rows.map(r => String(r.name || '').trim()).filter(Boolean)
    .map(name => ({ name, url: `https://prices.carrefour.co.il/${day}/${encodeURIComponent(name)}` }));
}
const cerberusCsrf = html => (/<meta name="csrftoken" content="([^"]+)"/.exec(String(html || '')) || [])[1] || null;

// Download links on a listing page
function listingLinks(html) {
  const out = [], seen = new Set();
  const re = /href="(https:\/\/[^"]+?\.(?:gz|xml)[^"]*)"/gi;
  let m;
  while ((m = re.exec(String(html || '')))) {
    const url = m[1].replace(/&amp;/g, '&');
    const name = url.split('?')[0].split('/').pop();
    if (!seen.has(name)) { seen.add(name); out.push({ url, name }); }
  }
  return out;
}

// PriceFull7290700100008-001-012-202611270300.gz → { type, storeId, ts }
// The timestamp is YYYYMMDD[-HHMMSS] or YYYYMMDDHHMM; the store id is the numeric segment just
// before it when two segments precede it (sub-chain, store), else the only one.
const TYPES = [['pricefull', 'PriceFull'], ['promofull', 'PromoFull'], ['stores', 'Stores'], ['price', 'Price'], ['promo', 'Promo']];
function parseFilename(name) {
  const base = String(name || '').split('/').pop().replace(/\.(gz|xml|zip)$/i, '');
  const low = base.toLowerCase();
  const t = TYPES.find(([p]) => low.startsWith(p));
  const type = t ? t[1] : null;
  const rest = t ? base.slice(t[0].length) : base;
  const segs = rest.split('-').filter(Boolean);
  const di = segs.findIndex((s, i) => i > 0 && /^\d+$/.test(s) && (s.length === 8 || s.length === 12));
  let storeId = null, ts = null;
  if (di > 0) {
    const pre = segs.slice(1, di); // after the chain id
    storeId = pre.length ? pre[pre.length - 1] : null;
    const d = segs[di], time = d.length === 12 ? d.slice(8) + '00' : (segs[di + 1] && /^\d{4,6}$/.test(segs[di + 1]) ? segs[di + 1].padEnd(6, '0') : '000000');
    ts = Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8), +time.slice(0, 2), +time.slice(2, 4), +time.slice(4, 6));
  }
  return { type, storeId, ts };
}
const sameStore = (a, b) => a != null && b != null && (/^\d+$/.test(a) && /^\d+$/.test(b) ? Number(a) === Number(b) : String(a) === String(b));

// gzip / zip / utf-16 / utf-8 bytes → text
function toText(buf) {
  let b = Buffer.from(buf);
  if (b[0] === 0x1f && b[1] === 0x8b) b = zlib.gunzipSync(b);
  else if (b[0] === 0x50 && b[1] === 0x4b) b = unzipFirst(b);
  if ((b[0] === 0xff && b[1] === 0xfe)) return b.slice(2).toString('utf16le');
  if ((b[0] === 0xfe && b[1] === 0xff)) { const s = Buffer.from(b.slice(2)); s.swap16(); return s.toString('utf16le'); }
  // The XML declaration may name an older Hebrew encoding (windows-1255 / iso-8859-8)
  const head = b.slice(0, 200).toString('latin1');
  const enc = (/encoding\s*=\s*["']([^"']+)["']/i.exec(head) || [])[1] || '';
  if (/1255|8859-8|hebrew/i.test(enc)) {
    try { return new TextDecoder(enc.toLowerCase().includes('8859') ? 'iso-8859-8' : 'windows-1255').decode(b); } catch (e) {}
  }
  let s = b.toString('utf8');
  if (s.charCodeAt(0) === 0xfeff) s = s.slice(1);
  // Not valid UTF-8 (replacement characters) and no declaration: most likely windows-1255
  if (!enc && s.includes('\ufffd')) { try { return new TextDecoder('windows-1255').decode(b); } catch (e) {} }
  return s;
}
// Minimal ZIP reader: the first entry (stored or deflated)
function unzipFirst(b) {
  if (b.readUInt32LE(0) !== 0x04034b50) throw new Error('not a zip');
  const method = b.readUInt16LE(8), csize = b.readUInt32LE(18), nlen = b.readUInt16LE(26), xlen = b.readUInt16LE(28);
  const start = 30 + nlen + xlen;
  const data = b.slice(start, csize ? start + csize : undefined);
  return method === 8 ? zlib.inflateRawSync(data) : data;
}

const decodeXml = s => String(s).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&').trim();
// The direct child fields of each <tag>…</tag> block, keyed by lowercase tag name
function records(xml, tag) {
  const out = [];
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'gi');
  let m;
  while ((m = re.exec(xml))) {
    const f = {};
    const fr = /<([A-Za-z_][\w.-]*)\b[^>]*>([^<]*)<\/\1>/g;
    let g;
    while ((g = fr.exec(m[1]))) f[g[1].toLowerCase()] = decodeXml(g[2]);
    out.push(f);
  }
  return out;
}
const pick = (f, ...keys) => { for (const k of keys) if (f[k] != null && f[k] !== '') return f[k]; return null; };
const num = v => { if (v == null || v === '') return null; const n = Number(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : null; };

// Chains name their records differently: <Store> or <Branch> (Victory wraps <Branch>es in one <Store>),
// <Item> or <Product>. The tag that yields the most usable records wins.
function bestRecords(xml, tags, usable) {
  let best = [];
  for (const t of tags) { const r = records(xml, t).filter(usable); if (r.length > best.length) best = r; }
  return best;
}
function parseStores(xml) {
  return bestRecords(xml, ['Store', 'Branch'], f => pick(f, 'storeid')).map(f => ({
    storeId: pick(f, 'storeid'), subChainId: pick(f, 'subchainid'), subChainName: pick(f, 'subchainname'),
    name: pick(f, 'storename'), city: pick(f, 'city'), address: pick(f, 'address'),
  })).filter(s => s.storeId);
}

// The package size: from the product name first ("חומוס 400גרם", "2*200 גרם", "1.5 ליטר") — what the
// shopper sees — else from the file's Quantity + UnitQty. → { amount, kind: 'g' | 'ml' } or null
const SIZE_UNITS = [
  [/^(?:ק"ג|ק״ג|קג|קילוגרם|קילו|kg)/i, 1000, 'g'], [/^(?:גרם|גר'|גר׳|גר`|גר|ג'|ג׳|ג(?![א-ת])|g(?![a-z]))/i, 1, 'g'],
  [/^(?:מ"ל|מ״ל|מל(?![א-ת])|מיליליטר|ml)/i, 1, 'ml'], [/^(?:ליטר|ליט'|ל'|ל׳|ל(?![א-ת])|l(?![a-z]))/i, 1000, 'ml'],
];
function sizeUnit(txt) {
  const t = String(txt || '').trim();
  for (const [re, mult, kind] of SIZE_UNITS) if (re.test(t)) return { mult, kind };
  return null;
}
function packSize(name, qty, unitQty) {
  const re = /(?:(\d+)\s*[*xX×]\s*)?(\d+(?:\.\d+)?)\s*(ק"ג|ק״ג|קג|קילוגרם|קילו|גרם|גר'|גר׳|גר`|גר|ג'|ג׳|ג(?![א-ת])|מ"ל|מ״ל|מל(?![א-ת])|ליטר|ליט'|ל'|ל׳|ל(?![א-ת]))/g;
  let m, found = null;
  while ((m = re.exec(String(name || '')))) found = m; // the last size in the name ("2 ליטר 6 יח'" → 2 ליטר)
  if (found) {
    const u = sizeUnit(found[3]), n = Number(found[1] || 1) * Number(found[2]) * (u?.mult || 0);
    if (u && n > 0) return { amount: n, kind: u.kind };
  }
  const u = sizeUnit(unitQty);
  if (u && qty > 0) return { amount: qty * u.mult, kind: u.kind };
  return null;
}
// Price per 100 g / 100 ml, worked out here: chains' own UnitOfMeasurePrice is often off by 10× or
// 100× (per gram labelled per 100 g, per 100 g labelled per kg). Weighed items are priced per kg already.
function unitPriceOf(item) {
  if (item.weighted || !(item.price > 0)) return null;
  const size = packSize(item.name, item.qty, item.unitQty);
  if (!size || size.amount < 5 || size.amount > 50000) return null; // not a believable package
  return { unitPrice: Math.round(item.price / size.amount * 100 * 100) / 100, unit: size.kind === 'g' ? '100 גרם' : '100 מ"ל' };
}

function parsePrices(xml) {
  return bestRecords(xml, ['Item', 'Product'], f => pick(f, 'itemcode')).map(f => ({
    code: pick(f, 'itemcode'),
    name: pick(f, 'itemname', 'itemnm'),
    maker: pick(f, 'manufacturername', 'manufacturename'),
    price: num(pick(f, 'itemprice')),
    unitPrice: num(pick(f, 'unitofmeasureprice')),
    unit: pick(f, 'unitofmeasure'),
    qty: num(pick(f, 'quantity')),
    unitQty: pick(f, 'unitqty'),
    weighted: pick(f, 'bisweighted', 'isweighted', 'blsweighted') === '1',
  })).filter(i => i.code && i.name && i.price != null).map(i => {
    const own = unitPriceOf(i);
    return own ? { ...i, ...own } : i; // otherwise the chain's own figure, as published
  });
}

// The branch whose name / address / city contain every word of the query ("אם המושבות פתח תקווה")
const norm = s => String(s || '').replace(/[׳״'"`״׳\-–,.()]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
function findStore(stores, query) {
  const words = norm(query).split(' ').filter(Boolean);
  const hay = s => norm([s.name, s.address, s.city].join(' '));
  return stores.filter(s => words.every(w => hay(s).includes(w)));
}

// Products whose name contains every word of a list item ("חלב 3%" → "חלב תנובה 3% 1 ליטר")
function searchProducts(items, query, limit = 20) {
  const words = norm(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  return items.filter(i => { const n = norm(i.name + ' ' + (i.maker || '')); return words.every(w => n.includes(w)); }).slice(0, limit);
}


// Israel's official locality codes (as the Stores files give them) → name, for the branch picker
const CITY_NAMES = {
  70: 'אשדוד', 1200: 'מודיעין', 2610: 'בית שמש', 2640: 'ראש העין', 2650: 'רמת השרון', 2660: 'יבנה',
  3000: 'ירושלים', 3797: 'מודיעין עילית', 4000: 'חיפה', 5000: 'תל אביב-יפו', 6100: 'בני ברק', 6200: 'בת ים',
  6300: 'גבעתיים', 6400: 'הרצליה', 6500: 'חדרה', 6600: 'חולון', 6900: 'כפר סבא', 7000: 'לוד', 7100: 'אשקלון',
  7400: 'נתניה', 7900: 'פתח תקווה', 8300: 'ראשון לציון', 8400: 'רחובות', 8500: 'רמלה', 8600: 'רמת גן',
  8700: 'רעננה', 9000: 'באר שבע', 9700: 'הוד השרון',
};
const cityName = c => (c == null ? '' : CITY_NAMES[Number(c)] || (/^\d+$/.test(String(c)) ? '' : String(c)));
// A branch as the app shows it: "פתח תקווה · ראשון לציון 1"
function storeLabel(s) {
  const city = cityName(s.city);
  const addr = String(s.address || '').split(',').map(x => x.trim()).filter(x => x && x !== 'ישראל' && x !== city && !/^פ"?ת$/.test(x)).join(', ');
  if (s.name && city && norm(s.name).includes(norm(city))) return s.name; // "שופרסל דיל פתח תקווה"
  return [city, s.name || addr].filter(Boolean).join(' · ') || ('סניף ' + s.storeId);
}

// Labels for a list of one chain's branches, where two branches the chain named the same
// ("אקספרס הוד השרון" ×2) get their street — or, without one, their branch number — added
function storeLabels(stores) {
  const base = stores.map(storeLabel);
  const count = {};
  base.forEach(l => { count[l] = (count[l] || 0) + 1; });
  return stores.map((s, i) => {
    if (count[base[i]] < 2) return base[i];
    const city = cityName(s.city);
    const addr = String(s.address || '').split(',').map(x => x.trim())
      .filter(x => x && x !== 'ישראל' && x !== city && !/^פ"?ת$/.test(x) && !norm(base[i]).includes(norm(x))).join(', ');
    return base[i] + ' · ' + (addr || 'סניף ' + s.storeId);
  });
}

// Products for a list item, best first: every query word in the name, the name starting with the
// query ("חלב 3%…" before "ריבת חלב"), then shorter names. Free items (price 0) are left out.
// Words that mark a processed or flavoured variant ("עגבניות מרוסקות", "חלב סויה") — listed after
// the plain product unless the query asks for them.
const VARIANT_WORDS = new Set(['מרוכז', 'יבשות', 'יבש', 'מרוסקות', 'מוחמצות', 'מוחמצים', 'כבושות', 'כבושים', 'כבוש', 'מיובשות',
  'במלח', 'בחומץ', 'בטעם', 'בטעמים', 'טעם', 'סויה', 'שוקו', 'כתוש', 'אבקה', 'אבקת', 'גבישי', 'פנים', 'מיסילרי', 'סלט', 'ממרח',
  'ריבת', 'מעדן', 'תבלין', 'רוטב', 'חטיף', 'מסטיק', 'ליקר', 'פחית', 'צ\'יפס', 'קפוא', 'קפואים', 'סנפרוסט', 'מגבונים']);
function rankProducts(items, query, limit = 25) {
  const words = norm(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  const scored = [];
  for (const i of items) {
    if (!i.price) continue;
    const n = norm(i.name), nw = n.split(' '), hay = n + ' ' + norm(i.maker || '');
    if (!words.every(w => hay.includes(w))) continue;
    const starts = nw.slice(0, words.length).join(' ') === words.join(' ') ? 0 : nw[0] === words[0] ? 1 : nw.includes(words[0]) ? 2 : 3;
    const variant = nw.some(w => VARIANT_WORDS.has(w) && !words.includes(w)) ? 1 : 0;
    scored.push([starts, variant, nw.length, i]);
  }
  scored.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  return scored.slice(0, limit).map(x => x[3]);
}

// Is a branch in this city? Its city field, or the city named in its label (also as it's commonly
// abbreviated: פ"ת, ראשל"צ…)
const CITY_ALIASES = {
  'פתח תקווה': ['פתח תקוה', 'פ"ת'], 'ראשון לציון': ['ראשל"צ', 'ראשלצ'], 'תל אביב-יפו': ['תל אביב', 'ת"א', 'יפו'],
  'באר שבע': ['ב"ש'], 'ירושלים': ['י-ם'], 'רמת גן': ['ר"ג'], 'כפר סבא': ['כ"ס'], 'הוד השרון': ['הוד-השרון'],
  'בני ברק': ['ב"ב'], 'ראש העין': ['ראש-העין'], 'קריית אונו': ['קרית אונו'], 'קריית גת': ['קרית גת'],
};
function sameCity(store, city) {
  if (!city) return false;
  const c = norm(city), names = [c, ...(CITY_ALIASES[city] || []).map(norm)];
  const sc = norm(cityName(store.city) || '');
  if (sc) return names.includes(sc); // a known city decides (not "צומת פת" in Jerusalem)
  const hay = ' ' + norm([store.name, store.address, cityName(store.city)].join(' ')) + ' ';
  return names.some(n => n.length > 2 ? hay.includes(n) : hay.includes(' ' + n + ' '));
}
// Online shops, warehouses and pharmacy sub-chains aren't somewhere to shop for groceries
const notAShop = s => /online|אונליין|מחסן אונליין|וולט|wolt|^be\s|\sbe\s|be פארם|מרלו"ג|משרד/i.test(' ' + [s.name, s.subChainName].join(' ') + ' ');

// A product in another branch for a list item: by its barcode there, else by name — the product's
// name in the family's branch, cut shorter until something matches, then the item's own name. A
// product sold by weight is matched to one sold by weight (and packaged to packaged).
// Sizes in a name — numbers and size letters ("במבה 80ג'" → 80, "ביצים *12 L" → 12 L, "3%" → 3)
const sizeTokens = n => new Set((String(n || '').match(/\d+(?:\.\d+)?|\b(?:XL|L|M|S)\b/gi) || []).map(x => x.toUpperCase()));
// Could p stand in for the list's product? Only then is its price a fair comparison: sold the same way, about
// the same package, and a price in the same range (it.price: what the product costs in the family's branch)
// A word without its plural / construct ending: עגבניה, עגבניות → עגבני; ביצי, ביצים → ביצ. (Just the first
// letters made כרובית a כרוב, חומץ a חומוס and קורנפלקס a קורנפלור)
const baseOf = w => { const b = /ית$/.test(w) ? w : w.replace(/(?:ים|ות|ה|ת|י)$/, ''); return b.length >= 2 ? b : w; };
const bases = n => norm(n).split(' ').filter(x => x && !/^\d/.test(x)).map(baseOf);
const nameSize = n => packSize(n, null, null);
const counts = n => (String(n || '').replace(/\d+(?:\.\d+)?\s*%/g, ' ').match(/\d+(?:\.\d+)?/g) || []).map(Number).filter(x => Number.isInteger(x) && x >= 4);
function comparable(p, it) {
  if (!(p.price > 0)) return false;
  // Every word of the item's name that the family's product has is in this one too ("פילה סלמון" isn't "פילה עוף")
  const mine = bases(it.product), theirs = bases(p.name);
  if (bases(it.name).some(w => mine.includes(w) && !theirs.includes(w))) return false;
  if (it.weighted != null && !!p.weighted !== !!it.weighted) return false;
  if (!p.weighted) {
    const a = nameSize(it.product), b = nameSize(p.name);
    if (a && b) { if (a.kind === b.kind && (b.amount / a.amount < 0.75 || b.amount / a.amount > 1.34)) return false; }
    else if (!a && !b) { const x = counts(it.product), y = counts(p.name); if (x.length && y.length && !x.some(n => y.includes(n))) return false; } // 12 eggs, 32 rolls
  }
  if (it.price > 0) { const r = p.price / it.price, most = p.weighted ? 2.2 : 1.7; if (r > most || r < 1 / most) return false; } // produce varies more
  return true;
}
// it: { code, product, name, weighted, price, home, chosen } — home: the product's barcode in the family's
// branch; chosen: the family picked `code` for this chain itself. Any other code (the app's default product
// for the chain) is a similar product, not the same one.
function matchItem(byCode, items, it) {
  const byC = it.code && byCode.get(String(it.code));
  if (byC && (it.chosen || it.home == null)) return { p: byC, how: 'code' };
  if (byC && String(it.home) === String(it.code)) { if (it.weighted == null || !!byC.weighted === !!it.weighted) return { p: byC, how: 'code' }; }
  else if (byC && comparable(byC, it)) return { p: byC, how: 'name' };
  const words = n => norm(n).split(' ').filter(x => x && !/^\d/.test(x));
  const stemOf = w => w.slice(0, Math.max(3, w.length - 2)); // עגבניה / עגבניות → עגבני, ביצי / ביצים → ביצ
  const pw = words(it.product || ''), iw = words(it.name || ''), sizes = sizeTokens(it.product);
  const tries = [];
  for (let k = Math.min(pw.length, 3); k >= 2; k--) tries.push(pw.slice(0, k).join(' ')); // the product's name, specific first
  if (iw[0]) tries.push(stemOf(iw[0]));                                                    // the item's own word, by its stem
  if (pw[0]) tries.push(stemOf(pw[0]));
  // Candidates from every search (not just the first that finds something: "במבה גרם" alone would
  // miss "במבה 80ג'"), each with the right first word and sold the same way
  const pool = new Map();
  for (const q of [...new Set(tries.filter(Boolean))]) {
    const first = [stemOf(iw[0] || ''), stemOf(pw[0] || '')].includes(q) ? [iw[0], pw[0]].filter(w => w && stemOf(w) === q).map(baseOf) : [baseOf(q.split(' ')[0])];
    // a wide pool: the right one may have a long name ("12 ביצי משק טריות L") and rank low on its own
    rankProducts(items, q, 120).forEach(p => {
      if (comparable(p, it) && first.includes(baseOf(words(p.name)[0] || ''))) pool.set(String(p.code), p);
    });
  }
  if (!pool.size) return null;
  // The same size first (numbers and size letters), then the most words in common, then the closest
  // in price to the family's own (always taking the cheapest made every other branch look cheaper). With no
  // price to go by, the cheaper: the standard product rather than organic, cherry or a premium brand
  const same = p => { const t = sizeTokens(p.name); let n = 0; sizes.forEach(x => { if (t.has(x)) n++; }); return n; };
  // then more of the product's other words ("חזה עוף טרי" → fresh, not frozen)
  const rest = pw.slice(1).filter(w => w.length > 1);
  const shared = p => { const n = norm(p.name); return rest.filter(w => n.includes(w)).length; };
  const off = p => Math.abs(Math.log(p.price / it.price));
  const best = [...pool.values()].sort((a, b) => same(b) - same(a) || shared(b) - shared(a) || (it.price > 0 ? off(a) - off(b) : 0) || a.price - b.price)[0];
  return { p: best, how: 'name' };
}


// ── Promotions (Promo / PromoFull files) ──
// Two layouts: grouped (Shufersal, Rami Levy: <Groups><Group><PromotionItems><PromotionItem> with
// the reward on each item) and flat (<PromotionItems><Item> with the reward on the promotion).
// DiscountedPrice is the price of MinQty units together ("4ב20": MinQty 4, DiscountedPrice 20); for
// products sold by weight (MinQty < 1) it's the price per kilo. A promotion with no price but a
// discount rate takes that much off; one with neither (a gift, "buy for ₪99") changes no price.
// ClubID "0" / "0 - כלל הלקוחות" / "0=אין" is everyone; anything else is for club members.
const leaf = (block, tag) => { const m = new RegExp(`<${tag}>([^<]*)</${tag}>`, 'i').exec(block); return m ? decodeXml(m[1]) : ''; };
function promoTime(block, which) {
  const dt = leaf(block, `Promotion${which}DateTime`);
  const d = dt ? dt.slice(0, 10) : leaf(block, `Promotion${which}Date`);
  if (!/^\d{4}-\d{2}-\d{2}/.test(d)) return null;
  const h = (dt && dt.length > 11 ? dt.slice(11, 16) : '') || leaf(block, `Promotion${which}Hour`).slice(0, 5) || (which === 'End' ? '23:59' : '00:00');
  const ms = Date.parse(`${d.slice(0, 10)}T${/^\d{2}:\d{2}$/.test(h) ? h : '00:00'}:00+02:00`); // Israel time (summer an hour off — fine for whole days)
  return Number.isFinite(ms) ? ms : null;
}
function parsePromos(xml) {
  const out = [];
  const re = /<Promotion\b[^>]*>([\s\S]*?)<\/Promotion>/gi;
  let m;
  while ((m = re.exec(String(xml)))) {
    const b = m[1];
    if (leaf(b, 'AdditionalIsCoupon') === '1') continue; // only with a coupon
    const clubRaw = (/<ClubI[dD]>([^<]*)<\/ClubI[dD]>/.exec(b) || [])[1] || '0';
    const club = !/^\s*0(\s|$|=|-)/.test(clubRaw) && clubRaw.trim() !== '';
    const top = { minQty: num(leaf(b, 'MinQty')), price: num(leaf(b, 'DiscountedPrice')), rate: num(leaf(b, 'DiscountRate')) };
    const minAmt = num(leaf(b, 'MinPurchaseAmount') || leaf(b, 'MinPurchaseAmnt')) || 0;
    const items = [];
    const ir = /<(PromotionItem|Item)\b[^>]*>([\s\S]*?)<\/\1>/gi;
    let im;
    while ((im = ir.exec(b))) {
      const ib = im[2], code = leaf(ib, 'ItemCode');
      if (!code || leaf(ib, 'IsGiftItem') === '1' && im[1] === 'Item') continue; // the gift itself, not what's bought
      const minQty = num(leaf(ib, 'MinQty')) ?? top.minQty, price = num(leaf(ib, 'DiscountedPrice')) ?? top.price, rate = num(leaf(ib, 'DiscountRate')) ?? top.rate;
      items.push([code, minQty ?? 1, price ?? 0, rate ?? 0, leaf(ib, 'bIsWeighted') === '1' ? 1 : 0]);
    }
    if (!items.length) continue;
    out.push({ id: leaf(b, 'PromotionID') || leaf(b, 'PromotionId'), desc: leaf(b, 'PromotionDescription'),
      start: promoTime(b, 'Start'), end: promoTime(b, 'End'), club, minAmt, items });
  }
  return out;
}
// What a promotion makes `qty` units cost (regular price `price` each; for sold-by-weight, qty in kg).
// → { total, applied, short } — short: how many more units reach it (0 when applied or n/a)
function promoCost(promo, price, qty) {
  const [, minQty, dprice, rate, weighted] = promo;
  const regular = price * qty;
  // Some chains (Keshet Teamim, Bina's portal) give the rate in hundredths of a percent: 2000 is 20%
  const pct = Math.min(100, rate > 100 ? rate / 100 : rate);
  if (!(dprice > 0) && pct >= 100 && !(minQty > 1)) return { total: regular, applied: false, short: 0 }; // "X free" (a gift coupon): no price change
  if (dprice > 0 && (weighted || minQty < 1)) return { total: dprice * qty, applied: dprice < price, short: 0 };       // per kilo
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
  return { total: regular, applied: false, short: 0 }; // a gift / spend-threshold promotion: no price change
}

// Worth showing: a deal that really lowers the price when you buy its quantity. Coupon deals (they need a
// coupon), gifts and spend-X deals don't change what the item costs, so they're left out
// minAmt: the purchase the deal asks for. More than its own units cost means "spend ₪99 and get it for…"
function promoUseful(desc, deal, price, minAmt = 0) {
  if (!deal || /קופון|שובר/.test(desc || '')) return false;
  const n = deal[4] || deal[1] < 1 ? 1 : Math.max(1, Math.round(deal[1] || 1));
  if (minAmt > price * n + 0.01) return false;
  return promoCost(deal, price, n).applied;
}

module.exports = { parsePromos, promoCost, promoUseful, sizeTokens, sameCity, notAShop, matchItem, CHAINS, CERBERUS, carrefourFiles, cerberusCsrf, CITY_NAMES, cityName, storeLabel, storeLabels, rankProducts, HATZI_HINAM, listingLinks, parseFilename, sameStore, toText, parseStores, parsePrices, findStore, searchProducts, norm, packSize, unitPriceOf };
