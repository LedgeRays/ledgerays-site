/* LedgeRays Systems - Private Quote Builder V1.1.4
   One-page builder with live preview. Data stays on this device (localStorage).
   The folder is protected with Cloudflare Access. */
'use strict';
const VER = 'V1.1.4';
const K_SET = 'lrq_settings_v2', K_QUOTES = 'lrq_quotes_v2', K_DRAFT = 'lrq_draft_v2', K_UI = 'lrq_ui_v3';

/* ================= defaults (suggested values, editable in Settings) ================= */
const DEFAULTS = {
  packages: [
    { id: 'starter', name: 'Starter', tag: 'For small businesses', price: 35000, sections: 3, users: 1, branches: 1, dmin: 1, dmax: 3, support: 3,
      feats: 'Main dashboard, up to 3 sections, basic reports, works on any device, 1 user account' },
    { id: 'business', name: 'Business', tag: 'For growing businesses', price: 85000, sections: 6, users: 5, branches: 1, dmin: 1, dmax: 7, support: 6,
      feats: 'Everything in Starter, up to 6 sections, charts and reports, 5 user accounts' },
    { id: 'pro', name: 'Pro', tag: 'For multi-branch operations', price: 160000, sections: 0, users: 15, branches: 2, dmin: 1, dmax: 14, support: 12,
      feats: 'Everything in Business, unlimited sections, 15 user accounts, 2 branches, advanced reports, priority support' }
  ],
  cxPrice: 8000,
  items: {
    user: { name: 'Extra user account', price: 1500, days: 0 },
    branch: { name: 'Extra branch', price: 20000, days: 2 },
    report: { name: 'Custom report', price: 5000, days: 0 },
    training: { name: 'Training session', price: 3000, days: 0 },
    device: { name: 'Machine or device integration', price: 25000, days: 3 },
    migSmall: { name: 'Excel data migration (small)', price: 5000, days: 1 },
    migLarge: { name: 'Excel data migration (large)', price: 15000, days: 2 },
    website: { name: 'Business website', price: 25000, days: 2 },
    biometric: { name: 'Biometric setup', price: 30000, days: 3 },
    scanner: { name: 'Barcode scanner', price: 8000, days: 1 },
    printer: { name: 'Receipt printer', price: 8000, days: 1 },
    notify: { name: 'SMS or email alerts', price: 8000, days: 1 },
    drive: { name: 'Google Sheets export', price: 5000, days: 0 },
    manual: { name: 'User manual (PDF)', price: 5000, days: 0 },
    fbsetup: { name: 'Facebook page setup', price: 3000, days: 0 },
    bizcard: { name: 'Digital business card', price: 3000, days: 0 },
    qr: { name: 'Business QR code', price: 1000, days: 0 }
  },
  support: { r1: 1000, r6: 917, r12: 833, r24: 750,
    covers: 'Bug fixes, keeping the system online, daily backups and security updates' },
  rules: { floorPct: 80, fullDiscPct: 5, validDays: 15, testDays: 30, maxMonths: 12, defRate: 2, minUpWarn: 20,
    rushPct: 20, rushSpeed: 60, costPct: 30, usdRate: 58, domainYear: 700 },
  promos: [
    { id: 'p_new', name: 'New Client Promo', on: true, yearly: false, start: '', end: '', type: 'percent', value: 5, applies: 'onetime', pkgs: [], freebies: ['training'], note: 'For first-time clients.' },
    { id: 'p_ny', name: 'New Year Promo', on: true, yearly: true, start: '2027-01-01', end: '2027-01-15', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: [], note: '' },
    { id: 'p_back', name: 'Back to Business Promo', on: true, yearly: true, start: '2027-01-16', end: '2027-01-31', type: 'percent', value: 8, applies: 'onetime', pkgs: [], freebies: ['migSmall'], note: '' },
    { id: 'p_val', name: "Valentine's Promo", on: true, yearly: true, start: '2027-02-01', end: '2027-02-14', type: 'percent', value: 10, applies: 'package', pkgs: [], freebies: [], note: '' },
    { id: 'p_sum', name: 'Summer Promo', on: true, yearly: true, start: '2027-03-15', end: '2027-05-31', type: 'percent', value: 8, applies: 'onetime', pkgs: [], freebies: [], note: '' },
    { id: 'p_mid', name: 'Mid-Year Sale', on: true, yearly: true, start: '2027-06-15', end: '2027-07-15', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: [], note: '' },
    { id: 'p_ann', name: 'Anniversary Promo', on: true, yearly: true, start: '2027-11-01', end: '2027-11-30', type: 'percent', value: 12, applies: 'onetime', pkgs: [], freebies: ['bizcard'], note: '' },
    { id: 'p_xmas', name: 'Christmas Promo', on: true, yearly: true, start: '2026-12-01', end: '2026-12-31', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: ['website'], note: '' },
    { id: 'p_ref', name: 'Referral Promo', on: true, yearly: false, start: '', end: '', type: 'fixed', value: 5000, applies: 'onetime', pkgs: [], freebies: [], note: 'For clients referred by an existing client.' },
    { id: 'p_early', name: 'Early Bird Promo', on: true, yearly: false, start: '', end: '', type: 'percent', value: 5, applies: 'onetime', pkgs: [], freebies: [], note: 'Valid if the quotation is signed within 7 days.' },
    { id: 'p_ret', name: 'Returning Client Promo', on: true, yearly: false, start: '', end: '', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: [], note: 'For clients adding a new system.' },
    { id: 'p_bun', name: 'Bundle Promo', on: true, yearly: false, start: '', end: '', type: 'percent', value: 20, applies: 'addons', pkgs: [], freebies: [], note: 'System and add-ons ordered together.' },
    { id: 'p_flash', name: 'Flash Promo', on: false, yearly: false, start: '', end: '', type: 'percent', value: 15, applies: 'onetime', pkgs: [], freebies: [], note: 'Limited time only.' }
  ]
};
const SUPPORT_FREE = { starter: 3, business: 6, pro: 12 };
const FREEBIES = [
  ['website', 'Website'], ['bizcard', 'Business card'], ['training', 'Training'], ['manual', 'User manual'], ['migSmall', 'Data migration'],
  ['support3', '+3 mo support'], ['user', '1 extra user'], ['report', '1 report'], ['fbsetup', 'FB page setup'], ['qr', 'QR code']
].map(([id, short]) => ({ id, short }));
const ADDONS = ['website', 'biometric', 'scanner', 'printer', 'notify', 'drive', 'manual', 'fbsetup', 'bizcard'];
const COUNTERS = [['users', 'user', 'Users'], ['branches', 'branch', 'Branches'], ['report', 'report', 'Reports'], ['training', 'training', 'Training'], ['device', 'device', 'Devices']];
const SUPPORT_OPTS = [3, 6, 12, 24, 36];
const HOSTS = { pages: 'Free .pages.dev address', domcf: 'Own domain, hosted on Cloudflare', domown: "Own domain, on the client's web hosting" };
const LIB = [
  ['sales', 'Sales and orders'], ['inventory', 'Inventory'], ['purchasing', 'Purchasing'], ['customers', 'Customers'],
  ['suppliers', 'Suppliers'], ['expenses', 'Expenses'], ['billing', 'Billing'], ['payroll', 'Payroll', 1],
  ['dtr', 'Attendance (DTR)'], ['hr', 'HR records'], ['reports', 'Reports'], ['projects', 'Projects and tasks'],
  ['loans', 'Loans', 1], ['booking', 'Appointments'], ['queue', 'Queue'], ['assets', 'Assets'],
  ['delivery', 'Delivery tracking'], ['members', 'Memberships'], ['patients', 'Patient records'], ['rx', 'Prescriptions'],
  ['lab', 'Lab results', 1], ['students', 'Student records'], ['grades', 'Grades'], ['fees', 'Fees and balances'],
  ['menu', 'Menu and recipes'], ['tables', 'Table orders'], ['units', 'Units and leases'], ['materials', 'Materials tracking'],
  ['quotes', 'Quotations'], ['commissions', 'Commissions']
].map(([id, name, cx]) => ({ id, name, cx: cx ? 'complex' : 'standard' }));
const COMMON = ['sales', 'inventory', 'purchasing', 'customers', 'suppliers', 'expenses', 'billing', 'payroll', 'dtr', 'hr', 'reports', 'projects'];
const PRESETS = {
  retail: ['Retail store', ['sales', 'inventory', 'purchasing', 'customers', 'suppliers', 'expenses', 'reports'], ['members', 'quotes']],
  restaurant: ['Restaurant or cafe', ['menu', 'tables', 'inventory', 'purchasing', 'expenses', 'dtr', 'reports'], ['menu', 'tables']],
  clinic: ['Clinic or health', ['patients', 'booking', 'rx', 'lab', 'billing', 'inventory', 'queue', 'reports'], ['patients', 'booking', 'rx', 'lab', 'queue']],
  lending: ['Lending', ['customers', 'loans', 'billing', 'expenses', 'reports'], ['loans', 'commissions']],
  school: ['School or training', ['students', 'grades', 'fees', 'dtr', 'reports'], ['students', 'grades', 'fees']],
  services: ['Services', ['customers', 'booking', 'billing', 'expenses', 'reports'], ['booking', 'quotes', 'members']],
  logistics: ['Logistics', ['delivery', 'customers', 'assets', 'expenses', 'dtr', 'reports'], ['delivery', 'assets']],
  construction: ['Construction', ['projects', 'materials', 'inventory', 'purchasing', 'expenses', 'payroll', 'dtr', 'reports'], ['materials', 'assets', 'quotes']],
  rental: ['Rental or property', ['units', 'customers', 'billing', 'expenses', 'reports'], ['units', 'assets']],
  other: ['Other business', [], ['commissions', 'members', 'quotes']]
};
const APPLIES = { onetime: 'the total', package: 'the package price', addons: 'add-ons' };

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; };
const pad2 = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const todayISO = () => iso(new Date());
const parseD = s => { const [y, m, d] = String(s || todayISO()).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtD = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const fmtK = n => UI.cur === 'USD' ? fmt(n) : '\u20B1' + (n >= 1000 ? (Math.round(n / 100) / 10).toString().replace(/\.0$/, '') + 'k' : Math.round(n));
const shortM = m => m % 12 === 0 ? (m / 12) + (m === 12 ? ' yr' : ' yrs') : m + ' mo';
const fmtM = d => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addMonths = (d, n) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + n); const last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(day, last)); return x; };
const addWorkDays = (d, n) => { const x = new Date(d); let c = 0; while (c < n) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) c++; } return x; };
const plural = (n, w, p) => n + ' ' + (n === 1 ? w : (p || w + 's'));
const monthsText = n => n % 12 === 0 ? plural(n / 12, 'year') : plural(n, 'month');
const ICO = { dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>' };
function load(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Could not save on this device'); } }
function merge(def, val) {
  if (Array.isArray(def)) return Array.isArray(val) ? val : clone(def);
  if (def && typeof def === 'object') { const o = {}; for (const k in def) o[k] = merge(def[k], val ? val[k] : undefined); if (val && typeof val === 'object') for (const k in val) if (!(k in o)) o[k] = val[k]; return o; }
  return val === undefined || val === null ? def : val;
}
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'); let a = o; ks.slice(0, -1).forEach(k => { if (a[k] == null) a[k] = {}; a = a[k]; }); a[ks[ks.length - 1]] = v; };

/* settings, with upgrade from V1.1.2 */
function normS(s) {
  const o = merge(DEFAULTS, s);
  o.packages.forEach(p => { if (p.support == null) p.support = SUPPORT_FREE[p.id] || 3; });
  Object.keys(DEFAULTS.items).forEach(k => { o.items[k] = Object.assign({}, DEFAULTS.items[k], o.items[k] || {}, { name: DEFAULTS.items[k].name }); });
  o.promos.forEach(p => {
    if (p.applies === 'monthly' || !APPLIES[p.applies]) p.applies = 'onetime';
    p.pkgs = p.pkgs || []; p.freebies = (p.freebies || []).map(f => f === 'months' ? 'support3' : f).filter(f => FREEBIES.some(x => x.id === f));
  });
  delete o.monthly;
  return o;
}
let S = normS(load(K_SET, null));
let QUOTES = load(K_QUOTES, []);
let UI = Object.assign({ page: 'quote', owner: false, dark: true, cur: 'PHP', stab: 'packages' }, load(K_UI, {}));
UI.menu = false;
const saveS = () => store(K_SET, S), saveQs = () => store(K_QUOTES, QUOTES), saveUI = () => store(K_UI, { page: UI.page, owner: UI.owner, dark: UI.dark, cur: UI.cur, stab: UI.stab });

function fmt(n, cur) {
  cur = cur || UI.cur;
  if (cur === 'USD') return (n < 0 ? '-' : '') + '$' + Math.abs(n / (S.rules.usdRate || 1)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (n < 0 ? '-' : '') + '₱' + Math.abs(Math.round(n)).toLocaleString('en-US');
}
let toastT;
function toast(m) { const t = $('#tst'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); }
function quoteNo() {
  const d = new Date(), p = 'LR-' + String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate());
  let n = 1; const used = QUOTES.map(q => q.no).concat(Q ? [Q.no] : []);
  while (used.indexOf(p + '-' + pad2(n)) >= 0) n++;
  return p + '-' + pad2(n);
}

/* ================= quote model ================= */
function pkgOf(q) { return S.packages.find(p => p.id === q.pkg) || S.packages[0]; }
const limitOf = pk => num(pk.sections) > 0 ? num(pk.sections) : Infinity;
const libOf = id => LIB.find(s => s.id === id);
const nextPkg = pk => S.packages[S.packages.indexOf(pk) + 1] || null;
var Q = null;
function newQuote() {
  const q = {
    id: 'q' + Date.now(), no: '', date: todayISO(), client: { name: '', biz: '', contact: '', addr: '' }, type: 'retail', pkg: 'starter',
    secs: [], add: { users: 0, branches: 0, report: 0, training: 0, device: 0, mig: 'none', rush: false },
    custom: [], promos: [], free: {}, host: 'pages', disc: { type: 'pct', value: 0 },
    pay: { method: 'full', fullDisc: true, up: 30, term: 6, interest: false, rate: S.rules.defRate },
    support: 0, start: todayISO(), notes: ''
  };
  ADDONS.forEach(k => q.add[k] = false);
  q.no = quoteNo();
  applyPreset(q, 'retail');
  return q;
}
function applyPreset(q, type) {
  q.type = PRESETS[type] ? type : 'other';
  const lim = limitOf(pkgOf(q));
  q.secs = PRESETS[q.type][1].slice(0, lim === Infinity ? 99 : lim).map(id => ({ id, name: libOf(id).name, cx: libOf(id).cx }));
}
function normQ(q) {
  const base = newQuote(); base.no = q.no || base.no;
  if (q.promo && !q.promos) q.promos = [q.promo];
  if (q.free && q.free.months) { q.free.support3 = true; delete q.free.months; }
  if (q.host === 'domain') q.host = 'domcf';
  const o = merge(base, q);
  delete o.promo; delete o.monthly; delete o.freeMonths;
  if (!Array.isArray(o.secs)) o.secs = [];
  o.secs.forEach(s => { const l = libOf(s.id); if (l) s.name = l.name; });
  if (!PRESETS[o.type]) o.type = 'other';
  if (!HOSTS[o.host]) o.host = 'pages';
  return o;
}
Q = load(K_DRAFT, null); Q = Q ? normQ(Q) : newQuote();
const saveDraft = () => store(K_DRAFT, Q);

/* ---------- promos ---------- */
function promoActive(p, dISO) {
  if (!p.on) return false;
  const d = dISO || todayISO();
  if (!p.start && !p.end) return true;
  if (p.yearly && p.start && p.end) { const md = d.slice(5), s = p.start.slice(5), e = p.end.slice(5); return s <= e ? (md >= s && md <= e) : (md >= s || md <= e); }
  return (!p.start || p.start <= d) && (!p.end || p.end >= d);
}
function promoEnd(p, dISO) {
  if (!p.end) return null;
  if (!p.yearly) return parseD(p.end);
  const d = parseD(dISO || todayISO()), e = parseD(p.end), s = parseD(p.start || p.end);
  let y = d.getFullYear();
  const key = x => x.getMonth() * 100 + x.getDate();
  if (key(s) > key(e) && key(d) >= key(s)) y++;
  return new Date(y, e.getMonth(), e.getDate());
}
const promoFits = (p, q) => !p.pkgs || !p.pkgs.length || p.pkgs.indexOf(q.pkg) >= 0;
const promoText = p => (p.type === 'percent' ? num(p.value) + '% off ' : fmt(num(p.value)) + ' off ') + APPLIES[p.applies];
const promoShort = p => p.name.replace(/ Promo$/, '');
function curPromos(q) { return (q.promos || []).map(id => S.promos.find(x => x.id === id)).filter(p => p && promoActive(p, q.date) && promoFits(p, q)); }
function togglePromo(id, on) {
  const p = S.promos.find(x => x.id === id); if (!p) return;
  const i = Q.promos.indexOf(id);
  if (on && i < 0) { Q.promos.push(id); (p.freebies || []).forEach(f => Q.free[f] = true); }
  if (!on && i >= 0) {
    Q.promos.splice(i, 1);
    const keep = {}; curPromos(Q).forEach(o => (o.freebies || []).forEach(f => keep[f] = 1));
    (p.freebies || []).forEach(f => { if (!keep[f]) delete Q.free[f]; });
  }
}

/* ---------- support and warranty ---------- */
function supportPrice(extra) {
  const r = S.support; if (extra <= 0) return 0;
  const rate = extra >= 24 ? num(r.r24) : extra >= 12 ? num(r.r12) : extra >= 6 ? num(r.r6) : num(r.r1);
  return Math.round(extra * rate / 500) * 500;
}

/* ================= calculation ================= */
function calc(q) {
  const R = S.rules, pk = pkgOf(q), it = S.items, a = q.add, lines = [];
  let xDays = 0;
  const line = (g, label, qty, unit, days, note) => { const amount = Math.round(qty * unit); lines.push({ g, label, qty, unit, amount, note }); xDays += (days || 0) * qty; return amount; };

  const lim = limitOf(pk), secs = q.secs.slice(0, lim === Infinity ? q.secs.length : lim);
  line('pkg', pk.name + ' package', 1, pk.price, 0, pk.feats);
  const cxs = secs.filter(s => s.cx === 'complex');
  if (cxs.length) line('cx', 'Complex sections: ' + cxs.map(s => s.name).join(', '), cxs.length, num(S.cxPrice), 0);
  COUNTERS.forEach(([k, ik]) => { const n = num(a[k]); if (n > 0) line('add', it[ik].name + (n > 1 ? 's' : ''), n, it[ik].price, it[ik].days); });
  if (a.mig === 'small' && !q.free.migSmall) line('add', it.migSmall.name, 1, it.migSmall.price, it.migSmall.days);
  if (a.mig === 'large') line('add', it.migLarge.name, 1, it.migLarge.price, it.migLarge.days);
  ADDONS.forEach(k => { if (a[k] && !q.free[k]) line('add', it[k].name, 1, it[k].price, it[k].days); });
  (q.custom || []).forEach(c => { if (c.name || num(c.price)) line('add', c.name || 'Custom item', 1, num(c.price), num(c.days)); });

  // freebies: value shown, not charged; build days still count
  const freebies = [];
  FREEBIES.forEach(f => {
    if (!q.free[f.id]) return;
    if (f.id === 'support3') { freebies.push({ id: f.id, label: 'Extra 3 months of support', value: supportPrice(3) }); return; }
    const itm = it[f.id]; if (!itm) return;
    const label = f.id === 'website' ? itm.name + ' (' + HOSTS[q.host].charAt(0).toLowerCase() + HOSTS[q.host].slice(1) + ')' : f.id === 'user' ? '1 extra user account' : f.id === 'report' ? '1 custom report' : f.id === 'training' ? 'Extra training session' : itm.name;
    freebies.push({ id: f.id, label, value: itm.price });
    xDays += itm.days || 0;
  });

  let rush = 0;
  const work = lines.reduce((s, l) => s + l.amount, 0);
  if (a.rush) { rush = Math.round(work * num(R.rushPct) / 100); lines.push({ g: 'add', label: 'Rush delivery (+' + num(R.rushPct) + '%)', qty: 1, unit: rush, amount: rush }); }

  // support and warranty
  const supFree = num(pk.support) || SUPPORT_FREE[pk.id] || 3;
  const supChosen = Math.max(supFree, num(q.support) || supFree);
  const supExtra = supChosen - supFree;
  const supPrice = supportPrice(supExtra);
  if (supPrice) lines.push({ g: 'sup', label: 'Extended support and warranty (+' + monthsText(supExtra) + ')', qty: 1, unit: supPrice, amount: supPrice });
  const supBonus = q.free.support3 ? 3 : 0;
  const supTotal = supChosen + supBonus;

  const list = lines.reduce((s, l) => s + l.amount, 0);
  const addonsTotal = list - pk.price;

  // promos: added together, each on its own base
  const promos = curPromos(q).map(p => {
    const base = p.applies === 'package' ? pk.price : p.applies === 'addons' ? addonsTotal : list;
    let v = p.type === 'percent' ? base * num(p.value) / 100 : Math.min(num(p.value), base);
    return { p, amount: Math.round(Math.max(0, v)) };
  });
  const promoSave = Math.min(list, promos.reduce((s, x) => s + x.amount, 0));
  const afterPromo = list - promoSave;
  let disc = q.disc.type === 'pct' ? afterPromo * num(q.disc.value) / 100 : num(q.disc.value);
  disc = Math.round(Math.min(Math.max(0, disc), afterPromo));
  const oneTime = afterPromo - disc;

  // payment
  const P = q.pay, inst = P.method === 'inst';
  const fullOff = !inst && P.fullDisc ? Math.round(oneTime * num(R.fullDiscPct) / 100) : 0;
  const fullTotal = oneTime - fullOff;
  const upPct = Math.min(100, Math.max(0, num(P.up)));
  const term = Math.max(1, Math.round(num(P.term)));
  const up = Math.round(oneTime * upPct / 100), bal = oneTime - up;
  const interest = P.interest && bal > 0 ? Math.round(bal * num(P.rate) / 100 * term) : 0;
  const finance = bal + interest;
  const instBase = bal > 0 ? Math.floor(finance / term) : 0;
  const instLast = bal > 0 ? finance - instBase * (term - 1) : 0;
  const instTotal = up + finance;
  const payTotal = inst ? instTotal : fullTotal;
  const net = inst ? oneTime : fullTotal;

  // schedule and timeline
  const start = parseD(q.start), sched = [];
  if (inst) {
    if (up > 0) sched.push({ label: 'Upfront (' + upPct + '%)', date: start, amount: up });
    if (bal > 0) for (let i = 1; i <= term; i++) sched.push({ label: 'Month ' + i, date: addMonths(start, i), amount: i === term ? instLast : instBase });
  }
  const rf = a.rush ? num(R.rushSpeed) / 100 : 1;
  const dmin = Math.max(1, Math.ceil(pk.dmin * rf)), dmax = Math.max(dmin, Math.ceil(pk.dmax * rf));
  const extraDays = Math.ceil(xDays * rf);
  const buildMax = dmax + extraDays;
  const golive = addWorkDays(start, buildMax);
  const testEnd = addDays(golive, num(R.testDays));
  const supUntil = addMonths(testEnd, supTotal);

  const floor = Math.round(list * num(R.floorPct) / 100);
  const cost = Math.round(list * num(R.costPct) / 100);
  const freeValue = freebies.reduce((s, f) => s + f.value, 0);
  return { pk, lim, secs, lines, freebies, list, rush, addonsTotal, promos, promoSave, disc, oneTime, inst, fullOff, fullTotal,
    upPct, up, bal, term, interest, finance, instBase, instLast, instTotal, payTotal, net, sched, dmin, dmax, extraDays, buildMax,
    golive, testEnd, supFree, supChosen, supExtra, supPrice, supBonus, supTotal, supUntil, floor, cost, margin: payTotal - cost,
    below: net < floor, lowUp: inst && upPct < num(R.minUpWarn), validUntil: addDays(parseD(q.date), num(R.validDays)),
    freeValue, saved: list - net + freeValue };
}
const buildText = c => c.dmin === c.buildMax ? plural(c.buildMax, 'working day') : c.dmin + ' to ' + c.buildMax + ' working days';

/* ================= shell ================= */
const TABS = [['quote', 'Quote'], ['saved', 'Saved'], ['promos', 'Promos'], ['settings', 'Settings']];
function render() {
  document.documentElement.setAttribute('data-bs-theme', UI.dark ? 'dark' : 'light');
  document.body.className = UI.owner ? 'owner' : '';
  $('#tabs').innerHTML = TABS.map(([id, l]) => '<button class="lr-tab' + (UI.page === id ? ' on' : '') + '" data-a="page" data-id="' + id + '">' + l +
    (id === 'saved' && QUOTES.length ? '<span class="badge rounded-pill">' + QUOTES.length + '</span>' : '') + '</button>').join('');
  const q = UI.page === 'quote';
  $('#acts').innerHTML =
    '<div class="lr-seg hide-m"><button class="' + (UI.cur === 'PHP' ? 'on' : '') + '" data-a="cur" data-id="PHP">PHP</button><button class="' + (UI.cur === 'USD' ? 'on' : '') + '" data-a="cur" data-id="USD">USD</button></div>' +
    (q ? '<button class="btn-lr-o hide-s" data-a="new">New</button><button class="btn-lr-o hide-s" data-a="save">Save</button><button class="btn-lr" data-a="pdf">PDF</button>'
       : '<button class="btn-lr" data-a="page" data-id="quote">Back to quote</button>') +
    '<button class="btn-lr-o btn-ic" data-a="menu" aria-label="More">' + ICO.dots + '</button>' + (UI.menu ? menuHTML() : '');
  $('#view').innerHTML = q ? quoteHTML() : UI.page === 'saved' ? savedHTML() : UI.page === 'promos' ? promosHTML() : settingsHTML();
  if (q) renderPreview(); else $('#mini').innerHTML = '';
}
function menuHTML() {
  const sw = (a, on) => '<span class="form-switch lr-sw"><input class="form-check-input" type="checkbox" role="switch" data-c="' + a + '"' + (on ? ' checked' : '') + '></span>';
  return '<div class="lr-menu fade show">' +
    '<div class="lr-mtabs">' + TABS.map(([id, l]) => '<button class="lr-mi" data-a="page" data-id="' + id + '">' + l + '</button>').join('') + '<div class="lr-msep"></div></div>' +
    '<label class="lr-mi"><span>Show my numbers<small>Floor price and margin (Cmd+Shift+O)</small></span>' + sw('owner', UI.owner) + '</label>' +
    '<label class="lr-mi"><span>Dark mode</span>' + sw('dark', UI.dark) + '</label>' +
    '<div class="lr-msep"></div>' +
    '<button class="lr-mi" data-a="new">New quote</button><button class="lr-mi" data-a="save">Save quote</button>' +
    '<button class="lr-mi" data-a="cur" data-id="' + (UI.cur === 'PHP' ? 'USD' : 'PHP') + '">Show prices in ' + (UI.cur === 'PHP' ? 'USD' : 'PHP') + '</button>' +
    '<button class="lr-mi" data-a="copy">Copy quote as text</button>' +
    '<button class="lr-mi" data-a="export">Export backup</button><button class="lr-mi" data-a="import">Import backup</button>' +
    '<div class="lr-msep"></div><div class="lr-mi" style="cursor:default"><small>Private tool</small><small>' + VER + '</small></div></div>';
}

/* ================= quote page ================= */
const sw = (attrs, on, name, extra, cls) => '<label class="form-switch lr-sw' + (on ? '' : ' off') + (cls ? ' ' + cls : '') + '"><input class="form-check-input" type="checkbox" role="switch" ' + attrs + (on ? ' checked' : '') + '><span class="nm">' + name + '</span>' + (extra || '') + '</label>';
const fld = (label, k, ph, type, extra) => '<div class="lr-f"><label for="f-' + k + '">' + label + '</label><input id="f-' + k + '" class="form-control form-control-sm" type="' + (type || 'text') + '" data-k="' + k + '" value="' + esc(getPath(Q, k)) + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + '></div>';
const gh = (t, right) => '<div class="lr-gh"><span>' + t + '</span>' + (right ? '<span class="lr-gh-r">' + right + '</span>' : '') + '</div>';

function quoteHTML() {
  return '<div class="lr-q">' + col1() + col2() + col3() + col4() + '<aside class="lr-pv" id="pv"></aside></div>';
}
function col1() {
  const types = Object.entries(PRESETS).map(([k, v]) => '<option value="' + k + '"' + (Q.type === k ? ' selected' : '') + '>' + v[0] + '</option>').join('');
  const pk = S.packages.map(p => { const lim = limitOf(p);
    return '<input type="radio" class="btn-check" name="pkg" id="pk-' + p.id + '" data-c="pkg" value="' + p.id + '"' + (Q.pkg === p.id ? ' checked' : '') + '>' +
      '<label class="lr-pk" for="pk-' + p.id + '" title="' + esc((lim === Infinity ? 'Unlimited sections' : 'Up to ' + lim + ' sections') + ', ' + plural(p.users, 'user') + ', ' + plural(p.branches, 'branch', 'branches') + ', ' + p.dmin + ' to ' + p.dmax + ' days, ' + monthsText(num(p.support) || 3) + ' free support') + '"><span>' + esc(p.name) + '</span><small class="hide-c">' + (lim === Infinity ? 'Unlimited' : lim + ' sections') + '</small><b>' + fmt(p.price) + '</b></label>'; }).join('');
  const P = Q.pay, inst = P.method === 'inst', c = calc(Q);
  let pay = '<div class="lr-seg full"><input type="radio" class="btn-check" name="pm" id="pm-full" data-c="method" value="full"' + (!inst ? ' checked' : '') + '><label for="pm-full">Full payment</label>' +
    '<input type="radio" class="btn-check" name="pm" id="pm-inst" data-c="method" value="inst"' + (inst ? ' checked' : '') + '><label for="pm-inst">Installment</label></div>';
  if (!inst) pay += sw('data-c="fulldisc"', P.fullDisc, 'Full payment discount', '<span class="mu sm">' + num(S.rules.fullDiscPct) + '%</span>');
  else pay += '<div class="lr-rg"><label>Upfront</label><b data-lbl="up">' + c.upPct + '% · ' + fmt(c.up) + '</b><input type="range" class="form-range" min="0" max="100" step="5" data-k="pay.up" value="' + c.upPct + '"></div>' +
    '<div class="lr-rg"><label>Term</label><b data-lbl="term">' + plural(c.term, 'month') + '</b><input type="range" class="form-range" min="3" max="' + Math.max(3, num(S.rules.maxMonths)) + '" step="1" data-k="pay.term" value="' + c.term + '"></div>' +
    '<div class="lr-row">' + sw('data-c="interest"', P.interest, 'Interest') + (P.interest ? '<div class="lr-f2" style="width:92px;flex:none"><input class="form-control form-control-sm" type="number" min="0" step="0.5" data-k="pay.rate" data-re="1" value="' + num(P.rate) + '"><span class="mu sm" style="align-self:center">%/mo</span></div>' : '<span class="mu sm">Zero</span>') + '</div>';
  return '<section class="lr-col">' +
    '<div class="lr-g">' + gh('Client', '<span class="mu">' + esc(Q.no) + '</span>') + fld('Name', 'client.name', 'Client name') + fld('Business', 'client.biz', 'Business name') +
      fld('Contact', 'client.contact', 'Email or number') + fld('Address', 'client.addr', 'City or full address') +
      '<div class="lr-f"><label for="f-type">Type</label><select id="f-type" class="form-select form-select-sm" data-k="type" data-c="preset">' + types + '</select></div></div>' +
    '<div class="lr-g">' + gh('Package') + pk + '</div>' +
    '<div class="lr-g">' + gh('Payment') + pay + '</div></section>';
}
function col2() {
  const pk = pkgOf(Q), lim = limitOf(pk), n = Q.secs.length, full = n >= lim, sug = PRESETS[Q.type][1];
  const ids = COMMON.concat(PRESETS[Q.type][2].filter(id => COMMON.indexOf(id) < 0));
  Q.secs.forEach(s => { if (!s.custom && ids.indexOf(s.id) < 0) ids.push(s.id); });
  const row = (s, on, custom) => {
    const extra = (sug.indexOf(s.id) >= 0 && !on ? '<span class="lr-dot" title="Suggested for this business type"></span>' : '') ;
    const right = (on ? '<button class="lr-lv' + (s.cx === 'complex' ? ' cx' : '') + '" data-a="lvl" data-id="' + s.id + '" title="Change level">' + (s.cx === 'complex' ? 'Complex' : 'Basic') + '</button>' : '') +
      (custom ? '<button class="lr-x" data-a="secdel" data-id="' + s.id + '" title="Remove">×</button>' : '');
    return sw('data-c="sec" data-id="' + s.id + '"', on, esc(s.name) + extra, right, !on && full ? 'dis' : '');
  };
  const rows = ids.map(id => { const on = Q.secs.find(s => s.id === id); return row(on || libOf(id), !!on, false); }).join('') +
    Q.secs.filter(s => s.custom).map(s => row(s, true, true)).join('');
  return '<section class="lr-col"><div class="lr-g tight">' +
    gh('Sections', '<span title="Tap Basic or Complex to change a level. Complex adds ' + fmt(S.cxPrice) + '. A green dot means suggested." class="' + (full && lim !== Infinity ? '' : 'mu') + '">' + (lim === Infinity ? n + ' selected' : n + ' of ' + lim) + '</span><button data-a="allsecs">All</button>') +
    '<div class="lr-f2"><input class="form-control form-control-sm" id="ownSec" placeholder="Add your own section"><button class="btn-lr-o" style="height:var(--lr-h)" data-a="addsec">Add</button></div>' +
    rows + '</div></section>';
}
function col3() {
  const it = S.items, a = Q.add, pk = pkgOf(Q);
  const incl = { users: pk.users, branches: pk.branches };
  const ctr = ([k, ik, l]) => '<div class="lr-row"><span class="nm"' + (incl[k] != null ? ' title="' + incl[k] + ' included in the package"' : '') + '>' + (incl[k] != null ? 'Extra ' + l.toLowerCase() : l) + '</span><div class="lr-step"><button data-a="dec" data-id="' + k + '" aria-label="Less">−</button><b>' + num(a[k]) + '</b><button data-a="inc" data-id="' + k + '" aria-label="More">+</button></div></div>';
  const mig = '<div class="lr-row"><span class="nm">Migration</span><select class="form-select form-select-sm" style="width:86px" data-k="add.mig" data-c="re">' +
    [['none', 'None'], ['small', 'Small'], ['large', 'Large']].map(([v, l]) => '<option value="' + v + '"' + (a.mig === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div>';
  const adds = ADDONS.map(k => { const free = Q.free[k];
    return sw('data-c="add" data-id="' + k + '"' + (free ? ' disabled' : ''), a[k] || free, esc(it[k].name), free ? '<span class="lr-free">FREE</span>' : '', free ? '' : ''); }).join('');
  const nC = (Q.custom || []).length;
  return '<section class="lr-col"><div class="lr-g">' + gh('Quantities') + COUNTERS.map(ctr).join('') + mig +
    sw('data-c="rush"', a.rush, 'Rush delivery', '<span class="mu sm">+' + num(S.rules.rushPct) + '%</span>') + '</div>' +
    '<div class="lr-g tight">' + gh('Add-ons', '<button data-a="custom">Custom' + (nC ? ' (' + nC + ')' : '') + '</button>') + adds + '</div></section>';
}
function col4() {
  const act = S.promos.filter(p => promoActive(p, Q.date));
  const promos = act.map(p => { const fits = promoFits(p, Q), on = Q.promos.indexOf(p.id) >= 0 && fits;
    return '<input type="checkbox" class="btn-check" id="pr-' + p.id + '" data-c="promo" data-id="' + p.id + '"' + (on ? ' checked' : '') + (fits ? '' : ' disabled') + '>' +
      '<label class="lr-pill" for="pr-' + p.id + '" title="' + esc(p.name + ': ' + promoText(p) + (p.note ? '. ' + p.note : '')) + '">' + esc(promoShort(p)) + '</label>'; }).join('');
  const free = FREEBIES.map(f => '<input type="checkbox" class="btn-check" id="fr-' + f.id + '" data-c="free" data-id="' + f.id + '"' + (Q.free[f.id] ? ' checked' : '') + '>' +
    '<label class="lr-pill" for="fr-' + f.id + '">' + esc(f.short) + '</label>').join('');
  const web = Q.free.website || Q.add.website;
  const hosts = web ? '<div class="lr-f"><label>Website</label><select class="form-select form-select-sm" data-k="host" data-c="re">' +
    Object.entries(HOSTS).map(([k, v]) => '<option value="' + k + '"' + (Q.host === k ? ' selected' : '') + ' title="' + esc(v) + '">' + (k === 'pages' ? 'Free address' : k === 'domcf' ? 'Own domain' : 'Own hosting') + '</option>').join('') + '</select></div><div class="mu sm lr-hint" style="padding-left:calc(var(--lr-lab) + 8px)">' + esc(HOSTS[Q.host]) + (Q.host !== 'pages' ? ', client pays the domain' : '') + '</div>' : '';
  const pk = pkgOf(Q), supFree = num(pk.support) || 3;
  const opts = [supFree].concat(SUPPORT_OPTS.filter(m => m > supFree)).map(m => '<option value="' + m + '"' + (Math.max(supFree, num(Q.support) || supFree) === m ? ' selected' : '') + '>' +
    shortM(m) + (m === supFree ? ' free' : ' +' + fmtK(supportPrice(m - supFree))) + '</option>').join('');
  return '<section class="lr-col">' +
    '<div class="lr-g">' + gh('Promos', '<span class="mu">' + (curPromos(Q).length ? curPromos(Q).length + ' on' : 'Optional') + '</span>') + '<div class="lr-pills">' + (promos || '<span class="mu sm">No promos today</span>') + '</div></div>' +
    '<div class="lr-g">' + gh('Freebies') + '<div class="lr-pills">' + free + '</div>' + hosts + '</div>' +
    '<div class="lr-g">' + gh('Terms') +
      '<div class="lr-f"><label for="f-sup" title="' + esc(S.support.covers) + '">Support</label><select id="f-sup" class="form-select form-select-sm" data-k="support" data-c="re">' + opts + '</select></div>' +
      '<div class="lr-f"><label>Discount</label><div class="lr-f2"><select class="form-select form-select-sm w-ty" data-k="disc.type" data-c="re"><option value="pct"' + (Q.disc.type === 'pct' ? ' selected' : '') + '>%</option><option value="amt"' + (Q.disc.type === 'amt' ? ' selected' : '') + '>₱</option></select>' +
        '<input class="form-control form-control-sm" type="number" min="0" data-k="disc.value" data-re="1" value="' + num(Q.disc.value) + '"></div></div>' +
      fld('Start', 'start', '', 'date', ' data-re="1"') + fld('Note', 'notes', 'Shown on the quote') +
    '</div></section>';
}

/* ---------- live preview ---------- */
function previewHTML(c, level) {
  const L = (label, amt, cls, sub) => '<div class="pv-l' + (cls ? ' ' + cls : '') + '"><span>' + label + (sub ? '<small>' + sub + '</small>' : '') + '</span><span>' + amt + '</span></div>';
  let top;
  if (c.inst && c.bal > 0) top = '<div class="pv-k">Installment · ' + plural(c.term, 'month') + '</div><div class="pv-t" id="pvT">' + fmt(c.instBase) + '<small> /month</small></div>' +
    '<div class="pv-s">' + fmt(c.up) + ' upfront · total ' + fmt(c.instTotal) + (c.interest ? ' incl. interest' : ' · zero interest') + '</div>';
  else top = '<div class="pv-k">Total · full payment</div><div class="pv-t" id="pvT">' + fmt(c.payTotal) + '</div>' +
    '<div class="pv-s">' + (c.saved > 0 ? 'Client saves <b>' + fmt(c.saved) + '</b> with discounts and freebies' : 'Regular price') + '</div>';
  let b = '<div class="pv-h">Included</div>';
  c.lines.forEach(l => {
    if (l.g === 'pkg') b += L(esc(l.label), fmt(l.amount), '', (level < 2 && c.secs.length ? esc(c.secs.map(s => s.name).join(', ')) : plural(c.secs.length, 'section')) + ' · ' + plural(c.pk.users, 'user') + ', ' + plural(c.pk.branches, 'branch', 'branches'));
  });
  const rest = c.lines.filter(l => l.g !== 'pkg');
  if (level >= 1 && rest.length > 2) b += L('Add-ons and options (' + rest.length + ')', fmt(rest.reduce((s, l) => s + l.amount, 0)));
  else rest.forEach(l => b += L(esc(l.label) + (l.qty > 1 && l.g !== 'cx' ? ' × ' + l.qty : ''), fmt(l.amount)));
  if (c.freebies.length) {
    if (level >= 1 && c.freebies.length > 1) b += L('Freebies (' + c.freebies.length + ')', 'FREE', 'free', level < 2 ? esc(c.freebies.map(f => f.label).join(', ')) : '');
    else c.freebies.forEach(f => b += L(esc(f.label), 'FREE', 'free'));
  }
  b += L('List price', fmt(c.list), 'tot');
  c.promos.forEach(x => b += L(esc(x.p.name), fmt(-x.amount), 'save'));
  if (c.disc) b += L('Extra discount', fmt(-c.disc), 'save');
  if (c.fullOff) b += L('Full payment discount (' + num(S.rules.fullDiscPct) + '%)', fmt(-c.fullOff), 'save');
  if (c.interest) b += L('Installment interest', fmt(c.interest));
  b += L(c.inst ? 'Total (installment)' : 'Total to pay', fmt(c.payTotal), 'tot');
  if (c.inst && c.bal > 0) b += L(c.term + ' payments of ' + fmt(c.instBase), c.instLast !== c.instBase ? 'last ' + fmt(c.instLast) : '', '');
  const foot = '<div class="pv-h" style="margin-top:0">Timeline</div>' +
    L('Build time', buildText(c)) + L('Go-live (target)', fmtD(c.golive)) + L('Test run until', fmtD(c.testEnd)) +
    L(c.supPrice ? 'Support' : 'Free support', monthsText(c.supTotal) + ', to ' + fmtM(c.supUntil)) +
    '<div class="pv-own' + (c.below ? ' bad' : '') + '">' + L('Floor price', fmt(c.floor)) + L('Margin', fmt(c.margin)) + (c.interest ? L('Interest income', fmt(c.interest)) : '') +
      (c.below ? '<div class="pv-warn">Below your floor price</div>' : '') + '</div>';
  return '<div class="pv-top">' + top + '</div><div class="pv-body">' + b + '</div><div class="pv-foot">' + foot + '</div>';
}
function renderPreview() {
  const pv = $('#pv'); if (!pv) return;
  const c = calc(Q);
  for (let level = 0; level <= 2; level++) {
    pv.innerHTML = previewHTML(c, level);
    const body = pv.querySelector('.pv-body');
    if (body.scrollHeight <= body.clientHeight + 1 || getComputedStyle(body).overflow === 'visible') break;
  }
  const t = $('#pvT'); if (t) { t.classList.remove('lr-pop'); void t.offsetWidth; t.classList.add('lr-pop'); }
  $('#mini').innerHTML = '<div><div class="mu sm">' + (c.inst && c.bal > 0 ? 'Per month' : 'Total') + '</div><b>' + (c.inst && c.bal > 0 ? fmt(c.instBase) : fmt(c.payTotal)) + '</b></div><button class="btn-lr" data-a="pdf">PDF</button>';
}
function refresh() { saveDraft(); const v = $('#view'), st = v.scrollTop; v.innerHTML = quoteHTML(); renderPreview(); v.scrollTop = st; }

/* ================= modal (Bootstrap fade) ================= */
let confirmFn = null;
function modal(title, body, foot, size) {
  $('#mdl').innerHTML = '<div class="modal fade d-block" tabindex="-1" data-a="bgclose"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable' + (size ? ' ' + size : '') + '"><div class="modal-content">' +
    '<div class="modal-header"><h5 class="modal-title">' + title + '</h5><button type="button" class="btn-close" data-a="close" aria-label="Close"></button></div>' +
    '<div class="modal-body">' + body + '</div>' + (foot ? '<div class="modal-footer">' + foot + '</div>' : '') + '</div></div></div><div class="modal-backdrop fade"></div>';
  requestAnimationFrame(() => document.querySelectorAll('#mdl .fade').forEach(e => e.classList.add('show')));
}
function closeModal() { document.querySelectorAll('#mdl .fade').forEach(e => e.classList.remove('show')); setTimeout(() => { $('#mdl').innerHTML = ''; }, 160); }
function ask(title, text, okLabel, fn) { confirmFn = fn; modal(title, '<p class="m-0">' + text + '</p>', '<button class="btn-lr-g" data-a="close">Cancel</button><button class="btn-lr" data-a="ok">' + okLabel + '</button>'); }

function customHTML() {
  const rows = (Q.custom || []).map((c, i) => '<div class="lr-f2"><input class="form-control form-control-sm" data-ck="' + i + '.name" value="' + esc(c.name) + '" placeholder="Item name">' +
    '<input class="form-control form-control-sm" style="width:110px" type="number" min="0" data-ck="' + i + '.price" value="' + num(c.price) + '" placeholder="Price">' +
    '<input class="form-control form-control-sm" style="width:80px" type="number" min="0" data-ck="' + i + '.days" value="' + num(c.days) + '" title="Extra build days">' +
    '<button class="btn-lr-g btn-ic danger" data-a="cdel" data-id="' + i + '">×</button></div>').join('');
  return '<p class="mu sm m-0">Anything not in the list. Columns: name, price, extra build days.</p>' + (rows || '<p class="mu m-0">No custom items yet.</p>') + '<div><button class="btn-lr-o" data-a="cadd">Add item</button></div>';
}
function allSecsHTML() {
  const pk = pkgOf(Q), lim = limitOf(pk);
  return '<p class="mu sm m-0">' + (lim === Infinity ? esc(pk.name) + ' has no section limit.' : esc(pk.name) + ' includes up to ' + lim + ' sections.') + '</p><div class="lr-grid3" style="gap:4px 16px">' +
    LIB.map(s => { const on = Q.secs.find(x => x.id === s.id); return sw('data-c="sec" data-id="' + s.id + '"', !!on, esc(s.name)); }).join('') + '</div>';
}

/* ================= saved ================= */
function savedHTML() {
  const rows = QUOTES.slice().sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || '')).map(q => {
    const c = calc(normQ(clone(q)));
    return '<tr><td><b>' + esc(q.no) + '</b><div class="mu sm">' + fmtD(parseD(q.date)) + '</div></td><td>' + esc(q.client.name || 'No name') + '<div class="mu sm">' + esc(q.client.biz || '') + '</div></td>' +
      '<td>' + esc(c.pk.name) + '</td><td class="r"><b>' + fmt(c.payTotal) + '</b><div class="mu sm">' + (c.inst ? 'Installment, ' + c.term + ' mo' : 'Full payment') + '</div></td>' +
      '<td><div class="lr-acts-r"><button class="btn-lr" data-a="open" data-id="' + q.id + '">Open</button><button class="btn-lr-o" data-a="dup" data-id="' + q.id + '">Duplicate</button><button class="btn-lr-g btn-ic danger" data-a="del" data-id="' + q.id + '" title="Delete">×</button></div></td></tr>';
  }).join('');
  return '<div class="lr-page"><div class="lr-ph"><div><h1>Saved quotes</h1><p>Saved on this device only. Export a backup to move them to another device.</p></div><div class="lr-acts-r"><button class="btn-lr-o" data-a="import">Import backup</button><button class="btn-lr-o" data-a="export">Export backup</button></div></div>' +
    '<div class="lr-box">' + (rows ? '<table class="table"><thead><tr><th>Quote</th><th>Client</th><th>Package</th><th class="r">Total</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="mu text-center p-4 m-0">No saved quotes yet. Build a quote and press Save.</p>') + '</div></div>';
}

/* ================= promos ================= */
function promosHTML() {
  const yr = (s, y) => s ? fmtD(parseD(s)).replace(y ? /, \d{4}/ : /$^/, '') : '';
  const rows = S.promos.map(p => {
    const act = promoActive(p, todayISO());
    const dates = !p.start && !p.end ? 'Any time' : yr(p.start, p.yearly) + ' to ' + yr(p.end, p.yearly) + (p.yearly ? ', yearly' : '');
    return '<tr><td><b' + (p.note ? ' title="' + esc(p.note) + '"' : '') + '>' + esc(p.name) + '</b></td><td>' + dates + '</td><td>' + promoText(p) +
      (p.freebies.length ? '<span class="mu sm"> · Free: ' + p.freebies.map(f => (FREEBIES.find(x => x.id === f) || { short: f }).short).join(', ') + '</span>' : '') + '</td>' +
      '<td>' + (p.on ? (act ? '<span class="lr-tag g">Active now</span>' : '<span class="lr-tag">Scheduled</span>') : '<span class="lr-tag">Off</span>') + '</td>' +
      '<td><div class="lr-acts-r"><span class="form-switch lr-sw"><input class="form-check-input" type="checkbox" role="switch" data-c="ptog" data-id="' + p.id + '"' + (p.on ? ' checked' : '') + '></span><button class="btn-lr-o" data-a="pedit" data-id="' + p.id + '">Edit</button></div></td></tr>';
  }).join('');
  return '<div class="lr-page"><div class="lr-ph"><div><h1>Promos</h1><p>You can combine promos on one quote; their discounts are added together. Yearly promos repeat on the same dates.</p></div><button class="btn-lr" data-a="pnew">Add promo</button></div>' +
    '<div class="lr-box"><table class="table lr-tight"><thead><tr><th>Promo</th><th>Dates</th><th>Offer</th><th>Status</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}
let PE = null;
function promoForm() {
  const p = PE;
  const chk = (attr, on, label) => sw(attr, on, label);
  return '<div class="lr-grid2"><div class="lr-fv"><label>Promo name</label><input class="form-control form-control-sm" data-pe="name" value="' + esc(p.name) + '"></div>' +
    '<div class="lr-fv"><label>Condition shown on the quote</label><input class="form-control form-control-sm" data-pe="note" value="' + esc(p.note) + '" placeholder="Optional"></div></div>' +
    '<div class="lr-grid3"><div class="lr-fv"><label>Start date</label><input class="form-control form-control-sm" type="date" data-pe="start" value="' + esc(p.start) + '"></div>' +
    '<div class="lr-fv"><label>End date</label><input class="form-control form-control-sm" type="date" data-pe="end" value="' + esc(p.end) + '"></div>' +
    '<div class="lr-fv"><label>Repeat</label><select class="form-select form-select-sm" data-pe="yearly"><option value="0"' + (!p.yearly ? ' selected' : '') + '>Once</option><option value="1"' + (p.yearly ? ' selected' : '') + '>Every year</option></select></div></div>' +
    '<p class="mu sm m-0">Leave both dates empty for a promo you can use any time.</p>' +
    '<div class="lr-grid3"><div class="lr-fv"><label>Discount type</label><select class="form-select form-select-sm" data-pe="type"><option value="percent"' + (p.type === 'percent' ? ' selected' : '') + '>Percent</option><option value="fixed"' + (p.type === 'fixed' ? ' selected' : '') + '>Fixed amount (PHP)</option></select></div>' +
    '<div class="lr-fv"><label>Value</label><input class="form-control form-control-sm" type="number" min="0" data-pe="value" value="' + num(p.value) + '"></div>' +
    '<div class="lr-fv"><label>Applies to</label><select class="form-select form-select-sm" data-pe="applies">' + Object.entries(APPLIES).map(([k, v]) => '<option value="' + k + '"' + (p.applies === k ? ' selected' : '') + '>' + v.charAt(0).toUpperCase() + v.slice(1) + '</option>').join('') + '</select></div></div>' +
    '<div class="lr-fv"><label>Packages (none on = all packages)</label><div class="lr-grid3" style="gap:4px 16px">' + S.packages.map(x => chk('data-c="pepkg" data-id="' + x.id + '"', p.pkgs.indexOf(x.id) >= 0, esc(x.name))).join('') + '</div></div>' +
    '<div class="lr-fv"><label>Freebies included</label><div class="lr-grid3" style="gap:4px 16px">' + FREEBIES.map(f => chk('data-c="pefree" data-id="' + f.id + '"', p.freebies.indexOf(f.id) >= 0, esc(f.short))).join('') + '</div></div>';
}
function openPromo(id) {
  const p = id ? S.promos.find(x => x.id === id) : null;
  PE = clone(p || { id: 'p' + Date.now(), name: '', on: true, yearly: false, start: '', end: '', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: [], note: '' });
  modal(p ? 'Edit promo' : 'Add promo', promoForm(), (p ? '<button class="btn-lr-g danger me-auto" data-a="pdel">Delete</button>' : '') + '<button class="btn-lr-g" data-a="close">Cancel</button><button class="btn-lr" data-a="psave">Save promo</button>', 'modal-lg');
}

/* ================= settings ================= */
const STABS = [['packages', 'Packages'], ['prices', 'Add-on prices'], ['support', 'Support'], ['rules', 'Rules']];
const sIn = (label, path, type, extra) => '<div class="lr-fv"><label>' + label + '</label><input class="form-control form-control-sm" type="' + (type || 'number') + '" data-s="' + path + '" value="' + esc(getPath(S, path)) + '"' + (extra || '') + '></div>';
function settingsHTML() {
  let body = '';
  if (UI.stab === 'packages') {
    body = '<div class="lr-grid3">' + S.packages.map((p, i) => '<div class="lr-box pad"><h2>' + esc(p.name) + '</h2><div class="lr-grid2" style="gap:8px">' +
      sIn('Name', 'packages.' + i + '.name', 'text') + sIn('Price (PHP)', 'packages.' + i + '.price') +
      sIn('Section limit (0 = unlimited)', 'packages.' + i + '.sections') + sIn('Free support (months)', 'packages.' + i + '.support') +
      sIn('Users included', 'packages.' + i + '.users') + sIn('Branches included', 'packages.' + i + '.branches') +
      sIn('Build days, from', 'packages.' + i + '.dmin') + sIn('Build days, to', 'packages.' + i + '.dmax') + '</div>' +
      '<div class="lr-fv mt-2">' + '<label>Tagline</label><input class="form-control form-control-sm" data-s="packages.' + i + '.tag" value="' + esc(p.tag) + '"></div>' +
      '<div class="lr-fv mt-2"><label>Features on the quote</label><textarea class="form-control form-control-sm" style="height:56px;padding-top:4px" data-s="packages.' + i + '.feats">' + esc(p.feats) + '</textarea></div></div>').join('') + '</div>';
  } else if (UI.stab === 'prices') {
    const keys = Object.keys(S.items), half = Math.ceil((keys.length + 1) / 2);
    const rowsOf = ks => ks.map(k => k === '_cx' ? '<tr><td>Complex section (each)</td><td><input class="form-control form-control-sm" style="width:100px" type="number" data-s="cxPrice" value="' + num(S.cxPrice) + '"></td><td class="mu sm">Within package time</td></tr>'
      : '<tr><td>' + esc(S.items[k].name) + '</td><td><input class="form-control form-control-sm" style="width:100px" type="number" data-s="items.' + k + '.price" value="' + num(S.items[k].price) + '"></td><td><input class="form-control form-control-sm" style="width:64px" type="number" step="0.5" data-s="items.' + k + '.days" value="' + num(S.items[k].days) + '"></td></tr>').join('');
    const all = ['_cx'].concat(keys);
    const tbl = ks => '<div class="lr-box"><table class="table"><thead><tr><th>Item</th><th>Price (PHP)</th><th>Extra days</th></tr></thead><tbody>' + rowsOf(ks) + '</tbody></table></div>';
    body = '<div class="lr-grid2">' + tbl(all.slice(0, half)) + tbl(all.slice(half)) + '</div>';
  } else if (UI.stab === 'support') {
    const ex = [3, 6, 9, 12, 24].map(m => '<tr><td>' + monthsText(m) + ' extra</td><td class="r">' + fmt(supportPrice(m)) + '</td></tr>').join('');
    body = '<div class="lr-grid2"><div class="lr-box pad"><h2>Price per extra month</h2><p class="mu sm">Free support comes with every package (set the months in Packages). Extra months are charged once, rounded to the nearest ₱500. Longer extensions get a lower monthly rate.</p>' +
      '<div class="lr-grid2" style="gap:8px">' + sIn('1 to 5 extra months', 'support.r1') + sIn('6 to 11 extra months', 'support.r6') + sIn('12 to 23 extra months', 'support.r12') + sIn('24 or more extra months', 'support.r24') + '</div>' +
      '<div class="lr-fv mt-2"><label>What support covers (shown on the quote)</label><input class="form-control form-control-sm" type="text" data-s="support.covers" value="' + esc(S.support.covers) + '"></div></div>' +
      '<div class="lr-box pad"><h2>Example prices</h2><table class="table"><tbody>' + ex + '</tbody></table></div></div>';
  } else {
    const R = [['floorPct', 'Floor price (% of list price)'], ['costPct', 'Estimated cost (% of list price)'], ['fullDiscPct', 'Full payment discount (%)'], ['validDays', 'Quote valid for (days)'],
      ['testDays', 'Test run (days)'], ['maxMonths', 'Longest installment (months)'], ['defRate', 'Default interest (% per month)'], ['minUpWarn', 'Warn if upfront is below (%)'],
      ['rushPct', 'Rush price increase (%)'], ['rushSpeed', 'Rush build time (% of normal)'], ['usdRate', 'PHP per 1 USD'], ['domainYear', 'Own domain, yearly cost (PHP)']];
    body = '<div class="lr-box pad"><div class="lr-grid4">' + R.map(([k, l]) => sIn(l, 'rules.' + k)).join('') + '</div></div>' +
      '<div class="d-flex align-items-center gap-3 mt-3"><button class="btn-lr-o danger" data-a="reset">Reset prices to the suggested values</button><span class="mu sm">Saved quotes and promos are kept.</span></div>';
  }
  return '<div class="lr-page"><div class="lr-ph"><div><h1>Settings</h1><p>Changes save automatically on this device.</p></div><div class="lr-seg">' +
    STABS.map(([id, l]) => '<button class="' + (UI.stab === id ? 'on' : '') + '" data-a="stab" data-id="' + id + '">' + l + '</button>').join('') + '</div></div>' + body + '</div>';
}

/* ================= text and PDF ================= */
function quoteText() {
  const c = calc(Q), L = [];
  L.push('Quotation ' + Q.no + ' | LedgeRays Systems');
  const who = [Q.client.name, Q.client.biz].filter(Boolean).join(', '); if (who) L.push('For: ' + who);
  L.push('');
  L.push(c.pk.name + ' package: ' + fmt(c.pk.price));
  if (c.secs.length) L.push('Sections: ' + c.secs.map(s => s.name).join(', '));
  c.lines.filter(l => l.g !== 'pkg').forEach(l => L.push(l.label + (l.qty > 1 && l.g !== 'cx' ? ' x' + l.qty : '') + ': ' + fmt(l.amount)));
  c.freebies.forEach(f => L.push(f.label + ': FREE'));
  L.push('List price: ' + fmt(c.list));
  c.promos.forEach(x => L.push(x.p.name + ': -' + fmt(x.amount)));
  if (c.disc) L.push('Special discount: -' + fmt(c.disc));
  if (!c.inst) { if (c.fullOff) L.push('Full payment discount: -' + fmt(c.fullOff)); L.push('Total (full payment): ' + fmt(c.fullTotal)); }
  else L.push('Installment: ' + fmt(c.up) + ' upfront, then ' + fmt(c.instBase) + ' a month for ' + c.term + ' months. Total ' + fmt(c.instTotal) + (c.interest ? ' (includes ' + fmt(c.interest) + ' interest)' : ' (zero interest)'));
  L.push('Build time: ' + buildText(c) + ', plus a 1-month test run');
  L.push('Support and warranty: ' + monthsText(c.supTotal) + ' after the test run');
  L.push('Valid until ' + fmtD(c.validUntil));
  return L.join('\n');
}
function pdfHTML() {
  const c = calc(Q), q = Q, R = S.rules, cl = q.client;
  const tr = (label, note, qty, amt, cls) => '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + label + (note ? '<small>' + note + '</small>' : '') + '</td><td class="r">' + (qty || '') + '</td><td class="r">' + amt + '</td></tr>';
  let rows = '';
  c.lines.forEach(l => {
    if (l.g === 'pkg') rows += tr(esc(l.label), esc(l.note) + (c.secs.length ? '<br>Sections: ' + esc(c.secs.map(s => s.name).join(', ')) : ''), 1, fmt(l.amount));
    else rows += tr(esc(l.label), '', l.qty, (l.qty > 1 ? '<span style="color:#5E766A">' + fmt(l.unit) + ' each · </span>' : '') + fmt(l.amount));
  });
  c.freebies.forEach(f => rows += tr(esc(f.label), '', 1, '<s>' + fmt(f.value) + '</s><b>FREE</b>', 'free'));
  if (c.promoSave || c.disc || c.fullOff) rows += tr('List price', '', '', fmt(c.list), 'sub');
  c.promos.forEach(x => rows += tr(esc(x.p.name), '', '', fmt(-x.amount), 'disc'));
  if (c.disc) rows += tr('Special discount', '', '', fmt(-c.disc), 'disc');
  if (c.fullOff) rows += tr('Full payment discount (' + num(R.fullDiscPct) + '%)', '', '', fmt(-c.fullOff), 'disc');
  if (c.interest) rows += tr('Installment interest', '', '', fmt(c.interest));
  rows += tr(c.inst ? 'Total (installment)' : 'Total (full payment)', '', '', fmt(c.payTotal), 'total');
  let pay;
  if (c.inst && c.bal > 0) pay = '<div class="pq-h">Payment schedule</div><div class="pq-grid" style="grid-template-rows:repeat(' + Math.ceil(c.sched.length / 2) + ',auto)">' + c.sched.map(s => '<div><span>' + s.label + ' · ' + fmtD(s.date) + '</span><b>' + fmt(s.amount) + '</b></div>').join('') + '</div>';
  else pay = '<div class="pq-h">Payment</div><table class="pq-mini"><tr><td>Full payment on signing</td><td class="r"><b>' + fmt(c.fullTotal) + '</b></td></tr>' +
    (c.saved > 0 ? '<tr><td>Total savings (discounts and freebies)</td><td class="r">' + fmt(c.saved) + '</td></tr>' : '') + '</table>';
  const tl = '<div class="pq-h">Timeline</div><table class="pq-mini"><tr><td>Project start</td><td class="r">' + fmtD(parseD(q.start)) + '</td></tr>' +
    '<tr><td>Build time</td><td class="r">' + buildText(c) + '</td></tr><tr><td>Target go-live</td><td class="r">' + fmtD(c.golive) + '</td></tr>' +
    '<tr><td>Test run until</td><td class="r">' + fmtD(c.testEnd) + '</td></tr><tr><td>Support until</td><td class="r">' + fmtD(c.supUntil) + '</td></tr></table>';
  const terms = ['This quotation is valid until ' + fmtD(c.validUntil) + '.',
    'Build time is counted in working days from the project start.',
    'The 1-month test run covers bug fixes, small items missed during planning, adjustments to forms and reports, and staff training.',
    'Support and warranty for ' + monthsText(c.supTotal) + ' after the test run' + (c.supPrice || c.supBonus ? ' (' + [monthsText(c.supFree) + ' free with the package', c.supExtra ? monthsText(c.supExtra) + ' extended' : '', c.supBonus ? '3 months free bonus' : ''].filter(Boolean).join(', ') + ')' : ', free with the package') + ': ' + esc(S.support.covers).charAt(0).toLowerCase() + esc(S.support.covers).slice(1) + '. Support can be renewed.'];
  c.promos.forEach(x => { const e = promoEnd(x.p, q.date); if (x.p.note || e) terms.push(esc(x.p.name) + (x.p.note ? ': ' + esc(x.p.note).replace(/\.$/, '') : '') + (e ? ', valid until ' + fmtD(e) : '') + '.'); });
  if ((q.free.website || q.add.website) && q.host !== 'pages') terms.push("The website will use the client's own domain, paid by the client (about " + fmt(R.domainYear) + ' a year). ' + (q.host === 'domown' ? "It will be set up on the client's existing web hosting." : 'Hosting is on Cloudflare.'));
  if (q.notes) terms.push(esc(q.notes));
  return '<div class="pq"><div class="pq-top"><div class="pq-brand"><img src="LedgeRays-Icon-Transparent.png" alt="" onerror="this.remove()"><div><b>Ledge<em>Rays</em> <span>Systems</span></b><small>Custom systems for any business</small></div></div>' +
    '<div class="pq-t"><h1>Quotation</h1><div>' + esc(q.no) + '</div><div>' + fmtD(parseD(q.date)) + '</div></div></div>' +
    '<div class="pq-meta"><div class="pq-box"><div class="pq-k">Prepared for</div><b>' + esc(cl.name) + '</b>' + (cl.biz ? '<div>' + esc(cl.biz) + '</div>' : '') + (cl.addr ? '<div>' + esc(cl.addr) + '</div>' : '') + (cl.contact ? '<div>' + esc(cl.contact) + '</div>' : '') + '</div>' +
    '<div class="pq-box"><div class="pq-k">Quotation details</div><div>Package: <b>' + esc(c.pk.name) + '</b></div><div>Payment: ' + (c.inst ? 'Installment, ' + plural(c.term, 'month') : 'Full payment') + '</div><div>Support and warranty: ' + monthsText(c.supTotal) + '</div><div>Valid until ' + fmtD(c.validUntil) + '</div></div></div>' +
    '<table class="pq-items"><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Amount</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<div class="pq-two"><div>' + pay + '</div><div>' + tl + '</div></div>' +
    '<ol class="pq-terms">' + terms.map(t => '<li>' + t + '</li>').join('') + '</ol>' +
    '<div class="pq-sign"><div><b>' + esc(cl.name || '') + '&nbsp;</b>Accepted by (client)</div><div><b>&nbsp;</b>Date</div><div><b>Raymund Reyes</b>LedgeRays Systems</div></div>' +
    '<div class="pq-foot"><span>ledgerays@outlook.com</span><span>ledgerays.pages.dev</span><span>facebook.com/LedgeRays</span></div></div>';
}
function doPrint() {
  $('#print').innerHTML = pdfHTML();
  const t = document.title; document.title = Q.no + ' Quotation' + (Q.client.biz ? ' - ' + Q.client.biz : Q.client.name ? ' - ' + Q.client.name : '');
  const imgs = Array.from($('#print').querySelectorAll('img'));
  Promise.all(imgs.map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 1500); }))).then(() => { window.print(); setTimeout(() => { document.title = t; }, 500); });
}
function printQuote() {
  if (!Q.client.name.trim()) return ask('Client name is empty', 'The PDF will show an empty "Prepared for" box. Create the PDF anyway?', 'Create PDF', doPrint);
  doPrint();
}

/* ================= backup ================= */
function exportBackup() {
  const data = { app: 'LedgeRays Quote Builder', version: VER, exported: new Date().toISOString(), settings: S, quotes: QUOTES };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'LedgeRays-Quotes-Backup-' + todayISO() + '.json';
  document.body.appendChild(a); a.click(); a.remove(); toast('Backup downloaded');
}
function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d.settings || !Array.isArray(d.quotes)) throw 0;
      S = normS(d.settings); saveS(); const ids = QUOTES.map(q => q.id); d.quotes.forEach(q => { if (ids.indexOf(q.id) < 0) QUOTES.push(q); }); saveQs(); render(); toast('Backup imported');
    } catch (e) { toast('This file is not a Quote Builder backup'); } };
    r.readAsText(f); };
  inp.click();
}

/* ================= actions ================= */
function addSection(id, name, cx, custom) {
  const pk = pkgOf(Q), lim = limitOf(pk);
  if (Q.secs.length >= lim) {
    const np = nextPkg(pk);
    if (!np) { toast(pk.name + ' includes up to ' + lim + ' sections'); return false; }
    ask(pk.name + ' includes up to ' + lim + ' sections', 'To add ' + esc(name) + ', switch to ' + esc(np.name) + ' (' + fmt(np.price) + ').', 'Switch to ' + esc(np.name), () => {
      Q.pkg = np.id; Q.secs.push({ id, name, cx, custom }); pruneSupport(); refresh(); toast('Switched to ' + np.name); });
    return false;
  }
  Q.secs.push({ id, name, cx, custom }); return true;
}
function pruneSupport() { const f = num(pkgOf(Q).support); if (num(Q.support) && num(Q.support) <= f) Q.support = 0; }
const ACT = {
  page: el => { UI.page = el.dataset.id; UI.menu = false; saveUI(); render(); },
  menu: () => { UI.menu = !UI.menu; render(); },
  cur: el => { UI.cur = el.dataset.id; UI.menu = false; saveUI(); render(); },
  lvl: el => { const s = Q.secs.find(x => x.id === el.dataset.id); if (s) s.cx = s.cx === 'complex' ? 'standard' : 'complex'; refresh(); },
  secdel: el => { Q.secs = Q.secs.filter(s => s.id !== el.dataset.id); refresh(); },
  addsec: () => { const v = ($('#ownSec').value || '').trim(); if (!v) return toast('Type a section name first'); if (addSection('c' + Date.now(), v, 'standard', true)) refresh(); },
  allsecs: () => modal('All sections', allSecsHTML(), '<button class="btn-lr" data-a="close">Done</button>', 'modal-lg'),
  inc: el => { Q.add[el.dataset.id] = num(Q.add[el.dataset.id]) + 1; refresh(); },
  dec: el => { Q.add[el.dataset.id] = Math.max(0, num(Q.add[el.dataset.id]) - 1); refresh(); },
  custom: () => modal('Custom items', customHTML(), '<button class="btn-lr" data-a="close">Done</button>', 'modal-lg'),
  cadd: () => { Q.custom.push({ name: '', price: 0, days: 0 }); saveDraft(); $('#mdl .modal-body').innerHTML = customHTML(); renderPreview(); },
  cdel: el => { Q.custom.splice(num(el.dataset.id), 1); saveDraft(); $('#mdl .modal-body').innerHTML = customHTML(); renderPreview(); },
  pdf: () => { UI.menu = false; printQuote(); },
  copy: () => { const t = quoteText(); UI.menu = false; render();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Quote copied as text'), () => { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Quote copied as text'); } catch (e) { toast('Copy did not work on this browser'); } ta.remove(); }); },
  save: () => { Q.savedAt = new Date().toISOString(); const i = QUOTES.findIndex(x => x.id === Q.id); if (i >= 0) QUOTES[i] = clone(Q); else QUOTES.push(clone(Q)); saveQs(); saveDraft(); UI.menu = false; render(); toast('Quote ' + Q.no + ' saved on this device'); },
  new: () => { UI.menu = false; render(); ask('Start a new quote?', 'Anything not saved in the current quote will be cleared.', 'New quote', () => { Q = null; Q = newQuote(); UI.page = 'quote'; saveDraft(); render(); }); },
  open: el => { const q = QUOTES.find(x => x.id === el.dataset.id); if (!q) return; Q = normQ(clone(q)); UI.page = 'quote'; saveUI(); saveDraft(); render(); },
  dup: el => { const q = QUOTES.find(x => x.id === el.dataset.id); if (!q) return; Q = normQ(clone(q)); Q.id = 'q' + Date.now(); Q.no = ''; Q.no = quoteNo(); Q.date = todayISO(); delete Q.savedAt; UI.page = 'quote'; saveUI(); saveDraft(); render(); toast('Copied as ' + Q.no); },
  del: el => ask('Delete this quote?', 'It will be removed from this device.', 'Delete', () => { QUOTES = QUOTES.filter(x => x.id !== el.dataset.id); saveQs(); render(); }),
  ok: () => { const f = confirmFn; confirmFn = null; closeModal(); if (f) f(); },
  close: () => { closeModal(); if (UI.page === 'quote') refresh(); else render(); },
  bgclose: (el, e) => { if (e.target === el) ACT.close(); },
  export: () => { UI.menu = false; render(); exportBackup(); },
  import: () => { UI.menu = false; render(); importBackup(); },
  pedit: el => openPromo(el.dataset.id),
  pnew: () => openPromo(null),
  psave: () => {
    if (!PE.name.trim()) return toast('Give the promo a name');
    if (PE.start && PE.end && PE.start > PE.end && !PE.yearly) return toast('The end date is before the start date');
    const i = S.promos.findIndex(x => x.id === PE.id); if (i >= 0) S.promos[i] = PE; else S.promos.push(PE);
    saveS(); closeModal(); render(); toast('Promo saved');
  },
  pdel: () => { const id = PE.id; closeModal(); setTimeout(() => ask('Delete this promo?', 'It will be removed from the list.', 'Delete', () => { S.promos = S.promos.filter(x => x.id !== id); Q.promos = Q.promos.filter(x => x !== id); saveS(); saveDraft(); render(); }), 180); },
  stab: el => { UI.stab = el.dataset.id; saveUI(); render(); },
  reset: () => ask('Reset prices?', 'Packages, add-on prices, support prices and rules go back to the suggested values. Saved quotes and promos are kept.', 'Reset', () => { const promos = S.promos; S = normS(null); S.promos = promos; saveS(); render(); toast('Prices reset'); })
};
/* switches, radios and pill toggles fire "change" */
const CHG = {
  pkg: el => { Q.pkg = el.value; const pk = pkgOf(Q), lim = limitOf(pk);
    if (Q.secs.length > lim) { Q.secs = Q.secs.slice(0, lim); toast(pk.name + ' includes up to ' + lim + ' sections. The first ' + lim + ' were kept.'); }
    pruneSupport(); refresh(); },
  method: el => { Q.pay.method = el.value; refresh(); },
  fulldisc: el => { Q.pay.fullDisc = el.checked; refresh(); },
  interest: el => { Q.pay.interest = el.checked; if (el.checked && !num(Q.pay.rate)) Q.pay.rate = S.rules.defRate; refresh(); },
  sec: el => { const id = el.dataset.id, i = Q.secs.findIndex(s => s.id === id);
    if (!el.checked) { if (i >= 0) Q.secs.splice(i, 1); }
    else if (i < 0) { const s = libOf(id); if (!addSection(id, s.name, s.cx, false)) { el.checked = false; return; } }
    if ($('#mdl .modal')) { saveDraft(); $('#mdl .modal-body').innerHTML = allSecsHTML(); renderPreview(); } else refresh(); },
  add: el => { Q.add[el.dataset.id] = el.checked; refresh(); },
  rush: el => { Q.add.rush = el.checked; refresh(); },
  promo: el => { togglePromo(el.dataset.id, el.checked); refresh(); },
  free: el => { const k = el.dataset.id; if (el.checked) { Q.free[k] = true; if (k === 'migSmall' && Q.add.mig === 'small') Q.add.mig = 'none'; } else delete Q.free[k]; refresh(); },
  owner: el => { UI.owner = el.checked; saveUI(); render(); },
  dark: el => { UI.dark = el.checked; saveUI(); render(); },
  ptog: el => { const p = S.promos.find(x => x.id === el.dataset.id); if (p) p.on = el.checked; saveS(); render(); },
  pepkg: el => { const a = PE.pkgs, i = a.indexOf(el.dataset.id); if (el.checked && i < 0) a.push(el.dataset.id); if (!el.checked && i >= 0) a.splice(i, 1); },
  pefree: el => { const a = PE.freebies, i = a.indexOf(el.dataset.id); if (el.checked && i < 0) a.push(el.dataset.id); if (!el.checked && i >= 0) a.splice(i, 1); }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (UI.menu && !e.target.closest('.lr-menu') && !(el && el.dataset.a === 'menu')) { UI.menu = false; if (!el) { render(); return; } }
  if (!el) return;
  const f = ACT[el.dataset.a]; if (!f) return;
  if (el.dataset.a !== 'bgclose') e.preventDefault();
  f(el, e);
});
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'o' || e.key === 'O')) { e.preventDefault(); UI.owner = !UI.owner; saveUI(); render(); toast(UI.owner ? 'My numbers shown' : 'My numbers hidden'); return; }
  if (e.key === 'Escape') { if ($('#mdl .modal')) ACT.close(); else if (UI.menu) { UI.menu = false; render(); } return; }
  if (e.key === 'Enter' && e.target.id === 'ownSec') { e.preventDefault(); ACT.addsec(); }
});
const inputVal = el => el.type === 'number' || el.type === 'range' ? num(el.value) : el.value;
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.k && el.tagName !== 'SELECT') {
    setPath(Q, el.dataset.k, inputVal(el)); saveDraft();
    if (el.type === 'range') { const c = calc(Q), lb = document.querySelector('[data-lbl="' + el.dataset.k.split('.').pop() + '"]'); if (lb) lb.textContent = el.dataset.k === 'pay.up' ? c.upPct + '% · ' + fmt(c.up) : plural(c.term, 'month'); }
    renderPreview();
  } else if (el.dataset.ck) { const [i, k] = el.dataset.ck.split('.'); if (Q.custom[i]) Q.custom[i][k] = k === 'name' ? el.value : num(el.value); saveDraft(); renderPreview(); }
  else if (el.dataset.pe) { PE[el.dataset.pe] = el.dataset.pe === 'value' ? num(el.value) : el.dataset.pe === 'yearly' ? el.value === '1' : el.value; }
  else if (el.dataset.s) { setPath(S, el.dataset.s, el.type === 'number' ? num(el.value) : el.value); saveS(); }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.c && CHG[el.dataset.c]) {
    if (el.dataset.c === 'preset') { Q.type = el.value; applyPreset(Q, el.value); toast('Sections suggested for ' + PRESETS[Q.type][0]); refresh(); return; }
    if (el.dataset.c === 're') { setPath(Q, el.dataset.k, inputVal(el)); refresh(); return; }
    CHG[el.dataset.c](el); return;
  }
  if (el.dataset.c === 'preset') { Q.type = el.value; applyPreset(Q, el.value); toast('Sections suggested for ' + PRESETS[Q.type][0]); refresh(); return; }
  if (el.dataset.c === 're') { setPath(Q, el.dataset.k, inputVal(el)); refresh(); return; }
  if (el.dataset.k && (el.dataset.re || el.type === 'range')) { setPath(Q, el.dataset.k, inputVal(el)); refresh(); return; }
  if (el.dataset.s) {
    if (UI.page === 'settings' && UI.stab === 'support') render();
    toast('Saved');
  }
});
/* size the page from the real screen height (Chrome on iPad can report CSS viewport units too small) */
function fitHeight() { document.documentElement.style.setProperty('--app-h', window.innerHeight + 'px'); }
let fitT;
function onResize() { fitHeight(); clearTimeout(fitT); fitT = setTimeout(() => { fitHeight(); if (UI.page === 'quote') renderPreview(); }, 120); }
fitHeight();
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 250));
window.addEventListener('pageshow', onResize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
render();
