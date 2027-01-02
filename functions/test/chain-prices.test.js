'use strict';
const test = require('node:test');
const assert = require('node:assert');
const zlib = require('zlib');
const cp = require('../chain-prices-helpers');

test('listingLinks: download links, each file once, &amp; decoded', () => {
  const html = `<a href="https://x.blob.core.windows.net/prices/PriceFull7290700100008-001-012-202611270300.gz?sv=1&amp;sig=2">a</a>
    <a href="https://x.blob.core.windows.net/prices/PriceFull7290700100008-001-012-202611270300.gz?sv=1&amp;sig=2">dup</a>
    <a href="/Prices?p=2">next</a><a href="https://x/Stores7290700100008-000-202611270100.xml">s</a>`;
  const l = cp.listingLinks(html);
  assert.deepStrictEqual(l.map(x => x.name), ['PriceFull7290700100008-001-012-202611270300.gz', 'Stores7290700100008-000-202611270100.xml']);
  assert.ok(l[0].url.endsWith('sv=1&sig=2'));
});

test('parseFilename: type, store and time in the layouts chains use', () => {
  assert.deepStrictEqual(cp.parseFilename('PriceFull7290700100008-001-012-202611270300.gz'),
    { type: 'PriceFull', storeId: '012', ts: Date.UTC(2026, 10, 27, 3, 0, 0) });
  assert.deepStrictEqual(cp.parseFilename('PriceFull7290027600007-001-001-20260824-030000.gz'),
    { type: 'PriceFull', storeId: '001', ts: Date.UTC(2026, 7, 24, 3, 0, 0) });
  const p = cp.parseFilename('Price7290700100008-012-202611271000.gz');
  assert.strictEqual(p.type, 'Price'); assert.strictEqual(p.storeId, '012');
  assert.strictEqual(cp.parseFilename('PromoFull7290700100008-001-012-202611270300.gz').type, 'PromoFull');
  assert.strictEqual(cp.parseFilename('Stores7290700100008-000-202611270100.xml').type, 'Stores');
  assert.ok(cp.sameStore('12', '012') && !cp.sameStore('12', '013'));
});

test('toText: gzip, utf-16 and BOM', () => {
  assert.strictEqual(cp.toText(zlib.gzipSync(Buffer.from('<a>שלום</a>'))), '<a>שלום</a>');
  assert.strictEqual(cp.toText(Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from('<a>חלב</a>', 'utf16le')])), '<a>חלב</a>');
  assert.strictEqual(cp.toText(Buffer.from('﻿<a/>', 'utf8')), '<a/>');
});

test('toText: windows-1255 Hebrew', () => {
  const hebrew = Buffer.from([0xe0, 0xed, 0x20, 0xe4, 0xee, 0xe5, 0xf9, 0xe1, 0xe5, 0xfa]); // "אם המושבות"
  const declared = Buffer.concat([Buffer.from('<?xml version="1.0" encoding="windows-1255"?><a>'), hebrew, Buffer.from('</a>')]);
  assert.ok(cp.toText(declared).includes('אם המושבות'));
  const undeclared = Buffer.concat([Buffer.from('<a>'), hebrew, Buffer.from('</a>')]);
  assert.strictEqual(cp.toText(undeclared), '<a>אם המושבות</a>');
});

test('parseStores / findStore', () => {
  const xml = `<Root><ChainId>7290700100008</ChainId><SubChains><SubChain><Stores>
    <Store><StoreId>12</StoreId><StoreName>אם המושבות</StoreName><Address>רח' ספיר 3</Address><City>פתח תקווה</City></Store>
    <Store><StoreId>7</StoreId><StoreName>חולון</StoreName><Address>המלאכה 1</Address><City>חולון</City></Store>
    <Store><STOREID>9</STOREID><STORENAME>פ"ת - סגולה</STORENAME><CITY>פתח תקווה</CITY></Store>
  </Stores></SubChain></SubChains></Root>`;
  const s = cp.parseStores(xml);
  assert.deepStrictEqual(s.map(x => x.storeId), ['12', '7', '9']);
  assert.deepStrictEqual(cp.findStore(s, 'אם המושבות, פתח תקווה').map(x => x.storeId), ['12']);
  assert.deepStrictEqual(cp.findStore(s, 'פתח תקווה').map(x => x.storeId), ['12', '9']);
});

test('parsePrices / searchProducts', () => {
  const xml = `<root><Items>
    <Item><ItemCode>7290004131074</ItemCode><ItemName>חלב תנובה 3% 1 ליטר</ItemName><ManufacturerName>תנובה</ManufacturerName>
      <ItemPrice>7.10</ItemPrice><UnitOfMeasurePrice>7.10</UnitOfMeasurePrice><UnitOfMeasure>ליטר</UnitOfMeasure><Quantity>1</Quantity><bIsWeighted>0</bIsWeighted></Item>
    <Item><ItemCode>2000123</ItemCode><ItemName>עגבניות &amp; שרי</ItemName><ItemPrice>12.90</ItemPrice><bIsWeighted>1</bIsWeighted></Item>
    <Item><ItemCode>5</ItemCode><ItemName>בלי מחיר</ItemName></Item>
  </Items></root>`;
  const items = cp.parsePrices(xml);
  assert.strictEqual(items.length, 2);
  assert.deepStrictEqual([items[0].price, items[0].maker, items[0].weighted, items[1].name, items[1].weighted], [7.1, 'תנובה', false, 'עגבניות & שרי', true]);
  assert.deepStrictEqual(cp.searchProducts(items, 'חלב 3%').map(i => i.code), ['7290004131074']);
  assert.deepStrictEqual(cp.searchProducts(items, 'תנובה').map(i => i.code), ['7290004131074']);
  assert.deepStrictEqual(cp.searchProducts(items, ''), []);
});

test('rankProducts: the plain product before variants, free items left out', () => {
  const it = (code, name, price = 5) => ({ code, name, price });
  const items = [it('1', 'ריבת חלב'), it('2', 'חלב מרוכז'), it('3', 'חלב 3% 1 ליטר'), it('4', 'חלב סויה וניל'), it('5', 'חלב חינם', 0), it('6', 'שומשום'), it('7', 'שום קלוף')];
  assert.deepStrictEqual(cp.rankProducts(items, 'חלב').map(i => i.code), ['3', '2', '4', '1']);
  assert.deepStrictEqual(cp.rankProducts(items, 'חלב סויה').map(i => i.code), ['4']);
  assert.deepStrictEqual(cp.rankProducts(items, 'שום').map(i => i.code), ['7', '6']);
  assert.deepStrictEqual(cp.rankProducts(items, ' '), []);
});

test('storeLabel: city from its code, the address without the city and country', () => {
  assert.strictEqual(cp.storeLabel({ storeId: '209', city: '7900', address: 'ראשון לציון 1 , פ"ת , ישראל' }), 'פתח תקווה · ראשון לציון 1');
  assert.strictEqual(cp.storeLabel({ storeId: '206', city: '9700', address: 'הרקון 2 הוד השרון' }), 'הוד השרון · הרקון 2 הוד השרון');
  assert.strictEqual(cp.storeLabel({ storeId: '9', city: '1', address: '' }), 'סניף 9');
});

test('Shufersal: listing URL by branch, file names, the uppercase Stores file', () => {
  const S = cp.CHAINS.shufersal;
  assert.strictEqual(S.listUrl('prices', 1, '413'), 'https://prices.shufersal.co.il/FileObject/UpdateCategory?catID=2&storeId=413&page=1');
  assert.strictEqual(S.listUrl('stores', 2), 'https://prices.shufersal.co.il/FileObject/UpdateCategory?catID=5&storeId=0&page=2');
  assert.strictEqual(cp.CHAINS['hatzi-hinam'].listUrl('prices', 3), 'https://shop.hazi-hinam.co.il/Prices?t=1&p=3');
  const f = cp.parseFilename('PriceFull7290027600007-413-202611270300.gz');
  assert.deepStrictEqual([f.type, f.storeId, f.ts], ['PriceFull', '413', Date.UTC(2026, 10, 27, 3, 0, 0)]);
  const links = cp.listingLinks('<a href="https://pricesprodpublic.blob.core.windows.net/pricefull/PriceFull7290027600007-413-202611270300.gz?sv=2014&amp;sig=x">x</a>');
  assert.strictEqual(links[0].url, 'https://pricesprodpublic.blob.core.windows.net/pricefull/PriceFull7290027600007-413-202611270300.gz?sv=2014&sig=x');
  const xml = `<asx:abap><asx:values><STORES>
    <STORE><CHAINID>7290027600007</CHAINID><SUBCHAINID>2</SUBCHAINID><STOREID>413</STOREID><SUBCHAINNAME>שופרסל דיל</SUBCHAINNAME>
      <STORENAME>שופרסל דיל פתח תקווה</STORENAME><ADDRESS>ז'בוטינסקי 72</ADDRESS><CITY>פתח תקווה</CITY></STORE>
    <STORE><STOREID>5</STOREID><SUBCHAINNAME>שופרסל שלי</SUBCHAINNAME><STORENAME>שלי רמת אביב</STORENAME><ADDRESS>איינשטיין 40</ADDRESS><CITY>תל אביב</CITY></STORE>
  </STORES></asx:values></asx:abap>`;
  const stores = cp.parseStores(xml);
  assert.deepStrictEqual(stores.map(s => [s.storeId, s.subChainName, s.city]), [['413', 'שופרסל דיל', 'פתח תקווה'], ['5', 'שופרסל שלי', 'תל אביב']]);
  assert.deepStrictEqual(stores.map(cp.storeLabel), ['שופרסל דיל פתח תקווה', 'תל אביב · שלי רמת אביב']);
});

test('other portals: Carrefour page list, Cerberus token, <Branch> stores and <Product> items', () => {
  const page = `<script>const path = '20261127';\nconst files = [{"name":"Stores7290055700007-000-202611270100.xml"},{"name":"PriceFull7290055700007-001-100-202611270300.gz"}];\n</script>`;
  assert.deepStrictEqual(cp.carrefourFiles(page).map(f => f.url), [
    'https://prices.carrefour.co.il/20261127/Stores7290055700007-000-202611270100.xml',
    'https://prices.carrefour.co.il/20261127/PriceFull7290055700007-001-100-202611270300.gz']);
  assert.deepStrictEqual(cp.carrefourFiles('<html>nothing</html>'), []);
  assert.strictEqual(cp.cerberusCsrf('<meta name="csrftoken" content="abc123">'), 'abc123');
  assert.strictEqual(cp.cerberusCsrf('<html>'), null);
  const victory = '<Store><ChainId>1</ChainId><Branches><Branch><StoreID>45</StoreID><StoreName>ויקטורי פתח תקווה</StoreName><City>פתח תקווה</City></Branch><Branch><StoreID>46</StoreID><StoreName>ויקטורי חולון</StoreName></Branch></Branches></Store>';
  assert.deepStrictEqual(cp.parseStores(victory).map(s => s.storeId), ['45', '46']);
  const products = '<Prices><Products><Product><ItemCode>1</ItemCode><ItemName>חלב</ItemName><ItemPrice>7.4</ItemPrice></Product></Products></Prices>';
  assert.deepStrictEqual(cp.parsePrices(products).map(i => [i.code, i.price]), [['1', 7.4]]);
  assert.strictEqual(Object.keys(cp.CHAINS).length, 25);
  assert.ok(Object.values(cp.CHAINS).every(c => c.slug && c.name && c.chainId && c.portal));
});

test('branch comparison: same city (incl. abbreviations), not online shops, matching a list item', () => {
  assert.ok(cp.sameCity({ city: '7900', address: 'ראשון לציון 1 , פ"ת , ישראל' }, 'פתח תקווה'));
  assert.ok(cp.sameCity({ name: 'שופרסל דיל פתח תקווה' }, 'פתח תקווה'));
  assert.ok(cp.sameCity({ name: 'אקספרס פ"ת- היבנר' }, 'פתח תקווה'));
  assert.ok(!cp.sameCity({ city: '8300', name: 'ראשון' }, 'פתח תקווה'));
  assert.ok(cp.notAShop({ name: 'שופרסל ONLINE' }) && cp.notAShop({ name: 'BE אם המושבות' }) && !cp.notAShop({ name: 'שופרסל דיל' }));
  const it = (code, name, price, weighted = false) => ({ code, name, price, weighted });
  const items = [it('1', 'עגבניות ירוקות במשקל', 45, true), it('2', 'עגבניות חממה גדול', 9.9, true), it('3', 'איקרה ביצי דג', 17.9),
    it('4', 'ביצים *12 M', 13.4), it('5', 'במבה 80ג', 4.6), it('6', 'עגבניות מרוסקות', 6.9)];
  const by = new Map(items.map(i => [i.code, i]));
  assert.deepStrictEqual(cp.matchItem(by, items, { code: '5', name: 'במבה' }), { p: items[4], how: 'code' });
  assert.strictEqual(cp.matchItem(by, items, { product: 'עגבניה', name: 'עגבניות', weighted: true }).p.code, '2'); // plain + cheaper, sold by weight
  assert.strictEqual(cp.matchItem(by, items, { product: '12 ביצי משק טריות L', name: 'ביצים', weighted: false }).p.code, '4'); // not the roe
  assert.strictEqual(cp.matchItem(by, items, { product: 'פטרוזיליה', name: 'פטרוזיליה' }), null);
});

test('matching by name: singular/plural, same pack size, standard over premium', () => {
  const it = (code, name, price, weighted = false) => ({ code, name, price, weighted });
  const items = [it('a', 'עגבניות מגי ארוז', 18.9, true), it('b', 'עגבניה', 7.9, true), it('c', 'עגבניה אורגנית במשקל', 14.9, true),
    it('e', 'במבה 10*25 גרם', 17.9), it('f', 'במבה 80 גרם אסם', 6.9), it('h', 'ביצים אומגה3 12יחידות L', 23.9),
    it('i', '12 ביצי משק טריות L לסר', 14.54), it('k', 'קוטג בקטנה 5% 100 גרם', 3.2), it('l', 'קוטג 5% 250 גרם בעלז', 6.5)];
  const by = new Map(items.map(x => [x.code, x]));
  const m = q => cp.matchItem(by, items, q)?.p.code;
  assert.strictEqual(m({ product: 'עגבניות חממה גדול', name: 'עגבניות', weighted: true }), 'b');
  assert.strictEqual(m({ product: "במבה 80ג'", name: 'במבה', weighted: false }), 'f');
  assert.strictEqual(m({ product: 'ביצים *12 L', name: 'ביצים', weighted: false }), 'i');
  assert.strictEqual(m({ product: "קוטג' 5% תנובה מהדרין 250 גרם.", name: "קוטג'", weighted: false }), 'l');
  assert.ok(!cp.sameCity({ city: 'ירושלים', name: 'צומת פת' }, 'פתח תקווה') && cp.notAShop({ name: 'וולט - צומת פת' }));
});

test('matching by name: the right product even when its long name ranks low', () => {
  const it = (code, name, price) => ({ code, name, price, weighted: false });
  // many short "ביצ…" names ahead of the regular eggs, whose name is long
  const filler = Array.from({ length: 20 }, (_, i) => it('f' + i, `ביצת הפתעה ${i}`, 5.9));
  const items = [...filler, it('kinder', 'ביצת הפתעה קינדר', 5.9), it('free', 'ביצי חופש 12יח L', 21.9), it('reg', '12 ביצי משק טריות L לסר', 14.54)];
  const by = new Map(items.map(x => [x.code, x]));
  assert.strictEqual(cp.matchItem(by, items, { product: 'ביצים *12 L', name: 'ביצים', weighted: false }).p.code, 'reg');
});

test('promotions: both layouts from real files (Rami Levy / Shufersal grouped, Good Pharm flat), and what a deal costs', () => {
  const fs = require('fs'), path = require('path');
  const read = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8').replace(/^﻿/, '');
  // (fixtures from the MIT-licensed israeli-prices package's tests)
  const rl = cp.parsePromos(read('ramilevy_promofull.xml'));
  assert.deepStrictEqual(rl.map(p => [p.desc, p.club, p.items.length]), [['אננס ב7.90 מוג9-רמי לוי בשכונה', false, 1], ['פסטה 500 גרם אסם 4ב20', false, 10]]);
  assert.deepStrictEqual(rl[1].items[0], ['7290000060217', 4, 20, 27.54, 0]);
  assert.ok(rl[1].start < Date.parse('2026-08-01') && rl[1].end > Date.parse('2026-10-03'));
  const sh = cp.parsePromos(read('shufersal_promofull.xml'));
  assert.deepStrictEqual([sh[0].club, sh[0].minAmt, sh[0].items.length], [false, 99, 36]);
  const gp = cp.parsePromos(read('goodpharm_promofull.xml'));
  assert.deepStrictEqual(gp[0].items[0], ['7297529246436', 1, 69.9, 0, 0]); // flat: reward on the promotion
  // a club-only promotion
  assert.strictEqual(cp.parsePromos('<Promotion><PromotionID>1</PromotionID><ClubID>1 - מועדון</ClubID><PromotionItems><Item><ItemCode>5</ItemCode></Item></PromotionItems></Promotion>')[0].club, true);
  // costs: 4 for ₪20 at ₪6.90 each
  const pasta = rl[1].items[0];
  assert.deepStrictEqual([3, 4, 5, 8].map(q => { const c = cp.promoCost(pasta, 6.9, q); return [Math.round(c.total * 100) / 100, c.applied, c.short]; }),
    [[20.7, false, 1], [20, true, 0], [26.9, true, 0], [40, true, 0]]);
  assert.strictEqual(Math.round(cp.promoCost(rl[0].items[0], 14.9, 1.5).total * 100) / 100, 11.85); // per kilo
  assert.deepStrictEqual(cp.promoCost(['x', 1, 0, 50, 0], 10, 2), { total: 10, applied: true, short: 0 }); // 50% off
  assert.deepStrictEqual(cp.promoCost(sh[0].items[0], 10, 2), { total: 20, applied: false, short: 0 }); // a gift: no change
  // Deals seen live: a gift coupon (price 0, 100% off) is not a free item
  assert.deepStrictEqual(cp.promoCost(['x', 1, 0, 100, 0], 9.8, 1), { total: 9.8, applied: false, short: 0 });
  // Keshet Teamim (Bina portal): rates in hundredths of a percent; "3+1" is MinQty 4 at 100%
  assert.deepStrictEqual(cp.promoCost(['x', 1, 0, 2000, 0], 29.9, 1).total, 23.92);
  assert.deepStrictEqual(cp.promoCost(['x', 4, 0, 10000, 0], 6.5, 4), { total: 19.5, applied: true, short: 0 });
  assert.deepStrictEqual(cp.promoCost(['x', 4, 0, 10000, 0], 6.5, 3), { total: 19.5, applied: false, short: 1 });
  assert.strictEqual(cp.promoCost(['x', 2, 0, 50, 0], 10, 3).total, 25); // the second at half price
  assert.strictEqual(cp.promoUseful('3+1', ['x', 4, 0, 10000, 0], 6.5), true);
  // Only deals that lower the price are shown
  assert.strictEqual(cp.promoUseful("פסטה פרפקטו 2 יח' ב 12", ['x', 2, 12, 0, 0], 8), true);
  assert.strictEqual(cp.promoUseful('חטיפי אסם 40-80 גרם 6ב24', ['x', 6, 24, 16.67, 0], 4.8), true); // 6 × 4.80 = 28.80
  assert.strictEqual(cp.promoUseful('20ש - קופון ח"ע אסם', ['x', 1, 4.9, 0, 0], 4.9), false); // needs a coupon
  assert.strictEqual(cp.promoUseful('קנה ב-100 קבל מתנה', ['x', 1, 4.9, 0, 0], 4.9), false); // spend X: same price
  assert.strictEqual(cp.promoUseful('מבצע', ['x', 2, 20, 0, 0], 9), false); // 2 for 20 at 9 each is no deal
  assert.strictEqual(cp.promoUseful('עגבניות 5.90 לק"ג', ['x', 1, 5.9, 0, 1], 8.9), true); // per kilo
});

test('storeLabels: two branches with one name get their street, or their number', () => {
  const cp = require('../chain-prices-helpers');
  const labels = cp.storeLabels([
    { storeId: '131', name: 'אקספרס הוד השרון', city: '9700', address: 'הבנים 12, הוד השרון' },
    { storeId: '299', name: 'אקספרס הוד השרון', city: '9700', address: 'סוקולוב 40' },
    { storeId: '7', name: 'אקספרס זכרון', city: 'זכרון יעקב', address: '' },
    { storeId: '8', name: 'אקספרס זכרון', city: 'זכרון יעקב', address: '' },
    { storeId: '51', name: 'אקספרס הרצליה', city: '6400', address: 'סוקולוב 1' },
  ]);
  assert.deepStrictEqual(labels, ['אקספרס הוד השרון · הבנים 12', 'אקספרס הוד השרון · סוקולוב 40',
    'זכרון יעקב · אקספרס זכרון · סניף 7', 'זכרון יעקב · אקספרס זכרון · סניף 8', 'אקספרס הרצליה']);
});

test('unitPriceOf: per 100 g / 100 ml from the package size, not the chain\'s own figure', () => {
  const up = (name, price, qty, unitQty, weighted = false) => cp.unitPriceOf({ name, price, qty, unitQty, weighted });
  assert.deepStrictEqual(up('חומוס גלילי 400גר', 13.9, 400, 'לא ידוע'), { unitPrice: 3.48, unit: '100 גרם' });
  assert.deepStrictEqual(up('חומוס זעתר 400גר`', 12.9, 1, 'קילוגרם'), { unitPrice: 3.23, unit: '100 גרם' }); // the name wins over a wrong Quantity
  assert.deepStrictEqual(up('חומוס 2*200גרם', 12.9, 0, ''), { unitPrice: 3.23, unit: '100 גרם' });
  assert.deepStrictEqual(up('קוקה קולה 1.5 ל', 9, 1.5, 'ליטר'), { unitPrice: 0.6, unit: '100 מ"ל' });
  assert.deepStrictEqual(up('מים 6*1.5 ליטר', 15, 0, ''), { unitPrice: 0.17, unit: '100 מ"ל' });
  assert.deepStrictEqual(up('במבה 80ג\'', 5, 80, 'גרם'), { unitPrice: 6.25, unit: '100 גרם' });
  assert.deepStrictEqual(up('גבינה', 20, 250, 'גרם'), { unitPrice: 8, unit: '100 גרם' }); // no size in the name: the file's
  assert.strictEqual(up('לחמניות 12 יח', 10, 12, 'יחידה'), null);
  assert.strictEqual(up('עגבניות', 7.9, 1, 'קילוגרם', true), null); // weighed: per kg already
  const [item] = cp.parsePrices(`<Items><Item><ItemCode>7290110579319</ItemCode><ItemName>חומוס גלילי 400גר</ItemName><ItemPrice>13.90</ItemPrice>
    <UnitOfMeasurePrice>0.03</UnitOfMeasurePrice><UnitOfMeasure>100 גרם</UnitOfMeasure><Quantity>400</Quantity><UnitQty>לא ידוע</UnitQty><bIsWeighted>0</bIsWeighted></Item></Items>`);
  assert.strictEqual(item.unitPrice, 3.48);
});

test('matching for the comparison: same package and price range, never just the cheapest', () => {
  const it = (code, name, price, weighted = false) => ({ code, name, price, weighted });
  const items = [it('1', 'שמן זית 250 מ"ל', 14.9), it('2', 'שמן זית כתית 750 מ"ל', 39.9), it('3', 'שמן זית זול 750 מ"ל', 24.9),
    it('4', 'נייר טואלט 12 גלילים', 15), it('5', 'נייר טואלט 32 גלילים', 38), it('6', 'קפה נמס 50 גרם', 9.9)];
  const by = new Map(items.map(x => [x.code, x]));
  const m = q => { const r = cp.matchItem(by, items, { weighted: false, ...q }); return r && [r.p.code, r.how]; };
  const oil = { product: 'שמן זית 750 מ"ל', name: 'שמן זית', price: 37, home: '99' };
  assert.deepStrictEqual(m(oil), ['2', 'name']);
  assert.deepStrictEqual(m({ ...oil, code: '1' }), ['2', 'name']); // the app's default there is a smaller bottle
  assert.deepStrictEqual(m({ ...oil, code: '1', chosen: true }), ['1', 'code']); // the family's own choice
  assert.deepStrictEqual(m({ ...oil, code: '3', home: '3' }), ['3', 'code']); // the same barcode, whatever its price
  assert.deepStrictEqual(m({ product: 'נייר טואלט 32 גלילים', name: 'נייר טואלט', price: 40, home: '99' }), ['5', 'name']);
  assert.strictEqual(m({ product: 'קפה נמס 200 גרם', name: 'קפה נמס', price: 30, home: '99' }), null); // nothing comparable
});

test('promotions: a deal that asks for a bigger purchase, or a coupon, is not the price', () => {
  assert.strictEqual(cp.promoUseful('סוכר ב-1 בקנייה מעל 99', ['x', 1, 1, 0, 0], 5, 99), false);
  assert.strictEqual(cp.promoUseful('4 ב-20', ['x', 4, 20, 0, 0], 6.9, 20), true); // the deal's own price
  const xml = c => `<Promotion><PromotionID>1</PromotionID><AdditionalIsCoupon>${c}</AdditionalIsCoupon><PromotionItems><Item><ItemCode>5</ItemCode></Item></PromotionItems></Promotion>`;
  assert.deepStrictEqual([cp.parsePromos(xml(1)).length, cp.parsePromos(xml(0)).length], [0, 1]);
});

test('matching by name: words that only start alike are other products (seen live)', () => {
  const pairs = [['כרובית', 'כרובית', 'כרוב לבן'], ['חומץ בלסמי', 'חומץ בלסמי 500 מל', 'חומוס 500 גרם'],
    ['קורנפלקס', 'קורנפלקס פיטנס 500 גרם', 'קורנפלור 500גרם'], ['פילה סלמון', 'פילה סלמון טרי', 'פילה עוף טרי'], ['סוכר', 'סוכר 1 ק"ג', 'סוכריות קולה 1']];
  for (const [name, product, other] of pairs) {
    const o = { code: 'o', name: other, price: 10, weighted: false }, right = { code: 'r', name: product + ' אחר', price: 12, weighted: false };
    const q = { name, product, price: 11, weighted: false, home: '9' };
    assert.strictEqual(cp.matchItem(new Map(), [o], q), null, other);
    assert.strictEqual(cp.matchItem(new Map(), [o, right], q)?.p.code, 'r', product);
  }
});
