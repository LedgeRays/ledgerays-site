/* LedgeRays Systems - Private Quote Builder V1.1.2
   Data stays on this device (localStorage). The folder is protected with Cloudflare Access. */
'use strict';
const VER = 'V1.1.2';
const K_SET = 'lrq_settings_v2', K_QUOTES = 'lrq_quotes_v2', K_DRAFT = 'lrq_draft_v2', K_UI = 'lrq_ui_v2';

/* ================= defaults (suggested values, editable in Settings) ================= */
const DEFAULTS = {
  packages: [
    { id: 'starter', name: 'Starter', tag: 'For small businesses', price: 35000, sections: 3, users: 1, branches: 1, dmin: 1, dmax: 3,
      feats: 'Main dashboard, up to 3 sections, basic reports, works on any device, 1 user account' },
    { id: 'business', name: 'Business', tag: 'For growing businesses', price: 85000, sections: 6, users: 5, branches: 1, dmin: 1, dmax: 7,
      feats: 'Everything in Starter, up to 6 sections, charts and reports, 5 user accounts' },
    { id: 'pro', name: 'Pro', tag: 'For multi-branch operations', price: 160000, sections: 0, users: 15, branches: 2, dmin: 1, dmax: 14,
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
    bizcard: { name: 'Digital business card', price: 3000, days: 0 },
    resume: { name: 'Online resume', price: 2500, days: 0 },
    manual: { name: 'User manual (PDF guide)', price: 5000, days: 0 },
    fbsetup: { name: 'Facebook page setup', price: 3000, days: 0 },
    qr: { name: 'Business QR code', price: 1000, days: 0 },
    biometric: { name: 'Biometric integration', price: 30000, days: 3 },
    scanner: { name: 'Barcode scanner setup', price: 8000, days: 1 },
    printer: { name: 'Receipt printer setup', price: 8000, days: 1 },
    notify: { name: 'SMS or email notifications', price: 8000, days: 1 },
    drive: { name: 'Google Sheets export', price: 5000, days: 0 },
    prio: { name: 'Priority support', price: 2000, days: 0 }
  },
  monthly: [
    { id: 'none', name: 'None', price: 0, desc: 'No monthly plan' },
    { id: 'basic', name: 'Basic', price: 1500, desc: 'Hosting, backups and bug fixes' },
    { id: 'standard', name: 'Standard', price: 3000, desc: 'Basic plus 2 hours of changes' },
    { id: 'priority', name: 'Priority', price: 5000, desc: 'Basic plus 5 hours, same-day reply' }
  ],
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
const FREEBIES = [
  { id: 'website', label: 'Business website' }, { id: 'bizcard', label: 'Digital business card' },
  { id: 'training', label: 'Extra training session' }, { id: 'manual', label: 'User manual (PDF)' },
  { id: 'migSmall', label: 'Small data migration' }, { id: 'months', label: 'Free plan months' },
  { id: 'user', label: '1 extra user account' }, { id: 'report', label: '1 custom report' },
  { id: 'fbsetup', label: 'Facebook page setup' }, { id: 'qr', label: 'Business QR code' }, { id: 'prio', label: 'Priority support' }
];
const TOGGLES = ['website', 'bizcard', 'resume', 'manual', 'fbsetup', 'qr', 'biometric', 'scanner', 'printer', 'notify', 'drive', 'prio'];
const COUNTERS = [['users', 'user'], ['branches', 'branch'], ['report', 'report'], ['training', 'training'], ['device', 'device']];
const LIB = [
  ['sales', 'Sales and orders'], ['inventory', 'Inventory'], ['purchasing', 'Purchasing'], ['customers', 'Customers'],
  ['suppliers', 'Suppliers'], ['expenses', 'Expenses'], ['billing', 'Billing and invoices'], ['payroll', 'Payroll', 1],
  ['dtr', 'Attendance and DTR'], ['hr', 'HR records'], ['reports', 'Reports'], ['projects', 'Projects and tasks'],
  ['loans', 'Loans and collections', 1], ['booking', 'Appointments'], ['queue', 'Queue'], ['assets', 'Assets and equipment'],
  ['delivery', 'Delivery tracking'], ['members', 'Memberships'], ['patients', 'Patient records'], ['rx', 'Prescriptions'],
  ['lab', 'Laboratory results', 1], ['students', 'Student records'], ['grades', 'Grades'], ['fees', 'Fees and balances'],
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
const APPLIES = { onetime: 'the total', package: 'the package price', addons: 'add-ons', monthly: 'the monthly plan' };
const STEPS = ['Client and package', 'Sections', 'Add-ons', 'Promo and freebies', 'Payment'];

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
const fmtM = d => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addMonths = (d, n) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + n); const last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(day, last)); return x; };
const addWorkDays = (d, n) => { const x = new Date(d); let c = 0; while (c < n) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) c++; } return x; };
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const ICON = {
  menu: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
function load(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Could not save on this device'); } }
function merge(def, val) {
  if (Array.isArray(def)) return Array.isArray(val) ? val : clone(def);
  if (def && typeof def === 'object') { const o = {}; for (const k in def) o[k] = merge(def[k], val ? val[k] : undefined); if (val && typeof val === 'object') for (const k in val) if (!(k in o)) o[k] = val[k]; return o; }
  return val === undefined || val === null ? def : val;
}
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'); let a = o; ks.slice(0, -1).forEach(k => { if (a[k] == null) a[k] = {}; a = a[k]; }); a[ks[ks.length - 1]] = v; };

let S = merge(DEFAULTS, load(K_SET, null));
let QUOTES = load(K_QUOTES, []);
let UI = Object.assign({ page: 'quote', step: 1, owner: false, dark: true, cur: 'PHP', stab: 'packages' }, load(K_UI, {}));
UI.menu = false; UI.blocked = null;
const saveS = () => store(K_SET, S), saveQs = () => store(K_QUOTES, QUOTES), saveUI = () => store(K_UI, { page: UI.page, step: UI.step, owner: UI.owner, dark: UI.dark, cur: UI.cur, stab: UI.stab });

function fmt(n, cur) {
  cur = cur || UI.cur;
  if (cur === 'USD') return '$' + (n / (S.rules.usdRate || 1)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (n < 0 ? '-' : '') + '₱' + Math.abs(Math.round(n)).toLocaleString('en-US');
}
function toast(m) { const t = $('#tst'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); }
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
function nextPkg(pk) { const i = S.packages.indexOf(pk); return S.packages[i + 1] || null; }

function newQuote() {
  const q = {
    id: 'q' + Date.now(), no: '', date: todayISO(), client: { name: '', biz: '', contact: '' }, type: 'retail', pkg: 'starter',
    secs: [], add: { users: 0, branches: 0, report: 0, training: 0, device: 0, mig: 'none', rush: false },
    custom: [], promo: '', free: {}, freeMonths: 1, host: 'pages', disc: { type: 'pct', value: 0 },
    pay: { method: 'full', fullDisc: true, up: 30, term: 6, interest: false, rate: S.rules.defRate },
    monthly: 'basic', start: todayISO(), notes: ''
  };
  TOGGLES.forEach(k => q.add[k] = false);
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
  const o = merge(base, q);
  if (!Array.isArray(o.secs)) o.secs = [];
  if (!PRESETS[o.type]) o.type = 'other';
  return o;
}
var Q = null; Q = load(K_DRAFT, null); Q = Q ? normQ(Q) : newQuote();
const saveDraft = () => store(K_DRAFT, Q);

/* ---------- promos ---------- */
function promoActive(p, dISO) {
  if (!p.on) return false;
  const d = dISO || todayISO();
  if (!p.start && !p.end) return true;
  if (p.yearly && p.start && p.end) {
    const md = d.slice(5), s = p.start.slice(5), e = p.end.slice(5);
    return s <= e ? (md >= s && md <= e) : (md >= s || md <= e);
  }
  return (!p.start || p.start <= d) && (!p.end || p.end >= d);
}
function promoEnd(p, dISO) {
  if (!p.end) return null;
  if (!p.yearly) return parseD(p.end);
  const d = parseD(dISO || todayISO()), e = parseD(p.end), s = parseD(p.start || p.end);
  let y = d.getFullYear();
  if (s.getMonth() * 100 + s.getDate() > e.getMonth() * 100 + e.getDate() && d.getMonth() * 100 + d.getDate() >= s.getMonth() * 100 + s.getDate()) y++;
  return new Date(y, e.getMonth(), e.getDate());
}
function promoFits(p, q) { return !p.pkgs || !p.pkgs.length || p.pkgs.indexOf(q.pkg) >= 0; }
function promoText(p) { return (p.type === 'percent' ? num(p.value) + '% off ' : fmt(num(p.value)) + ' off ') + APPLIES[p.applies]; }
function curPromo(q) { const p = S.promos.find(x => x.id === q.promo); return p && promoActive(p, q.date) && promoFits(p, q) ? p : null; }
function setPromo(id) {
  const old = S.promos.find(x => x.id === Q.promo);
  if (old) (old.freebies || []).forEach(f => delete Q.free[f]);
  Q.promo = Q.promo === id ? '' : id;
  const p = S.promos.find(x => x.id === Q.promo);
  if (p) (p.freebies || []).forEach(f => Q.free[f] = true);
}

/* ================= calculation ================= */
function calc(q) {
  const R = S.rules, pk = pkgOf(q), it = S.items, a = q.add, lines = [];
  let xDays = 0;
  const line = (g, label, qty, unit, days, note) => { const amount = Math.round(qty * unit); lines.push({ g, label, qty, unit, amount, note }); xDays += (days || 0) * qty; return amount; };

  // package and sections (sections above the package limit are never counted)
  const lim = limitOf(pk), secs = q.secs.slice(0, lim === Infinity ? q.secs.length : lim);
  line('pkg', pk.name + ' package', 1, pk.price, 0, pk.feats);
  const cxs = secs.filter(s => s.cx === 'complex');
  if (cxs.length) line('cx', 'Complex sections: ' + cxs.map(s => s.name).join(', '), cxs.length, num(S.cxPrice), 0);

  // quantities
  COUNTERS.forEach(([k, ik]) => { const n = num(a[k]); if (n > 0) line('add', it[ik].name + (n > 1 ? 's' : ''), n, it[ik].price, it[ik].days); });
  if (a.mig === 'small' && !q.free.migSmall) line('add', it.migSmall.name, 1, it.migSmall.price, it.migSmall.days);
  if (a.mig === 'large') line('add', it.migLarge.name, 1, it.migLarge.price, it.migLarge.days);
  TOGGLES.forEach(k => { if (a[k] && !q.free[k]) line('add', it[k].name, 1, it[k].price, it[k].days); });
  (q.custom || []).forEach(c => { if (c.name || num(c.price)) line('add', c.name || 'Custom item', 1, num(c.price), num(c.days)); });

  // freebies: shown with their value, not charged; build days still count
  const freebies = [];
  FREEBIES.forEach(f => {
    if (!q.free[f.id]) return;
    if (f.id === 'months') { const bp = S.monthly.find(m => m.id === 'basic'); const n = Math.max(1, num(q.freeMonths)); freebies.push({ id: f.id, label: plural(n, 'free month') + ' of the Basic plan', value: (bp ? bp.price : 0) * n }); return; }
    const itm = it[f.id]; if (!itm) return;
    const label = f.id === 'website' ? itm.name + (q.host === 'domain' ? " (on the client's own domain)" : ' (free .pages.dev address)') : f.id === 'user' ? '1 extra user account' : f.id === 'report' ? '1 custom report' : f.id === 'training' ? 'Extra training session' : itm.name;
    freebies.push({ id: f.id, label, value: itm.price });
    xDays += itm.days || 0;
  });

  let list = lines.reduce((s, l) => s + l.amount, 0);
  let rush = 0;
  if (a.rush) { rush = Math.round(list * num(R.rushPct) / 100); lines.push({ g: 'add', label: 'Rush delivery (+' + num(R.rushPct) + '%)', qty: 1, unit: rush, amount: rush }); list += rush; }
  const addonsTotal = list - pk.price;

  // monthly plan
  const mp = S.monthly.find(m => m.id === q.monthly) || S.monthly[0];
  let monthly = mp.price;

  // one promo per quote
  const promo = curPromo(q);
  let promoSave = 0, monthlySave = 0;
  if (promo) {
    const base = promo.applies === 'package' ? pk.price : promo.applies === 'addons' ? addonsTotal : promo.applies === 'monthly' ? monthly : list;
    let v = promo.type === 'percent' ? base * num(promo.value) / 100 : Math.min(num(promo.value), base);
    v = Math.round(Math.max(0, v));
    if (promo.applies === 'monthly') { monthlySave = v; monthly = Math.max(0, monthly - v); } else promoSave = Math.min(v, list);
  }
  const afterPromo = list - promoSave;
  let disc = q.disc.type === 'pct' ? afterPromo * num(q.disc.value) / 100 : num(q.disc.value);
  disc = Math.round(Math.min(Math.max(0, disc), afterPromo));
  const oneTime = afterPromo - disc;

  // payment
  const P = q.pay, inst = P.method === 'inst';
  const fullOff = !inst && P.fullDisc ? Math.round(oneTime * num(R.fullDiscPct) / 100) : 0;   // stacks with the promo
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
  const freeM = q.free.months ? Math.max(1, num(q.freeMonths)) : 0;
  const planStart = addMonths(testEnd, freeM);

  // owner numbers
  const floor = Math.round(list * num(R.floorPct) / 100);
  const cost = Math.round(list * num(R.costPct) / 100);
  const validUntil = addDays(parseD(q.date), num(R.validDays));
  return { pk, lim, secs, lines, freebies, list, rush, addonsTotal, promo, promoSave, monthlySave, disc, oneTime, inst, fullOff, fullTotal,
    upPct, up, bal, term, interest, finance, instBase, instLast, instTotal, payTotal, net, sched, mp, monthly, dmin, dmax, extraDays, buildMax,
    golive, testEnd, freeM, planStart, floor, cost, margin: payTotal - cost, below: net < floor, lowUp: inst && upPct < num(R.minUpWarn),
    validUntil, freeValue: freebies.reduce((s, f) => s + f.value, 0), saved: list - net + freebies.reduce((s, f) => s + f.value, 0) };
}
const buildText = c => c.dmin === c.buildMax ? plural(c.buildMax, 'working day') : c.dmin + ' to ' + c.buildMax + ' working days';

/* ================= rendering: shell ================= */
const TABS = [['quote', 'Quote'], ['saved', 'Saved'], ['promos', 'Promos'], ['settings', 'Settings']];
function render() {
  document.body.className = (UI.dark ? 'dark' : 'light') + (UI.owner ? ' owner' : '') + (UI.page !== 'quote' ? ' nobar' : '');
  $('#tabs').innerHTML = TABS.map(([id, l]) => '<button class="tab' + (UI.page === id ? ' on' : '') + '" data-a="page" data-id="' + id + '">' + l +
    (id === 'saved' && QUOTES.length ? '<span class="n">' + QUOTES.length + '</span>' : '') + '</button>').join('');
  const q = UI.page === 'quote';
  $('#tbA').innerHTML =
    '<div class="seg hide-m"><button class="' + (UI.cur === 'PHP' ? 'on' : '') + '" data-a="cur" data-id="PHP">PHP</button><button class="' + (UI.cur === 'USD' ? 'on' : '') + '" data-a="cur" data-id="USD">USD</button></div>' +
    (q ? '<button class="b" data-a="new">New</button><button class="b" data-a="save">Save</button><button class="b p keep" data-a="pdf">PDF</button>' : '<button class="b p" data-a="page" data-id="quote">Back to quote</button>') +
    '<button class="b ic keep" data-a="menu" aria-label="More">' + ICON.menu + '</button>' + (UI.menu ? menuHTML() : '');
  const v = $('#view');
  v.innerHTML = q ? stepHTML() : UI.page === 'saved' ? savedHTML() : UI.page === 'promos' ? promosHTML() : settingsHTML();
  renderBar();
  syncRanges();
}
function menuHTML() {
  return '<div class="menu">' +
    '<div class="mtabs">' + TABS.map(([id, l]) => '<button class="mi" data-a="page" data-id="' + id + '">' + l + '</button>').join('') + '<div class="msep"></div></div>' +
    '<label class="mi"><span>Show my numbers<small style="display:block">Floor price and margin</small></span><span class="sw"><input type="checkbox" data-a="owner"' + (UI.owner ? ' checked' : '') + '><i></i></span></label>' +
    '<label class="mi">Dark mode<span class="sw"><input type="checkbox" data-a="dark"' + (UI.dark ? ' checked' : '') + '><i></i></span></label>' +
    '<div class="msep"></div>' +
    '<button class="mi" data-a="cur" data-id="' + (UI.cur === 'PHP' ? 'USD' : 'PHP') + '">Show prices in ' + (UI.cur === 'PHP' ? 'USD' : 'PHP') + '</button>' +
    '<button class="mi" data-a="copy">Copy quote as text</button>' +
    '<button class="mi" data-a="export">Export backup</button>' +
    '<button class="mi" data-a="import">Import backup</button>' +
    '<div class="msep"></div><div class="mi" style="cursor:default"><small>Private tool</small><small>' + VER + '</small></div></div>';
}

/* ================= bottom bar ================= */
function renderBar() {
  const bb = $('#bb');
  if (UI.page !== 'quote') { bb.innerHTML = ''; return; }
  const c = calc(Q);
  let big, sub;
  if (c.inst && c.bal > 0) {
    big = fmt(c.instBase) + '<small> /month</small>';
    sub = fmt(c.up) + ' upfront, ' + c.term + ' months, total ' + fmt(c.instTotal) + (c.interest ? '' : ', zero interest');
  } else {
    big = fmt(c.payTotal);
    sub = (c.list > c.payTotal ? 'You save ' + fmt(c.list - c.payTotal) + ' · ' : '') + 'Build ' + c.dmin + ' to ' + c.buildMax + ' days';
  }
  const dots = STEPS.map((s, i) => '<button class="dt' + (UI.step === i + 1 ? ' on' : UI.step > i + 1 ? ' done' : '') + '" data-a="step" data-id="' + (i + 1) + '" title="' + s + '">' + (i + 1) + (UI.step === i + 1 ? '<span>' + s + '</span>' : '') + '</button>').join('');
  bb.innerHTML =
    '<div class="tot" data-a="breakdown" role="button" tabindex="0" title="Show breakdown"><div class="tot-v">' + big + '</div><div class="tot-s">' + sub + '</div></div>' +
    '<div class="ochip own' + (c.below ? ' bad' : '') + '"><span>Floor ' + fmt(c.floor) + '</span><span>Margin ' + fmt(c.margin) + '</span>' + (c.below ? '<b>Below floor</b>' : '') + '</div>' +
    '<div class="sp"></div><div class="dots">' + dots + '</div><div class="sp"></div>' +
    '<button class="b bk" data-a="breakdown">Breakdown</button>' +
    '<button class="b ghost" data-a="back"' + (UI.step === 1 ? ' disabled' : '') + '>Back</button>' +
    (UI.step < 5 ? '<button class="b p" data-a="next">Next</button>' : '<button class="b p" data-a="pdf">Create PDF</button>');
}

/* ================= steps ================= */
function stepHTML() { return '<div class="stage">' + [step1, step2, step3, step4, step5][UI.step - 1]() + '</div>'; }
const fld = (label, k, ph, type) => '<div class="f"><label>' + label + '</label><input class="in" type="' + (type || 'text') + '" data-k="' + k + '" value="' + esc(getPath(Q, k)) + '" placeholder="' + esc(ph || '') + '"></div>';

function step1() {
  const types = Object.entries(PRESETS).map(([k, v]) => '<option value="' + k + '"' + (Q.type === k ? ' selected' : '') + '>' + v[0] + '</option>').join('');
  const pk = S.packages.map(p => {
    const lim = limitOf(p);
    return '<button class="pk' + (Q.pkg === p.id ? ' on' : '') + '" data-a="pkg" data-id="' + p.id + '">' +
      '<div class="pk-h"><span class="pk-n">' + esc(p.name) + '</span><span class="rd"></span></div>' +
      '<div class="pk-t">' + esc(p.tag) + '</div><div class="pk-p">' + fmt(p.price) + '</div>' +
      '<ul><li>' + (lim === Infinity ? 'Unlimited sections' : 'Up to ' + lim + ' sections') + '</li><li>' + plural(p.users, 'user') + ', ' + plural(p.branches, 'branch').replace('branchs', 'branches') + '</li>' +
      '<li>Build in ' + p.dmin + ' to ' + p.dmax + ' days</li><li>1-month test run</li></ul></button>';
  }).join('');
  return '<div class="card blk"><div class="hd"><h2>Client</h2><span class="sub">Quote ' + esc(Q.no) + ' · ' + fmtD(parseD(Q.date)) + '</span></div>' +
    '<div class="g4">' + fld('Client name', 'client.name', 'Full name') + fld('Business name', 'client.biz', 'Business') + fld('Contact', 'client.contact', 'Email or number') +
    '<div class="f"><label>Business type</label><select class="in" data-k="type" data-c="preset">' + types + '</select></div></div></div>' +
    '<div class="card blk"><div class="hd"><h2>Package</h2><span class="sub">The business type suggests sections in the next step.</span></div><div class="g3">' + pk + '</div></div>';
}

function secChip(s, on, full, sug, custom) {
  const cls = 'chip' + (on ? ' on' : '') + (!on && full ? ' dim' : '');
  return '<div class="' + cls + '" role="button" tabindex="0" data-a="sec" data-id="' + s.id + '"><span class="bx"></span>' +
    '<span class="nm">' + esc(s.name) + (sug && !on ? '<span class="dot" title="Suggested for this business type"></span>' : '') + '</span>' +
    (on ? '<span class="lvl' + (s.cx === 'complex' ? ' cx' : '') + '" data-a="lvl" data-id="' + s.id + '" title="Tap to change the level">' + (s.cx === 'complex' ? 'Complex +' + fmt(S.cxPrice) : 'Standard') + '</span>' : '') +
    (custom ? '<span class="x" data-a="secdel" data-id="' + s.id + '" title="Remove">' + ICON.x + '</span>' : '') + '</div>';
}
function step2() {
  const pk = pkgOf(Q), lim = limitOf(pk), n = Q.secs.length, full = n >= lim;
  const sug = PRESETS[Q.type][1];
  const ids = UI.allSecs ? LIB.map(s => s.id) : COMMON.concat(PRESETS[Q.type][2].filter(id => COMMON.indexOf(id) < 0));
  Q.secs.forEach(s => { if (!s.custom && ids.indexOf(s.id) < 0) ids.push(s.id); });
  const chips = ids.map(id => { const on = Q.secs.find(s => s.id === id); return secChip(on || libOf(id), !!on, full, sug.indexOf(id) >= 0, false); })
    .concat(Q.secs.filter(s => s.custom).map(s => secChip(s, true, full, false, true))).join('');
  const np = nextPkg(pk);
  const head = UI.blocked && np
    ? '<div class="banner"><span>' + esc(pk.name) + ' includes up to ' + lim + ' sections. To add more, switch to ' + esc(np.name) + '.</span><span class="row" style="gap:8px"><button class="b ghost" data-a="unblock">Keep ' + esc(pk.name) + '</button><button class="b p" data-a="upgrade">Switch to ' + esc(np.name) + ' (' + fmt(np.price) + ')</button></span></div>'
    : '<div class="hd"><div><h2>Sections</h2><div class="sub">' + (lim === Infinity ? n + ' selected · ' + esc(pk.name) + ' has no limit' : n + ' of ' + lim + ' selected in ' + esc(pk.name)) +
      ' · Complex sections add ' + fmt(S.cxPrice) + ' each · <span class="dot" style="margin:0 4px 0 0"></span>Suggested</div></div>' +
      '<div class="row own-sec" style="gap:8px"><input class="in" style="width:220px" id="ownSec" placeholder="Add your own section"><button class="b" data-a="addsec">Add</button>' +
      '<button class="b ghost" data-a="allsecs">' + (UI.allSecs ? 'Show fewer' : 'Show all') + '</button></div></div>';
  return head + '<div class="gc c3">' + chips + '</div>';
}

function step3() {
  const it = S.items, a = Q.add, pk = pkgOf(Q);
  const subs = { users: 'Package includes ' + plural(pk.users, 'user'), branches: 'Package includes ' + plural(pk.branches, 'branch').replace('branchs', 'branches'), report: '', training: '', device: 'Per machine type' };
  const ctr = ([k, ik]) => '<div class="ctr"><div class="nm">' + it[ik].name.replace(' account', 's').replace('Extra user', 'Extra user') + ' <span class="pr">' + fmt(it[ik].price) + ' each</span>' +
    (subs[k] ? '<small>' + subs[k] + '</small>' : '') + '</div><div class="ctr-c"><button class="b ic" data-a="dec" data-id="' + k + '">−</button><b>' + num(a[k]) + '</b><button class="b ic" data-a="inc" data-id="' + k + '">+</button></div></div>';
  const mig = '<div class="ctr"><div class="nm">Excel data migration</div><div class="seg">' + [['none', 'None'], ['small', 'Small'], ['large', 'Large']].map(([v, l]) =>
    '<button class="' + (a.mig === v ? 'on' : '') + '" data-a="mig" data-id="' + v + '">' + l + '</button>').join('') + '</div></div>';
  const rush = '<div class="ctr"><div class="nm">Rush delivery <span class="pr">+' + num(S.rules.rushPct) + '% price</span><small>Build about ' + (100 - num(S.rules.rushSpeed)) + '% faster</small></div><label class="sw"><input type="checkbox" data-a="rush"' + (a.rush ? ' checked' : '') + '><i></i></label></div>';
  const togs = TOGGLES.map(k => {
    const free = Q.free[k];
    return '<div class="chip' + (a[k] || free ? ' on' : '') + (free ? ' off' : '') + '" role="button" tabindex="0" data-a="tog" data-id="' + k + '"' + (free ? ' title="Included as a freebie"' : '') + '><span class="bx"></span><span class="nm">' + esc(it[k].name) + '</span>' +
      (free ? '<span class="pr free">FREE</span>' : '<span class="pr">' + fmt(it[k].price) + '</span>') + '</div>';
  }).join('');
  const nC = (Q.custom || []).length;
  return '<div class="cols"><div class="blk"><div class="hd"><h2>Quantities and options</h2></div><div class="gc">' + COUNTERS.map(ctr).join('') + mig + rush + '</div></div>' +
    '<div class="blk"><div class="hd"><h2>Add-ons</h2><button class="b" data-a="custom">Custom items' + (nC ? ' (' + nC + ')' : '') + '</button></div><div class="gc c2">' + togs + '</div></div></div>';
}

function step4() {
  const act = S.promos.filter(p => promoActive(p, Q.date));
  const cards = '<button class="pm' + (!curPromo(Q) ? ' on' : '') + '" data-a="promo" data-id=""><b>No promo</b><span>Regular price</span></button>' +
    act.map(p => {
      const fits = promoFits(p, Q), on = Q.promo === p.id && fits, end = promoEnd(p, Q.date);
      return '<button class="pm' + (on ? ' on' : '') + (fits ? '' : ' off') + '" data-a="promo" data-id="' + p.id + '"' + (fits ? '' : ' disabled') + '><b>' + esc(p.name) + '</b><span>' + promoText(p) +
        (fits ? (end ? ' · until ' + fmtD(end) : '') : ' · not for ' + esc(pkgOf(Q).name)) + '</span></button>';
    }).join('');
  const it = S.items, bp = S.monthly.find(m => m.id === 'basic');
  const fb = FREEBIES.map(f => {
    const v = f.id === 'months' ? (bp ? bp.price : 0) : (it[f.id] ? it[f.id].price : 0);
    return '<div class="chip' + (Q.free[f.id] ? ' on' : '') + '" role="button" tabindex="0" data-a="free" data-id="' + f.id + '"><span class="bx"></span><span class="nm">' + esc(f.label) + '</span><span class="pr">' + fmt(v) + (f.id === 'months' ? '/mo' : '') + '</span></div>';
  }).join('');
  const web = Q.free.website || Q.add.website;
  const opts = (web ? '<div class="seg"><button class="' + (Q.host !== 'domain' ? 'on' : '') + '" data-a="host" data-id="pages">Free .pages.dev</button><button class="' + (Q.host === 'domain' ? 'on' : '') + '" data-a="host" data-id="domain">Own domain</button></div>' : '') +
    (Q.free.months ? '<div class="ctr-c"><span class="t13 mu">Free months</span><button class="b ic" data-a="fm" data-id="-1">−</button><b>' + Math.max(1, num(Q.freeMonths)) + '</b><button class="b ic" data-a="fm" data-id="1">+</button></div>' : '');
  return '<div class="blk"><div class="hd"><h2>Promo</h2><span class="sub">One promo per quote. Edit dates and offers in the Promos tab.</span></div><div class="gc c4">' + cards + '</div></div>' +
    '<div class="blk"><div class="hd"><div><h2>Freebies</h2>' + (web && Q.host === 'domain' ? '<div class="sub">Client pays for the domain, about ' + fmt(S.rules.domainYear) + ' a year.</div>' : '') + '</div><div class="row">' + opts + '</div></div><div class="gc c4">' + fb + '</div></div>';
}

function step5() {
  const c = calc(Q), P = Q.pay, R = S.rules, inst = P.method === 'inst';
  let left = '<div class="seg full"><button class="' + (!inst ? 'on' : '') + '" data-a="method" data-id="full">Full payment</button><button class="' + (inst ? 'on' : '') + '" data-a="method" data-id="inst">Installment</button></div>';
  if (!inst) {
    left += '<div class="chip' + (P.fullDisc ? ' on' : '') + '" role="button" tabindex="0" data-a="fulldisc"><span class="bx"></span><span class="nm">Full payment discount (' + num(R.fullDiscPct) + '%)</span><span class="pr">Stacks with the promo</span></div>' +
      '<div class="sum">' + sumLines(c) + '<div class="ln tot"><span>Total to pay</span><span>' + fmt(c.fullTotal) + '</span></div></div>';
  } else {
    left += '<div class="g2"><div><div class="rng-h"><span class="lbl" style="margin:0">Upfront</span><b data-lbl="up">' + c.upPct + '% · ' + fmt(c.up) + '</b></div><input type="range" class="rng" min="0" max="100" step="5" data-k="pay.up" value="' + c.upPct + '"></div>' +
      '<div><div class="rng-h"><span class="lbl" style="margin:0">Term</span><b data-lbl="term">' + plural(c.term, 'month') + '</b></div><input type="range" class="rng" min="3" max="' + Math.max(3, num(R.maxMonths)) + '" step="1" data-k="pay.term" value="' + c.term + '"></div></div>' +
      '<div class="row"><div class="seg"><button class="' + (!P.interest ? 'on' : '') + '" data-a="int" data-id="0">Zero interest</button><button class="' + (P.interest ? 'on' : '') + '" data-a="int" data-id="1">Add interest</button></div>' +
      (P.interest ? '<input class="in sm" type="number" min="0" step="0.5" data-k="pay.rate" value="' + num(P.rate) + '"><span class="t13 mu">% per month on the balance</span>' : '') + '</div>' +
      '<div class="sum">' + (c.bal > 0 ? '<div class="ln"><span>Upfront on signing</span><span>' + fmt(c.up) + '</span></div><div class="ln"><span>' + c.term + ' monthly payments</span><span>' + fmt(c.instBase) + (c.instLast !== c.instBase ? ' (last ' + fmt(c.instLast) + ')' : '') + '</span></div>' +
        (c.interest ? '<div class="ln"><span>Interest included</span><span>' + fmt(c.interest) + '</span></div>' : '') : '<div class="ln"><span>100% upfront is a full payment. Choose Full payment to apply the ' + num(R.fullDiscPct) + '% discount.</span></div>') +
      '<div class="ln tot"><span>Total to pay</span><span>' + fmt(c.instTotal) + '</span></div>' + (c.lowUp ? '<div class="warn">Upfront is below ' + num(R.minUpWarn) + '%.</div>' : '') + '</div>';
  }
  const plans = S.monthly.map(m => '<button class="mp' + (Q.monthly === m.id ? ' on' : '') + '" data-a="plan" data-id="' + m.id + '"><div class="row"><b>' + esc(m.name) + '</b><b>' + (m.price ? fmt(m.price) + '/mo' : '') + '</b></div><span>' + esc(m.desc) + '</span></button>').join('');
  const right = '<div class="hd"><h2>Monthly plan</h2><span class="sub">Starts after the 1-month test run' + (c.freeM ? ' and ' + plural(c.freeM, 'free month') : '') + '</span></div><div class="gc c2">' + plans + '</div>' +
    '<div class="g3"><div class="f"><label>Extra discount</label><div class="row" style="gap:8px"><select class="in" style="width:96px" data-k="disc.type" data-c="re"><option value="pct"' + (Q.disc.type === 'pct' ? ' selected' : '') + '>%</option><option value="amt"' + (Q.disc.type === 'amt' ? ' selected' : '') + '>₱</option></select>' +
    '<input class="in" type="number" min="0" data-k="disc.value" data-c="re" value="' + num(Q.disc.value) + '"></div></div>' + fld('Project start', 'start', '', 'date').replace('data-k="start"', 'data-k="start" data-c="re"') +
    '<div class="f"><label>Note on the quote</label><input class="in" data-k="notes" value="' + esc(Q.notes) + '" placeholder="Optional"></div></div>';
  return '<div class="cols even"><div class="blk"><div class="hd"><h2>Payment</h2></div>' + left + '</div><div class="blk">' + right + '</div></div>';
}
function sumLines(c) {
  let h = '<div class="ln"><span>List price</span><span>' + fmt(c.list) + '</span></div>';
  if (c.promoSave) h += '<div class="ln save"><span>' + esc(c.promo.name) + '</span><span>' + fmt(-c.promoSave) + '</span></div>';
  if (c.disc) h += '<div class="ln save"><span>Extra discount</span><span>' + fmt(-c.disc) + '</span></div>';
  if (c.fullOff) h += '<div class="ln save"><span>Full payment discount (' + num(S.rules.fullDiscPct) + '%)</span><span>' + fmt(-c.fullOff) + '</span></div>';
  return h;
}
function syncRanges() { document.querySelectorAll('.rng').forEach(r => r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%')); }

/* ================= breakdown modal ================= */
function breakdownHTML() {
  const c = calc(Q);
  let h = '<div class="bk-h">What is included</div><div class="sum">' + c.lines.map(l => '<div class="ln"><span>' + esc(l.label) + (l.qty > 1 && l.g !== 'cx' ? ' × ' + l.qty : '') + (l.g === 'cx' ? ' (' + l.qty + ' × ' + fmt(l.unit) + ')' : '') + '</span><span>' + fmt(l.amount) + '</span></div>').join('') +
    c.freebies.map(f => '<div class="ln save"><span>' + esc(f.label) + '</span><span>FREE (' + fmt(f.value) + ')</span></div>').join('') +
    '<div class="ln tot"><span>List price</span><span>' + fmt(c.list) + '</span></div></div>';
  h += '<div class="bk-h">Price</div><div class="sum">' + sumLines(c).replace(/^<div class="ln"><span>List price.*?<\/div>/, '') +
    (c.inst ? (c.interest ? '<div class="ln"><span>Installment interest</span><span>' + fmt(c.interest) + '</span></div>' : '') + '<div class="ln tot"><span>Total (installment)</span><span>' + fmt(c.instTotal) + '</span></div>'
      : '<div class="ln tot"><span>Total (full payment)</span><span>' + fmt(c.fullTotal) + '</span></div>') +
    (c.saved > 0 ? '<div class="ln save"><span>Client saves (discounts and freebies)</span><span>' + fmt(c.saved) + '</span></div>' : '') + '</div>';
  if (c.inst && c.bal > 0) h += '<div class="bk-h">Payment schedule</div><div class="sum">' + c.sched.map(s => '<div class="ln"><span>' + s.label + ' · ' + fmtD(s.date) + '</span><span>' + fmt(s.amount) + '</span></div>').join('') + '</div>';
  h += '<div class="bk-h">Timeline</div><div class="sum"><div class="ln"><span>Build time</span><span>' + buildText(c) + (c.extraDays ? ' (package ' + c.dmin + ' to ' + c.dmax + ' + ' + c.extraDays + ' for add-ons)' : '') + '</span></div>' +
    '<div class="ln"><span>Target go-live</span><span>' + fmtD(c.golive) + '</span></div><div class="ln"><span>Test run until</span><span>' + fmtD(c.testEnd) + '</span></div>' +
    '<div class="ln"><span>Monthly plan</span><span>' + (c.mp.price ? esc(c.mp.name) + ' ' + fmt(c.monthly) + '/mo from ' + fmtD(c.planStart) : 'None') + '</span></div></div>';
  h += '<div class="own" style="flex-direction:column;gap:8px"><div class="bk-h">My numbers</div><div class="sum"><div class="ln"><span>Floor (' + num(S.rules.floorPct) + '% of list)</span><span>' + fmt(c.floor) + '</span></div>' +
    '<div class="ln"><span>Estimated cost (' + num(S.rules.costPct) + '%)</span><span>' + fmt(c.cost) + '</span></div><div class="ln"><span>Margin</span><span>' + fmt(c.margin) + '</span></div>' +
    (c.interest ? '<div class="ln"><span>Interest income</span><span>' + fmt(c.interest) + '</span></div>' : '') + (c.below ? '<div class="warn">This price is below your floor.</div>' : '') + '</div></div>';
  return h;
}
function modal(title, body, foot, small) {
  const m = $('#mdl');
  m.innerHTML = '<div class="box' + (small ? ' sm' : '') + '"><div class="mh"><h2>' + title + '</h2><button class="b ic ghost" data-a="close" aria-label="Close">' + ICON.x + '</button></div><div class="mb">' + body + '</div>' +
    (foot ? '<div class="mf">' + foot + '</div>' : '') + '</div>';
  m.classList.add('show');
}
const closeModal = () => { $('#mdl').classList.remove('show'); $('#mdl').innerHTML = ''; };
let confirmFn = null;
function ask(title, text, okLabel, fn) { confirmFn = fn; modal(title, '<p>' + text + '</p>', '<button class="b ghost" data-a="close">Cancel</button><button class="b p" data-a="ok">' + okLabel + '</button>', true); }

function customHTML() {
  const rows = (Q.custom || []).map((c, i) => '<div class="row" style="gap:8px"><input class="in" data-ck="' + i + '.name" value="' + esc(c.name) + '" placeholder="Item name"><input class="in sm" type="number" min="0" data-ck="' + i + '.price" value="' + num(c.price) + '" placeholder="Price">' +
    '<input class="in" style="width:96px" type="number" min="0" data-ck="' + i + '.days" value="' + num(c.days) + '" title="Build days"><button class="b ic ghost danger" data-a="cdel" data-id="' + i + '">' + ICON.x + '</button></div>').join('');
  return '<p class="note">Add anything not in the list. Columns: name, price, extra build days.</p>' + (rows || '<p class="mu">No custom items yet.</p>') + '<div><button class="b" data-a="cadd">Add item</button></div>';
}

/* ================= saved quotes ================= */
function savedHTML() {
  const rows = QUOTES.slice().sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || '')).map(q => {
    const c = calc(normQ(q));
    return '<tr><td><b>' + esc(q.no) + '</b><div class="t13 mu">' + fmtD(parseD(q.date)) + '</div></td><td>' + esc(q.client.name || 'No name') + '<div class="t13 mu">' + esc(q.client.biz || '') + '</div></td>' +
      '<td>' + esc(c.pk.name) + '</td><td class="r"><b>' + fmt(c.payTotal) + '</b><div class="t13 mu">' + (c.inst ? 'Installment, ' + c.term + ' mo' : 'Full payment') + '</div></td>' +
      '<td><div class="acts"><button class="b p" data-a="open" data-id="' + q.id + '">Open</button><button class="b" data-a="dup" data-id="' + q.id + '">Duplicate</button><button class="b ic ghost danger" data-a="del" data-id="' + q.id + '" title="Delete">' + ICON.x + '</button></div></td></tr>';
  }).join('');
  return '<div class="wrap blk"><div class="hd"><div><h2>Saved quotes</h2><div class="sub">Saved on this device only. Use Export backup to copy them to another device.</div></div><div class="row" style="gap:8px"><button class="b" data-a="import">Import backup</button><button class="b" data-a="export">Export backup</button></div></div>' +
    '<div class="card" style="padding:8px 16px">' + (rows ? '<table class="tbl rsp"><thead><tr><th>Quote</th><th>Client</th><th>Package</th><th class="r">Total</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' : '<div class="empty">No saved quotes yet. Build a quote and press Save.</div>') + '</div></div>';
}

/* ================= promos ================= */
function promosHTML() {
  const rows = S.promos.map(p => {
    const act = promoActive(p, todayISO()), end = promoEnd(p);
    const dates = !p.start && !p.end ? 'Any time' : (p.start ? fmtD(parseD(p.start)).replace(p.yearly ? /, \d{4}/ : /$^/, '') : '') + ' to ' + (p.end ? fmtD(parseD(p.end)).replace(p.yearly ? /, \d{4}/ : /$^/, '') : '') + (p.yearly ? ', every year' : '');
    return '<tr><td><b>' + esc(p.name) + '</b>' + (p.note ? '<div class="t13 mu">' + esc(p.note) + '</div>' : '') + '</td><td>' + dates + '</td><td>' + promoText(p) +
      (p.freebies && p.freebies.length ? '<div class="t13 mu">Freebies: ' + p.freebies.map(f => (FREEBIES.find(x => x.id === f) || { label: f }).label).join(', ') + '</div>' : '') + '</td>' +
      '<td>' + (p.on ? (act ? '<span class="tag g">Active now</span>' : '<span class="tag">Scheduled</span>') : '<span class="tag">Off</span>') + '</td>' +
      '<td><div class="acts"><span class="sw" title="On or off"><input type="checkbox" data-a="ptog" data-id="' + p.id + '"' + (p.on ? ' checked' : '') + '><i></i></span><button class="b" data-a="pedit" data-id="' + p.id + '">Edit</button></div></td></tr>';
  }).join('');
  return '<div class="wrap blk"><div class="hd"><div><h2>Promos</h2><div class="sub">Only one promo applies per quote. Promos marked every year repeat on the same dates.</div></div><button class="b p" data-a="pnew">Add promo</button></div>' +
    '<div class="card" style="padding:8px 16px"><table class="tbl rsp"><thead><tr><th>Promo</th><th>Dates</th><th>Offer</th><th>Status</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
}
let PE = null;
function promoForm() {
  const p = PE;
  const pk = S.packages.map(x => '<div class="chip' + (p.pkgs.indexOf(x.id) >= 0 ? ' on' : '') + '" role="button" tabindex="0" data-a="pepkg" data-id="' + x.id + '"><span class="bx"></span><span class="nm">' + esc(x.name) + '</span></div>').join('');
  const fb = FREEBIES.map(f => '<div class="chip' + (p.freebies.indexOf(f.id) >= 0 ? ' on' : '') + '" role="button" tabindex="0" data-a="pefree" data-id="' + f.id + '"><span class="bx"></span><span class="nm">' + esc(f.label) + '</span></div>').join('');
  return '<div class="g2"><div class="f"><label>Promo name</label><input class="in" data-pe="name" value="' + esc(p.name) + '"></div><div class="f"><label>Condition shown on the quote</label><input class="in" data-pe="note" value="' + esc(p.note) + '" placeholder="Optional"></div></div>' +
    '<div class="g3"><div class="f"><label>Start date</label><input class="in" type="date" data-pe="start" value="' + esc(p.start) + '"></div><div class="f"><label>End date</label><input class="in" type="date" data-pe="end" value="' + esc(p.end) + '"></div>' +
    '<div class="f"><label>Repeat</label><select class="in" data-pe="yearly"><option value="0"' + (!p.yearly ? ' selected' : '') + '>Once</option><option value="1"' + (p.yearly ? ' selected' : '') + '>Every year</option></select></div></div>' +
    '<p class="note">Leave both dates empty for a promo you can use any time.</p>' +
    '<div class="g3"><div class="f"><label>Discount type</label><select class="in" data-pe="type"><option value="percent"' + (p.type === 'percent' ? ' selected' : '') + '>Percent</option><option value="fixed"' + (p.type === 'fixed' ? ' selected' : '') + '>Fixed amount (PHP)</option></select></div>' +
    '<div class="f"><label>Value</label><input class="in" type="number" min="0" data-pe="value" value="' + num(p.value) + '"></div>' +
    '<div class="f"><label>Applies to</label><select class="in" data-pe="applies">' + Object.entries(APPLIES).map(([k, v]) => '<option value="' + k + '"' + (p.applies === k ? ' selected' : '') + '>' + v.charAt(0).toUpperCase() + v.slice(1) + '</option>').join('') + '</select></div></div>' +
    '<div class="f"><label>Packages (none selected = all packages)</label><div class="gc c3">' + pk + '</div></div>' +
    '<div class="f"><label>Freebies included</label><div class="gc c2">' + fb + '</div></div>';
}
function openPromo(id) {
  const p = id ? S.promos.find(x => x.id === id) : null;
  PE = clone(p || { id: 'p' + Date.now(), name: '', on: true, yearly: false, start: '', end: '', type: 'percent', value: 10, applies: 'onetime', pkgs: [], freebies: [], note: '' });
  PE.pkgs = PE.pkgs || []; PE.freebies = PE.freebies || [];
  modal(p ? 'Edit promo' : 'Add promo', promoForm(), (p ? '<button class="b ghost danger" data-a="pdel" style="margin-right:auto">Delete</button>' : '') + '<button class="b ghost" data-a="close">Cancel</button><button class="b p" data-a="psave">Save promo</button>');
}

/* ================= settings ================= */
const STABS = [['packages', 'Packages'], ['addons', 'Add-on prices'], ['plans', 'Monthly plans'], ['rules', 'Rules']];
const sIn = (label, path, type, extra) => '<div class="f"><label>' + label + '</label><input class="in" type="' + (type || 'number') + '" data-s="' + path + '" value="' + esc(getPath(S, path)) + '"' + (extra || '') + '></div>';
function settingsHTML() {
  let body = '';
  if (UI.stab === 'packages') {
    body = '<div class="g3">' + S.packages.map((p, i) => '<div class="card blk"><h2>' + esc(p.name) + '</h2>' +
      sIn('Name', 'packages.' + i + '.name', 'text') + sIn('Tagline', 'packages.' + i + '.tag', 'text') +
      '<div class="g2">' + sIn('Price (PHP)', 'packages.' + i + '.price') + sIn('Section limit (0 = unlimited)', 'packages.' + i + '.sections') + '</div>' +
      '<div class="g2">' + sIn('Users included', 'packages.' + i + '.users') + sIn('Branches included', 'packages.' + i + '.branches') + '</div>' +
      '<div class="g2">' + sIn('Build days, from', 'packages.' + i + '.dmin') + sIn('Build days, to', 'packages.' + i + '.dmax') + '</div>' +
      '<div class="f"><label>Features on the quote</label><textarea class="in" rows="3" data-s="packages.' + i + '.feats">' + esc(p.feats) + '</textarea></div></div>').join('') + '</div>';
  } else if (UI.stab === 'addons') {
    body = '<div class="card" style="padding:8px 16px"><table class="tbl"><thead><tr><th>Item</th><th>Price (PHP)</th><th>Extra build days</th></tr></thead><tbody>' +
      '<tr><td>Complex section (each)</td><td><input class="in sm" type="number" data-s="cxPrice" value="' + num(S.cxPrice) + '"></td><td class="mu t13">Within the package build time</td></tr>' +
      Object.keys(S.items).map(k => '<tr><td>' + esc(S.items[k].name) + '</td><td><input class="in sm" type="number" data-s="items.' + k + '.price" value="' + num(S.items[k].price) + '"></td><td><input class="in sm" type="number" step="0.5" data-s="items.' + k + '.days" value="' + num(S.items[k].days) + '"></td></tr>').join('') + '</tbody></table></div>';
  } else if (UI.stab === 'plans') {
    body = '<div class="card" style="padding:8px 16px"><table class="tbl"><thead><tr><th>Plan</th><th>Price per month (PHP)</th><th>What it includes</th></tr></thead><tbody>' +
      S.monthly.map((m, i) => '<tr><td><input class="in" data-s="monthly.' + i + '.name" value="' + esc(m.name) + '"></td><td><input class="in sm" type="number" data-s="monthly.' + i + '.price" value="' + num(m.price) + '"></td><td><input class="in" data-s="monthly.' + i + '.desc" value="' + esc(m.desc) + '"></td></tr>').join('') + '</tbody></table></div>';
  } else {
    const R = [['floorPct', 'Floor price (% of list price)'], ['costPct', 'Estimated cost (% of list price)'], ['fullDiscPct', 'Full payment discount (%)'], ['validDays', 'Quote valid for (days)'],
      ['testDays', 'Test run (days)'], ['maxMonths', 'Longest installment (months)'], ['defRate', 'Default interest (% per month)'], ['minUpWarn', 'Warn if upfront is below (%)'],
      ['rushPct', 'Rush price increase (%)'], ['rushSpeed', 'Rush build time (% of normal)'], ['usdRate', 'PHP per 1 USD'], ['domainYear', 'Own domain, yearly cost (PHP)']];
    body = '<div class="card"><div class="g4">' + R.map(([k, l]) => sIn(l, 'rules.' + k)).join('') + '</div></div>' +
      '<div class="row"><button class="b danger" data-a="reset">Reset all prices to the suggested values</button><span class="note">Saved quotes and promos are kept.</span></div>';
  }
  return '<div class="wrap blk"><div class="hd"><div><h2>Settings</h2><div class="sub">Changes save automatically on this device.</div></div><div class="stabs">' +
    STABS.map(([id, l]) => '<button class="b' + (UI.stab === id ? ' p' : '') + '" data-a="stab" data-id="' + id + '">' + l + '</button>').join('') + '</div></div>' + body + '</div>';
}

/* ================= text and PDF ================= */
function quoteText() {
  const c = calc(Q), L = [];
  L.push('Quotation ' + Q.no + ' | LedgeRays Systems');
  if (Q.client.name || Q.client.biz) L.push('For: ' + [Q.client.name, Q.client.biz].filter(Boolean).join(', '));
  L.push('');
  L.push(c.pk.name + ' package: ' + fmt(c.pk.price));
  if (c.secs.length) L.push('Sections: ' + c.secs.map(s => s.name).join(', '));
  c.lines.filter(l => l.g !== 'pkg').forEach(l => L.push(l.label + (l.qty > 1 && l.g !== 'cx' ? ' x' + l.qty : '') + ': ' + fmt(l.amount)));
  c.freebies.forEach(f => L.push(f.label + ': FREE'));
  L.push('List price: ' + fmt(c.list));
  if (c.promoSave) L.push(c.promo.name + ': -' + fmt(c.promoSave));
  if (c.disc) L.push('Extra discount: -' + fmt(c.disc));
  if (!c.inst) { if (c.fullOff) L.push('Full payment discount: -' + fmt(c.fullOff)); L.push('Total (full payment): ' + fmt(c.fullTotal)); }
  else L.push('Installment: ' + fmt(c.up) + ' upfront, then ' + fmt(c.instBase) + ' a month for ' + c.term + ' months. Total ' + fmt(c.instTotal) + (c.interest ? ' (includes ' + fmt(c.interest) + ' interest)' : ' (zero interest)'));
  L.push('Build time: ' + buildText(c) + ', plus a 1-month test run');
  if (c.mp.price) L.push('Monthly plan: ' + c.mp.name + ' ' + fmt(c.monthly) + ' a month, starting after the test run');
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
  const hasDisc = c.promoSave || c.disc || c.fullOff;
  if (hasDisc) rows += tr('List price', '', '', fmt(c.list), 'sub');
  if (c.promoSave) rows += tr(esc(c.promo.name), '', '', fmt(-c.promoSave), 'disc');
  if (c.disc) rows += tr('Special discount', '', '', fmt(-c.disc), 'disc');
  if (c.fullOff) rows += tr('Full payment discount (' + num(R.fullDiscPct) + '%)', '', '', fmt(-c.fullOff), 'disc');
  if (c.interest) rows += tr('Installment interest', '', '', fmt(c.interest));
  rows += tr(c.inst ? 'Total (installment)' : 'Total (full payment)', '', '', fmt(c.payTotal), 'total');

  let pay;
  if (c.inst && c.bal > 0) {
    pay = '<div class="pq-h">Payment schedule</div><div class="pq-grid" style="grid-template-rows:repeat(' + Math.ceil(c.sched.length / 2) + ',auto)">' + c.sched.map(s => '<div><span>' + s.label + ' · ' + fmtD(s.date) + '</span><b>' + fmt(s.amount) + '</b></div>').join('') + '</div>';
  } else {
    pay = '<div class="pq-h">Payment</div><table class="pq-mini"><tr><td>Full payment on signing</td><td class="r"><b>' + fmt(c.fullTotal) + '</b></td></tr>' +
      (c.list > c.fullTotal ? '<tr><td>Total savings</td><td class="r">' + fmt(c.list - c.fullTotal) + '</td></tr>' : '') + '</table>';
  }
  const tl = '<div class="pq-h">Timeline</div><table class="pq-mini"><tr><td>Project start</td><td class="r">' + fmtD(parseD(q.start)) + '</td></tr>' +
    '<tr><td>Build time</td><td class="r">' + buildText(c) + '</td></tr><tr><td>Target go-live</td><td class="r">' + fmtD(c.golive) + '</td></tr>' +
    '<tr><td>Test run until</td><td class="r">' + fmtD(c.testEnd) + '</td></tr>' +
    '<tr><td>Monthly plan</td><td class="r">' + (c.mp.price ? esc(c.mp.name) + ', ' + fmt(c.monthly) + '/mo from ' + fmtD(c.planStart) : 'None') + '</td></tr></table>';

  const terms = ['This quotation is valid until ' + fmtD(c.validUntil) + '.',
    'Build time is counted in working days from the project start.',
    'The 1-month test run covers bug fixes, small items missed during planning, adjustments to forms and reports, and staff training.'];
  if (c.mp.price) terms.push(esc(c.mp.name) + ' monthly plan: ' + esc(c.mp.desc).toLowerCase() + '.');
  if (c.promo) { const e = promoEnd(c.promo, q.date); terms.push(esc(c.promo.name) + (c.promo.note ? ': ' + esc(c.promo.note).replace(/\.$/, '') : '') + (e ? ', valid until ' + fmtD(e) : '') + '.'); }
  if ((q.free.website || q.add.website) && q.host === 'domain') terms.push("The website will use the client's own domain. The domain is paid by the client, about " + fmt(R.domainYear) + ' a year.');
  if (q.notes) terms.push(esc(q.notes));

  return '<div class="pq">' +
    '<div class="pq-top"><div class="pq-brand"><img src="LedgeRays-Icon-Transparent.png" alt="" onerror="this.remove()"><div><b>Ledge<em>Rays</em> <span>Systems</span></b><small>Custom systems for any business</small></div></div>' +
    '<div class="pq-t"><h1>Quotation</h1><div>' + esc(q.no) + '</div><div>' + fmtD(parseD(q.date)) + '</div></div></div>' +
    '<div class="pq-meta"><div class="pq-box"><div class="pq-k">Prepared for</div><b>' + esc(cl.name) + '</b>' + (cl.biz ? '<div>' + esc(cl.biz) + '</div>' : '') + (cl.contact ? '<div>' + esc(cl.contact) + '</div>' : '') + '</div>' +
    '<div class="pq-box"><div class="pq-k">Quotation details</div><div>Package: <b>' + esc(c.pk.name) + '</b></div><div>Payment: ' + (c.inst ? 'Installment, ' + plural(c.term, 'month') : 'Full payment') + '</div><div>Valid until ' + fmtD(c.validUntil) + '</div></div></div>' +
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
  Promise.all(imgs.map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 1500); }))).then(() => {
    window.print();
    setTimeout(() => { document.title = t; }, 500);
  });
}
function printQuote() {
  if (!Q.client.name.trim()) { ask('Client name is empty', 'The PDF will show an empty "Prepared for" box. Create the PDF anyway?', 'Create PDF', doPrint); return; }
  doPrint();
}

/* ================= backup ================= */
function exportBackup() {
  const data = { app: 'LedgeRays Quote Builder', version: VER, exported: new Date().toISOString(), settings: S, quotes: QUOTES };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'LedgeRays-Quotes-Backup-' + todayISO() + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  toast('Backup downloaded');
}
function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => {
    const f = inp.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d.settings || !Array.isArray(d.quotes)) throw new Error('bad');
        S = merge(DEFAULTS, d.settings); saveS();
        const ids = QUOTES.map(q => q.id); d.quotes.forEach(q => { if (ids.indexOf(q.id) < 0) QUOTES.push(q); }); saveQs();
        render(); toast('Backup imported');
      } catch (e) { toast('This file is not a Quote Builder backup'); }
    };
    r.readAsText(f);
  };
  inp.click();
}

/* ================= actions ================= */
function go(step) { UI.step = Math.min(5, Math.max(1, step)); UI.blocked = null; saveUI(); render(); }
function changed() { saveDraft(); render(); }
const ACT = {
  page: el => { UI.page = el.dataset.id; UI.menu = false; saveUI(); render(); },
  menu: () => { UI.menu = !UI.menu; render(); },
  cur: el => { UI.cur = el.dataset.id; UI.menu = false; saveUI(); render(); },
  owner: el => { UI.owner = el.checked; saveUI(); render(); },
  dark: el => { UI.dark = el.checked; saveUI(); render(); },
  step: el => go(num(el.dataset.id)),
  next: () => go(UI.step + 1),
  back: () => go(UI.step - 1),
  pkg: el => {
    Q.pkg = el.dataset.id;
    const lim = limitOf(pkgOf(Q));
    if (Q.secs.length > lim) { Q.secs = Q.secs.slice(0, lim); toast(pkgOf(Q).name + ' includes up to ' + lim + ' sections. The first ' + lim + ' were kept.'); }
    if (Q.promo && !curPromo(Q)) { setPromo(Q.promo); toast('The promo does not apply to this package and was removed.'); }
    changed();
  },
  sec: el => {
    const id = el.dataset.id, i = Q.secs.findIndex(s => s.id === id);
    if (i >= 0) { Q.secs.splice(i, 1); UI.blocked = null; return changed(); }
    const pk = pkgOf(Q);
    if (Q.secs.length >= limitOf(pk)) { UI.blocked = id; if (!nextPkg(pk)) toast(pk.name + ' includes up to ' + limitOf(pk) + ' sections.'); return render(); }
    const s = libOf(id); Q.secs.push({ id, name: s.name, cx: s.cx }); changed();
  },
  lvl: el => { const s = Q.secs.find(x => x.id === el.dataset.id); if (s) s.cx = s.cx === 'complex' ? 'standard' : 'complex'; changed(); },
  secdel: el => { Q.secs = Q.secs.filter(s => s.id !== el.dataset.id); UI.blocked = null; changed(); },
  addsec: () => {
    const v = ($('#ownSec').value || '').trim(); if (!v) return toast('Type a section name first');
    if (Q.secs.length >= limitOf(pkgOf(Q))) { UI.blocked = 'own'; UI.pendingName = v; return render(); }
    Q.secs.push({ id: 'c' + Date.now(), name: v, cx: 'standard', custom: true }); changed();
  },
  allsecs: () => { UI.allSecs = !UI.allSecs; render(); },
  unblock: () => { UI.blocked = null; render(); },
  upgrade: () => {
    const np = nextPkg(pkgOf(Q)); if (!np) return;
    const pend = UI.blocked; Q.pkg = np.id; UI.blocked = null;
    if (pend === 'own' && UI.pendingName) Q.secs.push({ id: 'c' + Date.now(), name: UI.pendingName, cx: 'standard', custom: true });
    else if (pend && libOf(pend)) Q.secs.push({ id: pend, name: libOf(pend).name, cx: libOf(pend).cx });
    if (Q.promo && !curPromo(Q)) setPromo(Q.promo);
    toast('Switched to ' + np.name); changed();
  },
  inc: el => { Q.add[el.dataset.id] = num(Q.add[el.dataset.id]) + 1; changed(); },
  dec: el => { Q.add[el.dataset.id] = Math.max(0, num(Q.add[el.dataset.id]) - 1); changed(); },
  mig: el => { Q.add.mig = el.dataset.id; changed(); },
  rush: el => { Q.add.rush = el.checked; changed(); },
  tog: el => { const k = el.dataset.id; if (Q.free[k]) return toast('This is included as a freebie in step 4'); Q.add[k] = !Q.add[k]; changed(); },
  custom: () => modal('Custom items', customHTML(), '<button class="b p" data-a="close">Done</button>'),
  cadd: () => { Q.custom.push({ name: '', price: 0, days: 0 }); saveDraft(); $('#mdl .mb').innerHTML = customHTML(); renderBar(); },
  cdel: el => { Q.custom.splice(num(el.dataset.id), 1); saveDraft(); $('#mdl .mb').innerHTML = customHTML(); renderBar(); },
  promo: el => { const id = el.dataset.id; if (!id) { setPromo(Q.promo); } else setPromo(id); changed(); },
  free: el => { const k = el.dataset.id; if (Q.free[k]) delete Q.free[k]; else { Q.free[k] = true; if (k === 'migSmall' && Q.add.mig === 'small') Q.add.mig = 'none'; } changed(); },
  host: el => { Q.host = el.dataset.id; changed(); },
  fm: el => { Q.freeMonths = Math.min(12, Math.max(1, num(Q.freeMonths) + num(el.dataset.id))); changed(); },
  method: el => { Q.pay.method = el.dataset.id; changed(); },
  fulldisc: () => { Q.pay.fullDisc = !Q.pay.fullDisc; changed(); },
  int: el => { Q.pay.interest = el.dataset.id === '1'; if (Q.pay.interest && !num(Q.pay.rate)) Q.pay.rate = S.rules.defRate; changed(); },
  plan: el => { Q.monthly = el.dataset.id; changed(); },
  breakdown: () => modal('Breakdown · ' + esc(Q.no), breakdownHTML(), '<button class="b" data-a="copy">Copy as text</button><button class="b p" data-a="pdf">Create PDF</button>'),
  pdf: () => { closeModal(); printQuote(); },
  copy: () => {
    const t = quoteText();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Quote copied as text'), () => {
      const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Quote copied as text'); } catch (e) { toast('Copy did not work on this browser'); } ta.remove();
    });
    UI.menu = false; render();
  },
  save: () => {
    Q.savedAt = new Date().toISOString();
    const i = QUOTES.findIndex(x => x.id === Q.id);
    if (i >= 0) QUOTES[i] = clone(Q); else QUOTES.push(clone(Q));
    saveQs(); saveDraft(); render(); toast('Quote ' + Q.no + ' saved on this device');
  },
  new: () => ask('Start a new quote?', 'Anything not saved in the current quote will be cleared.', 'New quote', () => { Q = newQuote(); UI.step = 1; UI.page = 'quote'; changed(); }),
  open: el => { const q = QUOTES.find(x => x.id === el.dataset.id); if (!q) return; Q = normQ(clone(q)); UI.page = 'quote'; UI.step = 1; saveUI(); changed(); },
  dup: el => { const q = QUOTES.find(x => x.id === el.dataset.id); if (!q) return; Q = normQ(clone(q)); Q.id = 'q' + Date.now(); Q.no = ''; Q.no = quoteNo(); Q.date = todayISO(); delete Q.savedAt; UI.page = 'quote'; UI.step = 1; saveUI(); changed(); toast('Copied as ' + Q.no); },
  del: el => ask('Delete this quote?', 'It will be removed from this device.', 'Delete', () => { QUOTES = QUOTES.filter(x => x.id !== el.dataset.id); saveQs(); render(); }),
  ok: () => { const f = confirmFn; confirmFn = null; closeModal(); if (f) f(); },
  close: () => { closeModal(); render(); },
  export: () => { UI.menu = false; exportBackup(); render(); },
  import: () => { UI.menu = false; render(); importBackup(); },
  ptog: el => { const p = S.promos.find(x => x.id === el.dataset.id); if (p) p.on = el.checked; saveS(); render(); },
  pedit: el => openPromo(el.dataset.id),
  pnew: () => openPromo(null),
  pepkg: el => { const a = PE.pkgs, i = a.indexOf(el.dataset.id); if (i >= 0) a.splice(i, 1); else a.push(el.dataset.id); $('#mdl .mb').innerHTML = promoForm(); },
  pefree: el => { const a = PE.freebies, i = a.indexOf(el.dataset.id); if (i >= 0) a.splice(i, 1); else a.push(el.dataset.id); $('#mdl .mb').innerHTML = promoForm(); },
  psave: () => {
    if (!PE.name.trim()) return toast('Give the promo a name');
    if (PE.start && PE.end && PE.start > PE.end && !PE.yearly) return toast('The end date is before the start date');
    const i = S.promos.findIndex(x => x.id === PE.id); if (i >= 0) S.promos[i] = PE; else S.promos.push(PE);
    saveS(); closeModal(); render(); toast('Promo saved');
  },
  pdel: () => { const id = PE.id; closeModal(); ask('Delete this promo?', 'It will be removed from the list.', 'Delete', () => { S.promos = S.promos.filter(x => x.id !== id); if (Q.promo === id) Q.promo = ''; saveS(); changed(); }); },
  stab: el => { UI.stab = el.dataset.id; saveUI(); render(); },
  reset: () => ask('Reset prices?', 'Packages, add-on prices, monthly plans and rules go back to the suggested values. Saved quotes and promos are kept.', 'Reset', () => {
    const promos = S.promos; S = clone(DEFAULTS); S.promos = promos; saveS(); render(); toast('Prices reset');
  })
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el) { if (UI.menu && !e.target.closest('.menu')) { UI.menu = false; render(); } if (e.target.id === 'mdl') closeModal(); return; }
  if (UI.menu && !el.closest('.menu') && el.dataset.a !== 'menu') UI.menu = false;
  if (el.tagName === 'INPUT' && el.type === 'checkbox' && e.type === 'click') { const f = ACT[el.dataset.a]; if (f) f(el, e); return; }
  if (el.disabled) return;
  const f = ACT[el.dataset.a]; if (f) { e.preventDefault(); f(el, e); }
});
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'o' || e.key === 'O')) { e.preventDefault(); UI.owner = !UI.owner; saveUI(); render(); toast(UI.owner ? 'My numbers shown' : 'My numbers hidden'); return; }
  if (e.key === 'Escape') { if ($('#mdl').classList.contains('show')) closeModal(); else if (UI.menu) { UI.menu = false; render(); } return; }
  const t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute && t.getAttribute('role') === 'button') { e.preventDefault(); t.click(); return; }
  if (e.key === 'Enter' && t.id === 'ownSec') { e.preventDefault(); ACT.addsec(); }
});
function inputVal(el) { return el.type === 'number' || el.type === 'range' ? num(el.value) : el.value; }
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.k) {
    setPath(Q, el.dataset.k, inputVal(el)); saveDraft();
    if (el.type === 'range') {
      const c = calc(Q), lb = document.querySelector('[data-lbl="' + el.dataset.k.split('.').pop() + '"]');
      if (lb) lb.textContent = el.dataset.k === 'pay.up' ? c.upPct + '% · ' + fmt(c.up) : plural(c.term, 'month');
      syncRanges();
    }
    renderBar();
  } else if (el.dataset.ck) {
    const [i, k] = el.dataset.ck.split('.'); if (Q.custom[i]) Q.custom[i][k] = k === 'name' ? el.value : num(el.value); saveDraft(); renderBar();
  } else if (el.dataset.pe) {
    PE[el.dataset.pe] = el.dataset.pe === 'value' ? num(el.value) : el.dataset.pe === 'yearly' ? el.value === '1' : el.value;
  } else if (el.dataset.s) {
    setPath(S, el.dataset.s, el.type === 'number' ? num(el.value) : el.value); saveS();
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.k && el.type !== 'range') {
    setPath(Q, el.dataset.k, inputVal(el));
    if (el.dataset.c === 'preset') { applyPreset(Q, el.value); toast('Sections suggested for ' + PRESETS[Q.type][0]); }
    if (el.dataset.c === 're' || el.dataset.c === 'preset' || el.type === 'number' || el.tagName === 'SELECT') changed(); else saveDraft();
  } else if (el.dataset.k && el.type === 'range') { changed(); }
  else if (el.dataset.s) { toast('Saved'); }
});
render();
