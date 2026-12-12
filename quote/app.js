/* LedgeRays Systems - Private Quote Builder V1.1.1
   Data stays on this device (localStorage). Protect this folder with Cloudflare Access. */
'use strict';
const VER = 'V1.1.1';
const K_SET = 'lrq_settings_v1', K_QUOTES = 'lrq_quotes_v1', K_DRAFT = 'lrq_draft_v1', K_UI = 'lrq_ui_v1';

/* ---------- defaults (suggested prices, editable in Settings) ---------- */
const DEFAULTS = {
  packages: [
    { id: 'starter', name: 'Starter', tag: 'For small businesses', price: 35000, sections: 3, users: 1, branches: 1, dmin: 1, dmax: 3,
      feats: 'Main dashboard, up to 3 sections, basic reports, works on any device, 1 user account' },
    { id: 'business', name: 'Business', tag: 'For growing businesses', price: 85000, sections: 6, users: 5, branches: 1, dmin: 1, dmax: 7,
      feats: 'Everything in Starter, up to 6 sections, interactive charts and reports, 5 user accounts, Excel data migration' },
    { id: 'pro', name: 'Pro', tag: 'For multi-branch operations', price: 160000, sections: 99, users: 15, branches: 2, dmin: 1, dmax: 14,
      feats: 'Everything in Business, unlimited sections, 15 user accounts, multiple branches, advanced analytics, priority support' }
  ],
  cx: { simple: { price: 6000, days: 0.5 }, standard: { price: 10000, days: 1 }, complex: { price: 18000, days: 2 } },
  items: {
    user: { name: 'Additional user', price: 1500, days: 0 },
    branch: { name: 'Extra branch', price: 20000, days: 2 },
    report: { name: 'Custom report', price: 5000, days: 0.5 },
    training: { name: 'Team training session', price: 3000, days: 0 },
    migSmall: { name: 'Excel data migration (small)', price: 5000, days: 1 },
    migLarge: { name: 'Excel data migration (large)', price: 15000, days: 2 },
    website: { name: 'Business website', price: 25000, days: 2 },
    bizcard: { name: 'Digital business card', price: 3000, days: 0.5 },
    resume: { name: 'Online resume', price: 2500, days: 0.5 },
    manual: { name: 'User manual (PDF guide)', price: 5000, days: 1 },
    biometric: { name: 'Biometric integration', price: 30000, days: 3 },
    scanner: { name: 'Barcode or QR scanner setup', price: 8000, days: 1 },
    printer: { name: 'Receipt printer setup', price: 8000, days: 1 },
    device: { name: 'Machine or device integration', price: 25000, days: 3 },
    notify: { name: 'SMS or email notifications', price: 8000, days: 1 },
    drive: { name: 'Google Drive or Sheets export', price: 5000, days: 1 },
    fbsetup: { name: 'Facebook page setup and cover', price: 3000, days: 0.5 },
    qr: { name: 'Business QR code', price: 1000, days: 0 },
    prio: { name: 'Priority support during test run', price: 2000, days: 0 }
  },
  monthly: [
    { id: 'none', name: 'None', price: 0, desc: 'No monthly plan' },
    { id: 'basic', name: 'Basic', price: 1500, desc: 'Hosting, backups, bug fixes' },
    { id: 'standard', name: 'Standard', price: 3000, desc: 'Basic + 2 hours of small changes' },
    { id: 'priority', name: 'Priority', price: 5000, desc: 'Standard with 5 hours + same-day response' }
  ],
  rules: { floorPct: 80, minUpWarn: 20, fullDiscPct: 5, validDays: 15, testDays: 30, maxMonths: 12,
    defRate: 0, defMode: 'zero', defFree: 6, costPct: 30, usdRate: 58, domainYear: 700, rushPct: 20, rushSpeed: 60 },
  promos: [
    { id: 'p_xmas', name: 'Christmas Promo', start: '2026-12-01', end: '2026-12-31', type: 'percent', value: 10, applies: 'onetime',
      pkgs: ['starter', 'business', 'pro'], freebies: ['website'] }
  ]
};
const FREEBIES = [
  { id: 'website', item: 'website', label: 'Business website' },
  { id: 'bizcard', item: 'bizcard', label: 'Digital business card for the owner' },
  { id: 'training', item: 'training', label: 'Extra training session' },
  { id: 'manual', item: 'manual', label: 'User manual (PDF guide)' },
  { id: 'migSmall', item: 'migSmall', label: 'Excel data migration (small)' },
  { id: 'months', item: null, label: 'Free months of the Basic plan' },
  { id: 'user', item: 'user', label: '1 extra user account' },
  { id: 'report', item: 'report', label: '1 custom report' },
  { id: 'fbsetup', item: 'fbsetup', label: 'Facebook page setup and cover' },
  { id: 'qr', item: 'qr', label: 'Business QR code' },
  { id: 'prio', item: 'prio', label: 'Priority support during test run' }
];
const LIB = [
  ['sales', 'Sales and orders', 'standard'], ['inventory', 'Inventory', 'standard'], ['purchasing', 'Purchasing', 'standard'],
  ['customers', 'Customers', 'simple'], ['suppliers', 'Suppliers', 'simple'], ['expenses', 'Expenses', 'simple'],
  ['billing', 'Billing and invoices', 'standard'], ['payroll', 'Payroll', 'complex'], ['dtr', 'Attendance and DTR', 'standard'],
  ['hr', 'HR records', 'standard'], ['loans', 'Loans and collections', 'complex'], ['booking', 'Appointments and booking', 'standard'],
  ['queue', 'Queue', 'simple'], ['projects', 'Projects and tasks', 'standard'], ['assets', 'Assets and equipment', 'simple'],
  ['delivery', 'Delivery tracking', 'standard'], ['members', 'Memberships', 'simple'], ['reports', 'Reports', 'standard'],
  ['patients', 'Patient records', 'standard'], ['rx', 'Prescriptions', 'standard'], ['lab', 'Laboratory results', 'complex'],
  ['students', 'Student records', 'standard'], ['grades', 'Grades', 'standard'], ['fees', 'Fees and balances', 'standard'],
  ['menu', 'Menu and recipes', 'standard'], ['tables', 'Table orders', 'standard'], ['units', 'Units and leases', 'standard'],
  ['materials', 'Materials tracking', 'standard'], ['quotes', 'Quotations', 'simple'], ['commissions', 'Commissions', 'standard']
].map(([id, name, cx]) => ({ id, name, cx }));
const PRESETS = {
  retail: ['Retail store', ['sales', 'inventory', 'purchasing', 'customers', 'suppliers', 'expenses', 'reports']],
  restaurant: ['Restaurant or cafe', ['menu', 'tables', 'inventory', 'purchasing', 'expenses', 'dtr', 'reports']],
  clinic: ['Clinic or health', ['patients', 'booking', 'rx', 'lab', 'billing', 'inventory', 'queue', 'reports']],
  lending: ['Lending', ['customers', 'loans', 'billing', 'expenses', 'reports']],
  school: ['School or training', ['students', 'grades', 'fees', 'dtr', 'reports']],
  services: ['Services', ['customers', 'booking', 'billing', 'expenses', 'reports']],
  logistics: ['Logistics', ['delivery', 'customers', 'assets', 'expenses', 'dtr', 'reports']],
  construction: ['Construction', ['projects', 'materials', 'inventory', 'purchasing', 'expenses', 'payroll', 'dtr', 'reports']],
  rental: ['Rental or property', ['units', 'customers', 'billing', 'expenses', 'reports']],
  individual: ['Individual or group', []],
  other: ['Other', []]
};
const CXL = { simple: 'S', standard: 'M', complex: 'C' };
const CXN = { simple: 'Simple', standard: 'Standard', complex: 'Complex' };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const num = v => { const n = parseFloat(String(v).replace(/,/g, '')); return isFinite(n) ? n : 0; };
const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const parseD = s => { const [y, m, d] = String(s || todayISO()).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtD = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addMonths = (d, n) => { const x = new Date(d); const day = x.getDate(); x.setMonth(x.getMonth() + n); if (x.getDate() < day) x.setDate(0); return x; };
const addWorkDays = (d, n) => { let x = new Date(d), c = 0; while (c < n) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) c++; } return x; };
function load(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Could not save on this device'); } }
function merge(def, val) {
  if (Array.isArray(def)) return Array.isArray(val) ? val : clone(def);
  if (def && typeof def === 'object') { const o = {}; for (const k in def) o[k] = merge(def[k], val ? val[k] : undefined); if (val) for (const k in val) if (!(k in o)) o[k] = val[k]; return o; }
  return val === undefined ? def : val;
}
let S = merge(DEFAULTS, load(K_SET, null));
let QUOTES = load(K_QUOTES, []);
let UI = Object.assign({ page: 'builder', owner: false, dark: true, cur: 'PHP', sideW: 250 }, load(K_UI, {}));
const saveS = () => save(K_SET, S), saveQ = () => save(K_QUOTES, QUOTES), saveUI = () => save(K_UI, UI);

function fmt(n, cur) {
  cur = cur || UI.cur;
  if (cur === 'USD') { const v = n / (S.rules.usdRate || 1); return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  return '₱' + Math.round(n).toLocaleString('en-US');
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
function quoteNo() {
  const d = new Date(), p = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  const n = QUOTES.filter(q => (q.no || '').indexOf('LR-' + p) === 0).length + 1;
  return 'LR-' + p + '-' + String(n).padStart(2, '0');
}
function newQuote() {
  const q = {
    id: 'q' + Date.now(), no: quoteNo(), date: todayISO(), client: { name: '', biz: '', contact: '' }, type: 'retail', pkg: 'business',
    sections: {}, extraSecs: [], users: 0, branches: 0,
    add: { report: 0, training: 0, mig: 'none', website: false, bizcard: false, resume: false, manual: false, fbsetup: false, qr: false,
      biometric: false, scanner: false, printer: false, device: 0, notify: false, drive: false },
    custom: [], rush: false, start: todayISO(), monthly: 'basic', promos: {}, free: {}, freeMonths: 1, host: 'pages',
    disc: { type: 'pct', value: 0 },
    pay: { method: 'full', fullDisc: true, up: 30, term: 6, rate: S.rules.defRate, mode: S.rules.defMode, freeM: S.rules.defFree },
    compare: 0, notes: ''
  };
  applyPreset(q, 'retail');
  activePromos(q.date).forEach(p => { q.promos[p.id] = true; (p.freebies || []).forEach(f => q.free[f] = true); });
  const pk = pkgOf(q); q.users = pk.users; q.branches = pk.branches;
  return q;
}
function applyPreset(q, type) {
  q.type = type; q.sections = {};
  (PRESETS[type] ? PRESETS[type][1] : []).forEach(id => { const s = LIB.find(x => x.id === id); if (s) q.sections[id] = s.cx; });
}
let Q = load(K_DRAFT, null) || newQuote();
const saveDraft = () => save(K_DRAFT, Q);
function pkgOf(q) { return S.packages.find(p => p.id === q.pkg) || S.packages[0]; }
function activePromos(dateISO) { const d = dateISO || todayISO(); return S.promos.filter(p => (!p.start || p.start <= d) && (!p.end || p.end >= d)); }

/* ---------- calculation ---------- */
function calc(q) {
  const R = S.rules, pk = pkgOf(q), it = S.items, lines = [];
  let days = 0;
  const add = (key, label, qty, unit, d, extra) => { const amount = qty * unit; lines.push(Object.assign({ key, label, qty, unit, amount, free: false }, extra || {})); days += (d || 0) * qty; return amount; };
  add('pkg', pk.name + ' package', 1, pk.price, 0, { group: 'pkg', note: pk.feats });
  // sections
  const sel = Object.keys(q.sections).map(id => { const s = LIB.find(x => x.id === id); return { name: s ? s.name : id, cx: q.sections[id] }; })
    .concat((q.extraSecs || []).filter(s => s.name).map(s => ({ name: s.name, cx: s.cx || 'standard' })));
  const price = c => S.cx[c] ? S.cx[c].price : S.cx.standard.price;
  sel.sort((a, b) => price(b.cx) - price(a.cx));
  const inc = Math.min(pk.sections, sel.length);
  sel.forEach((s, i) => {
    if (i < inc) {
      if (s.cx === 'complex') add('cxup', 'Complex section upgrade: ' + s.name, 1, S.cx.complex.price - S.cx.standard.price, 1, { group: 'sec' });
    } else add('sec', 'Extra section: ' + s.name + ' (' + CXN[s.cx] + ')', 1, price(s.cx), S.cx[s.cx] ? S.cx[s.cx].days : 1, { group: 'sec' });
  });
  // scale
  const xu = Math.max(0, num(q.users) - pk.users); if (xu) add('user', it.user.name + 's', xu, it.user.price, it.user.days, { group: 'add' });
  const xb = Math.max(0, num(q.branches) - pk.branches); if (xb) add('branch', it.branch.name + 'es', xb, it.branch.price, it.branch.days, { group: 'add' });
  const a = q.add;
  if (a.report) add('report', it.report.name + 's', a.report, it.report.price, it.report.days, { group: 'add' });
  if (a.training) add('training', it.training.name + 's', a.training, it.training.price, 0, { group: 'add' });
  if (a.mig === 'small') add('migSmall', it.migSmall.name, 1, it.migSmall.price, it.migSmall.days, { group: 'add' });
  if (a.mig === 'large') add('migLarge', it.migLarge.name, 1, it.migLarge.price, it.migLarge.days, { group: 'add' });
  ['website', 'bizcard', 'resume', 'manual', 'fbsetup', 'qr'].forEach(k => { if (a[k] && !q.free[k]) add(k, it[k].name, 1, it[k].price, it[k].days, { group: 'add' }); });
  ['biometric', 'scanner', 'printer', 'notify', 'drive'].forEach(k => { if (a[k]) add(k, it[k].name, 1, it[k].price, it[k].days, { group: 'int' }); });
  if (a.device) add('device', it.device.name + ' (per device type)', a.device, it.device.price, it.device.days, { group: 'int' });
  (q.custom || []).forEach(c => { if (c.name || num(c.price)) add('custom', c.name || 'Custom item', 1, num(c.price), num(c.days), { group: 'custom' }); });
  let build = lines.reduce((s, l) => s + l.amount, 0);
  if (q.rush) add('rush', 'Rush delivery (+' + R.rushPct + '%)', 1, Math.round(build * R.rushPct / 100), 0, { group: 'add' });
  // freebies (shown with value, amount 0)
  const freebies = [];
  FREEBIES.forEach(f => {
    if (!q.free[f.id]) return;
    if (f.id === 'months') { const bp = S.monthly.find(m => m.id === 'basic'); freebies.push({ label: num(q.freeMonths) + ' month' + (num(q.freeMonths) > 1 ? 's' : '') + ' Basic plan', value: (bp ? bp.price : 0) * num(q.freeMonths) }); return; }
    const itm = it[f.item]; if (!itm) return;
    let lab = f.id === 'website' ? itm.name + (q.host === 'domain' ? ' (own domain, paid by client)' : ' (free .pages.dev address)') : f.label;
    freebies.push({ label: lab, value: itm.price }); days += (itm.days || 0);
  });
  const list = lines.reduce((s, l) => s + l.amount, 0);
  const pkgBase = pk.price;
  // monthly plan
  const mp = S.monthly.find(m => m.id === q.monthly) || S.monthly[0];
  let monthly = mp.price;
  // promos
  const promoLines = []; let promoSave = 0, monthlySave = 0;
  activePromos(q.date).forEach(p => {
    if (!q.promos[p.id]) return;
    if (p.pkgs && p.pkgs.length && p.pkgs.indexOf(pk.id) < 0) return;
    if (p.type === 'none') { promoLines.push({ name: p.name, amount: 0, end: p.end }); return; }
    let base = p.applies === 'package' ? pkgBase : p.applies === 'addons' ? (list - pkgBase) : p.applies === 'monthly' ? monthly : list;
    let v = p.type === 'percent' ? base * num(p.value) / 100 : Math.min(num(p.value), base);
    v = Math.round(Math.max(0, v));
    if (p.applies === 'monthly') { monthlySave += v; monthly = Math.max(0, monthly - v); }
    else promoSave += v;
    promoLines.push({ name: p.name, amount: v, monthly: p.applies === 'monthly', end: p.end });
  });
  promoSave = Math.min(promoSave, list);
  const afterPromo = list - promoSave;
  let disc = q.disc.type === 'pct' ? afterPromo * num(q.disc.value) / 100 : num(q.disc.value);
  disc = Math.round(Math.min(Math.max(0, disc), afterPromo));
  const oneTime = afterPromo - disc;
  // payment
  const P = q.pay;
  const fullOff = P.fullDisc ? Math.round(oneTime * R.fullDiscPct / 100) : 0;
  const fullTotal = oneTime - fullOff;
  const up = Math.round(oneTime * num(P.up) / 100), bal = oneTime - up, term = Math.max(1, num(P.term));
  const chargeM = P.mode === 'flat' ? term : P.mode === 'after' ? Math.max(0, term - num(P.freeM)) : 0;
  const interest = Math.round(bal * num(P.rate) / 100 * chargeM);
  const instMonthly = bal > 0 ? (bal + interest) / term : 0;
  const instTotal = oneTime + interest;
  const payTotal = P.method === 'full' ? fullTotal : instTotal;
  const start = parseD(q.start);
  const sched = [];
  if (P.method === 'inst') {
    sched.push({ label: 'Upfront (' + num(P.up) + '%)', date: start, amount: up });
    for (let i = 1; i <= term; i++) sched.push({ label: 'Installment ' + i + ' of ' + term, date: addMonths(start, i), amount: instMonthly });
  }
  // timeline
  const rushF = q.rush ? R.rushSpeed / 100 : 1;
  const dmin = Math.max(1, Math.ceil(pk.dmin * rushF)), dmax = Math.max(dmin, Math.ceil((pk.dmax + days) * rushF));
  const golive = addWorkDays(start, dmax);
  const testEnd = addDays(golive, R.testDays);
  const testMonths = Math.round(R.testDays / 30);
  const freeM = q.free.months ? num(q.freeMonths) : 0;
  const y1m = Math.max(0, 12 - testMonths - freeM), y3m = Math.max(0, 36 - testMonths - freeM);
  const year1 = payTotal + monthly * y1m, year3 = payTotal + monthly * y3m;
  const floor = Math.round(list * R.floorPct / 100);
  const cost = Math.round(list * R.costPct / 100);
  const validUntil = addDays(parseD(q.date), R.validDays);
  return { pk, lines, freebies, list, promoLines, promoSave, monthlySave, disc, oneTime, fullOff, fullTotal, up, bal, term, chargeM, interest, instMonthly, instTotal,
    payTotal, sched, mp, monthly, dmin, dmax, golive, testEnd, testMonths, freeM, year1, year3, y1m, floor, cost, margin: payTotal - cost,
    below: payTotal < floor, lowUp: P.method === 'inst' && num(P.up) < R.minUpWarn, validUntil, secCount: sel.length, secInc: inc,
    freeValue: freebies.reduce((s, f) => s + f.value, 0) };
}

/* ---------- UI shell ---------- */
const NAV = [
  ['builder', 'Quote Builder', '<path d="M9 7h6M9 11h6M9 15h4"/><rect x="4" y="3" width="16" height="18" rx="2"/>'],
  ['saved', 'Saved Quotes', '<path d="M6 3h12v18l-6-4-6 4z"/>'],
  ['promos', 'Promos', '<path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H8a2.5 2.5 0 1 1 0-5c3 0 4 5 4 5zM12 7h4a2.5 2.5 0 1 0 0-5c-3 0-4 5-4 5z"/>'],
  ['settings', 'Prices and Rules', '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>']
];
function renderNav() {
  $('#nav').innerHTML = NAV.map(([id, l, p]) => '<a href="#" data-page="' + id + '" class="' + (UI.page === id ? 'on' : '') + '"><svg viewBox="0 0 24 24">' + p + '</svg>' + l +
    (id === 'saved' && QUOTES.length ? '<span class="cnt">' + QUOTES.length + '</span>' : '') + (id === 'promos' && activePromos().length ? '<span class="cnt">' + activePromos().length + ' on</span>' : '') + '</a>').join('');
}
function renderTop() {
  const T = { builder: ['Quote Builder', 'Build the quote live with your client'], saved: ['Saved Quotes', 'Stored on this device only'],
    promos: ['Promos', 'Promos turn on and off by their dates'], settings: ['Prices and Rules', 'Your list prices, floor price and payment rules'] };
  $('#pgTitle').textContent = T[UI.page][0]; $('#pgSub').textContent = T[UI.page][1];
  const cur = '<div class="seg"><button class="' + (UI.cur === 'PHP' ? 'on' : '') + '" data-act="cur" data-v="PHP">PHP</button><button class="' + (UI.cur === 'USD' ? 'on' : '') + '" data-act="cur" data-v="USD">USD</button></div>';
  let a = '<span class="own-badge own">Owner view</span>' + cur;
  if (UI.page === 'builder') a += '<button class="btn-x" data-act="new">New</button><button class="btn-x" data-act="save">Save</button><button class="btn-x" data-act="copy">Copy text</button><button class="btn-x pri" data-act="pdf">PDF</button>';
  $('#topA').innerHTML = a;
}
function render() {
  document.body.classList.toggle('dark', !!UI.dark); document.body.classList.toggle('owner', !!UI.owner);
  $('#darkTgl').checked = !!UI.dark; $('#ownerTgl').checked = !!UI.owner;
  document.documentElement.style.setProperty('--side-w', UI.sideW + 'px');
  renderNav(); renderTop();
  ({ builder: renderBuilder, saved: renderSaved, promos: renderPromos, settings: renderSettings })[UI.page]();
}

/* ---------- builder ---------- */
const sw = (path, on, extra) => '<label class="sw"><input type="checkbox" data-k="' + path + '"' + (on ? ' checked' : '') + (extra || '') + '><i></i></label>';
const stp = (path, val, min, max) => '<div class="stp"><button data-act="step" data-k="' + path + '" data-d="-1" data-min="' + (min || 0) + '">&minus;</button><input type="number" data-k="' + path + '" value="' + val + '" min="' + (min || 0) + '"' + (max ? ' max="' + max + '"' : '') + '><button data-act="step" data-k="' + path + '" data-d="1" data-max="' + (max || 999) + '">+</button></div>';
const row = (title, sub, ctl, val) => '<div class="row-i"><div class="l"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>' + (val ? '<span class="v">' + val + '</span>' : '') + ctl + '</div>';
const card = (n, t, body, hint) => '<div class="card-q"><h3><span class="num">' + n + '</span>' + t + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</h3>' + body + '</div>';

function renderBuilder() {
  const v = $('#view'), old = v.querySelector('.bcol'), st = old ? old.scrollTop : 0;
  v.innerHTML = '<div class="bld"><div class="bcol" id="bcol">' + builderHtml() + '</div><div class="scol" id="scol"></div></div>';
  $('#bcol').scrollTop = st;
  renderSummary();
}
function builderHtml() {
  const it = S.items, pk = pkgOf(Q), c = calc(Q), a = Q.add, R = S.rules;
  let h = '';
  // 1 client
  h += card(1, 'Client', '<div class="g4"><div class="fl"><label>Client name</label><input class="inp" data-k="client.name" value="' + esc(Q.client.name) + '" placeholder="Full name"></div>' +
    '<div class="fl"><label>Business name</label><input class="inp" data-k="client.biz" value="' + esc(Q.client.biz) + '" placeholder="Business"></div>' +
    '<div class="fl"><label>Contact</label><input class="inp" data-k="client.contact" value="' + esc(Q.client.contact) + '" placeholder="Email or number"></div>' +
    '<div class="fl"><label>Business type</label><select class="sel" data-k="type" data-act-chg="preset">' + Object.keys(PRESETS).map(k => '<option value="' + k + '"' + (Q.type === k ? ' selected' : '') + '>' + PRESETS[k][0] + '</option>').join('') + '</select></div></div>' +
    '<div class="small muted mt8">Changing the business type pre-ticks the usual sections. You can untick any of them below.</div>', Q.no);
  // 2 package
  h += card(2, 'Package', '<div class="g3">' + S.packages.map(p => '<div class="pk' + (Q.pkg === p.id ? ' on' : '') + '" data-act="pkg" data-v="' + p.id + '"><span class="ck"></span><div class="tag">' + esc(p.name) + '</div><div class="nm">' + esc(p.tag) + '</div><div class="pr">' + fmt(p.price) + '</div><div class="mt">' +
    (p.sections >= 99 ? 'Unlimited' : 'Up to ' + p.sections) + ' sections &middot; ' + p.users + ' user' + (p.users > 1 ? 's' : '') + ' &middot; ' + p.branches + ' branch' + (p.branches > 1 ? 'es' : '') + '<br>Build ' + p.dmin + ' to ' + p.dmax + ' days + 1 month test run</div></div>').join('') + '</div>');
  // 3 sections
  const secHtml = LIB.map(s => { const on = !!Q.sections[s.id], cx = Q.sections[s.id] || s.cx;
    return '<div class="sc' + (on ? ' on' : '') + '"><input type="checkbox" class="cb" data-act="sec" data-v="' + s.id + '"' + (on ? ' checked' : '') + '><span class="nmx" data-act="sec" data-v="' + s.id + '">' + esc(s.name) + '</span>' +
      '<span class="cx">' + ['simple', 'standard', 'complex'].map(x => '<button class="' + (cx === x ? 'on' : '') + '" data-act="cx" data-v="' + s.id + '" data-cx="' + x + '" title="' + CXN[x] + '">' + CXL[x] + '</button>').join('') + '</span></div>'; }).join('');
  const extra = (Q.extraSecs || []).map((s, i) => '<div class="cust"><input class="inp" data-k="extraSecs.' + i + '.name" value="' + esc(s.name) + '" placeholder="Section name"><select class="sel" data-k="extraSecs.' + i + '.cx" data-act-chg="re">' +
    ['simple', 'standard', 'complex'].map(x => '<option value="' + x + '"' + (s.cx === x ? ' selected' : '') + '>' + CXN[x] + '</option>').join('') + '</select><span class="dy"></span><button class="icon-btn" data-act="delsec" data-i="' + i + '" aria-label="Remove">&times;</button></div>').join('');
  h += card(3, 'Sections', '<div class="secs">' + secHtml + '</div><div class="mt12">' + extra + '</div><button class="btn-x sm mt8" data-act="addsec">+ Add a section not on the list</button>' +
    '<div class="small muted mt8">S simple ' + fmt(S.cx.simple.price) + ' &middot; M standard ' + fmt(S.cx.standard.price) + ' &middot; C complex ' + fmt(S.cx.complex.price) + ' for extra sections. Complex sections inside the package add ' + fmt(S.cx.complex.price - S.cx.standard.price) + '.</div>',
    c.secCount + ' selected, ' + (pk.sections >= 99 ? 'all' : c.secInc) + ' included');
  // 4 scale
  h += card(4, 'Users and branches', row('User accounts', pk.users + ' included, then ' + fmt(it.user.price) + ' each', stp('users', Q.users, 1)) +
    row('Branches', pk.branches + ' included, then ' + fmt(it.branch.price) + ' each', stp('branches', Q.branches, 1)));
  // 5 add-ons
  const tog = k => row(esc(it[k].name), Q.free[k] ? '<span class="chip free">Free with promo</span>' : fmt(it[k].price), Q.free[k] ? '' : sw('add.' + k, a[k]));
  h += card(5, 'Add-ons', row('Custom reports', fmt(it.report.price) + ' each', stp('add.report', a.report)) +
    row('Team training sessions', fmt(it.training.price) + ' per session', stp('add.training', a.training)) +
    row('Excel data migration', 'Small ' + fmt(it.migSmall.price) + ' &middot; Large ' + fmt(it.migLarge.price), '<div class="seg">' + [['none', 'None'], ['small', 'Small'], ['large', 'Large']].map(([v, l]) => '<button class="' + (a.mig === v ? 'on' : '') + '" data-act="set" data-k="add.mig" data-v="' + v + '">' + l + '</button>').join('') + '</div>') +
    ['website', 'bizcard', 'resume', 'manual', 'fbsetup', 'qr'].map(tog).join(''));
  // 6 integrations
  h += card(6, 'Integrations', ['biometric', 'scanner', 'printer', 'notify', 'drive'].map(k => row(esc(it[k].name), fmt(it[k].price), sw('add.' + k, a[k]))).join('') +
    row(esc(it.device.name), fmt(it.device.price) + ' per device type, e.g. a lab analyzer', stp('add.device', a.device)));
  // 7 custom
  h += card(7, 'Custom items', (Q.custom || []).map((x, i) => '<div class="cust"><input class="inp" data-k="custom.' + i + '.name" value="' + esc(x.name) + '" placeholder="Item name"><input class="inp" type="number" data-k="custom.' + i + '.price" value="' + esc(x.price) + '" placeholder="Price (PHP)"><input class="inp dy" type="number" data-k="custom.' + i + '.days" value="' + esc(x.days) + '" placeholder="Days"><button class="icon-btn" data-act="delcust" data-i="' + i + '" aria-label="Remove">&times;</button></div>').join('') +
    '<button class="btn-x sm" data-act="addcust">+ Add custom item</button><div class="small muted mt8">For anything not on the lists. Prices are entered in PHP.</div>');
  // 8 promos and freebies
  const ap = activePromos(Q.date);
  let ph = ap.length ? ap.map(p => '<div class="' + (Q.promos[p.id] ? 'promo-on ' : '') + 'row-i"><div class="l"><b>' + esc(p.name) + '</b><small>' + promoDesc(p) + '</small></div>' + sw('promos.' + p.id, Q.promos[p.id], ' data-act-chg="promo" data-v="' + p.id + '"') + '</div>').join('')
    : '<div class="small muted">No promo is active today. Add one on the Promos page.</div>';
  ph += '<div class="mt12" style="font-weight:700;font-size:13px">Freebies</div>' + FREEBIES.map(f => {
    let val = f.id === 'months' ? fmt((S.monthly.find(m => m.id === 'basic') || {}).price || 0) + ' per month' : fmt((it[f.item] || {}).price || 0);
    let ctl = sw('free.' + f.id, Q.free[f.id], ' data-act-chg="re"');
    let sub = 'Worth ' + val;
    if (f.id === 'months' && Q.free.months) sub += ' &middot; <select class="sel" style="width:auto;display:inline-block;padding:2px 8px" data-k="freeMonths" data-act-chg="re">' + [1, 2, 3].map(n => '<option' + (num(Q.freeMonths) === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select> month(s)';
    return row(esc(f.label), sub, ctl);
  }).join('');
  if (Q.free.website || a.website) ph += '<div class="mt12"><div class="fl"><label>Website address</label></div><div class="seg"><button class="' + (Q.host === 'pages' ? 'on' : '') + '" data-act="set" data-k="host" data-v="pages">Free .pages.dev address</button><button class="' + (Q.host === 'domain' ? 'on' : '') + '" data-act="set" data-k="host" data-v="domain">Own domain (client pays)</button></div>' +
    '<div class="small muted mt8">' + (Q.host === 'domain' ? 'Domain is paid by the client, about ' + fmt(R.domainYear) + ' per year for a .com.' : 'Example: businessname.pages.dev, included at no cost.') + '</div></div>';
  h += card(8, 'Promos and freebies', ph, c.freeValue ? 'Freebies worth ' + fmt(c.freeValue) : '');
  // 9 delivery
  h += card(9, 'Delivery', '<div class="g2"><div class="fl"><label>Start date</label><input type="date" class="inp" data-k="start" data-act-chg="re" value="' + esc(Q.start) + '"></div><div class="fl"><label>Rush delivery (+' + R.rushPct + '%)</label><div style="padding-top:6px">' + sw('rush', Q.rush, ' data-act-chg="re"') + '</div></div></div>' +
    '<div class="small muted mt8">Estimated build: ' + c.dmin + ' to ' + c.dmax + ' working days, then a ' + Math.round(R.testDays / 30 * 10) / 10 + '-month test run.</div>');
  // 10 monthly
  h += card(10, 'Monthly plan', '<div class="g4">' + S.monthly.map(m => '<div class="pk' + (Q.monthly === m.id ? ' on' : '') + '" data-act="set" data-k="monthly" data-v="' + m.id + '"><span class="ck"></span><div class="nm">' + esc(m.name) + '</div><div class="pr" style="font-size:16px">' + (m.price ? fmt(m.price) + '<span class="xs muted">/mo</span>' : fmt(0)) + '</div><div class="mt">' + esc(m.desc) + '</div></div>').join('') + '</div><div class="small muted mt8">The monthly plan starts after the test run.</div>');
  // 11 payment
  const P = Q.pay;
  let pay = '<div class="seg"><button class="' + (P.method === 'full' ? 'on' : '') + '" data-act="set" data-k="pay.method" data-v="full">One-time payment</button><button class="' + (P.method === 'inst' ? 'on' : '') + '" data-act="set" data-k="pay.method" data-v="inst">Installment</button></div>';
  if (P.method === 'full') pay += row('Full payment discount', R.fullDiscPct + '% off when paid in full', sw('pay.fullDisc', P.fullDisc, ' data-act-chg="re"'));
  else {
    pay += '<div class="g2 mt12"><div><div class="rng-h"><span class="small muted">Upfront</span><b data-lbl="up">' + num(P.up) + '% &middot; ' + fmt(c.up) + '</b></div><input type="range" class="rng" min="0" max="100" step="5" data-k="pay.up" value="' + num(P.up) + '"></div>' +
      '<div><div class="rng-h"><span class="small muted">Term</span><b data-lbl="term">' + num(P.term) + ' months</b></div><input type="range" class="rng" min="3" max="' + R.maxMonths + '" step="1" data-k="pay.term" value="' + num(P.term) + '"></div></div>' +
      '<div class="g3 mt12"><div class="fl"><label>Interest</label><select class="sel" data-k="pay.mode" data-act-chg="re"><option value="zero"' + (P.mode === 'zero' ? ' selected' : '') + '>Zero interest</option><option value="flat"' + (P.mode === 'flat' ? ' selected' : '') + '>Every month</option><option value="after"' + (P.mode === 'after' ? ' selected' : '') + '>Only after free months</option></select></div>' +
      (P.mode !== 'zero' ? '<div class="fl"><label>Rate per month (%)</label><input type="number" step="0.1" min="0" class="inp" data-k="pay.rate" value="' + num(P.rate) + '"></div>' : '<div></div>') +
      (P.mode === 'after' ? '<div class="fl"><label>Free months</label><input type="number" min="0" class="inp" data-k="pay.freeM" value="' + num(P.freeM) + '"></div>' : '<div></div>') + '</div>' +
      '<div class="small muted mt8">Interest is charged on the balance after upfront, for each month it applies.</div>';
  }
  h += card(11, 'Payment', pay);
  // 12 discount + compare + notes
  h += card(12, 'Discount and comparison', '<div class="g3"><div class="fl"><label>Discount type</label><select class="sel" data-k="disc.type" data-act-chg="re"><option value="pct"' + (Q.disc.type === 'pct' ? ' selected' : '') + '>Percent</option><option value="fixed"' + (Q.disc.type === 'fixed' ? ' selected' : '') + '>Fixed amount (PHP)</option></select></div>' +
    '<div class="fl"><label>Discount</label><input type="number" min="0" class="inp" data-k="disc.value" value="' + num(Q.disc.value) + '"></div>' +
    '<div class="fl"><label>Client pays now for their current tool (per month, PHP)</label><input type="number" min="0" class="inp" data-k="compare" value="' + num(Q.compare) + '"></div></div>' +
    '<div class="fl mt12"><label>Notes on the quote</label><textarea class="inp" data-k="notes" placeholder="Shown on the PDF">' + esc(Q.notes) + '</textarea></div>');
  return h;
}
function promoDesc(p) {
  const ap = { onetime: 'the one-time total', package: 'the package price', addons: 'add-ons only', monthly: 'the monthly plan' }[p.applies] || 'the total';
  let s = p.type === 'percent' ? num(p.value) + '% off ' + ap : p.type === 'fixed' ? fmt(num(p.value)) + ' off ' + ap : 'Freebies only';
  if (p.freebies && p.freebies.length) s += ' + ' + p.freebies.map(f => (FREEBIES.find(x => x.id === f) || {}).label).filter(Boolean).join(', ');
  if (p.end) s += ' &middot; until ' + fmtD(parseD(p.end));
  if (p.pkgs && p.pkgs.length < S.packages.length) s += ' &middot; ' + p.pkgs.map(id => (S.packages.find(x => x.id === id) || {}).name).join(', ') + ' only';
  return s;
}
function renderSummary() {
  const el = $('#scol'); if (!el) return;
  const c = calc(Q), R = S.rules, P = Q.pay;
  let h = '<div class="sum-h"><div><div class="qn">' + esc(Q.no) + ' &middot; ' + fmtD(parseD(Q.date)) + '</div><h2>' + esc(Q.client.biz || Q.client.name || 'New quotation') + '</h2></div><span class="chip">' + esc(c.pk.name) + '</span></div>';
  // hero
  h += '<div class="box hero">';
  if (P.method === 'full') {
    h += '<div class="big-l">One-time payment</div><div class="big">' + fmt(c.fullTotal) + '</div>' + (c.list > c.fullTotal ? '<div class="small"><span class="strike">' + fmt(c.list) + '</span>you save ' + fmt(c.list - c.fullTotal) + '</div>' : '');
  } else {
    h += '<div class="big-l">Installment &middot; ' + c.term + ' months</div><div class="big">' + fmt(c.instMonthly) + '<span style="font-size:14px;font-weight:600"> /month</span></div><div class="small muted">Upfront ' + fmt(c.up) + ' &middot; Total ' + fmt(c.instTotal) + (c.interest ? ' (incl. ' + fmt(c.interest) + ' interest)' : ' &middot; zero interest') + '</div>';
  }
  h += '<div class="stat2"><div><small>Monthly plan</small><b>' + (c.monthly ? fmt(c.monthly) + '/mo' : 'None') + '</b></div><div><small>Build time</small><b>' + c.dmin + ' to ' + c.dmax + ' days</b></div><div><small>Year 1 total</small><b>' + fmt(c.year1) + '</b></div><div><small>3-year total</small><b>' + fmt(c.year3) + '</b></div></div></div>';
  // items
  h += '<div class="box"><h4>What is included</h4>' + c.lines.map(l => '<div class="li"><span>' + esc(l.label) + (l.qty > 1 ? ' &times; ' + l.qty : '') + '</span><span>' + fmt(l.amount) + '</span></div>').join('') +
    c.freebies.map(f => '<div class="li"><span>' + esc(f.label) + '</span><span><span class="strike">' + fmt(f.value) + '</span><span class="chip free">FREE</span></span></div>').join('') +
    '<div class="li tot"><span>List price</span><span>' + fmt(c.list) + '</span></div>' +
    c.promoLines.filter(p => !p.monthly && p.amount).map(p => '<div class="li save"><span>' + esc(p.name) + '</span><span>&minus;' + fmt(p.amount) + '</span></div>').join('') +
    (c.disc ? '<div class="li save"><span>Discount' + (Q.disc.type === 'pct' ? ' (' + num(Q.disc.value) + '%)' : '') + '</span><span>&minus;' + fmt(c.disc) + '</span></div>' : '') +
    (P.method === 'full' && c.fullOff ? '<div class="li save"><span>Full payment discount (' + R.fullDiscPct + '%)</span><span>&minus;' + fmt(c.fullOff) + '</span></div>' : '') +
    (P.method === 'inst' && c.interest ? '<div class="li"><span>Installment interest</span><span>+' + fmt(c.interest) + '</span></div>' : '') +
    '<div class="li tot"><span>Total to pay</span><span>' + fmt(c.payTotal) + '</span></div></div>';
  // schedule
  if (P.method === 'inst') h += '<div class="box"><h4>Payment schedule</h4><table class="sched">' + c.sched.map(s => '<tr><td>' + s.label + '<br><span class="xs muted">' + fmtD(s.date) + '</span></td><td>' + fmt(s.amount) + '</td></tr>').join('') + '</table></div>';
  // monthly
  h += '<div class="box"><h4>Monthly plan</h4><div class="li"><span>' + esc(c.mp.name) + (c.mp.price ? ' &middot; ' + esc(c.mp.desc) : '') + '</span><span>' + (c.mp.price ? fmt(c.mp.price) + '/mo' : 'None') + '</span></div>' +
    (c.monthlySave ? '<div class="li save"><span>Promo on monthly plan</span><span>&minus;' + fmt(c.monthlySave) + '/mo</span></div>' : '') +
    (c.freeM ? '<div class="li save"><span>Free months</span><span>' + c.freeM + '</span></div>' : '') + '<div class="xs muted mt8">Starts after the test run.</div></div>';
  // timeline
  h += '<div class="box"><h4>Timeline</h4><div class="tl">' +
    '<div class="st"><span class="dot"></span><div><b>Build</b><small>' + fmtD(parseD(Q.start)) + ' &middot; ' + c.dmin + ' to ' + c.dmax + ' working days' + (Q.rush ? ' (rush)' : '') + '</small></div></div>' +
    '<div class="st"><span class="dot"></span><div><b>Go-live</b><small>Target ' + fmtD(c.golive) + '</small></div></div>' +
    '<div class="st"><span class="dot"></span><div><b>Test run</b><small>Until ' + fmtD(c.testEnd) + ': bug fixes, small additions, adjusting forms and reports, staff training and setup</small></div></div>' +
    '<div class="st"><span class="dot"></span><div><b>Handover</b><small>' + fmtD(c.testEnd) + '</small></div></div></div></div>';
  // compare
  if (num(Q.compare) > 0) {
    const cm = num(Q.compare);
    h += '<div class="box"><h4>Compared with current tool</h4><div class="li"><span>Current tool, 1 year</span><span>' + fmt(cm * 12) + '</span></div><div class="li"><span>This system, year 1</span><span>' + fmt(c.year1) + '</span></div>' +
      '<div class="li"><span>Current tool, 3 years</span><span>' + fmt(cm * 36) + '</span></div><div class="li"><span>This system, 3 years</span><span>' + fmt(c.year3) + '</span></div></div>';
  }
  // owner
  h += '<div class="box own own-box"><h4>Owner only</h4><div class="li"><span>Floor price (' + R.floorPct + '% of list)</span><span>' + fmt(c.floor) + '</span></div>' +
    '<div class="li"><span>Room above floor</span><span>' + fmt(c.payTotal - c.floor) + '</span></div>' +
    '<div class="li"><span>Estimated cost (' + R.costPct + '% of list)</span><span>' + fmt(c.cost) + '</span></div><div class="li"><span>Estimated margin</span><span>' + fmt(c.margin) + '</span></div>' +
    (c.interest ? '<div class="li"><span>Interest income</span><span>' + fmt(c.interest) + '</span></div>' : '') +
    (c.below ? '<div class="warn">Below your floor price by ' + fmt(c.floor - c.payTotal) + '.</div>' : '<div class="ok">Above your floor price.</div>') +
    (c.lowUp ? '<div class="warn">Upfront is below ' + R.minUpWarn + '%.</div>' : '') + '</div>';
  h += '<div class="xs muted">Valid until ' + fmtD(c.validUntil) + ' (' + R.validDays + ' days).' + (UI.cur === 'USD' ? ' USD at ' + R.usdRate + ' PHP per USD.' : '') + '</div>';
  el.innerHTML = h;
}

/* ---------- saved quotes ---------- */
function renderSaved() {
  const v = $('#view');
  if (!QUOTES.length) { v.innerHTML = '<div class="page"><div class="card-q empty">No saved quotes yet. Build a quote and press Save.</div></div>'; return; }
  v.innerHTML = '<div class="page"><div class="card-q" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Quote</th><th>Client</th><th>Package</th><th>Total</th><th>Saved</th><th></th></tr></thead><tbody>' +
    QUOTES.slice().reverse().map(q => { const c = calc(q); return '<tr><td><b>' + esc(q.no) + '</b></td><td>' + esc(q.client.biz || q.client.name || '-') + '<br><span class="xs muted">' + esc(q.client.name) + '</span></td><td>' + esc(c.pk.name) + '</td><td>' + fmt(c.payTotal) +
      '<br><span class="xs muted">' + (q.pay.method === 'inst' ? 'Installment ' + q.pay.term + ' mo' : 'One-time') + '</span></td><td class="small">' + fmtD(new Date(q.savedAt || q.date)) + '</td><td style="white-space:nowrap"><button class="btn-x sm pri" data-act="open" data-id="' + q.id + '">Open</button> <button class="btn-x sm" data-act="dup" data-id="' + q.id + '">Duplicate</button> <button class="btn-x sm danger" data-act="del" data-id="' + q.id + '">Delete</button></td></tr>'; }).join('') +
    '</tbody></table></div><div class="small muted">Quotes are kept in this browser on this device. Use Prices and Rules &gt; Backup to move them to another device.</div></div>';
}

/* ---------- promos ---------- */
let editPromo = null;
function renderPromos() {
  const v = $('#view'), today = todayISO();
  let h = '<div class="page"><div class="flex between wrap" style="margin-bottom:12px"><div class="small muted">A promo shows in the Quote Builder only between its start and end dates.</div><button class="btn-x pri" data-act="newpromo">+ New promo</button></div>';
  if (editPromo) {
    const p = editPromo;
    h += '<div class="card-q"><h3>' + (S.promos.find(x => x.id === p.id) ? 'Edit promo' : 'New promo') + '</h3><div class="g4">' +
      '<div class="fl"><label>Name</label><input class="inp" data-pk="name" value="' + esc(p.name) + '" placeholder="Christmas Promo"></div>' +
      '<div class="fl"><label>Start</label><input type="date" class="inp" data-pk="start" value="' + esc(p.start) + '"></div>' +
      '<div class="fl"><label>End</label><input type="date" class="inp" data-pk="end" value="' + esc(p.end) + '"></div>' +
      '<div class="fl"><label>Type</label><select class="sel" data-pk="type"><option value="percent"' + (p.type === 'percent' ? ' selected' : '') + '>Percent off</option><option value="fixed"' + (p.type === 'fixed' ? ' selected' : '') + '>Fixed amount off</option><option value="none"' + (p.type === 'none' ? ' selected' : '') + '>Freebies only</option></select></div>' +
      '<div class="fl"><label>' + (p.type === 'fixed' ? 'Amount (PHP)' : 'Percent') + '</label><input type="number" min="0" class="inp" data-pk="value" value="' + num(p.value) + '"></div>' +
      '<div class="fl"><label>Applies to</label><select class="sel" data-pk="applies">' + [['onetime', 'One-time total'], ['package', 'Package price only'], ['addons', 'Add-ons only'], ['monthly', 'Monthly plan']].map(([v2, l]) => '<option value="' + v2 + '"' + (p.applies === v2 ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div></div>' +
      '<div class="mt12"><div class="fl"><label>Packages</label></div><div class="flex wrap">' + S.packages.map(k => '<label class="chip"><input type="checkbox" class="cb" data-pkp="' + k.id + '"' + (p.pkgs.indexOf(k.id) >= 0 ? ' checked' : '') + '> ' + esc(k.name) + '</label>').join('') + '</div></div>' +
      '<div class="mt12"><div class="fl"><label>Freebies included</label></div><div class="flex wrap">' + FREEBIES.map(f => '<label class="chip"><input type="checkbox" class="cb" data-pkf="' + f.id + '"' + (p.freebies.indexOf(f.id) >= 0 ? ' checked' : '') + '> ' + esc(f.label) + '</label>').join('') + '</div></div>' +
      '<div class="flex mt12"><button class="btn-x pri" data-act="savepromo">Save promo</button><button class="btn-x" data-act="cancelpromo">Cancel</button></div></div>';
  }
  h += S.promos.length ? S.promos.map(p => { const live = (!p.start || p.start <= today) && (!p.end || p.end >= today), up = p.start > today;
    return '<div class="card-q"><div class="flex between wrap"><div><div class="flex"><b style="font-size:15px">' + esc(p.name) + '</b><span class="chip' + (live ? ' free' : '') + '">' + (live ? 'Active' : up ? 'Upcoming' : 'Ended') + '</span></div><div class="small muted mt8">' + promoDesc(p) + '</div><div class="xs muted">' + (p.start ? fmtD(parseD(p.start)) : 'Any time') + ' to ' + (p.end ? fmtD(parseD(p.end)) : 'no end') + '</div></div>' +
      '<div class="flex"><button class="btn-x sm" data-act="editpromo" data-id="' + p.id + '">Edit</button><button class="btn-x sm danger" data-act="delpromo" data-id="' + p.id + '">Delete</button></div></div></div>'; }).join('')
    : '<div class="card-q empty">No promos yet.</div>';
  v.innerHTML = h + '</div>';
}

/* ---------- settings ---------- */
function renderSettings() {
  const R = S.rules;
  const ni = (path, val, step) => '<input type="number" class="inp num-i" data-s="' + path + '" value="' + val + '"' + (step ? ' step="' + step + '"' : '') + '>';
  let h = '<div class="page">';
  h += '<div class="card-q" style="overflow-x:auto"><h3>Packages<span class="hint">Suggested prices. Change them any time.</span></h3><table class="tbl"><thead><tr><th>Package</th><th>Price (PHP)</th><th>Sections</th><th>Users</th><th>Branches</th><th>Min days</th><th>Max days</th></tr></thead><tbody>' +
    S.packages.map((p, i) => '<tr><td><b>' + esc(p.name) + '</b></td><td>' + ni('packages.' + i + '.price', p.price) + '</td><td>' + ni('packages.' + i + '.sections', p.sections) + '</td><td>' + ni('packages.' + i + '.users', p.users) + '</td><td>' + ni('packages.' + i + '.branches', p.branches) + '</td><td>' + ni('packages.' + i + '.dmin', p.dmin) + '</td><td>' + ni('packages.' + i + '.dmax', p.dmax) + '</td></tr>').join('') +
    '</tbody></table><div class="xs muted mt8">Use 99 sections for unlimited.</div></div>';
  h += '<div class="card-q" style="overflow-x:auto"><h3>Extra sections</h3><table class="tbl"><thead><tr><th>Size</th><th>Price (PHP)</th><th>Days added</th></tr></thead><tbody>' +
    ['simple', 'standard', 'complex'].map(k => '<tr><td>' + CXN[k] + '</td><td>' + ni('cx.' + k + '.price', S.cx[k].price) + '</td><td>' + ni('cx.' + k + '.days', S.cx[k].days, 0.5) + '</td></tr>').join('') + '</tbody></table></div>';
  h += '<div class="card-q" style="overflow-x:auto"><h3>Add-ons, integrations and freebie values</h3><table class="tbl"><thead><tr><th>Item</th><th>Price (PHP)</th><th>Days added</th></tr></thead><tbody>' +
    Object.keys(S.items).map(k => '<tr><td>' + esc(S.items[k].name) + '</td><td>' + ni('items.' + k + '.price', S.items[k].price) + '</td><td>' + ni('items.' + k + '.days', S.items[k].days, 0.5) + '</td></tr>').join('') + '</tbody></table></div>';
  h += '<div class="card-q" style="overflow-x:auto"><h3>Monthly plans</h3><table class="tbl"><thead><tr><th>Plan</th><th>Price per month (PHP)</th><th>Description</th></tr></thead><tbody>' +
    S.monthly.filter(m => m.id !== 'none').map(m => { const i = S.monthly.indexOf(m); return '<tr><td><b>' + esc(m.name) + '</b></td><td>' + ni('monthly.' + i + '.price', m.price) + '</td><td><input class="inp" data-s="monthly.' + i + '.desc" value="' + esc(m.desc) + '"></td></tr>'; }).join('') + '</tbody></table></div>';
  const rr = [['floorPct', 'Floor price (% of list price)'], ['costPct', 'Your estimated cost (% of list, owner view only)'], ['minUpWarn', 'Warn when upfront is below (%)'], ['fullDiscPct', 'Full payment discount (%)'],
    ['maxMonths', 'Longest installment term (months)'], ['defRate', 'Default interest rate per month (%)'], ['defFree', 'Default free months before interest'], ['validDays', 'Quote valid for (days)'],
    ['testDays', 'Test run length (days)'], ['rushPct', 'Rush delivery price (+%)'], ['rushSpeed', 'Rush build time (% of normal)'], ['usdRate', 'Exchange rate (PHP per USD)'], ['domainYear', 'Domain estimate per year (PHP)']];
  h += '<div class="card-q"><h3>Rules</h3><div class="g3">' + rr.map(([k, l]) => '<div class="fl"><label>' + l + '</label>' + ni('rules.' + k, R[k], 0.1).replace('num-i', '') + '</div>').join('') +
    '<div class="fl"><label>Default interest type</label><select class="sel" data-s="rules.defMode"><option value="zero"' + (R.defMode === 'zero' ? ' selected' : '') + '>Zero interest</option><option value="flat"' + (R.defMode === 'flat' ? ' selected' : '') + '>Every month</option><option value="after"' + (R.defMode === 'after' ? ' selected' : '') + '>Only after free months</option></select></div></div></div>';
  h += '<div class="card-q"><h3>Backup</h3><div class="small muted" style="margin-bottom:10px">Everything is stored in this browser only. Export a backup file to keep it safe or move it to your iPad or another device.</div><div class="flex wrap"><button class="btn-x pri" data-act="export">Export backup</button><label class="btn-x" style="margin:0">Import backup<input type="file" accept=".json,application/json" id="impFile" hidden></label><button class="btn-x danger" data-act="resetprices">Reset prices to suggested</button></div></div>';
  $('#view').innerHTML = h + '</div>';
}

/* ---------- output: text + PDF ---------- */
function quoteText() {
  const c = calc(Q), P = Q.pay, L = [];
  L.push('LedgeRays Systems - Quotation ' + Q.no);
  L.push('Date: ' + fmtD(parseD(Q.date)) + ' | Valid until ' + fmtD(c.validUntil));
  if (Q.client.name || Q.client.biz) L.push('Client: ' + [Q.client.name, Q.client.biz].filter(Boolean).join(', '));
  L.push(''); L.push('Package: ' + c.pk.name);
  c.lines.slice(1).forEach(l => L.push('- ' + l.label + (l.qty > 1 ? ' x' + l.qty : '') + ': ' + fmt(l.amount)));
  c.freebies.forEach(f => L.push('- FREE: ' + f.label + ' (worth ' + fmt(f.value) + ')'));
  L.push(''); L.push('List price: ' + fmt(c.list));
  c.promoLines.filter(p => p.amount && !p.monthly).forEach(p => L.push(p.name + ': -' + fmt(p.amount)));
  if (c.disc) L.push('Discount: -' + fmt(c.disc));
  if (P.method === 'full') { if (c.fullOff) L.push('Full payment discount: -' + fmt(c.fullOff)); L.push('Total (one-time payment): ' + fmt(c.fullTotal)); }
  else { L.push('Installment: ' + fmt(c.up) + ' upfront, then ' + fmt(c.instMonthly) + ' per month for ' + c.term + ' months'); L.push('Total: ' + fmt(c.instTotal) + (c.interest ? ' (includes ' + fmt(c.interest) + ' interest)' : ' (zero interest)')); }
  if (c.mp.price) L.push('Monthly plan: ' + c.mp.name + ', ' + fmt(c.monthly) + ' per month after the test run' + (c.freeM ? ' (first ' + c.freeM + ' month' + (c.freeM > 1 ? 's' : '') + ' free)' : ''));
  L.push(''); L.push('Build time: ' + c.dmin + ' to ' + c.dmax + ' working days. Target go-live ' + fmtD(c.golive) + '.');
  L.push('Test run: ' + Math.round(S.rules.testDays / 30 * 10) / 10 + ' month, including bug fixes, small additions, staff training and setup.');
  if (Q.free.website || Q.add.website) L.push(Q.host === 'domain' ? 'Website domain is paid by the client.' : 'Website address: free .pages.dev address.');
  if (Q.notes) { L.push(''); L.push(Q.notes); }
  L.push(''); L.push('ledgerays@outlook.com | https://ledgerays.pages.dev/');
  return L.join('\n');
}
function printQuote() {
  const c = calc(Q), P = Q.pay, R = S.rules;
  let h = '<div class="pq"><div class="pq-h"><div class="pq-logo"><img src="LedgeRays-Systems-Logo.png" alt="LedgeRays Systems" onerror="this.outerHTML=\'<span>LedgeRays Systems</span>\'"></div><div class="r"><h1>Quotation</h1><div>' + esc(Q.no) + '</div><div>' + fmtD(parseD(Q.date)) + '</div></div></div>';
  h += '<div class="pq-meta"><div><b>Prepared for</b>' + esc(Q.client.name || '-') + (Q.client.biz ? '<br>' + esc(Q.client.biz) : '') + (Q.client.contact ? '<br>' + esc(Q.client.contact) : '') + '</div><div><b>Quotation details</b>Package: ' + esc(c.pk.name) + '<br>Valid until ' + fmtD(c.validUntil) + ' (' + R.validDays + ' days)' +
    c.promoLines.map(p => '<br><span class="promo">' + esc(p.name) + (p.end ? ', valid until ' + fmtD(parseD(p.end)) : '') + '</span>').join('') + '</div></div>';
  h += '<table><thead><tr><th>Item</th><th class="a">Qty</th><th class="a">Amount</th></tr></thead><tbody>' +
    c.lines.map(l => '<tr><td>' + esc(l.label) + (l.note ? '<br><span style="color:#5B6B64;font-size:10.5px">' + esc(l.note) + '</span>' : '') + '</td><td class="a">' + l.qty + '</td><td class="a">' + fmt(l.amount) + '</td></tr>').join('') +
    c.freebies.map(f => '<tr><td>' + esc(f.label) + '</td><td class="a">1</td><td class="a"><span style="text-decoration:line-through;color:#888">' + fmt(f.value) + '</span> <span class="fr">FREE</span></td></tr>').join('') +
    '<tr><td colspan="2"><b>List price</b></td><td class="a"><b>' + fmt(c.list) + '</b></td></tr>' +
    c.promoLines.filter(p => p.amount && !p.monthly).map(p => '<tr class="sv"><td colspan="2">' + esc(p.name) + '</td><td class="a">-' + fmt(p.amount) + '</td></tr>').join('') +
    (c.disc ? '<tr class="sv"><td colspan="2">Discount</td><td class="a">-' + fmt(c.disc) + '</td></tr>' : '') +
    (P.method === 'full' && c.fullOff ? '<tr class="sv"><td colspan="2">Full payment discount (' + R.fullDiscPct + '%)</td><td class="a">-' + fmt(c.fullOff) + '</td></tr>' : '') +
    (P.method === 'inst' && c.interest ? '<tr><td colspan="2">Installment interest</td><td class="a">+' + fmt(c.interest) + '</td></tr>' : '') +
    '<tr class="tot"><td colspan="2">Total' + (P.method === 'full' ? ' (one-time payment)' : ' (installment)') + '</td><td class="a">' + fmt(c.payTotal) + '</td></tr></tbody></table>';
  h += '<div class="two"><div>';
  if (P.method === 'inst') h += '<h3>Payment schedule</h3><table><tbody>' + c.sched.map(s => '<tr><td>' + s.label + '</td><td>' + fmtD(s.date) + '</td><td class="a">' + fmt(s.amount) + '</td></tr>').join('') + '</tbody></table>';
  else h += '<h3>Payment</h3><div class="note">One-time payment of ' + fmt(c.fullTotal) + '.</div>';
  h += '<h3>Monthly plan</h3><div class="note">' + (c.mp.price ? esc(c.mp.name) + ': ' + esc(c.mp.desc) + '. ' + fmt(c.monthly) + ' per month, starting after the test run' + (c.freeM ? ', first ' + c.freeM + ' month' + (c.freeM > 1 ? 's' : '') + ' free' : '') + '.' : 'No monthly plan selected.') + '</div>';
  h += '</div><div><h3>Timeline</h3><table><tbody><tr><td>Build</td><td class="a">' + c.dmin + ' to ' + c.dmax + ' working days</td></tr><tr><td>Target go-live</td><td class="a">' + fmtD(c.golive) + '</td></tr><tr><td>Test run until</td><td class="a">' + fmtD(c.testEnd) + '</td></tr><tr><td>Handover</td><td class="a">' + fmtD(c.testEnd) + '</td></tr></tbody></table>' +
    '<div class="note">The test run includes bug fixes, small additions or items missed during planning, adjusting forms and reports, staff training and setup. Bigger changes are quoted separately.</div>';
  if (Q.free.website || Q.add.website) h += '<div class="note">' + (Q.host === 'domain' ? 'The website domain is paid by the client, about ' + fmt(R.domainYear) + ' per year for a .com.' : 'The website uses a free .pages.dev address.') + '</div>';
  h += '</div></div>';
  if (Q.notes) h += '<h3>Notes</h3><div class="note">' + esc(Q.notes).replace(/\n/g, '<br>') + '</div>';
  h += '<div class="pq-f"><span>LedgeRays Systems &middot; Custom systems for any business</span><span>ledgerays@outlook.com &middot; ledgerays.pages.dev &middot; facebook.com/LedgeRays</span></div></div>';
  $('#print').innerHTML = h;
  const t = document.title; document.title = Q.no + ' ' + (Q.client.biz || Q.client.name || 'Quotation');
  setTimeout(() => { window.print(); document.title = t; }, 300);
}

/* ---------- state setters ---------- */
function setPath(o, path, val) { const p = path.split('.'); let x = o; for (let i = 0; i < p.length - 1; i++) { if (x[p[i]] == null) x[p[i]] = {}; x = x[p[i]]; } x[p[p.length - 1]] = val; }
function getPath(o, path) { return path.split('.').reduce((x, k) => x == null ? x : x[k], o); }
function valOf(el) {
  if (el.type === 'checkbox') return el.checked;
  if (el.type === 'number' || el.type === 'range') return el.value === '' ? '' : num(el.value);
  return el.value;
}
function onPkg(id) {
  const old = pkgOf(Q); Q.pkg = id; const pk = pkgOf(Q);
  if (num(Q.users) <= old.users) Q.users = pk.users; if (num(Q.branches) <= old.branches) Q.branches = pk.branches;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-page]');
  if (nav) { e.preventDefault(); UI.page = nav.dataset.page; editPromo = null; saveUI(); document.body.classList.remove('menu'); render(); return; }
  const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'SELECT') return;
  const act = b.dataset.act, v = b.dataset.v;
  if (b.type === 'checkbox' && act !== 'sec') return;
  switch (act) {
    case 'menu': document.body.classList.toggle('menu'); return;
    case 'cur': UI.cur = v; saveUI(); render(); return;
    case 'pkg': onPkg(v); break;
    case 'sec': if (Q.sections[v]) delete Q.sections[v]; else Q.sections[v] = (LIB.find(x => x.id === v) || {}).cx || 'standard'; break;
    case 'cx': Q.sections[v] = b.dataset.cx; break;
    case 'set': setPath(Q, b.dataset.k, v); break;
    case 'step': { const cur = num(getPath(Q, b.dataset.k)), d = num(b.dataset.d); let n = cur + d; if (b.dataset.min != null) n = Math.max(num(b.dataset.min), n); if (b.dataset.max) n = Math.min(num(b.dataset.max), n); setPath(Q, b.dataset.k, n); break; }
    case 'addsec': Q.extraSecs = Q.extraSecs || []; Q.extraSecs.push({ name: '', cx: 'standard' }); break;
    case 'delsec': Q.extraSecs.splice(num(b.dataset.i), 1); break;
    case 'addcust': Q.custom = Q.custom || []; Q.custom.push({ name: '', price: '', days: '' }); break;
    case 'delcust': Q.custom.splice(num(b.dataset.i), 1); break;
    case 'new': if (!confirm('Start a new quote? Unsaved changes to this quote will be lost.')) return; Q = newQuote(); break;
    case 'save': { const i = QUOTES.findIndex(q => q.id === Q.id); Q.savedAt = new Date().toISOString(); if (i >= 0) QUOTES[i] = clone(Q); else QUOTES.push(clone(Q)); saveQ(); saveDraft(); renderNav(); toast('Quote ' + Q.no + ' saved on this device'); return; }
    case 'copy': copyText(quoteText()); return;
    case 'pdf': printQuote(); return;
    case 'open': { const q = QUOTES.find(x => x.id === b.dataset.id); if (q) { Q = normQ(clone(q)); UI.page = 'builder'; saveUI(); } break; }
    case 'dup': { const q = QUOTES.find(x => x.id === b.dataset.id); if (q) { Q = normQ(clone(q)); Q.id = 'q' + Date.now(); Q.no = quoteNo(); Q.date = todayISO(); Q.start = todayISO(); delete Q.savedAt; UI.page = 'builder'; saveUI(); toast('Copied as ' + Q.no); } break; }
    case 'del': if (!confirm('Delete this saved quote? This cannot be undone.')) return; QUOTES = QUOTES.filter(x => x.id !== b.dataset.id); saveQ(); break;
    case 'newpromo': editPromo = { id: 'p' + Date.now(), name: '', start: todayISO(), end: '', type: 'percent', value: 10, applies: 'onetime', pkgs: S.packages.map(p => p.id), freebies: [] }; break;
    case 'editpromo': editPromo = clone(S.promos.find(p => p.id === b.dataset.id)); break;
    case 'cancelpromo': editPromo = null; break;
    case 'savepromo': { if (!editPromo.name.trim()) { toast('Give the promo a name'); return; } const i = S.promos.findIndex(p => p.id === editPromo.id); if (i >= 0) S.promos[i] = editPromo; else S.promos.push(editPromo); editPromo = null; saveS(); toast('Promo saved'); break; }
    case 'delpromo': if (!confirm('Delete this promo?')) return; S.promos = S.promos.filter(p => p.id !== b.dataset.id); saveS(); break;
    case 'export': exportBackup(); return;
    case 'resetprices': if (!confirm('Reset all prices and rules to the suggested values? Promos and saved quotes are kept.')) return; { const pr = S.promos; S = clone(DEFAULTS); S.promos = pr; saveS(); toast('Prices reset'); } break;
    default: return;
  }
  saveDraft(); render();
});
function normQ(q) {
  const d = newQuote(); if (!q) return d;
  return Object.assign(d, q, { client: Object.assign(d.client, q.client), add: Object.assign(d.add, q.add), pay: Object.assign(d.pay, q.pay), disc: Object.assign(d.disc, q.disc),
    sections: q.sections || d.sections, free: q.free || {}, promos: q.promos || {}, custom: q.custom || [], extraSecs: q.extraSecs || [] });
}
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.k && el.type !== 'checkbox' && el.tagName !== 'SELECT' && el.type !== 'date') {
    setPath(Q, el.dataset.k, valOf(el)); saveDraft();
    if (el.type === 'range') { const c = calc(Q); const lb = document.querySelector('[data-lbl="' + el.dataset.k.split('.').pop() + '"]'); if (lb) lb.innerHTML = el.dataset.k === 'pay.up' ? num(Q.pay.up) + '% &middot; ' + fmt(c.up) : num(Q.pay.term) + ' months'; }
    renderSummary(); if (el.dataset.k.indexOf('client.') === 0) return;
    return;
  }
  if (el.dataset.s && el.tagName !== 'SELECT') { setPath(S, el.dataset.s, el.type === 'number' ? num(el.value) : el.value); saveS(); return; }
  if (el.dataset.pk && editPromo && el.tagName !== 'SELECT') { editPromo[el.dataset.pk] = el.type === 'number' ? num(el.value) : el.value; }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'darkTgl') { UI.dark = el.checked; saveUI(); render(); return; }
  if (el.id === 'ownerTgl') { UI.owner = el.checked; saveUI(); render(); return; }
  if (el.id === 'impFile') { importBackup(el.files[0]); return; }
  if (el.dataset.k) {
    if (el.dataset.actChg === 'preset') { applyPreset(Q, el.value); saveDraft(); render(); return; }
    setPath(Q, el.dataset.k, valOf(el));
    if (el.dataset.actChg === 'promo') { const p = S.promos.find(x => x.id === el.dataset.v); if (p) (p.freebies || []).forEach(f => { Q.free[f] = el.checked; }); }
    if (el.dataset.k === 'free.website' && el.checked) Q.add.website = false;
    saveDraft();
    if (el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'date' || el.type === 'number') { renderBuilder(); return; }
    renderSummary(); return;
  }
  if (el.dataset.s) { setPath(S, el.dataset.s, el.tagName === 'SELECT' ? el.value : (el.type === 'number' ? num(el.value) : el.value)); saveS(); return; }
  if (editPromo) {
    if (el.dataset.pk) { editPromo[el.dataset.pk] = el.type === 'number' ? num(el.value) : el.value; if (el.dataset.pk === 'type') renderPromos(); return; }
    if (el.dataset.pkp) { const a = editPromo.pkgs, i = a.indexOf(el.dataset.pkp); if (el.checked && i < 0) a.push(el.dataset.pkp); if (!el.checked && i >= 0) a.splice(i, 1); return; }
    if (el.dataset.pkf) { const a = editPromo.freebies, i = a.indexOf(el.dataset.pkf); if (el.checked && i < 0) a.push(el.dataset.pkf); if (!el.checked && i >= 0) a.splice(i, 1); return; }
  }
});
function copyText(t) {
  const done = () => toast('Quote copied. Paste it in Messenger, WhatsApp or email.');
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done)); else fallbackCopy(t, done);
}
function fallbackCopy(t, done) { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed'); } a.remove(); }
function exportBackup() {
  const data = { app: 'ledgerays-quote', ver: VER, exported: new Date().toISOString(), settings: S, quotes: QUOTES };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'LedgeRays-Quote-Backup-' + todayISO() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('Backup downloaded');
}
function importBackup(file) {
  if (!file) return; const r = new FileReader();
  r.onload = () => { try { const d = JSON.parse(r.result); if (d.app !== 'ledgerays-quote') throw 0;
    if (!confirm('Replace the prices, promos and saved quotes on this device with this backup?')) return;
    S = merge(DEFAULTS, d.settings); QUOTES = d.quotes || []; saveS(); saveQ(); toast('Backup imported'); render(); } catch (e) { toast('This is not a LedgeRays quote backup file'); } };
  r.readAsText(file);
}
/* resizable sidebar */
(function () {
  const rs = $('#rs'); let drag = false;
  const move = x => { UI.sideW = Math.max(200, Math.min(380, x)); document.documentElement.style.setProperty('--side-w', UI.sideW + 'px'); };
  rs.addEventListener('pointerdown', e => { drag = true; rs.classList.add('drag'); rs.setPointerCapture(e.pointerId); });
  rs.addEventListener('pointermove', e => { if (drag) move(e.clientX); });
  rs.addEventListener('pointerup', () => { if (drag) { drag = false; rs.classList.remove('drag'); saveUI(); } });
})();
/* keyboard: Ctrl/Cmd+Shift+O toggles owner view */
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'o' || e.key === 'O')) { e.preventDefault(); UI.owner = !UI.owner; saveUI(); render(); } });
Q = normQ(Q);
render();
