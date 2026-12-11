/* Vitalis Health Station — demo data (sample only) */
const DB_KEY = 'vitalis_demo_v1';
const CLINIC = {
  name: 'Vitalis Health Station',
  short: 'Vitalis',
  tagline: 'Clinic, Laboratory, Diagnostics and Pharmacy in one place',
  address: '128 Mabini Street, Poblacion',
  phone: '+63 900 123 4567',
  email: 'hello@vitalis-demo.ph',
  hours: 'Mon to Sat, 7:00 AM to 6:00 PM'
};

function rngFactory(seed) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function isoDate(d) {
  const z = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
}
function todayISO() { return isoDate(new Date()); }
function addDays(iso, n) { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return isoDate(d); }
function dowOf(iso) { return new Date(iso + 'T00:00:00').getDay(); }

/* Philippine holidays (regular = R, special non-working = S) */
const HOLIDAYS = {
  '2026-11-01': ['S', 'All Saints\' Day'], '2026-11-02': ['S', 'All Souls\' Day'], '2026-11-30': ['R', 'Bonifacio Day'],
  '2026-12-08': ['S', 'Feast of the Immaculate Conception'], '2026-12-24': ['S', 'Christmas Eve'], '2026-12-25': ['R', 'Christmas Day'],
  '2026-12-30': ['R', 'Rizal Day'], '2026-12-31': ['S', 'Last Day of the Year'], '2027-01-01': ['R', 'New Year\'s Day']
};

function seedDB() {
  const R = rngFactory(20261211);
  const pick = arr => arr[Math.floor(R() * arr.length)];
  const T = todayISO();
  let idc = 1000;
  const id = p => p + (idc++);

  const doctors = [
    { id: 'D1', name: 'Dr. Andrea Villanueva', spec: 'Obstetrics and Gynecology', short: 'OB-GYN', dept: 'clinic', sched: { 1: '9:00 AM - 12:00 PM', 3: '9:00 AM - 12:00 PM', 5: '1:00 PM - 5:00 PM', 6: '9:00 AM - 12:00 PM' }, pf: 500, color: '#db2777', blocked: [addDays(T, 3), addDays(T, 4)], note: 'Also affiliated with two partner hospitals' },
    { id: 'D2', name: 'Dr. Marco Santiago', spec: 'Pediatrics', short: 'Pedia', dept: 'clinic', sched: { 1: '1:00 PM - 5:00 PM', 2: '1:00 PM - 5:00 PM', 4: '1:00 PM - 5:00 PM', 5: '9:00 AM - 12:00 PM', 6: '9:00 AM - 12:00 PM' }, pf: 400, color: '#0284c7', blocked: [] },
    { id: 'D3', name: 'Dr. Celeste Ramos', spec: 'Internal Medicine', short: 'IM', dept: 'clinic', sched: { 2: '9:00 AM - 3:00 PM', 4: '9:00 AM - 3:00 PM', 6: '9:00 AM - 3:00 PM' }, pf: 500, color: '#7c3aed', blocked: [] },
    { id: 'D4', name: 'Dr. Paolo Mendoza', spec: 'Family Medicine', short: 'FM', dept: 'clinic', sched: { 1: '8:00 AM - 5:00 PM', 2: '8:00 AM - 5:00 PM', 3: '8:00 AM - 5:00 PM', 4: '8:00 AM - 5:00 PM', 5: '8:00 AM - 5:00 PM', 6: '8:00 AM - 12:00 PM' }, pf: 300, color: '#16a34a', blocked: [] },
    { id: 'D5', name: 'Dr. Liza Fernandez', spec: 'Radiology and Sonology', short: 'Radiologist', dept: 'imaging', sched: { 1: 'Reader', 2: 'Reader', 3: 'Reader', 4: 'Reader', 5: 'Reader', 6: 'Reader' }, pf: 0, readerFee: 0.25, color: '#ea580c', blocked: [] },
    { id: 'D6', name: 'Dr. Ramon Aquino', spec: 'Pathology', short: 'Pathologist', dept: 'lab', sched: { 1: 'Sign-off', 2: 'Sign-off', 3: 'Sign-off', 4: 'Sign-off', 5: 'Sign-off', 6: 'Sign-off' }, pf: 0, readerFee: 0.05, color: '#0f766e', blocked: [] }
  ];

  const L = (n, unit, lo, hi) => ({ n, unit, lo, hi });
  const services = [
    { id: 'C-OB', code: 'CON-OB', name: 'OB-GYN Consultation', dept: 'clinic', price: 600, doc: 'D1' },
    { id: 'C-PED', code: 'CON-PED', name: 'Pediatric Consultation', dept: 'clinic', price: 500, doc: 'D2' },
    { id: 'C-IM', code: 'CON-IM', name: 'Internal Medicine Consultation', dept: 'clinic', price: 600, doc: 'D3' },
    { id: 'C-FM', code: 'CON-FM', name: 'General Consultation', dept: 'clinic', price: 400, doc: 'D4' },
    { id: 'C-PE', code: 'PE', name: 'Physical Examination', dept: 'clinic', price: 300, doc: 'D4' },
    { id: 'C-MC', code: 'MEDCERT', name: 'Medical Certificate', dept: 'clinic', price: 150 },
    { id: 'L-CBC', code: 'CBC', name: 'Complete Blood Count', dept: 'lab', price: 250, cons: [['K1', 1], ['K2', 1], ['K3', 1]], fields: [L('Hemoglobin', 'g/L', 120, 160), L('Hematocrit', '', 0.37, 0.47), L('WBC', 'x10^9/L', 5, 10), L('RBC', 'x10^12/L', 4.0, 5.5), L('Platelet', 'x10^9/L', 150, 400), L('Neutrophils', '%', 50, 70), L('Lymphocytes', '%', 20, 40)] },
    { id: 'L-UA', code: 'UA', name: 'Urinalysis', dept: 'lab', price: 100, cons: [['K4', 1], ['K5', 1]], fields: [L('Color', '', null, null), L('Transparency', '', null, null), L('pH', '', 5, 8), L('Specific Gravity', '', 1.005, 1.030), L('Protein', '', null, null), L('Glucose', '', null, null), L('Pus cells', '/hpf', 0, 5), L('RBC', '/hpf', 0, 2)] },
    { id: 'L-FA', code: 'FECA', name: 'Fecalysis', dept: 'lab', price: 100, cons: [['K6', 1]], fields: [L('Color', '', null, null), L('Consistency', '', null, null), L('Ova/Parasites', '', null, null), L('Pus cells', '/hpf', 0, 2)] },
    { id: 'L-FBS', code: 'FBS', name: 'Fasting Blood Sugar', dept: 'lab', price: 150, cons: [['K1', 1], ['K7', 1]], fields: [L('FBS', 'mmol/L', 3.9, 6.1)] },
    { id: 'L-LIP', code: 'LIPID', name: 'Lipid Profile', dept: 'lab', price: 650, cons: [['K1', 1], ['K7', 1]], fields: [L('Total Cholesterol', 'mmol/L', 0, 5.2), L('Triglycerides', 'mmol/L', 0, 1.7), L('HDL', 'mmol/L', 1.0, 3.0), L('LDL', 'mmol/L', 0, 3.4)] },
    { id: 'L-CREA', code: 'CREA', name: 'Creatinine', dept: 'lab', price: 200, cons: [['K1', 1], ['K7', 1]], fields: [L('Creatinine', 'umol/L', 53, 115)] },
    { id: 'L-SGPT', code: 'SGPT', name: 'SGPT / ALT', dept: 'lab', price: 200, cons: [['K1', 1], ['K7', 1]], fields: [L('SGPT', 'U/L', 0, 41)] },
    { id: 'L-A1C', code: 'HBA1C', name: 'HbA1c', dept: 'lab', price: 750, cons: [['K1', 1], ['K2', 1]], fields: [L('HbA1c', '%', 4.0, 5.6)] },
    { id: 'L-PT', code: 'PT', name: 'Pregnancy Test (urine)', dept: 'lab', price: 150, cons: [['K4', 1], ['K8', 1]], fields: [L('Result', '', null, null)] },
    { id: 'I-CXR', code: 'CXR', name: 'Chest X-ray PA', dept: 'imaging', price: 450, cons: [['K9', 1]], mod: 'X-ray', tpl: 'Both lung fields are clear. Heart is not enlarged. Diaphragm and costophrenic sulci are intact. Visualized bones are unremarkable.\n\nImpression: Normal chest findings.' },
    { id: 'I-PUTZ', code: 'PELV-UTZ', name: 'Pelvic Ultrasound', dept: 'imaging', price: 1200, cons: [['K10', 1]], mod: 'Ultrasound', tpl: 'The uterus is anteverted with smooth outline and homogenous echopattern. Endometrium is thin. Both ovaries are normal in size. No adnexal mass. No free fluid.\n\nImpression: Normal pelvic ultrasound.' },
    { id: 'I-TVS', code: 'TVS', name: 'Transvaginal Ultrasound', dept: 'imaging', price: 1300, cons: [['K10', 1]], mod: 'Ultrasound', tpl: 'Single live intrauterine pregnancy. Fetal cardiac activity present. Crown-rump length consistent with gestational age.\n\nImpression: Single live intrauterine pregnancy.' },
    { id: 'I-OBUTZ', code: 'OB-UTZ', name: 'OB Ultrasound with BPS', dept: 'imaging', price: 1500, cons: [['K10', 1]], mod: 'Ultrasound', tpl: 'Single live fetus in cephalic presentation. Placenta posterior, grade I. Amniotic fluid adequate. Biophysical score 8/8.\n\nImpression: Single live intrauterine pregnancy, BPS 8/8.' },
    { id: 'I-WAB', code: 'WAB-UTZ', name: 'Whole Abdomen Ultrasound', dept: 'imaging', price: 1800, cons: [['K10', 1]], mod: 'Ultrasound', tpl: 'Liver is normal in size with homogenous parenchymal echopattern. Gallbladder is distended with no stones. Pancreas, spleen and both kidneys are unremarkable.\n\nImpression: Normal whole abdomen ultrasound.' },
    { id: 'I-ECG', code: 'ECG', name: '12-Lead ECG', dept: 'imaging', price: 400, cons: [['K11', 10]], mod: 'ECG', tpl: 'Rate: 76 bpm. Rhythm: Normal sinus rhythm. Axis: Normal. PR, QRS and QT intervals within normal limits. No ST-T wave changes.\n\nImpression: Normal ECG.' },
    { id: 'I-2DE', code: '2D-ECHO', name: '2D Echo with Doppler', dept: 'imaging', price: 3500, cons: [['K10', 1]], mod: '2D Echo', tpl: 'Normal left ventricular dimensions with good systolic function, EF 64% (Teichholz). Normal valve structures. No pericardial effusion.\n\nImpression: Normal 2D echocardiogram.' }
  ];

  const packages = [
    { id: 'P-APE', name: 'Annual Physical Exam (APE)', price: 1200, items: ['C-PE', 'L-CBC', 'L-UA', 'L-FA', 'I-CXR'], desc: 'Physical exam, CBC, urinalysis, fecalysis and chest X-ray with medical certificate.' },
    { id: 'P-PRE', name: 'Pre-Employment Package', price: 1000, items: ['C-PE', 'L-CBC', 'L-UA', 'I-CXR'], desc: 'Fit-to-work requirements in one visit, results in 24 hours.' },
    { id: 'P-PRN', name: 'Prenatal Starter Package', price: 2500, items: ['C-OB', 'L-CBC', 'L-UA', 'I-TVS'], desc: 'First prenatal visit with OB-GYN, basic labs and transvaginal ultrasound.' },
    { id: 'P-EXE', name: 'Executive Check-up', price: 4800, items: ['C-IM', 'L-CBC', 'L-UA', 'L-FBS', 'L-LIP', 'L-CREA', 'L-SGPT', 'I-CXR', 'I-ECG'], desc: 'Complete heart, blood sugar, kidney and liver screening.' }
  ];

  const hmos = [
    { id: 'H1', name: 'ShieldCare Health' }, { id: 'H2', name: 'PrimeLife HMO' }, { id: 'H3', name: 'Unity Health Plan' }, { id: 'H4', name: 'CareGuard Medical' }
  ];

  const suppliers = [
    { id: 'S1', name: 'Medline Pharma Distributors', contact: '+63 917 000 1101', terms: '30 days' },
    { id: 'S2', name: 'BioLab Scientific Supply', contact: '+63 917 000 2202', terms: '30 days' },
    { id: 'S3', name: 'Imaging Solutions Trading', contact: '+63 917 000 3303', terms: '15 days' }
  ];

  const exp = m => addDays(T, Math.round(m * 30));
  const items = [
    // Medicines
    { id: 'M1', kind: 'med', name: 'Paracetamol 500 mg', form: 'Tablet', unit: 'tab', price: 3, cost: 1.2, reorder: 300, disc: true, sup: 'S1', batches: [{ lot: 'PA2611', exp: exp(1.5), qty: 120 }, { lot: 'PA2702', exp: exp(14), qty: 900 }] },
    { id: 'M2', kind: 'med', name: 'Amoxicillin 500 mg', form: 'Capsule', unit: 'cap', price: 8, cost: 3.5, reorder: 200, disc: true, sup: 'S1', batches: [{ lot: 'AM2608', exp: exp(8), qty: 420 }] },
    { id: 'M3', kind: 'med', name: 'Amoxicillin 250 mg/5 mL Suspension', form: 'Bottle 60 mL', unit: 'btl', price: 95, cost: 48, reorder: 20, disc: true, sup: 'S1', batches: [{ lot: 'AS2605', exp: exp(5), qty: 34 }] },
    { id: 'M4', kind: 'med', name: 'Cetirizine 10 mg', form: 'Tablet', unit: 'tab', price: 6, cost: 2, reorder: 150, disc: true, sup: 'S1', batches: [{ lot: 'CE2610', exp: exp(11), qty: 380 }] },
    { id: 'M5', kind: 'med', name: 'Losartan 50 mg', form: 'Tablet', unit: 'tab', price: 12, cost: 5, reorder: 200, disc: true, sup: 'S1', batches: [{ lot: 'LO2609', exp: exp(9), qty: 160 }] },
    { id: 'M6', kind: 'med', name: 'Metformin 500 mg', form: 'Tablet', unit: 'tab', price: 5, cost: 2, reorder: 300, disc: true, sup: 'S1', batches: [{ lot: 'ME2612', exp: exp(13), qty: 640 }] },
    { id: 'M7', kind: 'med', name: 'Ferrous Sulfate + Folic Acid', form: 'Capsule', unit: 'cap', price: 7, cost: 2.8, reorder: 200, disc: true, sup: 'S1', batches: [{ lot: 'FF2604', exp: exp(0.7), qty: 90 }, { lot: 'FF2610', exp: exp(10), qty: 500 }] },
    { id: 'M8', kind: 'med', name: 'Prenatal Multivitamins', form: 'Capsule', unit: 'cap', price: 15, cost: 7, reorder: 150, disc: false, sup: 'S1', batches: [{ lot: 'PV2607', exp: exp(7), qty: 260 }] },
    { id: 'M9', kind: 'med', name: 'Ascorbic Acid 500 mg', form: 'Tablet', unit: 'tab', price: 4, cost: 1.5, reorder: 300, disc: false, sup: 'S1', batches: [{ lot: 'AA2611', exp: exp(12), qty: 210 }] },
    { id: 'M10', kind: 'med', name: 'Salbutamol 2 mg/5 mL Syrup', form: 'Bottle 60 mL', unit: 'btl', price: 85, cost: 40, reorder: 15, disc: true, sup: 'S1', batches: [{ lot: 'SA2606', exp: exp(6), qty: 11 }] },
    { id: 'M11', kind: 'med', name: 'Mefenamic Acid 500 mg', form: 'Capsule', unit: 'cap', price: 6, cost: 2.2, reorder: 200, disc: true, sup: 'S1', batches: [{ lot: 'MF2608', exp: exp(8), qty: 350 }] },
    { id: 'M12', kind: 'med', name: 'Oral Rehydration Salts', form: 'Sachet', unit: 'sachet', price: 18, cost: 8, reorder: 50, disc: true, sup: 'S1', batches: [{ lot: 'OR2609', exp: exp(18), qty: 40 }] },
    { id: 'M13', kind: 'med', name: 'Amlodipine 5 mg', form: 'Tablet', unit: 'tab', price: 10, cost: 3.5, reorder: 200, disc: true, sup: 'S1', batches: [{ lot: 'AL2610', exp: exp(10), qty: 300 }] },
    { id: 'M14', kind: 'med', name: 'Zinc Sulfate Drops', form: 'Bottle 15 mL', unit: 'btl', price: 120, cost: 60, reorder: 10, disc: false, sup: 'S1', batches: [{ lot: 'ZN2607', exp: exp(7), qty: 22 }] },
    // Consumables
    { id: 'K1', kind: 'cons', dept: 'Laboratory', name: 'Syringe 3 mL', unit: 'pc', cost: 4, reorder: 200, sup: 'S2', batches: [{ lot: 'SY01', exp: exp(30), qty: 640 }] },
    { id: 'K2', kind: 'cons', dept: 'Laboratory', name: 'EDTA Tube (lavender)', unit: 'pc', cost: 6, reorder: 150, sup: 'S2', batches: [{ lot: 'ED01', exp: exp(12), qty: 120 }] },
    { id: 'K3', kind: 'cons', dept: 'Laboratory', name: 'Hematology Reagent Pack', unit: 'test', cost: 35, reorder: 100, sup: 'S2', batches: [{ lot: 'HR01', exp: exp(4), qty: 410 }] },
    { id: 'K4', kind: 'cons', dept: 'Laboratory', name: 'Urine Container', unit: 'pc', cost: 5, reorder: 150, sup: 'S2', batches: [{ lot: 'UC01', exp: exp(36), qty: 300 }] },
    { id: 'K5', kind: 'cons', dept: 'Laboratory', name: 'Urine Reagent Strip', unit: 'strip', cost: 12, reorder: 100, sup: 'S2', batches: [{ lot: 'US01', exp: exp(9), qty: 260 }] },
    { id: 'K6', kind: 'cons', dept: 'Laboratory', name: 'Stool Container', unit: 'pc', cost: 5, reorder: 100, sup: 'S2', batches: [{ lot: 'SC01', exp: exp(36), qty: 180 }] },
    { id: 'K7', kind: 'cons', dept: 'Laboratory', name: 'Chemistry Reagent (per test)', unit: 'test', cost: 28, reorder: 200, sup: 'S2', batches: [{ lot: 'CR01', exp: exp(5), qty: 150 }] },
    { id: 'K8', kind: 'cons', dept: 'Laboratory', name: 'hCG Test Cassette', unit: 'pc', cost: 25, reorder: 30, sup: 'S2', batches: [{ lot: 'HC01', exp: exp(10), qty: 64 }] },
    { id: 'K9', kind: 'cons', dept: 'Diagnostics', name: 'X-ray Film 14x17', unit: 'sheet', cost: 85, reorder: 50, sup: 'S3', batches: [{ lot: 'XF01', exp: exp(15), qty: 140 }] },
    { id: 'K10', kind: 'cons', dept: 'Diagnostics', name: 'Ultrasound Gel 250 mL', unit: 'btl', cost: 90, reorder: 10, sup: 'S3', batches: [{ lot: 'UG01', exp: exp(20), qty: 8 }] },
    { id: 'K11', kind: 'cons', dept: 'Diagnostics', name: 'ECG Electrodes', unit: 'pc', cost: 6, reorder: 200, sup: 'S3', batches: [{ lot: 'EL01', exp: exp(18), qty: 520 }] },
    { id: 'K12', kind: 'cons', dept: 'Clinic', name: 'Examination Gloves (box)', unit: 'box', cost: 260, reorder: 10, sup: 'S2', batches: [{ lot: 'GL01', exp: exp(24), qty: 18 }] },
    { id: 'K13', kind: 'cons', dept: 'Clinic', name: 'Alcohol 70% 500 mL', unit: 'btl', cost: 95, reorder: 12, sup: 'S2', batches: [{ lot: 'AL01', exp: exp(24), qty: 9 }] },
    { id: 'K14', kind: 'cons', dept: 'Clinic', name: 'Cotton Balls (pack)', unit: 'pack', cost: 45, reorder: 10, sup: 'S2', batches: [{ lot: 'CB01', exp: exp(36), qty: 26 }] }
  ];

  // Patients
  const firsts = ['Maria', 'Jose', 'Ana', 'Juan', 'Kristine', 'Mark', 'Liza', 'Carlo', 'Joy', 'Ramon', 'Angela', 'Miguel', 'Rosalie', 'Nathan', 'Camille', 'Dennis', 'Patricia', 'Jericho', 'Lorna', 'Bianca', 'Arnel', 'Sheila', 'Paolo', 'Grace', 'Vincent', 'Hazel', 'Rodel', 'Trisha', 'Ernesto', 'Mae'];
  const lasts = ['Dela Cruz', 'Santos', 'Garcia', 'Mercado', 'Bautista', 'Gonzales', 'Lopez', 'Torres', 'Flores', 'Ramos', 'Castro', 'Rivera', 'Aquino', 'Navarro', 'Salazar', 'Pascual', 'Villareal', 'Domingo', 'Soriano', 'Manalo'];
  const patients = [];
  for (let i = 0; i < 30; i++) {
    const f = firsts[i], l = pick(lasts);
    const female = ['Maria', 'Ana', 'Kristine', 'Liza', 'Joy', 'Angela', 'Rosalie', 'Camille', 'Patricia', 'Lorna', 'Bianca', 'Sheila', 'Grace', 'Hazel', 'Trisha', 'Mae'].includes(f);
    let age = 18 + Math.floor(R() * 55);
    if (i === 9 || i === 13 || i === 25) age = 3 + Math.floor(R() * 8); // children
    if (i === 28 || i === 19) age = 63 + Math.floor(R() * 10);
    const by = new Date().getFullYear() - age;
    const bd = by + '-' + String(1 + Math.floor(R() * 12)).padStart(2, '0') + '-' + String(1 + Math.floor(R() * 27)).padStart(2, '0');
    patients.push({
      id: 'PT' + (1001 + i), pid: 'VHS-' + String(24100 + i * 7).padStart(6, '0'), first: f, last: l, sex: female ? 'F' : 'M', bdate: bd,
      mobile: '09' + (10 + Math.floor(R() * 89)) + ' ' + (100 + Math.floor(R() * 899)) + ' ' + (1000 + Math.floor(R() * 8999)),
      address: pick(['Poblacion', 'San Isidro', 'Santa Cruz', 'Bagong Silang', 'Riverside', 'Mabini']) + ', Sample City',
      civil: age < 18 ? 'Single' : pick(['Single', 'Married', 'Married', 'Widowed']),
      senior: age >= 60, pwd: i === 17, hmo: (i % 4 === 1) ? { id: pick(hmos).id, card: '8800-' + (100000 + Math.floor(R() * 899999)) } : null,
      phic: (i % 3 === 0) ? '12-' + (100000000 + Math.floor(R() * 899999999)) + '-' + Math.floor(R() * 9) : '',
      allergies: i % 7 === 0 ? 'Penicillin' : 'None known', history: i % 5 === 0 ? 'Hypertension' : (i % 6 === 0 ? 'Asthma' : 'None'),
      consent: true, created: addDays(T, -Math.floor(R() * 400)), prenatal: null, growth: null
    });
  }
  // OB patient with prenatal record
  const ob = patients[4]; ob.first = 'Kristine'; ob.sex = 'F'; ob.bdate = '1995-03-18'; ob.civil = 'Married'; ob.hmo = { id: 'H2', card: '8800-552190' };
  ob.prenatal = { lmp: addDays(T, -7 * 24), gp: 'G2P1 (1001)', visits: [
    { date: addDays(T, -7 * 14), aog: '10w', wt: 56, bp: '110/70', fh: '-', fht: '152', note: 'Started prenatal vitamins' },
    { date: addDays(T, -7 * 8), aog: '16w', wt: 58, bp: '110/70', fh: '15 cm', fht: '148', note: 'Normal' },
    { date: addDays(T, -7 * 3), aog: '21w', wt: 60, bp: '120/80', fh: '20 cm', fht: '146', note: 'Congenital anomaly scan requested' }] };
  [[21, '1994-08-21'], [14, '1997-02-11'], [8, '1991-11-05'], [16, '1989-06-30']].forEach(([i, bd]) => { patients[i].bdate = bd; patients[i].senior = false; patients[i].civil = 'Married'; });
  // Pedia patient growth + immunizations
  const pd = patients[9]; pd.first = 'Nathan'; pd.sex = 'M'; pd.bdate = addDays(T, -365 * 3 - 40);
  pd.growth = { points: [[6, 7.6, 67], [12, 9.4, 75], [18, 10.6, 81], [24, 12.0, 87], [30, 13.1, 92], [36, 14.0, 96]],
    vax: [['BCG', 'At birth', true], ['Hepatitis B', 'At birth', true], ['Pentavalent 1-3', '6, 10, 14 weeks', true], ['OPV / IPV', '6, 10, 14 weeks', true], ['PCV 1-3', '6, 10, 14 weeks', true], ['MMR 1', '9 months', true], ['MMR 2', '12 months', true], ['Influenza (yearly)', 'Every year', false], ['Typhoid', '2 years and up', false]] };

  // Users / demo accounts
  const users = [
    { u: 'owner', name: 'Clinic Owner', role: 'owner', title: 'Owner / Administrator' },
    { u: 'frontdesk', name: 'Jessa Lim', role: 'frontdesk', title: 'Front Desk / Cashier' },
    { u: 'dr.ob', name: 'Dr. Andrea Villanueva', role: 'doctor', doc: 'D1', title: 'OB-GYN' },
    { u: 'dr.pedia', name: 'Dr. Marco Santiago', role: 'doctor', doc: 'D2', title: 'Pediatrics' },
    { u: 'dr.rad', name: 'Dr. Liza Fernandez', role: 'doctor', doc: 'D5', title: 'Radiologist / Sonologist' },
    { u: 'dr.path', name: 'Dr. Ramon Aquino', role: 'doctor', doc: 'D6', title: 'Pathologist' },
    { u: 'medtech', name: 'Kristine Bautista, RMT', role: 'medtech', title: 'Medical Technologist' },
    { u: 'radtech', name: 'Joel Navarro, RRT', role: 'radtech', title: 'Radiologic Technologist' },
    { u: 'pharmacy', name: 'Grace Uy, RPh', role: 'pharmacist', title: 'Pharmacist' },
    { u: 'hr', name: 'Bea Castillo', role: 'hr', title: 'HR and Payroll' }
  ];

  // Employees (7 staff + admin)
  const employees = [
    { id: 'E1', no: 'VHS-E001', name: 'Jessa Lim', position: 'Front Desk Officer', dept: 'Front Desk', rate: 16500, hired: '2023-02-01', pin: '1111' },
    { id: 'E2', no: 'VHS-E002', name: 'Mark Dizon', position: 'Cashier', dept: 'Front Desk', rate: 16000, hired: '2024-06-15', pin: '2222' },
    { id: 'E3', no: 'VHS-E003', name: 'Kristine Bautista', position: 'Medical Technologist', dept: 'Laboratory', rate: 24000, hired: '2022-09-01', pin: '3333' },
    { id: 'E4', no: 'VHS-E004', name: 'Joel Navarro', position: 'Radiologic Technologist', dept: 'Diagnostics', rate: 23000, hired: '2023-01-10', pin: '4444' },
    { id: 'E5', no: 'VHS-E005', name: 'Grace Uy', position: 'Pharmacist', dept: 'Pharmacy', rate: 25000, hired: '2022-05-02', pin: '5555' },
    { id: 'E6', no: 'VHS-E006', name: 'Ana Domingo', position: 'Staff Nurse', dept: 'Clinic', rate: 22000, hired: '2023-08-21', pin: '6666' },
    { id: 'E7', no: 'VHS-E007', name: 'Bea Castillo', position: 'HR and Admin Officer', dept: 'Admin', rate: 21000, hired: '2024-01-08', pin: '7777' },
    { id: 'E8', no: 'VHS-E008', name: 'Rico Valdez', position: 'Utility and Messenger', dept: 'Admin', rate: 14500, hired: '2025-03-03', pin: '8888' }
  ].map(e => Object.assign(e, { type: 'Monthly', sched: '8:00 AM - 5:00 PM, Mon-Sat', sss: '34-' + (1000000 + Math.floor(R() * 8999999)) + '-' + Math.floor(R() * 9), phic: '12-' + (100000000 + Math.floor(R() * 899999999)) + '-' + Math.floor(R() * 9), hdmf: '1212-' + (1000 + Math.floor(R() * 8999)) + '-' + (1000 + Math.floor(R() * 8999)), tin: '***-***-' + (100 + Math.floor(R() * 899)), leave: { VL: 5 + Math.floor(R() * 6), SL: 4 + Math.floor(R() * 6) }, loans: [] }));
  employees[1].loans.push({ type: 'Cash advance', amount: 3000, per: 750, bal: 1500 });
  employees[7].loans.push({ type: 'SSS salary loan', amount: 12000, per: 500, bal: 8500 });

  // DTR — last 45 days
  const dtr = [];
  for (let d = -45; d <= 0; d++) {
    const date = addDays(T, d), dw = dowOf(date);
    if (dw === 0) continue;
    employees.forEach(e => {
      const r = R();
      if (d === 0 && r < 0.12) return; // not yet in today
      if (r > 0.96) { dtr.push({ emp: e.id, date, status: 'Absent' }); return; }
      const lateMin = r < 0.15 ? 5 + Math.floor(R() * 25) : 0;
      const inT = 8 * 60 - Math.floor(R() * 12) + lateMin;
      const otH = R() < 0.12 ? 1 + Math.floor(R() * 2) : 0;
      const outT = d === 0 ? null : 17 * 60 + Math.floor(R() * 8) + otH * 60;
      dtr.push({ emp: e.id, date, in: inT, out: outT, late: Math.max(0, inT - 480), ot: otH, otApproved: otH > 0 ? R() < 0.8 : false, status: 'Present' });
    });
  }

  const leaves = [
    { id: 'LV1', emp: 'E6', type: 'VL', from: addDays(T, 5), to: addDays(T, 6), days: 2, reason: 'Family event', status: 'Pending' },
    { id: 'LV2', emp: 'E2', type: 'SL', from: addDays(T, -9), to: addDays(T, -9), days: 1, reason: 'Fever', status: 'Approved' },
    { id: 'LV3', emp: 'E4', type: 'VL', from: addDays(T, 12), to: addDays(T, 14), days: 3, reason: 'Out of town', status: 'Pending' }
  ];

  const equipment = [
    { id: 'Q1', name: 'Digital X-ray Unit', dept: 'Diagnostics', last: addDays(T, -170), next: addDays(T, 12), status: 'Operational' },
    { id: 'Q2', name: 'Ultrasound Machine (4D)', dept: 'Diagnostics', last: addDays(T, -60), next: addDays(T, 120), status: 'Operational' },
    { id: 'Q3', name: 'Hematology Analyzer', dept: 'Laboratory', last: addDays(T, -88), next: addDays(T, 2), status: 'Calibration due' },
    { id: 'Q4', name: 'Chemistry Analyzer', dept: 'Laboratory', last: addDays(T, -30), next: addDays(T, 60), status: 'Operational' },
    { id: 'Q5', name: '12-Lead ECG Machine', dept: 'Diagnostics', last: addDays(T, -200), next: addDays(T, -5), status: 'Overdue' },
    { id: 'Q6', name: '2D Echo Machine', dept: 'Diagnostics', last: addDays(T, -45), next: addDays(T, 135), status: 'Operational' },
    { id: 'Q7', name: 'Centrifuge', dept: 'Laboratory', last: addDays(T, -100), next: addDays(T, 80), status: 'Operational' }
  ];

  // Daily history (for charts) — last 60 days, excluding today
  const history = [];
  for (let d = -60; d < 0; d++) {
    const date = addDays(T, d), dw = dowOf(date);
    if (dw === 0) { history.push({ date, clinic: 0, lab: 0, imaging: 0, pharmacy: 0, patients: 0 }); continue; }
    const w = dw === 6 ? 1.25 : 1;
    const pts = Math.round((38 + R() * 22) * w);
    history.push({ date, clinic: Math.round((14000 + R() * 7000) * w), lab: Math.round((11000 + R() * 8000) * w), imaging: Math.round((15000 + R() * 12000) * w), pharmacy: Math.round((7000 + R() * 5000) * w), patients: pts });
  }

  const expenses = [
    { id: 'X1', date: addDays(T, -9), cat: 'Utilities', desc: 'Electricity', amount: 28450 },
    { id: 'X2', date: addDays(T, -8), cat: 'Utilities', desc: 'Water', amount: 3120 },
    { id: 'X3', date: addDays(T, -6), cat: 'Rent', desc: 'Building rent', amount: 65000 },
    { id: 'X4', date: addDays(T, -4), cat: 'Supplies', desc: 'Office supplies', amount: 4350 },
    { id: 'X5', date: addDays(T, -2), cat: 'Maintenance', desc: 'Aircon cleaning', amount: 6000 },
    { id: 'X6', date: addDays(T, -1), cat: 'Internet', desc: 'Fiber internet', amount: 2899 }
  ];

  const pos = [
    { id: 'PO1', no: 'PO-2026-0118', sup: 'S1', date: addDays(T, -20), lines: [['M1', 1000, 1.2], ['M6', 600, 2]], status: 'Paid' },
    { id: 'PO2', no: 'PO-2026-0124', sup: 'S2', date: addDays(T, -10), lines: [['K3', 400, 35], ['K7', 300, 28]], status: 'Received' },
    { id: 'PO3', no: 'PO-2026-0129', sup: 'S3', date: addDays(T, -2), lines: [['K10', 24, 90], ['K9', 100, 85]], status: 'Ordered' }
  ];

  const companies = [
    { id: 'CO1', name: 'Bayside Logistics Corp.', contact: 'HR Dept. - Ms. Rivera', pkg: 'P-APE', start: addDays(T, -6), employees: [] },
    { id: 'CO2', name: 'Greenfield Foods Inc.', contact: 'Admin - Mr. Lacson', pkg: 'P-PRE', start: addDays(T, 2), employees: [] }
  ];
  const coNames = ['A. Bernal', 'R. Cortez', 'J. Fajardo', 'M. Galang', 'P. Ilagan', 'S. Javier', 'L. Katigbak', 'D. Lazaro', 'C. Magno', 'E. Nolasco', 'F. Ocampo', 'G. Pineda', 'H. Quinto', 'I. Robles'];
  companies[0].employees = coNames.map((n, i) => ({ name: n, dept: pick(['Warehouse', 'Drivers', 'Admin', 'Dispatch']), done: ['C-PE', 'L-CBC', 'L-UA', 'L-FA', 'I-CXR'].filter((s, k) => i < 7 || (i < 11 && k < 3)), cleared: i < 6 ? 'Fit to work' : (i === 6 ? 'Pending review' : '') }));
  companies[1].employees = coNames.slice(0, 9).map(n => ({ name: n.replace('.', '. ').replace('  ', ' '), dept: pick(['Production', 'Sales', 'Warehouse']), done: [], cleared: '' }));

  const db = {
    v: 1, created: T, doctors, services, packages, hmos, suppliers, items, patients, users, employees, dtr, leaves, equipment, history, expenses, pos, companies,
    appts: [], visits: [], bills: [], claims: [], sales: [], payruns: [], audit: [], notifs: [], cashcounts: [], seq: { visit: 2611, bill: 5120, ref: 30400, sale: 880, queue: {} }
  };

  // Appointments: today + upcoming
  const apptSeed = [
    [0, 'D1', 'C-OB', '9:00 AM', 4, 'Checked in', 'Online'], [0, 'D1', 'C-OB', '9:30 AM', 21, 'Booked', 'Online'], [0, 'D1', 'C-OB', '10:30 AM', 14, 'Booked', 'Phone'],
    [0, 'D4', 'C-FM', '8:30 AM', 2, 'Checked in', 'Walk-in'], [0, 'D2', 'C-PED', '9:00 AM', 9, 'Checked in', 'Online'], [0, 'D4', 'C-FM', '11:00 AM', 15, 'Booked', 'Online'],
    [1, 'D3', 'C-IM', '9:00 AM', 19, 'Booked', 'Online'], [1, 'D2', 'C-PED', '1:30 PM', 13, 'Booked', 'Phone'], [2, 'D1', 'C-OB', '9:00 AM', 8, 'Booked', 'Online'],
    [2, 'D4', 'C-FM', '2:00 PM', 23, 'Booked', 'Online'], [5, 'D3', 'C-IM', '10:00 AM', 28, 'Booked', 'Online'], [-1, 'D1', 'C-OB', '9:30 AM', 16, 'No-show', 'Online']
  ];
  apptSeed.forEach(a => {
    const p = patients[a[4]];
    db.appts.push({ id: id('AP'), patient: p.id, name: p.first + ' ' + p.last, mobile: p.mobile, bdate: p.bdate, doc: a[1], service: a[2], date: addDays(T, a[0]), time: a[3], status: a[5], source: a[6], created: addDays(T, a[0] - 3) });
  });

  // Today's visits in various stages
  const mkVisit = (pIdx, doc, items, status, time, extra) => {
    const p = patients[pIdx];
    const v = Object.assign({ id: id('V'), vno: 'V-' + (db.seq.visit++), patient: p.id, date: T, time, doc, complaint: '', status, items: [], vitals: {}, note: {}, rx: [], bill: null, payer: p.hmo ? 'HMO' : 'Cash' }, extra || {});
    items.forEach(s => {
      const sv = services.find(x => x.id === s);
      v.items.push({ id: id('I'), svc: s, dept: sv.dept, status: sv.dept === 'clinic' ? (status === 'Completed' || status === 'For billing' ? 'Done' : 'Pending') : 'Ordered', result: null, ref: null });
    });
    db.visits.push(v);
    return v;
  };
  const v1 = mkVisit(2, 'D4', ['C-FM', 'L-CBC', 'L-UA'], 'Completed', '7:45 AM', { complaint: 'Fever for 2 days', vitals: { bp: '120/80', hr: 88, rr: 18, temp: 38.1, wt: 68, ht: 170 }, note: { s: 'Fever for 2 days, mild cough', o: 'T 38.1, throat slightly injected', a: 'Acute upper respiratory infection', p: 'Paracetamol, fluids, rest. CBC and urinalysis.' } });
  const v2 = mkVisit(9, 'D2', ['C-PED'], 'In consult', '8:50 AM', { complaint: 'Cough and colds', vitals: { bp: '-', hr: 102, rr: 24, temp: 37.4, wt: 14, ht: 96 } });
  const v3 = mkVisit(4, 'D1', ['C-OB', 'I-OBUTZ', 'L-UA'], 'For tests', '9:05 AM', { complaint: 'Prenatal check-up, 24 weeks', vitals: { bp: '110/70', hr: 82, rr: 18, temp: 36.6, wt: 61, ht: 158 } });
  const v4 = mkVisit(27, 'D4', ['P-APE'].length ? ['C-PE', 'L-CBC', 'L-UA', 'L-FA', 'I-CXR'] : [], 'For tests', '8:10 AM', { complaint: 'Annual physical exam (Bayside Logistics)', company: 'CO1', payer: 'Company' });
  const v5 = mkVisit(19, 'D3', ['C-IM', 'L-FBS', 'L-LIP', 'I-ECG'], 'For billing', '7:30 AM', { complaint: 'Hypertension follow-up', vitals: { bp: '140/90', hr: 78, rr: 18, temp: 36.5, wt: 72, ht: 165 }, note: { s: 'Occasional headache', o: 'BP 140/90', a: 'Essential hypertension, controlled', p: 'Continue Losartan 50 mg once daily.' }, rx: [{ item: 'M5', name: 'Losartan 50 mg', dose: '1 tab', freq: 'Once daily', dur: '30 days', qty: 30, disp: false }] });
  const v6 = mkVisit(15, 'D4', ['C-FM'], 'Waiting', '9:20 AM', { complaint: 'Back pain' });
  const v7 = mkVisit(6, null, ['L-CBC', 'L-PT'], 'For tests', '9:25 AM', { complaint: 'Walk-in laboratory' });
  const v8 = mkVisit(12, 'D4', ['C-FM'], 'Waiting', '9:35 AM', { complaint: 'Skin rash' });
  // statuses of items
  const res = (sv, vals) => ({ values: vals, by: 'Kristine Bautista, RMT', at: T + ' 08:40' });
  v1.items[1].status = 'Released'; v1.items[1].result = res('L-CBC', ['132', '0.40', '12.8', '4.6', '255', '78', '18']); v1.items[1].ref = 'R-' + (db.seq.ref++); v1.items[1].signed = 'Dr. Ramon Aquino';
  v1.items[2].status = 'Released'; v1.items[2].result = res('L-UA', ['Yellow', 'Clear', '6.0', '1.015', 'Negative', 'Negative', '1-2', '0-1']); v1.items[2].ref = 'R-' + (db.seq.ref++); v1.items[2].signed = 'Dr. Ramon Aquino';
  v3.items[1].status = 'In progress'; v3.items[2].status = 'For sign-off'; v3.items[2].result = res('L-UA', ['Yellow', 'Slightly hazy', '6.5', '1.020', 'Trace', 'Negative', '3-5', '0-2']);
  v4.items[1].status = 'For sign-off'; v4.items[1].result = res('L-CBC', ['145', '0.43', '7.2', '5.0', '280', '60', '32']);
  v4.items[4].status = 'In progress';
  v5.items[1].status = 'Released'; v5.items[1].result = res('L-FBS', ['6.4']); v5.items[1].ref = 'R-' + (db.seq.ref++); v5.items[1].signed = 'Dr. Ramon Aquino';
  v5.items[2].status = 'Released'; v5.items[2].result = res('L-LIP', ['5.9', '1.9', '1.1', '3.9']); v5.items[2].ref = 'R-' + (db.seq.ref++); v5.items[2].signed = 'Dr. Ramon Aquino';
  v5.items[3].status = 'For sign-off'; v5.items[3].result = { text: services.find(s => s.id === 'I-ECG').tpl, by: 'Joel Navarro, RRT', at: T + ' 08:20' };
  // Past released result for the website demo lookup
  const pastP = patients[0];
  const pv = { id: id('V'), vno: 'V-2590', patient: pastP.id, date: addDays(T, -3), time: '10:15 AM', doc: 'D4', complaint: 'Pre-employment', status: 'Completed', vitals: {}, note: {}, rx: [], payer: 'Cash',
    items: [{ id: id('I'), svc: 'L-CBC', dept: 'lab', status: 'Released', ref: 'R-30188', signed: 'Dr. Ramon Aquino', result: { values: ['138', '0.41', '8.1', '4.8', '262', '58', '34'], by: 'Kristine Bautista, RMT', at: addDays(T, -3) + ' 11:05' } },
      { id: id('I'), svc: 'I-CXR', dept: 'imaging', status: 'Released', ref: 'R-30189', signed: 'Dr. Liza Fernandez', result: { text: services.find(s => s.id === 'I-CXR').tpl, by: 'Joel Navarro, RRT', at: addDays(T, -3) + ' 11:30' } }] };
  db.visits.unshift(pv);
  db.demoLookup = { ref: 'R-30188', bdate: pastP.bdate, name: pastP.first + ' ' + pastP.last };

  // Queue numbers
  let qn = 1; db.visits.filter(v => v.date === T).forEach(v => { v.queue = 'A' + String(qn++).padStart(3, '0'); });
  db.seq.queue[T] = qn;

  // Bills: v1 paid (cash), v5 unpaid (for billing)
  db.bills.push({ id: id('B'), no: 'BL-' + (db.seq.bill++), visit: v1.id, patient: v1.patient, date: T, lines: [['General Consultation', 'clinic', 400], ['Complete Blood Count', 'lab', 250], ['Urinalysis', 'lab', 100], ['Paracetamol 500 mg x 10', 'pharmacy', 30]], disc: 0, payers: [{ type: 'Cash', amount: 780 }], status: 'Paid', paidAt: T + ' 09:02', cashier: 'Jessa Lim' });
  v1.bill = db.bills[0].id;

  // HMO claims (aging)
  const claimSeed = [[-12, 'H1', 2450, 'Billed'], [-40, 'H2', 5200, 'Billed'], [-75, 'H3', 3800, 'Billed'], [-95, 'H1', 6150, 'Billed'], [-5, 'H4', 1800, 'Pending'], [-3, 'H2', 2900, 'Pending'], [-55, 'H4', 4100, 'Paid'], [-20, 'H3', 1300, 'Pending']];
  claimSeed.forEach((c, i) => { const p = patients[(i * 3 + 1) % 30]; db.claims.push({ id: id('CL'), hmo: c[1], patient: p.first + ' ' + p.last, amount: c[2], loa: 'LOA-' + (770000 + i * 137), date: addDays(T, c[0]), status: c[3], kind: 'HMO' }); });
  db.claims.push({ id: id('CL'), hmo: 'PHIC', patient: 'Lorna Soriano', amount: 1500, loa: 'PHIC Konsulta', date: addDays(T, -18), status: 'Billed', kind: 'PhilHealth' });

  [['Paracetamol 500 mg', 20, 60], ['Cetirizine 10 mg', 10, 60], ['Losartan 50 mg', 30, 360], ['Metformin 500 mg', 60, 300], ['Oral Rehydration Salts', 4, 72], ['Amlodipine 5 mg', 30, 300], ['Prenatal Multivitamins', 30, 450], ['Mefenamic Acid 500 mg', 10, 60]].forEach((l, i) => db.sales.push({ id: id('S'), no: 'PH-' + (db.seq.sale++), date: T, t: ['7:40 AM', '7:55 AM', '8:05 AM', '8:20 AM', '8:35 AM', '8:50 AM', '9:00 AM', '9:15 AM'][i], lines: [[l[0], l[1], l[2]]], disc: 0, total: l[2], by: 'Grace Uy, RPh' }));
  db.notifs = [
    { t: Date.now() - 600000, text: 'New online booking: Kristine ' + ob.last + ' with Dr. Andrea Villanueva', to: ['owner', 'frontdesk', 'D1'] },
    { t: Date.now() - 1500000, text: 'Hematology Analyzer calibration due in 2 days', to: ['owner', 'medtech'] },
    { t: Date.now() - 2400000, text: 'Ultrasound Gel below reorder level', to: ['owner', 'radtech', 'pharmacist'] },
    { t: Date.now() - 3600000, text: '2 leave requests waiting for approval', to: ['owner', 'hr'] },
    { t: Date.now() - 5000000, text: 'Urinalysis ready for sign-off (V-' + v3.vno.slice(2) + ')', to: ['owner', 'D6'] }
  ];
  db.audit = [
    { t: Date.now() - 7200000, user: 'Jessa Lim', act: 'Registered patient ' + patients[27].first + ' ' + patients[27].last },
    { t: Date.now() - 6000000, user: 'Kristine Bautista, RMT', act: 'Encoded CBC result for ' + v1.vno },
    { t: Date.now() - 5400000, user: 'Dr. Ramon Aquino', act: 'Signed off CBC result ' + v1.items[1].ref },
    { t: Date.now() - 4800000, user: 'Jessa Lim', act: 'Received payment ' + db.bills[0].no + ' (Cash)' }
  ];
  return db;
}
/* ===== Core helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const peso = (n, d = 2) => '₱' + Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: d, maximumFractionDigits: d });
const peso0 = n => peso(n, 0);
const num = n => Number(n || 0).toLocaleString('en-PH');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fdate = iso => { if (!iso) return '-'; const d = new Date(iso.slice(0, 10) + 'T00:00:00'); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
const fdateS = iso => { const d = new Date(iso.slice(0, 10) + 'T00:00:00'); return MON[d.getMonth()] + ' ' + d.getDate(); };
const ftime = m => { if (m == null) return '-'; const h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM'; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + ap; };
const nowTime = () => { const d = new Date(); return ftime(d.getHours() * 60 + d.getMinutes()); };
const ago = t => { const s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago'; if (s < 86400) return Math.round(s / 3600) + ' hr ago'; return Math.round(s / 86400) + ' d ago'; };
const age = bd => { const b = new Date(bd + 'T00:00:00'), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--; return a; };
const ageTxt = bd => { const a = age(bd); if (a >= 2) return a + ' yrs'; const m = Math.floor((Date.now() - new Date(bd)) / 2.63e9); return m + ' mos'; };
const initials = n => n.replace(/^Dr\.\s*/, '').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
const uid = p => (p || 'X') + Date.now().toString(36) + Math.floor(Math.random() * 1e4);
const sum = (a, f) => a.reduce((s, x) => s + (f ? f(x) : x), 0);

/* ===== Icons ===== */
const IC = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  steth: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 12 0v-4"/><circle cx="20" cy="10" r="2"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  idc: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2"/><path d="M22 11h-6a2 2 0 0 0 0 4h6z"/>',
  tv: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="m17 2-5 5-5-5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  baby: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
  dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
};
const ic = (n, cls = '') => '<svg class="icon ' + cls + '" viewBox="0 0 24 24">' + (IC[n] || '') + '</svg>';
const LOGO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l7 14 7-14"/><path d="M12 5v4M10 7h4" stroke="#A3E635" stroke-width="2.2"/></svg>';
const brandMark = (size) => '<div class="brand-mark"' + (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : '') + '>' + LOGO_SVG + '</div>';

/* ===== Store ===== */
let DB;
function loadDB() {
  try { const s = localStorage.getItem(DB_KEY); if (s) { const d = JSON.parse(s); if (d && d.v === 1 && d.created === todayISO()) { DB = d; return; } } } catch (e) { }
  DB = seedDB(); saveDB();
}
let _svT;
function saveDB() { clearTimeout(_svT); _svT = setTimeout(() => { try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) { } }, 150); }
function resetDB() { DB = seedDB(); try { localStorage.setItem(DB_KEY, JSON.stringify(DB)); } catch (e) { } }
const svc = id => DB.services.find(s => s.id === id) || {};
const doc = id => DB.doctors.find(d => d.id === id) || { name: '-', short: '-', color: '#888' };
const pat = id => DB.patients.find(p => p.id === id) || { first: '?', last: '', bdate: '2000-01-01' };
const pname = p => p.first + ' ' + p.last;
const item = id => DB.items.find(i => i.id === id) || {};
const stockOf = it => sum(it.batches || [], b => b.qty);
const emp = id => DB.employees.find(e => e.id === id) || {};
const hmo = id => id === 'PHIC' ? { name: 'PhilHealth' } : (DB.hmos.find(h => h.id === id) || { name: '-' });
const deptName = d => ({ clinic: 'Clinic', lab: 'Laboratory', imaging: 'Diagnostics', pharmacy: 'Pharmacy' }[d] || d);
const deptColor = d => ({ clinic: 'var(--c-clinic)', lab: 'var(--c-lab)', imaging: 'var(--c-imaging)', pharmacy: 'var(--c-pharmacy)' }[d]);
function audit(act) { DB.audit.unshift({ t: Date.now(), user: ME ? ME.name : 'Website', act }); saveDB(); }
function notify(text, to) { DB.notifs.unshift({ t: Date.now(), text, to }); saveDB(); }

/* Consume stock FEFO */
function consume(itemId, qty) {
  const it = item(itemId); if (!it.batches) return 0;
  it.batches.sort((a, b) => a.exp.localeCompare(b.exp));
  let left = qty, cost = 0;
  for (const b of it.batches) { if (left <= 0) break; const t = Math.min(b.qty, left); b.qty -= t; left -= t; }
  it.batches = it.batches.filter(b => b.qty > 0 || it.batches.length === 1);
  return qty - left;
}

/* ===== UI: modal, toast ===== */
function modal(title, body, opts = {}) {
  closeModal();
  const m = document.createElement('div'); m.className = 'mb'; m.id = 'modal';
  m.innerHTML = '<div class="md ' + (opts.size || '') + '"><div class="md-h"><h3>' + title + '</h3><button class="ib" data-close>' + ic('x') + '</button></div><div class="md-b">' + body + '</div>' + (opts.foot ? '<div class="md-f">' + opts.foot + '</div>' : '') + '</div>';
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
  document.body.appendChild(m);
  if (opts.onOpen) opts.onOpen(m);
  return m;
}
function closeModal() { const m = $('#modal'); if (m) m.remove(); }
function toast(msg) {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ic('checkc') + '<span>' + msg + '</span>';
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function printEl(sel) {
  const el = $(sel); if (!el) return;
  el.classList.add('printable'); window.print(); setTimeout(() => el.classList.remove('printable'), 500);
}
function countUp(root) {
  $$('[data-count]', root).forEach(el => {
    const target = parseFloat(el.dataset.count), isPeso = el.dataset.fmt === 'peso', dur = 900, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = target * e; el.textContent = isPeso ? peso0(v) : num(Math.round(v)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ===== Charts (SVG) ===== */
function barChart(labels, series, opt = {}) {
  const W = 600, H = opt.h || 220, P = { l: 44, r: 8, t: 10, b: 24 };
  const stacked = opt.stacked !== false;
  const totals = labels.map((_, i) => stacked ? sum(series, s => s.data[i]) : Math.max(...series.map(s => s.data[i])));
  const max = Math.max(1, ...totals) * 1.1;
  const cw = (W - P.l - P.r) / labels.length, bw = Math.min(34, cw * 0.62);
  let g = '';
  for (let k = 0; k <= 4; k++) {
    const y = P.t + (H - P.t - P.b) * (1 - k / 4), v = max * k / 4;
    g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3 4"/><text x="' + (P.l - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" fill="var(--muted)">' + (opt.money ? (v >= 1000 ? Math.round(v / 1000) + 'k' : Math.round(v)) : Math.round(v)) + '</text>';
  }
  labels.forEach((lb, i) => {
    const x = P.l + cw * i + (cw - bw) / 2; let base = H - P.b;
    series.forEach((s, si) => {
      const hh = (s.data[i] / max) * (H - P.t - P.b); if (hh <= 0) return;
      const rx = si === series.length - 1 ? 5 : 0;
      g += '<rect class="bar-anim" style="animation-delay:' + (i * 40) + 'ms" x="' + x + '" y="' + (base - hh) + '" width="' + bw + '" height="' + hh + '" rx="' + rx + '" fill="' + s.color + '"><title>' + esc(lb) + ' - ' + s.name + ': ' + (opt.money ? peso0(s.data[i]) : s.data[i]) + '</title></rect>';
      base -= hh;
    });
    if (labels.length <= 16 || i % 2 === 0) g += '<text x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" fill="var(--muted)">' + esc(lb) + '</text>';
  });
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + g + '</svg>';
}
function donut(parts, center) {
  const total = sum(parts, p => p.value) || 1, R = 70, C = 2 * Math.PI * R; let off = 0, g = '';
  parts.forEach((p, i) => {
    const len = p.value / total * C;
    g += '<circle r="' + R + '" cx="100" cy="100" fill="none" stroke="' + p.color + '" stroke-width="26" stroke-dasharray="0 ' + C + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 100 100)"><animate attributeName="stroke-dasharray" from="0 ' + C + '" to="' + Math.max(0, len - 2) + ' ' + C + '" dur=".9s" begin="' + (i * 0.12) + 's" fill="freeze"/><title>' + esc(p.label) + ': ' + Math.round(p.value / total * 100) + '%</title></circle>';
    off += len;
  });
  return '<svg viewBox="0 0 200 200" style="max-height:190px">' + g + '<text x="100" y="96" text-anchor="middle" font-size="12" fill="var(--muted)">' + (center ? center[0] : '') + '</text><text x="100" y="118" text-anchor="middle" font-size="19" font-weight="800" fill="var(--ink)">' + (center ? center[1] : '') + '</text></svg>';
}
function lineChart(labels, data, opt = {}) {
  const W = 600, H = opt.h || 160, P = { l: 30, r: 10, t: 12, b: 22 };
  const max = Math.max(1, ...data) * 1.15, min = 0;
  const X = i => P.l + (W - P.l - P.r) * i / Math.max(1, labels.length - 1), Y = v => P.t + (H - P.t - P.b) * (1 - (v - min) / (max - min));
  let d = data.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
  let area = d + ' L' + X(data.length - 1) + ' ' + (H - P.b) + ' L' + X(0) + ' ' + (H - P.b) + ' Z';
  let g = '<defs><linearGradient id="lg' + (opt.id || '') + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + (opt.color || '#16A34A') + '" stop-opacity=".25"/><stop offset="1" stop-color="' + (opt.color || '#16A34A') + '" stop-opacity="0"/></linearGradient></defs>';
  for (let k = 0; k <= 3; k++) { const y = P.t + (H - P.t - P.b) * k / 3; g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3 4"/><text x="' + (P.l - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="var(--muted)">' + Math.round(max * (1 - k / 3)) + '</text>'; }
  g += '<path d="' + area + '" fill="url(#lg' + (opt.id || '') + ')" class="fade"/><path d="' + d + '" fill="none" stroke="' + (opt.color || '#16A34A') + '" stroke-width="2.5" stroke-linejoin="round" class="line-anim"/>';
  data.forEach((v, i) => { if (i === data.length - 1) g += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="4.5" fill="' + (opt.color || '#16A34A') + '" stroke="var(--card)" stroke-width="2"/>'; if (labels.length <= 15 || i % 2 === 0) g += '<text x="' + X(i) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + esc(labels[i]) + '</text>'; });
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + g + '</svg>';
}
function legend(items) { return '<div class="legend">' + items.map(i => '<span><i class="dot" style="background:' + i[1] + '"></i>' + i[0] + '</span>').join('') + '</div>'; }

/* ===== Session / roles ===== */
let ME = null;
function loadMe() { try { const u = sessionStorage.getItem('vhs_user'); ME = u ? DB.users.find(x => x.u === u) || null : null; } catch (e) { ME = null; } }
function login(u) { ME = DB.users.find(x => x.u === u); try { sessionStorage.setItem('vhs_user', u); } catch (e) { } audit('Signed in'); }
function logout() { if (ME) audit('Signed out'); ME = null; try { sessionStorage.removeItem('vhs_user'); } catch (e) { } location.hash = '#/login'; }

const NAV = [
  ['Overview', [['dashboard', 'Dashboard', 'grid']]],
  ['My work', [['today', 'My Day', 'steth'], ['mysched', 'My Schedule', 'cal'], ['earnings', 'My Earnings', 'wallet']]],
  ['Patient care', [['frontdesk', 'Front Desk & Queue', 'users'], ['appointments', 'Appointments', 'cal'], ['patients', 'Patients', 'user']]],
  ['Services', [['lab', 'Laboratory', 'flask'], ['imaging', 'Diagnostics', 'scan'], ['results', 'Results & Sign-off', 'checkc'], ['pharmacy', 'Pharmacy', 'pill']]],
  ['Billing & Finance', [['billing', 'Billing & Cashier', 'receipt'], ['hmo', 'HMO & PhilHealth', 'shield'], ['ape', 'Corporate APE', 'brief'], ['finance', 'Finance', 'chart']]],
  ['Inventory', [['inventory', 'Inventory', 'box'], ['purchasing', 'Purchasing', 'truck'], ['equipment', 'Equipment', 'wrench']]],
  ['People', [['hr', 'Employees & Leave', 'idc'], ['dtr', 'Time Records (DTR)', 'clock'], ['payroll', 'Payroll', 'cash']]],
  ['System', [['tv', 'Queue TV Display', 'tv'], ['audit', 'Audit Log', 'list'], ['settings', 'Settings', 'gear']]]
];
const ROLE_MODS = {
  owner: ['dashboard', 'frontdesk', 'appointments', 'patients', 'lab', 'imaging', 'results', 'pharmacy', 'billing', 'hmo', 'ape', 'finance', 'inventory', 'purchasing', 'equipment', 'hr', 'dtr', 'payroll', 'tv', 'audit', 'settings'],
  frontdesk: ['frontdesk', 'appointments', 'patients', 'billing', 'hmo', 'ape', 'tv', 'settings'],
  doctor: ['today', 'patients', 'results', 'mysched', 'earnings', 'settings'],
  medtech: ['lab', 'results', 'patients', 'inventory', 'equipment', 'settings'],
  radtech: ['imaging', 'results', 'patients', 'inventory', 'equipment', 'settings'],
  pharmacist: ['pharmacy', 'inventory', 'purchasing', 'settings'],
  hr: ['hr', 'dtr', 'payroll', 'settings']
};
const MOB_TABS = {
  owner: ['dashboard', 'frontdesk', 'billing', 'payroll'],
  frontdesk: ['frontdesk', 'appointments', 'patients', 'billing'],
  doctor: ['today', 'patients', 'results', 'mysched', 'earnings'],
  medtech: ['lab', 'results', 'patients', 'inventory'],
  radtech: ['imaging', 'results', 'patients', 'inventory'],
  pharmacist: ['pharmacy', 'inventory', 'purchasing'],
  hr: ['hr', 'dtr', 'payroll']
};
const modMeta = id => { for (const g of NAV) for (const m of g[1]) if (m[0] === id) return m; return [id, id, 'grid']; };
const can = m => ME && ROLE_MODS[ME.role].includes(m);
const isMobile = () => window.innerWidth < 768;

/* ===== Router ===== */
const VIEWS = {};
const ACT = {};
function go(h) { location.hash = h; }
function route() {
  closeModal();
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/');
  document.body.classList.toggle('dark', !!(DB.dark) && parts[0] === 'app');
  if (parts[0] === '' || parts[0] === 'home') return renderSite(parts[1]);
  if (parts[0] === 'login') return renderLogin();
  if (parts[0] === 'kiosk') return renderKiosk();
  if (parts[0] === 'tvdisplay') return renderTV();
  if (parts[0] === 'app') {
    loadMe();
    if (!ME) { location.hash = '#/login'; return; }
    const mod = parts[1] || ROLE_MODS[ME.role][0];
    if (!VIEWS[mod] || !can(mod) && !['consult', 'patient'].includes(mod)) { location.hash = '#/app/' + ROLE_MODS[ME.role][0]; return; }
    return renderApp(mod, parts.slice(2));
  }
  renderSite();
}

/* ===== App shell ===== */
let CUR = { mod: '', args: [] };
function renderApp(mod, args) {
  CUR = { mod, args };
  const root = $('#root');
  if (!$('.app', root)) {
    root.innerHTML = '<div class="app"><aside class="sb"></aside><div class="rsz" title="Drag to resize"></div><div class="scrim"></div><div class="main"><header class="tb"></header><section class="view" id="view"></section></div><nav class="bnav"></nav></div>';
    initShell();
  }
  const app = $('.app');
  app.classList.remove('drawer');
  drawSidebar(mod); drawTopbar(mod); drawBnav(mod);
  const view = $('#view');
  view.className = 'view';
  view.scrollTop = 0;
  try { VIEWS[mod](view, args); } catch (e) { view.innerHTML = '<div class="card">Something went wrong: ' + esc(e.message) + '</div>'; console.error(e); }
  view.firstElementChild && view.firstElementChild.classList.add('fade');
  countUp(view);
}
function navCount(m) {
  const T = todayISO();
  if (m === 'frontdesk') return DB.visits.filter(v => v.date === T && ['Waiting', 'For billing'].includes(v.status)).length;
  if (m === 'lab') return labItems().filter(x => ['Ordered', 'In progress'].includes(x.it.status)).length;
  if (m === 'imaging') return imgItems().filter(x => ['Ordered', 'In progress'].includes(x.it.status)).length;
  if (m === 'results') return signoffList().length;
  if (m === 'billing') return DB.visits.filter(v => v.date === T && v.status === 'For billing').length;
  if (m === 'today' && ME && ME.doc) return DB.visits.filter(v => v.date === T && v.doc === ME.doc && ['Waiting', 'In consult'].includes(v.status)).length;
  return 0;
}
function drawSidebar(mod) {
  const mods = ROLE_MODS[ME.role];
  let h = '<div class="sb-top">' + brandMark() + '<div class="brand-txt"><b>' + CLINIC.short + '</b><span>Health Station</span></div></div><nav class="sb-nav">';
  NAV.forEach(g => {
    const its = g[1].filter(m => mods.includes(m[0])); if (!its.length) return;
    h += '<div class="sb-g">' + g[0] + '</div>';
    its.forEach(m => { const c = navCount(m[0]); h += '<a class="sb-a' + (m[0] === mod || (mod === 'consult' && m[0] === 'today') || (mod === 'patient' && m[0] === 'patients') ? ' on' : '') + '" href="#/app/' + m[0] + '" title="' + m[1] + '">' + ic(m[2]) + '<span>' + m[1] + '</span>' + (c ? '<b class="cnt">' + c + '</b>' : '') + '</a>'; });
  });
  h += '</nav><div class="sb-user"><div class="av">' + initials(ME.name) + '<i class="on-dot"></i></div><div class="grow"><div class="nm">' + esc(ME.name) + '</div><div class="rl">' + esc(ME.title) + '</div></div><button class="ib" style="background:transparent;border-color:rgba(255,255,255,.12);color:#cfe2d8" data-act="logout" title="Sign out">' + ic('logout') + '</button></div><div class="sb-pw">Powered by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener">LedgeRays Systems</a></div>';
  $('.sb').innerHTML = h;
}
function drawTopbar(mod) {
  const m = modMeta(mod === 'consult' ? 'today' : mod === 'patient' ? 'patients' : mod);
  const title = mod === 'consult' ? 'Consultation' : mod === 'patient' ? 'Patient Chart' : m[1];
  const unread = DB.notifs.filter(n => isForMe(n) && !n.read).length;
  $('.tb').innerHTML = '<button class="ib mob-only" data-act="drawer">' + ic('menu') + '</button><button class="ib desk-only" data-act="mini" title="Collapse sidebar">' + ic('menu') + '</button><div class="grow"><h1>' + title + '</h1><div class="crumb hide-m">' + CLINIC.name + ' &middot; ' + fdate(todayISO()) + '</div></div>' +
    '<div class="tb-search"> ' + ic('search') + '<input class="inp" id="gsearch" placeholder="Search patient name or ID"></div>' +
    (ME.role === 'owner' ? '<select class="branch" data-act="branch"><option>Main Branch</option><option>+ Add branch</option></select>' : '') +
    '<button class="ib" data-act="dark" title="Light / dark">' + ic(DB.dark ? 'sun' : 'moon') + '</button>' +
    '<div style="position:relative"><button class="ib" data-act="notifs" title="Notifications">' + ic('bell') + (unread ? '<i class="pip"></i>' : '') + '</button></div>';
}
function isForMe(n) { return n.to.includes(ME.role) || (ME.doc && n.to.includes(ME.doc)); }
function drawBnav(mod) {
  const tabs = MOB_TABS[ME.role];
  let h = tabs.map(t => { const m = modMeta(t); return '<a href="#/app/' + t + '" class="' + (t === mod || (mod === 'consult' && t === 'today') || (mod === 'patient' && t === 'patients') ? 'on' : '') + '">' + ic(m[2]) + '<span>' + m[1].replace('Front Desk & Queue', 'Queue').replace('Results & Sign-off', 'Results').replace('Billing & Cashier', 'Billing').replace('My Schedule', 'Schedule').replace('My Earnings', 'Earnings').replace('Employees & Leave', 'Employees').replace('Time Records (DTR)', 'DTR') + '</span></a>'; }).join('');
  if (tabs.length < 5) h += '<a data-act="drawer">' + ic('more') + '<span>More</span></a>';
  $('.bnav').innerHTML = h;
}
function initShell() {
  const app = $('.app');
  try { const w = parseInt(localStorage.getItem('vhs_sbw')); if (w) setSbw(w); else if (window.innerWidth < 1100) setSbw(76); } catch (e) { }
  const rsz = $('.rsz');
  rsz.addEventListener('pointerdown', e => {
    e.preventDefault(); app.classList.add('resizing'); rsz.setPointerCapture(e.pointerId);
    const mv = ev => setSbw(ev.clientX);
    const up = () => { app.classList.remove('resizing'); rsz.removeEventListener('pointermove', mv); rsz.removeEventListener('pointerup', up); try { localStorage.setItem('vhs_sbw', parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sbw'))); } catch (e) { } };
    rsz.addEventListener('pointermove', mv); rsz.addEventListener('pointerup', up);
  });
  $('.scrim').addEventListener('click', () => app.classList.remove('drawer'));
  app.addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (!a || a.tagName === 'SELECT' || a.tagName === 'INPUT') return;
    const fn = ACT[a.dataset.act]; if (fn) { e.preventDefault(); fn(a, e); }
  });
  app.addEventListener('change', e => { const a = e.target.closest('[data-chg]'); if (a && ACT[a.dataset.chg]) ACT[a.dataset.chg](a, e); if (e.target.dataset.act === 'branch' && e.target.value !== 'Main Branch') { e.target.value = 'Main Branch'; modal('Add a branch', '<p>Multi-branch is ready in the system. Each branch gets its own queue, inventory and cashier, and the owner dashboard can show all branches combined or one at a time.</p><p class="muted small">Available in the full build.</p>', { foot: '<button class="btn pri" data-close>Got it</button>' }); } });
  app.addEventListener('input', e => { const a = e.target.closest('[data-inp]'); if (a && ACT[a.dataset.inp]) ACT[a.dataset.inp](a, e); });
  app.addEventListener('keydown', e => { if (e.target.id === 'gsearch' && e.key === 'Enter') { const q = e.target.value.trim(); if (q) { SEARCHQ = q; go('#/app/patients'); setTimeout(() => route(), 0); } } });
}
let SEARCHQ = '';
function setSbw(w) {
  w = Math.max(72, Math.min(320, w));
  const mini = w < 150;
  document.documentElement.style.setProperty('--sbw', (mini ? 76 : w) + 'px');
  $('.app').classList.toggle('mini', mini);
}
Object.assign(ACT, {
  logout: () => logout(),
  drawer: () => $('.app').classList.toggle('drawer'),
  mini: () => { const mini = $('.app').classList.contains('mini'); setSbw(mini ? 248 : 76); try { localStorage.setItem('vhs_sbw', mini ? 248 : 76); } catch (e) { } },
  dark: () => { DB.dark = !DB.dark; saveDB(); document.body.classList.toggle('dark', DB.dark); drawTopbar(CUR.mod); if (CUR.mod === 'dashboard') renderApp(CUR.mod, CUR.args); },
  notifs: (a) => {
    const ex = $('.drop'); if (ex) { ex.remove(); return; }
    const list = DB.notifs.filter(isForMe).slice(0, 8);
    const d = document.createElement('div'); d.className = 'drop';
    d.innerHTML = '<div class="flex between" style="padding:6px 8px 10px"><b>Notifications</b><span class="xs muted">' + list.length + ' recent</span></div>' + (list.length ? list.map(n => '<div class="li" style="padding:9px 8px">' + '<i class="dot" style="background:' + (n.read ? 'var(--line)' : 'var(--em)') + '"></i><div class="grow"><div class="small">' + esc(n.text) + '</div><div class="xs muted">' + ago(n.t) + '</div></div></div>').join('') : '<div class="muted small" style="padding:8px">No notifications.</div>');
    a.parentElement.appendChild(d); list.forEach(n => n.read = true); saveDB();
    setTimeout(() => document.addEventListener('click', function h(e) { if (!d.contains(e.target)) { d.remove(); document.removeEventListener('click', h); } }), 0);
    const pip = $('.pip', a); if (pip) pip.remove();
  }
});

/* Shared bits */
function pgHead(title, sub, actions) { return '<div class="pg-h"><div><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div><div class="flex wrap">' + (actions || '') + '</div></div>'; }
function statusBadge(s) {
  const map = { 'Waiting': 'a', 'In consult': 'bl', 'For tests': 'v', 'For billing': 'a', 'Completed': 'g', 'Ordered': '', 'In progress': 'bl', 'For sign-off': 'a', 'Released': 'g', 'Booked': 'bl', 'Checked in': 'g', 'No-show': 'r', 'Cancelled': 'r', 'Paid': 'g', 'Unpaid': 'a', 'Pending': 'a', 'Billed': 'bl', 'Approved': 'g', 'Rejected': 'r', 'Operational': 'g', 'Calibration due': 'a', 'Overdue': 'r', 'Received': 'bl', 'Present': 'g', 'Absent': 'r', 'Done': 'g', 'Fit to work': 'g', 'Pending review': 'a', 'Draft': '', 'Posted': 'g' };
  return '<span class="bd ' + (map[s] || '') + '">' + esc(s) + '</span>';
}
function table(cols, rows, opts = {}) {
  return '<div class="tbl-wrap' + (opts.cards ? ' cards' : '') + '" style="' + (opts.maxh ? 'max-height:' + opts.maxh : '') + '"><table class="tbl"><thead><tr>' + cols.map(c => '<th class="' + (c[1] || '') + '">' + c[0] + '</th>').join('') + '</tr></thead><tbody>' + (rows.length ? rows.join('') : '<tr><td colspan="' + cols.length + '" class="muted center" style="padding:22px">' + (opts.empty || 'Nothing here yet.') + '</td></tr>') + '</tbody></table></div>';
}
function patientCell(p) { return '<div class="flex"><div class="av" style="width:30px;height:30px;font-size:11px;background:' + (p.sex === 'F' ? '#be185d' : '#1d4ed8') + '">' + initials(pname(p)) + '</div><div><div class="b">' + esc(pname(p)) + '</div><div class="xs muted">' + p.pid + ' &middot; ' + ageTxt(p.bdate) + ' ' + p.sex + '</div></div></div>'; }
/* ===== Public website ===== */
const DEPT_INFO = [
  ['clinic', 'Clinic', 'steth', '#dcfce7', '#16A34A', 'Consultations with OB-GYN, Pediatrics, Internal Medicine and Family Medicine doctors.', ['Prenatal care', 'Well-baby check-ups and vaccines', 'Medical certificates']],
  ['lab', 'Laboratory', 'flask', '#e0f2fe', '#0284c7', 'Complete laboratory tests with results released online, signed by our pathologist.', ['CBC, urinalysis, fecalysis', 'Blood chemistry and HbA1c', 'Pregnancy test']],
  ['imaging', 'Diagnostic Center', 'scan', '#fef3c7', '#d97706', 'Digital X-ray, ultrasound, ECG and 2D echo read by a radiologist and sonologist.', ['X-ray and ultrasound', 'OB ultrasound with BPS', 'ECG and 2D echo']],
  ['pharmacy', 'Pharmacy', 'pill', '#ede9fe', '#7c3aed', 'Fill your prescription right after your check-up. Senior and PWD discounts honored.', ['Prescription medicines', 'Prenatal vitamins', 'Pediatric syrups']]
];
function parseRange(s) {
  const m = s.match(/(\d+):(\d+)\s*(AM|PM)\s*-\s*(\d+):(\d+)\s*(AM|PM)/); if (!m) return null;
  const t = (h, mm, ap) => ((+h % 12) + (ap === 'PM' ? 12 : 0)) * 60 + +mm;
  return [t(m[1], m[2], m[3]), t(m[4], m[5], m[6])];
}
function slotsFor(docId, date) {
  if (!date) return { slots: [], msg: 'Choose a date first.' };
  const dw = dowOf(date);
  if (dw === 0) return { slots: [], msg: 'We are closed on Sundays.' };
  if (!docId) { const s = []; for (let m = 7 * 60; m <= 16 * 60; m += 60) s.push(ftime(m)); return { slots: s, taken: [] }; }
  const d = doc(docId);
  if (d.blocked.includes(date)) return { slots: [], msg: d.name + ' is out on this date (at a partner hospital). Please choose another date.' };
  const r = d.sched[dw] && parseRange(d.sched[dw]);
  if (!r) return { slots: [], msg: d.name + ' has no clinic hours on ' + DOW[dw] + '. Clinic days: ' + Object.keys(d.sched).map(k => DOW[k]).join(', ') + '.' };
  const s = []; for (let m = r[0]; m < r[1]; m += 30) s.push(ftime(m));
  const taken = DB.appts.filter(a => a.doc === docId && a.date === date && a.status !== 'Cancelled').map(a => a.time);
  return { slots: s, taken };
}
function siteNav() {
  return '<div class="demo-ribbon">Sample website for demonstration only. Vitalis Health Station is a fictional clinic.</div><header class="s-nav"><div class="s-wrap"><a class="s-brand" data-scroll="top">' + brandMark(40) + '<div><b>Vitalis</b><span>Health Station</span></div></a>' +
    '<nav class="s-links">' + [['services', 'Services'], ['doctors', 'Doctors'], ['packages', 'Packages'], ['hmo', 'HMO'], ['results', 'Results'], ['contact', 'Contact']].map(l => '<a data-scroll="' + l[0] + '">' + l[1] + '</a>').join('') + '<a class="mob-only" data-go="#/login">Staff Login</a></nav>' +
    '<button class="btn pri hide-m" data-scroll="book">Book appointment</button><a class="btn dark hide-m" href="#/login">' + ic('lock') + 'Staff Login</a><button class="ib s-burger" data-sact="burger">' + ic('menu') + '</button></div></header>';
}
function renderSite(section) {
  document.body.classList.remove('dark');
  const T = todayISO();
  const clinicDocs = DB.doctors.filter(d => d.dept === 'clinic');
  let h = '<div class="site">' + siteNav();
  // Hero
  h += '<section class="s-hero" id="s-top"><div class="s-wrap"><div><div class="s-eyebrow" style="color:var(--lime)">Clinic &middot; Laboratory &middot; Diagnostics &middot; Pharmacy</div><h1>Complete care, <em>one visit</em>, one record.</h1><p>See your doctor, get your laboratory tests, ultrasound or X-ray, and pick up your medicines in one place. Book online and get your results online.</p><div class="flex wrap"><button class="btn pri lg" data-scroll="book">' + ic('cal') + 'Book an appointment</button><button class="btn lg" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.35)" data-scroll="results">' + ic('doc') + 'Get my results</button></div><div class="stats"><div><b>4</b><span>Services in one center</span></div><div><b>6</b><span>Doctors and specialists</span></div><div><b>24 hrs</b><span>Most results released</span></div></div></div>' +
    '<div class="hero-card"><div class="small" style="color:#b5d3c5;margin-bottom:10px;font-weight:600">TODAY AT VITALIS</div>' +
    clinicDocs.filter(d => d.sched[dowOf(T)]).slice(0, 3).map(d => '<div class="row"><div class="ic" style="background:' + d.color + '">' + ic('steth') + '</div><div class="grow"><b>' + d.name + '</b><div class="small" style="color:#b5d3c5">' + d.spec + ' &middot; ' + d.sched[dowOf(T)] + '</div></div><span class="bd" style="background:rgba(163,230,53,.2);color:var(--lime)">' + (d.blocked.includes(T) ? 'Out today' : 'In clinic') + '</span></div>').join('') +
    '<div class="row"><div class="ic" style="background:#0284c7">' + ic('flask') + '</div><div class="grow"><b>Laboratory and Diagnostics</b><div class="small" style="color:#b5d3c5">Walk-in, 7:00 AM to 5:00 PM</div></div></div></div></div></section>';
  // Services
  h += '<section class="s-sec" id="s-services"><div class="s-wrap"><div class="s-eyebrow">Our services</div><h2 class="s-title">Everything you need under one roof</h2><p class="s-lead">One patient record follows you from the consultation room to the laboratory, the diagnostic center and the pharmacy.</p><div class="s-grid4">' +
    DEPT_INFO.map(d => '<div class="s-card"><div class="ic" style="background:' + d[3] + ';color:' + d[4] + '">' + ic(d[2]) + '</div><h3>' + d[1] + '</h3><p>' + d[5] + '</p><ul>' + d[6].map(x => '<li>' + x + '</li>').join('') + '</ul></div>').join('') + '</div></div></section>';
  // Doctors
  h += '<section class="s-sec alt" id="s-doctors"><div class="s-wrap"><div class="s-eyebrow">Our doctors</div><h2 class="s-title">Specialists you can book online</h2><p class="s-lead">Schedules update in real time. When a doctor is at a partner hospital, those days close automatically.</p><div class="s-grid3">' +
    DB.doctors.map(d => '<div class="s-card doc-card"><div class="doc-av" style="background:' + d.color + '">' + initials(d.name) + '</div><div class="grow"><h3>' + d.name + '</h3><div style="color:#5a7268;font-size:13.5px">' + d.spec + '</div><div class="mt8">' + Object.keys(d.sched).map(k => '<span class="sched-pill">' + DOW[k] + (d.dept === 'clinic' ? ' ' + d.sched[k].replace(':00', '').replace(':00', '') : '') + '</span>').join('') + '</div>' + (d.dept === 'clinic' ? '<button class="btn sm pri mt12" data-sact="bookdoc" data-id="' + d.id + '">Book with ' + d.name.split(' ')[1] + '</button>' : '<div class="small mt8" style="color:#5a7268">Reads ' + (d.dept === 'lab' ? 'laboratory' : 'imaging') + ' results</div>') + '</div></div>').join('') + '</div></div></section>';
  // Packages
  h += '<section class="s-sec" id="s-packages"><div class="s-wrap"><div class="s-eyebrow">Packages</div><h2 class="s-title">Health packages</h2><p class="s-lead">Bundled tests at one price. Companies can book annual physical exams for their whole team.</p><div class="s-grid4">' +
    DB.packages.map(p => '<div class="s-card pkg"><h3>' + p.name + '</h3><div class="price">' + peso0(p.price) + '</div><p>' + p.desc + '</p><ul>' + p.items.map(i => '<li>' + svc(i).name + '</li>').join('') + '</ul></div>').join('') + '</div></div></section>';
  // HMO
  h += '<section class="s-sec alt" id="s-hmo"><div class="s-wrap"><div class="s-eyebrow">HMO and PhilHealth</div><h2 class="s-title">Accredited partners</h2><p class="s-lead">Bring your HMO card and a valid ID. We process your LOA at the front desk. PhilHealth members can avail of covered services.</p><div class="hmo-row">' + DB.hmos.map(x => '<div>' + x.name + '</div>').join('') + '<div>PhilHealth</div></div></div></section>';
  // Booking
  h += '<section class="s-sec" id="s-book"><div class="s-wrap s-split"><div><div class="s-eyebrow">Online booking</div><h2 class="s-title">Book your visit in a minute</h2><p class="s-lead">Choose a doctor or service, pick a time, and you are in the queue. Your booking goes straight to our front desk.</p><div class="mt16">' +
    [['checkc', 'No account needed'], ['clock', 'Shorter waiting time at the clinic'], ['bell', 'Confirmation by text message'], ['shield', 'Your data is protected under the Data Privacy Act']].map(x => '<div class="flex" style="margin:10px 0;color:#335447">' + '<span style="color:var(--em)">' + ic(x[0]) + '</span>' + x[1] + '</div>').join('') + '</div></div>' +
    '<form class="s-form col" id="bookForm"><div class="grid2"><div class="fld"><label>Full name</label><input class="inp" name="name" required placeholder="Juan Dela Cruz"></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required></div></div>' +
    '<div class="grid2"><div class="fld"><label>Mobile number</label><input class="inp" name="mobile" required placeholder="09XX XXX XXXX"></div><div class="fld"><label>Service</label><select class="inp" name="type"><option value="consult">Doctor consultation</option><option value="lab">Laboratory test</option><option value="imaging">Ultrasound / X-ray / ECG</option><option value="package">Health package</option></select></div></div>' +
    '<div class="fld" id="bk-doc"><label>Doctor</label><select class="inp" name="doc">' + clinicDocs.map(d => '<option value="' + d.id + '">' + d.name + ' - ' + d.spec + '</option>').join('') + '</select></div>' +
    '<div class="fld hide" id="bk-svc"><label>Test / package</label><select class="inp" name="svc"></select></div>' +
    '<div class="fld"><label>Date</label><input class="inp" type="date" name="date" min="' + T + '" value="' + addDays(T, 1) + '"></div><div class="fld"><label>Available time</label><div class="slots" id="slots"></div></div>' +
    '<label class="chk"><input type="checkbox" required checked> I agree to the clinic\'s data privacy notice.</label><button class="btn pri lg" type="submit">' + ic('cal') + 'Confirm booking</button></form></div></section>';
  // Results
  const dl = DB.demoLookup;
  h += '<section class="s-sec alt" id="s-results"><div class="s-wrap s-split"><div><div class="s-eyebrow">Online results</div><h2 class="s-title">View and download your results</h2><p class="s-lead">Enter the reference number on your official receipt and your birthdate. Results are released once signed by our pathologist or radiologist.</p><div class="s-card mt16" style="background:#fff"><b>Verify a result</b><p class="small" style="margin-top:4px">Every printed result has a verification code. Employers and schools can enter it here to confirm the result is genuine.</p></div></div>' +
    '<form class="s-form col" id="resForm"><div class="fld"><label>Reference number</label><input class="inp" name="ref" required placeholder="R-00000" value=""></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required></div><button class="btn pri lg" type="submit">' + ic('doc') + 'View my result</button><div class="small" style="color:#557066;background:#f4f8f5;border-radius:10px;padding:10px">Demo: use reference <b>' + dl.ref + '</b> and birthdate <b>' + fdate(dl.bdate) + '</b>. <a data-sact="filldemo">Fill it for me</a></div></form></div></section>';
  // Contact
  h += '<section class="s-sec" id="s-contact"><div class="s-wrap s-split"><div><div class="s-eyebrow">Visit us</div><h2 class="s-title">We are open six days a week</h2><div class="col mt16" style="color:#335447">' + [['pin', CLINIC.address], ['clock', CLINIC.hours], ['phone', CLINIC.phone], ['mail', CLINIC.email]].map(x => '<div class="flex"><span style="color:var(--em)">' + ic(x[0]) + '</span>' + x[1] + '</div>').join('') + '</div></div><div style="height:260px;border-radius:20px;background:linear-gradient(135deg,#e8f5ee,#d1ead9);display:grid;place-items:center;border:1px solid #d6e9dd;position:relative;overflow:hidden"><svg viewBox="0 0 400 260" style="position:absolute;inset:0;width:100%;height:100%;opacity:.5"><path d="M0 180 Q120 140 200 160 T400 120" stroke="#fff" stroke-width="14" fill="none"/><path d="M140 0 L170 260" stroke="#fff" stroke-width="10"/><path d="M0 70 L400 90" stroke="#fff" stroke-width="8"/></svg><div class="center" style="position:relative"><div style="width:52px;height:52px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--em);display:grid;place-items:center;margin:0 auto"><div style="transform:rotate(45deg);color:#fff">' + ic('cross') + '</div></div><div class="b mt8" style="color:#0b2a20">Vitalis Health Station</div><div class="small" style="color:#557066">Map loads here in the live website</div></div></div></div></section>';
  // Footer
  h += '<footer class="s-foot"><div class="s-wrap"><div><div class="flex" style="color:#fff">' + brandMark(38) + '<div><b>Vitalis Health Station</b><div class="small" style="color:var(--lime)">' + CLINIC.tagline + '</div></div></div><p class="mt12" style="max-width:340px">Complete care in one visit, one record for every patient.</p></div><div><h4>Patients</h4><a data-scroll="book">Book appointment</a><a data-scroll="results">Online results</a><a data-scroll="packages">Packages</a></div><div><h4>Services</h4><a data-scroll="services">Clinic</a><a data-scroll="services">Laboratory</a><a data-scroll="services">Diagnostics</a><a data-scroll="services">Pharmacy</a></div><div><h4>Staff</h4><a href="#/login">Staff Login</a><a href="#/kiosk">Staff time clock</a><a href="#/tvdisplay">Queue display</a></div></div><div class="s-legal"><span>&copy; ' + new Date().getFullYear() + ' Vitalis Health Station (sample). All rights reserved.</span><span>Website and system by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener" style="display:inline;color:#fff">LedgeRays Systems</a></span></div></footer></div>';
  const root = $('#root'); root.innerHTML = h; window.scrollTo(0, 0);
  root.onclick = siteClick;
  initBooking();
  $('#resForm').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target); lookupResult(f.get('ref').trim().toUpperCase(), f.get('bdate')); });
  if (section) setTimeout(() => scrollToSec(section), 50);
}
function scrollToSec(id) { const el = $('#s-' + id); if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' }); $('.s-links') && $('.s-links').classList.remove('open'); }
function siteClick(e) {
  const s = e.target.closest('[data-scroll]'); if (s) { e.preventDefault(); scrollToSec(s.dataset.scroll); return; }
  const g = e.target.closest('[data-go]'); if (g) { location.hash = g.dataset.go; return; }
  const a = e.target.closest('[data-sact]'); if (!a) return;
  const k = a.dataset.sact;
  if (k === 'burger') $('.s-links').classList.toggle('open');
  if (k === 'bookdoc') { const f = $('#bookForm'); f.type.value = 'consult'; f.doc.value = a.dataset.id; f.type.dispatchEvent(new Event('change')); scrollToSec('book'); }
  if (k === 'filldemo') { const f = $('#resForm'); f.ref.value = DB.demoLookup.ref; f.bdate.value = DB.demoLookup.bdate; }
  if (k === 'slot') { $$('.slot').forEach(x => x.classList.remove('on')); a.classList.add('on'); }
}
function initBooking() {
  const f = $('#bookForm');
  const fillSvc = () => {
    const t = f.type.value;
    $('#bk-doc').classList.toggle('hide', t !== 'consult'); $('#bk-svc').classList.toggle('hide', t === 'consult');
    if (t === 'package') f.svc.innerHTML = DB.packages.map(p => '<option value="' + p.id + '">' + p.name + ' - ' + peso0(p.price) + '</option>').join('');
    else if (t !== 'consult') f.svc.innerHTML = DB.services.filter(s => s.dept === t).map(s => '<option value="' + s.id + '">' + s.name + ' - ' + peso0(s.price) + '</option>').join('');
    drawSlots();
  };
  const drawSlots = () => {
    const r = slotsFor(f.type.value === 'consult' ? f.doc.value : null, f.date.value);
    $('#slots').innerHTML = r.msg ? '<div class="small" style="color:#b45309;background:#fef3c7;padding:9px 12px;border-radius:10px">' + r.msg + '</div>' : r.slots.map(s => '<button type="button" class="slot' + ((r.taken || []).includes(s) ? ' x' : '') + '" data-sact="slot">' + s + '</button>').join('');
  };
  f.type.addEventListener('change', fillSvc); f.doc.addEventListener('change', drawSlots); f.date.addEventListener('change', drawSlots);
  fillSvc();
  f.addEventListener('submit', e => {
    e.preventDefault();
    const sl = $('.slot.on'); if (!sl) { $('#slots').insertAdjacentHTML('beforeend', '<div class="small" style="color:#dc2626;width:100%">Please choose a time.</div>'); return; }
    const fd = new FormData(f), t = fd.get('type');
    const name = fd.get('name').trim(), bdate = fd.get('bdate');
    const ex = DB.patients.find(p => (pname(p)).toLowerCase() === name.toLowerCase() && p.bdate === bdate);
    const sid = t === 'consult' ? svc(DB.services.find(s => s.doc === fd.get('doc') && s.id.startsWith('C-')).id).id : fd.get('svc');
    const ap = { id: uid('AP'), patient: ex ? ex.id : null, name, mobile: fd.get('mobile'), bdate, doc: t === 'consult' ? fd.get('doc') : null, service: sid, date: fd.get('date'), time: sl.textContent, status: 'Booked', source: 'Online', created: todayISO() };
    DB.appts.push(ap);
    notify('New online booking: ' + name + ' on ' + fdateS(ap.date) + ', ' + ap.time + (ap.doc ? ' with ' + doc(ap.doc).name : ''), ['owner', 'frontdesk'].concat(ap.doc ? [ap.doc] : []));
    audit('Online booking received for ' + name); saveDB();
    const nm = sid.startsWith('P-') ? DB.packages.find(p => p.id === sid).name : svc(sid).name;
    modal('Booking confirmed', '<div class="center"><div style="width:64px;height:64px;border-radius:50%;background:#dcfce7;color:#16A34A;display:grid;place-items:center;margin:0 auto 12px">' + ic('check') + '</div><h3>See you, ' + esc(name.split(' ')[0]) + '!</h3><p class="muted">' + esc(nm) + (ap.doc ? ' with ' + doc(ap.doc).name : '') + '<br><b>' + fdate(ap.date) + ', ' + ap.time + '</b></p><div class="vcode">Booking no. BK-' + ap.id.slice(-6).toUpperCase() + '</div><p class="small muted mt12">A text confirmation is sent to ' + esc(ap.mobile) + '. Please arrive 15 minutes early.</p><p class="small" style="background:#f4f8f5;padding:10px;border-radius:10px">Demo tip: sign in as Front Desk to see this booking in Appointments.</p></div>', { foot: '<a class="btn" href="#/login">Open Staff Login</a><button class="btn pri" data-close>Done</button>' });
    f.reset(); f.date.value = addDays(todayISO(), 1); fillSvc();
  });
}
function findResult(ref) {
  for (const v of DB.visits) for (const it of v.items) if (it.ref === ref) return { v, it };
  return null;
}
function lookupResult(ref, bdate) {
  const r = findResult(ref);
  if (!r || pat(r.v.patient).bdate !== bdate) { modal('Result not found', '<p>We could not find a released result with that reference number and birthdate. Please check your receipt, or call us at ' + CLINIC.phone + '.</p>', { foot: '<button class="btn pri" data-close>OK</button>' }); return; }
  modal('Your result', '<div id="resdoc">' + resultDoc(r.v, r.it) + '</div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#resdoc .doc\')">' + ic('print') + 'Print / Save as PDF</button>' });
}
function verifyCode(it) { let h = 0; const s = (it.ref || '') + it.svc; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'VHS-' + h.toString(36).toUpperCase().slice(0, 6); }
function resultDoc(v, it) {
  const p = pat(v.patient), s = svc(it.svc), r = it.result || {};
  let body = '';
  if (s.fields) {
    body = '<table><thead><tr><th>Test</th><th>Result</th><th>Unit</th><th>Reference range</th><th></th></tr></thead><tbody>' + s.fields.map((f, i) => {
      const val = (r.values || [])[i] || ''; const n = parseFloat(val); let flag = '';
      if (f.lo != null && !isNaN(n)) { if (n < f.lo) flag = 'L'; else if (n > f.hi) flag = 'H'; }
      return '<tr><td>' + f.n + '</td><td class="' + (flag ? 'flag-' + flag : '') + '"><b>' + esc(val) + '</b></td><td>' + f.unit + '</td><td>' + (f.lo != null ? f.lo + ' - ' + f.hi : '') + '</td><td class="flag-' + flag + '">' + flag + '</td></tr>';
    }).join('') + '</tbody></table>';
  } else body = '<div style="white-space:pre-wrap;line-height:1.6">' + esc(r.text || '') + '</div>';
  const signer = it.signed || (s.dept === 'lab' ? 'Dr. Ramon Aquino' : 'Dr. Liza Fernandez');
  return '<div class="doc"><div class="doc-h">' + brandMark(44) + '<div class="grow"><b style="font-size:16px">Vitalis Health Station</b><div style="font-size:11.5px;color:#555">' + (s.dept === 'lab' ? 'Clinical Laboratory' : 'Diagnostic Center') + ' &middot; ' + CLINIC.address + ' &middot; ' + CLINIC.phone + '</div></div><div class="right" style="font-size:11.5px">Ref. no. <b>' + (it.ref || 'PENDING') + '</b><br>' + fdate(v.date) + '</div></div>' +
    '<table style="margin-bottom:12px"><tr><td>Patient: <b>' + esc(pname(p)) + '</b></td><td>Age/Sex: <b>' + ageTxt(p.bdate) + ' / ' + p.sex + '</b></td><td>Patient ID: <b>' + p.pid + '</b></td></tr><tr><td>Requested by: <b>' + (v.doc ? doc(v.doc).name : 'Walk-in') + '</b></td><td colspan="2">Examination: <b>' + s.name + '</b></td></tr></table>' +
    '<h4 style="margin:8px 0;text-transform:uppercase;font-size:12px;letter-spacing:.06em;color:#0B3D2E">' + s.name + '</h4>' + body +
    '<div class="sig"><div>' + esc(r.by || '') + '<br><span style="color:#777">Performed by</span></div><div>' + (it.status === 'Released' ? esc(signer) : '&nbsp;') + '<br><span style="color:#777">' + (s.dept === 'lab' ? 'Pathologist' : 'Radiologist / Sonologist') + '</span></div></div>' +
    '<div class="flex between" style="margin-top:18px;font-size:11px;color:#666"><span>Verify this result at the Vitalis website using code <span class="vcode">' + verifyCode(it) + '</span></span><span>' + (it.status === 'Released' ? 'Electronically signed and released' : 'Not yet released') + '</span></div></div>';
}

/* ===== Login ===== */
function renderLogin() {
  document.body.classList.remove('dark');
  loadMe(); if (ME) { location.hash = '#/app'; return; }
  const accs = DB.users;
  $('#root').innerHTML = '<div class="login"><div class="login-art"><a class="flex" href="#/" style="color:#fff">' + brandMark(42) + '<div><b style="font-size:17px">Vitalis Health Station</b><div class="small" style="color:var(--lime);letter-spacing:.1em;text-transform:uppercase;font-size:10.5px;font-weight:700">Staff Portal</div></div></a>' +
    '<div style="position:relative;z-index:1"><h2 style="font-size:34px;line-height:1.15;font-weight:800">Clinic, lab, diagnostics, pharmacy, finance and HR.<br><span style="color:var(--lime)">One system.</span></h2><p style="color:#cfe5da;max-width:420px">Every staff member sees only what their role needs. Doctors can sign in from their phone, wherever they are.</p><div class="flex wrap mt16" style="gap:18px;color:#cfe5da">' + [['shield', 'Role-based access'], ['phone', 'Works on mobile'], ['list', 'Full audit trail']].map(x => '<span class="flex">' + ic(x[0]) + x[1] + '</span>').join('') + '</div></div>' +
    '<div class="small" style="color:#9cc5b2;position:relative;z-index:1">Powered by LedgeRays Systems</div></div>' +
    '<div class="login-form"><div class="box"><a href="#/" class="small flex" style="color:#557066;margin-bottom:22px">' + ic('back') + 'Back to website</a><h2 style="font-size:26px;font-weight:800">Staff sign in</h2><p style="color:#557066;margin:6px 0 20px">Use your Vitalis staff account.</p>' +
    '<form id="lf" class="col"><div class="fld"><label>Username</label><input class="inp" name="u" autocomplete="username" required></div><div class="fld"><label>Password</label><input class="inp" type="password" name="p" autocomplete="current-password" required></div><div id="lerr" class="small" style="color:#dc2626"></div><button class="btn pri lg" type="submit">Sign in</button></form>' +
    '<div class="mt16" style="border-top:1px solid #e3ece6;padding-top:14px"><div class="small b">Demo accounts <span style="color:#557066;font-weight:400">(password: demo1234)</span></div><div class="acc">' + accs.map(a => '<button data-u="' + a.u + '"><b>' + a.u + '</b>' + esc(a.title) + '</button>').join('') + '</div></div>' +
    '<div class="flex between mt16 small"><a href="#/kiosk">' + ic('clock') + ' Staff time clock</a><a href="#/tvdisplay">' + ic('tv') + ' Queue display</a></div></div></div></div>';
  $('#root').onclick = e => { const b = e.target.closest('[data-u]'); if (b) { login(b.dataset.u); location.hash = '#/app'; } };
  $('#lf').addEventListener('submit', e => {
    e.preventDefault(); const u = e.target.u.value.trim().toLowerCase(), p = e.target.p.value;
    if (DB.users.find(x => x.u === u) && p === 'demo1234') { login(u); location.hash = '#/app'; } else $('#lerr').textContent = 'Incorrect username or password.';
  });
}

/* ===== Staff time clock (kiosk) ===== */
let KTIMER;
function renderKiosk() {
  document.body.classList.remove('dark');
  let pin = '';
  $('#root').innerHTML = '<div class="kiosk"><div class="kbox"><div class="flex" style="justify-content:center;margin-bottom:12px">' + brandMark(36) + '<b>Vitalis Staff Time Clock</b></div><div class="clock" id="kclock"></div><div id="kdate" style="color:#b5d3c5"></div><div class="pin" id="kpin"></div><div id="kmsg" style="min-height:44px;font-weight:600"></div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '&larr;'].map(k => '<button data-k="' + k + '">' + k + '</button>').join('') + '</div><div class="small mt16" style="color:#9cc5b2">Enter your 4-digit PIN. Demo PINs: 1111 to 8888.</div><div class="flex between mt16 small"><a href="#/" style="color:#cfe5da">Website</a><a href="#/login" style="color:#cfe5da">Staff Login</a></div></div></div>';
  const tick = () => { const d = new Date(); const c = $('#kclock'); if (!c) { clearInterval(KTIMER); return; } c.textContent = d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit', second: '2-digit' }); $('#kdate').textContent = d.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); };
  clearInterval(KTIMER); tick(); KTIMER = setInterval(tick, 1000);
  const draw = () => $('#kpin').innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i < pin.length ? 'f' : '') + '"></i>').join('');
  draw();
  $('#root').onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'C') pin = ''; else if (k.length > 1) pin = pin.slice(0, -1); else if (pin.length < 4) pin += k;
    draw();
    if (pin.length === 4) {
      const e2 = DB.employees.find(x => x.pin === pin);
      const T = todayISO(), d = new Date(), m = d.getHours() * 60 + d.getMinutes();
      if (!e2) $('#kmsg').innerHTML = '<span style="color:#fca5a5">PIN not recognized.</span>';
      else {
        let rec = DB.dtr.find(r => r.emp === e2.id && r.date === T);
        if (!rec || rec.status === 'Absent') { rec = { emp: e2.id, date: T, in: m, out: null, late: Math.max(0, m - 480), ot: 0, status: 'Present' }; DB.dtr = DB.dtr.filter(r => !(r.emp === e2.id && r.date === T)); DB.dtr.push(rec); $('#kmsg').innerHTML = '<span style="color:var(--lime)">Good day, ' + e2.name.split(' ')[0] + '! Time in ' + ftime(m) + '</span>' + (rec.late ? '<div class="small" style="color:#fcd34d">Late by ' + rec.late + ' min</div>' : ''); }
        else if (!rec.out) { rec.out = m; rec.ot = Math.max(0, Math.floor((m - 1020) / 60)); $('#kmsg').innerHTML = '<span style="color:var(--lime)">Thank you, ' + e2.name.split(' ')[0] + '! Time out ' + ftime(m) + '</span>'; }
        else $('#kmsg').innerHTML = '<span style="color:#fcd34d">' + e2.name.split(' ')[0] + ', you already timed out today.</span>';
        DB.audit.unshift({ t: Date.now(), user: e2.name, act: 'Time clock punch' }); saveDB();
      }
      pin = ''; setTimeout(draw, 300);
    }
  };
}

/* ===== Queue TV display ===== */
let TVT, TVLAST = 0, AUDIO = null;
function chime() { try { AUDIO = AUDIO || new (window.AudioContext || window.webkitAudioContext)(); [[880, 0], [660, .35]].forEach(([f, t]) => { const o = AUDIO.createOscillator(), g = AUDIO.createGain(); o.frequency.value = f; o.connect(g); g.connect(AUDIO.destination); g.gain.setValueAtTime(.0001, AUDIO.currentTime + t); g.gain.exponentialRampToValueAtTime(.3, AUDIO.currentTime + t + .03); g.gain.exponentialRampToValueAtTime(.0001, AUDIO.currentTime + t + .6); o.start(AUDIO.currentTime + t); o.stop(AUDIO.currentTime + t + .65); }); } catch (e) { } }
function renderTV() {
  document.body.classList.remove('dark');
  const draw = () => {
    if (!$('.tv') && !$('#tvroot')) { clearInterval(TVT); return; }
    try { const s = localStorage.getItem(DB_KEY); if (s) DB = JSON.parse(s); } catch (e) { }
    const T = todayISO(), vs = DB.visits.filter(v => v.date === T);
    const col = (title, color, now, next) => '<div class="tv-col"><div style="font-size:20px;font-weight:700;color:' + color + '">' + title + '</div><div class="small" style="color:#9cc5b2;margin-top:10px">NOW SERVING</div><div class="tv-now">' + (now ? now.queue : '---') + '</div><div style="font-size:18px;color:#cfe5da;min-height:26px">' + (now ? esc(now.room || '') : '') + '</div><div class="small" style="color:#9cc5b2;margin-top:18px">NEXT</div>' + (next.length ? next.slice(0, 4).map(v => '<div class="tv-next">' + v.queue + '</div>').join('') : '<div class="tv-next" style="color:#5f8a76">-</div>') + '</div>';
    const cl = vs.filter(v => v.doc && ['Waiting', 'In consult'].includes(v.status));
    const lab = vs.filter(v => v.items.some(i => i.dept === 'lab' && ['Ordered', 'In progress'].includes(i.status)));
    const img = vs.filter(v => v.items.some(i => i.dept === 'imaging' && ['Ordered', 'In progress'].includes(i.status)));
    const nowOf = (arr, k) => arr.filter(v => v.called && v.called.k === k).sort((a, b) => b.called.t - a.called.t)[0];
    const n1 = nowOf(vs, 'clinic'), n2 = nowOf(vs, 'lab'), n3 = nowOf(vs, 'imaging');
    if (n1) n1.room = 'Clinic Room ' + (doc(n1.doc).id ? doc(n1.doc).id.slice(1) : '1') + ' - ' + doc(n1.doc).name;
    if (n2) n2.room = 'Laboratory Window'; if (n3) n3.room = 'Diagnostics Room';
    const last = DB.lastCall || { t: 0 };
    $('#tvroot').innerHTML = '<div class="tv"><div class="flex between"><div class="flex">' + brandMark(48) + '<div><div style="font-size:24px;font-weight:800">Vitalis Health Station</div><div style="color:var(--lime);font-weight:600">Please wait for your number to be called</div></div></div><div class="right"><div style="font-size:42px;font-weight:800" id="tvclock"></div><button class="btn sm" id="tvsnd" style="background:transparent;color:#cfe5da;border-color:rgba(255,255,255,.2)">' + (AUDIO ? 'Sound on' : 'Click to enable sound') + '</button></div></div>' +
      (last.t > Date.now() - 8000 ? '<div style="background:var(--lime);color:var(--deep);border-radius:16px;padding:14px 20px;font-size:28px;font-weight:800;text-align:center" class="fade">Now calling ' + last.q + ' - ' + esc(last.room) + '</div>' : '') +
      '<div class="tv-grid">' + col('Clinic', '#86efac', n1, cl.filter(v => v !== n1 && v.status === 'Waiting')) + col('Laboratory', '#7dd3fc', n2, lab.filter(v => v !== n2)) + col('Diagnostics', '#fcd34d', n3, img.filter(v => v !== n3)) + '</div><div class="flex between small" style="color:#9cc5b2"><span>Senior citizens, PWD and pregnant patients, please approach the front desk for priority lane.</span><a href="#/" style="color:#9cc5b2">Exit</a></div></div>';
    $('#tvclock').textContent = new Date().toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });
    $('#tvsnd').onclick = () => { chime(); $('#tvsnd').textContent = 'Sound on'; };
    if (last.t && last.t !== TVLAST) { if (TVLAST) chime(); TVLAST = last.t; }
  };
  $('#root').innerHTML = '<div id="tvroot"></div>'; $('#root').onclick = null;
  clearInterval(TVT); TVLAST = 0; draw(); TVT = setInterval(draw, 2500);
}
/* ===== Shared computations ===== */
const T0 = () => todayISO();
function todayVisits() { return DB.visits.filter(v => v.date === T0()); }
function revenueToday() {
  const r = { clinic: 0, lab: 0, imaging: 0, pharmacy: 0 };
  DB.bills.filter(b => b.status === 'Paid' && b.date === T0()).forEach(b => { const f = 1 - (b.disc || 0) / Math.max(1, sum(b.lines, l => l[2])); b.lines.forEach(l => r[l[1]] += l[2] * f); });
  DB.sales.filter(s => s.date === T0()).forEach(s => r.pharmacy += s.total);
  return r;
}
function labItems() { const o = []; DB.visits.forEach(v => v.items.forEach(it => { if (it.dept === 'lab') o.push({ v, it }); })); return o; }
function imgItems() { const o = []; DB.visits.forEach(v => v.items.forEach(it => { if (it.dept === 'imaging') o.push({ v, it }); })); return o; }
function signoffList() {
  const all = labItems().concat(imgItems()).filter(x => x.it.status === 'For sign-off');
  if (!ME || ME.role !== 'doctor') return all;
  if (ME.doc === 'D6') return all.filter(x => x.it.dept === 'lab');
  if (ME.doc === 'D5') return all.filter(x => x.it.dept === 'imaging');
  return [];
}
function lowStock() { return DB.items.filter(i => stockOf(i) <= i.reorder); }
function nearExpiry(days = 60) { const lim = addDays(T0(), days), o = []; DB.items.forEach(i => i.batches.forEach(b => { if (b.qty > 0 && b.exp <= lim) o.push({ i, b }); })); return o.sort((a, b) => a.b.exp.localeCompare(b.b.exp)); }
function svcChips(v) { return v.items.map(it => '<span class="bd" style="background:' + deptColor(it.dept) + '22;color:' + deptColor(it.dept) + '">' + svc(it.svc).code + '</span>').join(' '); }
function nextQueue() { const T = T0(); DB.seq.queue[T] = DB.seq.queue[T] || 1; return 'A' + String(DB.seq.queue[T]++).padStart(3, '0'); }

/* ===== Dashboard ===== */
VIEWS.dashboard = (el) => {
  el.classList.add('fit');
  const T = T0(), tv = todayVisits(), rev = revenueToday(), revT = sum(Object.values(rev));
  const pend = labItems().concat(imgItems()).filter(x => x.it.status !== 'Released' && x.v.date === T).length;
  const hmoAR = sum(DB.claims.filter(c => c.status !== 'Paid'), c => c.amount);
  const low = lowStock(), present = DB.dtr.filter(d => d.date === T && d.status === 'Present').length;
  const H = DB.history.filter(x => dowOf(x.date) !== 0).slice(-13);
  const labels = H.map(x => fdateS(x.date).split(' ')[1]).concat(['Today']);
  const ser = [['clinic', 'Clinic'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics'], ['pharmacy', 'Pharmacy']].map(([k, n]) => ({ name: n, color: deptColor(k), data: H.map(x => x[k]).concat([rev[k]]) }));
  const month = DB.history.filter(x => x.date.slice(0, 7) === T.slice(0, 7));
  const mix = [['clinic', 'Clinic'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics'], ['pharmacy', 'Pharmacy']].map(([k, n]) => ({ label: n, color: deptColor(k), value: sum(month, x => x[k]) + rev[k] }));
  const mixT = sum(mix, m => m.value);
  const pts = H.map(x => x.patients).concat([tv.length]);
  const q = { Waiting: 0, 'In consult': 0, 'For tests': 0, 'For billing': 0, Completed: 0 }; tv.forEach(v => q[v.status] = (q[v.status] || 0) + 1);
  const alerts = [];
  low.slice(0, 3).forEach(i => alerts.push(['r', 'box', i.name + ' is low (' + stockOf(i) + ' ' + i.unit + ' left)', 'inventory']));
  nearExpiry(45).slice(0, 2).forEach(x => alerts.push(['a', 'alert', x.i.name + ' lot ' + x.b.lot + ' expires ' + fdateS(x.b.exp), 'inventory']));
  DB.equipment.filter(e => e.next <= addDays(T, 14)).forEach(e => alerts.push([e.next < T ? 'r' : 'a', 'wrench', e.name + (e.next < T ? ' calibration overdue' : ' calibration due ' + fdateS(e.next)), 'equipment']));
  const pl = DB.leaves.filter(l => l.status === 'Pending').length; if (pl) alerts.push(['bl', 'idc', pl + ' leave requests to approve', 'hr']);
  const old = DB.claims.filter(c => c.status === 'Billed' && c.date < addDays(T, -60)); if (old.length) alerts.push(['r', 'shield', old.length + ' HMO claims unpaid over 60 days (' + peso0(sum(old, c => c.amount)) + ')', 'hmo']);
  const kpi = (lbl, val, sub, icn, fmt, col, link) => '<a class="card kpi k" href="#/app/' + link + '" style="color:inherit"><div class="ic" style="background:' + col + '22;color:' + col + '">' + ic(icn) + '</div><div class="lbl">' + lbl + '</div><div class="val" data-count="' + val + '"' + (fmt ? ' data-fmt="peso"' : '') + '>0</div><div class="sub">' + sub + '</div></a>';
  const top = {}; DB.visits.forEach(v => v.items.forEach(it => top[it.svc] = (top[it.svc] || 0) + 1));
  const topL = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 4);
  el.innerHTML = pgHead('Good ' + (new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'), 'Here is how ' + CLINIC.name + ' is doing today, ' + fdate(T) + '.', '<a class="btn" href="#/app/finance">' + ic('chart') + 'Reports</a><a class="btn pri" href="#/app/frontdesk">' + ic('plus') + 'New visit</a>') +
    '<div class="dash"><div class="kgrid" style="display:contents">' +
    kpi('Revenue today', revT, 'Paid bills and pharmacy sales', 'cash', 1, '#16A34A', 'finance') +
    kpi('Patients today', tv.length, q.Completed + ' completed, ' + (tv.length - q.Completed) + ' in progress', 'users', 0, '#2563eb', 'frontdesk') +
    kpi('Pending results', pend, 'Lab and diagnostics', 'flask', 0, '#0ea5e9', 'results') +
    kpi('HMO receivables', hmoAR, DB.claims.filter(c => c.status !== 'Paid').length + ' open claims', 'shield', 1, '#7c3aed', 'hmo') +
    kpi('Low stock items', low.length, 'Medicines and consumables', 'box', 0, '#dc2626', 'inventory') +
    kpi('Staff present', present, 'of ' + DB.employees.length + ' employees', 'clock', 0, '#d97706', 'dtr') + '</div>' +
    '<div class="card s8"><div class="card-h"><h3>Revenue by department</h3>' + legend(ser.map(s => [s.name, s.color])) + '</div><div class="chart">' + barChart(labels, ser, { money: 1 }) + '</div></div>' +
    '<div class="card s4"><div class="card-h"><h3>Revenue mix this month</h3><span class="muted small">' + MON[new Date().getMonth()] + '</span></div><div class="flex" style="flex:1;min-height:0;gap:14px"><div style="flex:1;min-width:0;display:grid;place-items:center">' + donut(mix, ['Total', peso0(mixT).replace('₱', '₱').replace(/,\d{3}$/, 'k')]) + '</div><div class="col" style="gap:8px;min-width:120px">' + mix.map(m => '<div><div class="flex small"><i class="dot" style="background:' + m.color + '"></i>' + m.label + '</div><div class="b">' + peso0(m.value) + ' <span class="muted xs">' + Math.round(m.value / mixT * 100) + '%</span></div></div>').join('') + '</div></div></div>' +
    '<div class="card s4"><div class="card-h"><h3>Live patient flow</h3><a class="small" href="#/app/frontdesk">Open queue</a></div><div class="col" style="gap:9px">' + Object.entries(q).map(([k, n]) => '<div><div class="flex between small"><span>' + k + '</span><b>' + n + '</b></div><div class="pbar"><i style="width:' + (tv.length ? n / tv.length * 100 : 0) + '%;background:' + ({ Waiting: '#d97706', 'In consult': '#2563eb', 'For tests': '#7c3aed', 'For billing': '#f59e0b', Completed: '#16A34A' })[k] + '"></i></div></div>').join('') + '</div><div class="mt12 small muted">Top services: ' + topL.map(t => svc(t[0]).code).join(', ') + '</div></div>' +
    '<div class="card s4"><div class="card-h"><h3>Needs attention</h3><span class="bd r">' + alerts.length + '</span></div><div class="list">' + alerts.map(a => '<a class="li" href="#/app/' + a[3] + '" style="color:inherit"><span class="bd ' + a[0] + '" style="padding:5px">' + ic(a[1]) + '</span><div class="grow small">' + esc(a[2]) + '</div></a>').join('') + '</div></div>' +
    '<div class="card s4"><div class="card-h"><h3>Patients per day</h3><span class="muted small">Last 14 clinic days</span></div><div class="chart">' + lineChart(labels, pts, { id: 'p', color: '#2563eb' }) + '</div></div></div>';
};

/* ===== Front desk & queue ===== */
VIEWS.frontdesk = (el) => {
  const T = T0(), tv = todayVisits();
  const ap = DB.appts.filter(a => a.date === T && a.status === 'Booked');
  const col = (st, title, color) => {
    const vs = tv.filter(v => v.status === st);
    return '<div class="qcol"><h4>' + title + '<span class="bd" style="background:' + color + '22;color:' + color + '">' + vs.length + '</span></h4>' + vs.map(v => { const p = pat(v.patient); return '<div class="qcard" data-act="visit" data-id="' + v.id + '"><div class="flex between"><span class="qno">' + v.queue + '</span><span class="xs muted">' + v.time + '</span></div><div class="b mt8">' + esc(pname(p)) + (p.senior || p.pwd ? ' <span class="bd a">' + (p.senior ? 'Senior' : 'PWD') + '</span>' : '') + '</div><div class="xs muted">' + (v.doc ? doc(v.doc).name : 'Walk-in service') + '</div><div class="mt8" style="display:flex;flex-wrap:wrap;gap:4px">' + svcChips(v) + '</div>' + (v.payer !== 'Cash' ? '<div class="xs mt8"><span class="bd v">' + v.payer + '</span></div>' : '') + '</div>'; }).join('') + '</div>';
  };
  el.innerHTML = pgHead('Front Desk & Queue', tv.length + ' patients today. Click a card to open the visit.', '<a class="btn" href="#/tvdisplay" target="_blank">' + ic('tv') + 'TV display</a><button class="btn" data-act="newpt">' + ic('user') + 'Register patient</button><button class="btn pri" data-act="newvisit">' + ic('plus') + 'New visit</button>') +
    '<div class="grid4 mb12 kgrid">' + [['Waiting', '#d97706'], ['In consult', '#2563eb'], ['For tests', '#7c3aed'], ['For billing', '#f59e0b']].map(x => '<div class="card kpi"><div class="lbl">' + x[0] + '</div><div class="val" style="color:' + x[1] + '" data-count="' + tv.filter(v => v.status === x[0]).length + '">0</div></div>').join('') + '</div>' +
    (ap.length ? '<div class="card mb12"><div class="card-h"><h3>Booked for today</h3><span class="muted small">Check in when the patient arrives</span></div>' + table([['Time'], ['Patient'], ['Doctor / service'], ['Source'], ['', 'right']], ap.map(a => '<tr><td class="b">' + a.time + '</td><td>' + esc(a.name) + (a.patient ? '' : ' <span class="bd a">New patient</span>') + '</td><td>' + (a.doc ? doc(a.doc).name : (svc(a.service).name || (DB.packages.find(p => p.id === a.service) || {}).name)) + '</td><td>' + statusBadge(a.source === 'Online' ? 'Booked' : a.source).replace('Booked', 'Online') + '</td><td class="right"><button class="btn sm pri" data-act="checkin" data-id="' + a.id + '">Check in</button></td></tr>'), { cards: 1 }) + '</div>' : '') +
    '<div class="qcols">' + col('Waiting', 'Waiting', '#d97706') + col('In consult', 'In consult', '#2563eb') + col('For tests', 'For tests', '#7c3aed') + col('For billing', 'For billing', '#f59e0b') + '</div>' +
    '<div class="card mt12"><div class="card-h"><h3>Completed today</h3></div>' + table([['Queue'], ['Patient'], ['Services'], ['Bill', 'right']], tv.filter(v => v.status === 'Completed').map(v => '<tr class="click" data-act="visit" data-id="' + v.id + '"><td class="b">' + v.queue + '</td><td>' + esc(pname(pat(v.patient))) + '</td><td>' + svcChips(v) + '</td><td class="right">' + (v.bill ? statusBadge('Paid') : '-') + '</td></tr>')) + '</div>';
};
function regForm(pre = {}) {
  const o = (arr, sel) => arr.map(x => '<option' + (x === sel ? ' selected' : '') + '>' + x + '</option>').join('');
  const [fn, ...ln] = (pre.name || '').split(' ');
  return '<form id="regf" class="col"><div class="grid2"><div class="fld"><label>First name</label><input class="inp" name="first" required value="' + esc(pre.first || fn || '') + '"></div><div class="fld"><label>Last name</label><input class="inp" name="last" required value="' + esc(pre.last || ln.join(' ')) + '"></div></div>' +
    '<div class="grid3"><div class="fld"><label>Sex</label><select class="inp" name="sex">' + o(['F', 'M'], pre.sex) + '</select></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required value="' + (pre.bdate || '') + '"></div><div class="fld"><label>Civil status</label><select class="inp" name="civil">' + o(['Single', 'Married', 'Widowed', 'Separated'], pre.civil) + '</select></div></div>' +
    '<div class="grid2"><div class="fld"><label>Mobile</label><input class="inp" name="mobile" value="' + esc(pre.mobile || '') + '"></div><div class="fld"><label>Address</label><input class="inp" name="address" value="' + esc(pre.address || '') + '"></div></div>' +
    '<div class="grid3"><div class="fld"><label>HMO</label><select class="inp" name="hmo"><option value="">None</option>' + DB.hmos.map(h => '<option value="' + h.id + '">' + h.name + '</option>').join('') + '</select></div><div class="fld"><label>HMO card no.</label><input class="inp" name="card"></div><div class="fld"><label>PhilHealth no.</label><input class="inp" name="phic"></div></div>' +
    '<div class="grid2"><div class="fld"><label>Allergies</label><input class="inp" name="allergies" value="None known"></div><div class="fld"><label>Medical history</label><input class="inp" name="history" value="None"></div></div>' +
    '<div class="flex wrap" style="gap:18px"><label class="chk"><input type="checkbox" name="senior"> Senior citizen</label><label class="chk"><input type="checkbox" name="pwd"> PWD</label><label class="chk"><input type="checkbox" name="consent" required checked> Data privacy consent signed</label></div></form>';
}
function savePatient(f) {
  const d = Object.fromEntries(new FormData(f));
  const p = { id: uid('PT'), pid: 'VHS-' + String(24400 + DB.patients.length).padStart(6, '0'), first: d.first, last: d.last, sex: d.sex, bdate: d.bdate, civil: d.civil, mobile: d.mobile, address: d.address, senior: !!d.senior || age(d.bdate) >= 60, pwd: !!d.pwd, hmo: d.hmo ? { id: d.hmo, card: d.card } : null, phic: d.phic, allergies: d.allergies, history: d.history, consent: true, created: T0() };
  DB.patients.push(p); audit('Registered patient ' + pname(p)); saveDB(); return p;
}
function visitForm(p, pre = {}) {
  const groups = [['clinic', 'Consultation'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics']];
  return '<form id="vf" class="col"><div class="card" style="padding:12px;background:var(--soft)">' + patientCell(p) + (p.allergies && p.allergies !== 'None known' ? '<div class="mt8"><span class="bd r">Allergy: ' + esc(p.allergies) + '</span></div>' : '') + '</div>' +
    '<div class="grid2"><div class="fld"><label>Doctor</label><select class="inp" name="doc"><option value="">No consultation (walk-in tests)</option>' + DB.doctors.filter(d => d.dept === 'clinic').map(d => '<option value="' + d.id + '"' + (pre.doc === d.id ? ' selected' : '') + '>' + d.name + ' (' + d.short + ')' + (d.sched[dowOf(T0())] ? '' : ' - not in today') + '</option>').join('') + '</select></div><div class="fld"><label>Chief complaint / purpose</label><input class="inp" name="complaint" value="' + esc(pre.complaint || '') + '"></div></div>' +
    '<div class="fld"><label>Package</label><div class="chips">' + DB.packages.map(k => '<button type="button" class="chipb" data-pkg="' + k.id + '">' + k.name + ' ' + peso0(k.price) + '</button>').join('') + '</div></div>' +
    groups.map(g => '<div class="fld"><label>' + g[1] + '</label><div class="chips">' + DB.services.filter(s => s.dept === g[0]).map(s => '<button type="button" class="chipb' + ((pre.svcs || []).includes(s.id) ? ' on' : '') + '" data-svc="' + s.id + '">' + s.name + ' <span class="muted">' + peso0(s.price) + '</span></button>').join('') + '</div></div>').join('') +
    '<div class="grid3"><div class="fld"><label>Payer</label><select class="inp" name="payer"><option' + (p.hmo ? '' : ' selected') + '>Cash</option><option' + (p.hmo ? ' selected' : '') + '>HMO</option><option>PhilHealth</option><option>Company</option></select></div><div class="fld"><label>HMO</label><select class="inp" name="hmo"><option value="">-</option>' + DB.hmos.map(h => '<option value="' + h.id + '"' + (p.hmo && p.hmo.id === h.id ? ' selected' : '') + '>' + h.name + '</option>').join('') + '</select></div><div class="fld"><label>LOA / approval no.</label><input class="inp" name="loa" placeholder="LOA-000000"></div></div><div class="small muted" id="vtotal"></div></form>';
}
function bindVisitForm(m) {
  const upd = () => { const ids = $$('[data-svc].on', m).map(b => b.dataset.svc); $('#vtotal', m).innerHTML = ids.length + ' services selected &middot; Estimated <b>' + peso0(sum(ids, i => svc(i).price)) + '</b>'; };
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-svc]'); if (b) { b.classList.toggle('on'); upd(); }
    const k = e.target.closest('[data-pkg]'); if (k) { const pk = DB.packages.find(x => x.id === k.dataset.pkg); k.classList.toggle('on'); pk.items.forEach(i => { const bb = $('[data-svc="' + i + '"]', m); bb && bb.classList.toggle('on', k.classList.contains('on')); }); const f = $('#vf', m); if (pk.items.includes('C-OB')) f.doc.value = 'D1'; else if (pk.items.some(i => i.startsWith('C-')) && !f.doc.value) f.doc.value = 'D4'; upd(); }
  });
  const f = $('#vf', m); f.doc.addEventListener('change', () => { const s = DB.services.find(x => x.doc === f.doc.value && x.id.startsWith('C-') && x.id !== 'C-PE'); $$('[data-svc^="C-"]', m).forEach(b => { if (b.dataset.svc !== 'C-MC' && b.dataset.svc !== 'C-PE') b.classList.remove('on'); }); if (s) $('[data-svc="' + s.id + '"]', m).classList.add('on'); upd(); });
  upd();
}
function createVisit(p, m) {
  const f = $('#vf', m), d = Object.fromEntries(new FormData(f));
  const ids = $$('[data-svc].on', m).map(b => b.dataset.svc);
  if (!ids.length) { toast('Choose at least one service'); return null; }
  const pkg = $('[data-pkg].on', m);
  const v = { id: uid('V'), vno: 'V-' + (DB.seq.visit++), patient: p.id, date: T0(), time: nowTime(), doc: d.doc || null, complaint: d.complaint, status: d.doc ? 'Waiting' : 'For tests', items: ids.map(s => ({ id: uid('I'), svc: s, dept: svc(s).dept, status: svc(s).dept === 'clinic' ? 'Pending' : 'Ordered', result: null, ref: null })), vitals: {}, note: {}, rx: [], bill: null, payer: d.payer, hmo: d.hmo || null, loa: d.loa, pkg: pkg ? pkg.dataset.pkg : null, queue: nextQueue() };
  DB.visits.push(v); audit('Created visit ' + v.vno + ' for ' + pname(p));
  if (v.doc) notify('New patient in your queue: ' + pname(p) + ' (' + v.queue + ')', [v.doc]);
  if (v.items.some(i => i.dept === 'lab')) notify('New lab request ' + v.queue + ' - ' + pname(p), ['medtech']);
  if (v.items.some(i => i.dept === 'imaging')) notify('New diagnostics request ' + v.queue + ' - ' + pname(p), ['radtech']);
  saveDB(); return v;
}
function openNewVisit(p, pre, after) {
  const m = modal('New visit', visitForm(p, pre), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="vsave">' + ic('check') + 'Create visit and queue number</button>' });
  bindVisitForm(m);
  $('#vsave', m).onclick = () => { const v = createVisit(p, m); if (v) { closeModal(); if (after) after(v); toast('Queue number ' + v.queue + ' assigned to ' + pname(p)); renderApp(CUR.mod, CUR.args); } };
}
function pickPatient(cb) {
  const m = modal('Select patient', '<input class="inp" id="pq" placeholder="Search name or patient ID" autofocus><div id="pres" class="list mt12" style="max-height:340px"></div><button class="btn mt12" id="pnew">' + ic('plus') + 'Register a new patient</button>', { size: 'lg' });
  const draw = () => { const q = $('#pq', m).value.toLowerCase(); $('#pres', m).innerHTML = DB.patients.filter(p => (pname(p) + ' ' + p.pid).toLowerCase().includes(q)).slice(0, 12).map(p => '<div class="li" style="cursor:pointer" data-pp="' + p.id + '">' + patientCell(p) + '<span class="grow"></span>' + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + '</div>').join(''); };
  $('#pq', m).oninput = draw; draw();
  m.addEventListener('click', e => { const r = e.target.closest('[data-pp]'); if (r) cb(pat(r.dataset.pp)); });
  $('#pnew', m).onclick = () => openReg({}, cb);
}
function openReg(pre, cb) {
  const m = modal('Register new patient', regForm(pre), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="rsave">Save patient</button>' });
  $('#rsave', m).onclick = () => { const f = $('#regf', m); if (!f.reportValidity()) return; const p = savePatient(f); toast('Patient ' + pname(p) + ' registered (' + p.pid + ')'); if (cb) cb(p); else { closeModal(); renderApp(CUR.mod, CUR.args); } };
}
function visitModal(v) {
  const p = pat(v.patient);
  const st = v.items.map(it => '<tr><td><span class="dot" style="background:' + deptColor(it.dept) + '"></span> ' + svc(it.svc).name + '</td><td>' + deptName(it.dept) + '</td><td>' + statusBadge(it.status) + '</td><td class="num">' + peso0(svc(it.svc).price) + '</td></tr>').join('');
  const btns = [];
  if (v.status === 'Waiting') btns.push('<button class="btn" data-vact="call">' + ic('bell') + 'Call to clinic</button>');
  if (v.items.some(i => i.dept !== 'clinic' && i.status === 'Ordered')) btns.push('<button class="btn" data-vact="calllab">' + ic('bell') + 'Call to lab / diagnostics</button>');
  if (v.status !== 'Completed' && v.status !== 'For billing') btns.push('<button class="btn" data-vact="addsvc">' + ic('plus') + 'Add services</button>');
  if (v.status === 'For billing' || (v.status === 'For tests' && !v.doc)) btns.push('<button class="btn pri" data-vact="bill">' + ic('receipt') + 'Go to billing</button>');
  if (v.status === 'Completed' && v.bill) btns.push('<button class="btn pri" data-vact="receipt">' + ic('print') + 'View receipt</button>');
  const m = modal('Visit ' + v.vno + ' &middot; Queue ' + v.queue, '<div class="flex between wrap">' + patientCell(p) + statusBadge(v.status) + '</div><div class="grid3 mt12 small"><div><span class="muted">Doctor</span><div class="b">' + (v.doc ? doc(v.doc).name : 'None') + '</div></div><div><span class="muted">Payer</span><div class="b">' + v.payer + (v.hmo ? ' - ' + hmo(v.hmo).name : '') + (v.company ? ' - ' + DB.companies.find(c => c.id === v.company).name : '') + '</div></div><div><span class="muted">Complaint</span><div class="b">' + esc(v.complaint || '-') + '</div></div></div><div class="mt12">' + table([['Service'], ['Department'], ['Status'], ['Price', 'num']], [st]) + '</div>', { size: 'lg', foot: '<a class="btn ghost" href="#/app/patient/' + p.id + '">Open patient chart</a><span class="grow"></span>' + btns.join('') });
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-vact]'); if (!b) return; const k = b.dataset.vact;
    if (k === 'call' || k === 'calllab') { const dep = k === 'call' ? 'clinic' : (v.items.some(i => i.dept === 'lab' && i.status === 'Ordered') ? 'lab' : 'imaging'); v.called = { k: dep, t: Date.now() }; DB.lastCall = { q: v.queue, room: dep === 'clinic' ? 'Clinic - ' + doc(v.doc).name : dep === 'lab' ? 'Laboratory Window' : 'Diagnostics Room', t: Date.now() }; saveDB(); toast(v.queue + ' called on the TV display'); }
    if (k === 'bill') go('#/app/billing/' + v.id);
    if (k === 'receipt') { closeModal(); receiptModal(DB.bills.find(x => x.id === v.bill)); }
    if (k === 'addsvc') { const mm = modal('Add services to ' + v.queue, visitForm(p, { doc: v.doc }), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="addok">Add</button>' }); bindVisitForm(mm); $('[name=doc]', mm).closest('.fld').classList.add('hide'); $('#addok', mm).onclick = () => { $$('[data-svc].on', mm).forEach(b2 => { const s = b2.dataset.svc; if (!v.items.some(i => i.svc === s)) v.items.push({ id: uid('I'), svc: s, dept: svc(s).dept, status: svc(s).dept === 'clinic' ? 'Pending' : 'Ordered' }); }); if (v.status === 'Completed') v.status = 'For tests'; audit('Added services to ' + v.vno); saveDB(); closeModal(); toast('Services added'); renderApp(CUR.mod, CUR.args); }; }
  });
}
Object.assign(ACT, {
  newpt: () => openReg({}),
  newvisit: () => pickPatient(p => openNewVisit(p, {})),
  visit: a => visitModal(DB.visits.find(v => v.id === a.dataset.id)),
  checkin: a => {
    const ap = DB.appts.find(x => x.id === a.dataset.id);
    const go2 = p => { ap.patient = p.id; ap.status = 'Checked in'; saveDB(); const pre = { doc: ap.doc, svcs: ap.service && !ap.service.startsWith('P-') ? [ap.service] : [], complaint: ap.doc ? 'Scheduled consultation' : 'Scheduled service' }; openNewVisit(p, pre); if (ap.service && ap.service.startsWith('P-')) setTimeout(() => { const b = $('[data-pkg="' + ap.service + '"]'); b && b.click(); }, 50); };
    if (ap.patient) go2(pat(ap.patient)); else { toast('New patient: complete the registration'); openReg({ name: ap.name, bdate: ap.bdate, mobile: ap.mobile }, go2); }
  }
});

/* ===== Appointments ===== */
let APDAY = 0;
VIEWS.appointments = (el) => {
  const T = T0();
  const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDays(T, i - 1));
  const sel = addDays(T, APDAY);
  const list = DB.appts.filter(a => a.date === sel).sort((a, b) => parseRange('x ' + a.time + ' - ' + a.time) && 0);
  const tmin = s => { const r = parseRange(s + ' - ' + s); return r ? r[0] : 0; };
  list.sort((a, b) => tmin(a.time) - tmin(b.time));
  el.innerHTML = pgHead('Appointments', 'Online, phone and walk-in bookings in one list.', '<button class="btn pri" data-act="newappt">' + ic('plus') + 'New appointment</button>') +
    '<div class="flex wrap mb12">' + days.map((d, i) => '<button class="chipb' + (d === sel ? ' on' : '') + '" data-act="apday" data-d="' + (i - 1) + '">' + (i === 1 ? 'Today' : DOW[dowOf(d)] + ' ' + fdateS(d)) + ' <b>' + DB.appts.filter(a => a.date === d && a.status !== 'Cancelled').length + '</b></button>').join('') + '</div>' +
    '<div class="card">' + table([['Time'], ['Patient'], ['Doctor / service'], ['Source'], ['Status'], ['', 'right']], list.map(a => '<tr><td class="b nowrap">' + a.time + '</td><td><div class="b">' + esc(a.name) + '</div><div class="xs muted">' + esc(a.mobile) + '</div></td><td>' + (a.doc ? doc(a.doc).name : (svc(a.service).name || (DB.packages.find(p => p.id === a.service) || {}).name)) + '</td><td><span class="bd ' + (a.source === 'Online' ? 'g' : '') + '">' + a.source + '</span></td><td>' + statusBadge(a.status) + '</td><td class="right nowrap">' + (a.status === 'Booked' && a.date === T ? '<button class="btn sm pri" data-act="checkin" data-id="' + a.id + '">Check in</button> ' : '') + (a.status === 'Booked' ? '<button class="btn sm" data-act="apst" data-st="No-show" data-id="' + a.id + '">No-show</button> <button class="btn sm danger" data-act="apst" data-st="Cancelled" data-id="' + a.id + '">Cancel</button>' : '') + '</td></tr>'), { cards: 1, empty: 'No appointments on this day.' }) + '</div>' +
    '<div class="grid3 mt12">' + DB.doctors.filter(d => d.dept === 'clinic').slice(0, 3).map(d => { const r = slotsFor(d.id, sel); return '<div class="card"><div class="flex">' + '<div class="av" style="background:' + d.color + '">' + initials(d.name) + '</div><div><div class="b">' + d.name + '</div><div class="xs muted">' + (r.msg ? 'Not available' : (r.slots.length - (r.taken || []).length) + ' open slots') + '</div></div></div></div>'; }).join('') + '</div>';
};
Object.assign(ACT, {
  apday: a => { APDAY = +a.dataset.d; renderApp('appointments', []); },
  apst: a => { const ap = DB.appts.find(x => x.id === a.dataset.id); ap.status = a.dataset.st; audit('Appointment ' + a.dataset.st.toLowerCase() + ': ' + ap.name); saveDB(); renderApp(CUR.mod, CUR.args); },
  newappt: () => pickPatient(p => {
    const m = modal('New appointment for ' + esc(pname(p)), '<form id="naf" class="col"><div class="fld"><label>Doctor</label><select class="inp" name="doc">' + DB.doctors.filter(d => d.dept === 'clinic').map(d => '<option value="' + d.id + '">' + d.name + '</option>').join('') + '</select></div><div class="fld"><label>Date</label><input class="inp" type="date" name="date" value="' + addDays(T0(), 1) + '"></div><div class="fld"><label>Time</label><div class="chips" id="naslots"></div></div><div class="fld"><label>Source</label><select class="inp" name="src"><option>Phone</option><option>Walk-in</option><option>Messenger</option></select></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="naok">Save</button>' });
    const f = $('#naf', m), draw = () => { const r = slotsFor(f.doc.value, f.date.value); $('#naslots', m).innerHTML = r.msg ? '<span class="small" style="color:var(--amb)">' + r.msg + '</span>' : r.slots.map(s => '<button type="button" class="chipb" ' + ((r.taken || []).includes(s) ? 'disabled style="opacity:.35"' : '') + '>' + s + '</button>').join(''); };
    f.doc.onchange = draw; f.date.onchange = draw; draw();
    $('#naslots', m).onclick = e => { const b = e.target.closest('.chipb'); if (b) { $$('.chipb', m).forEach(x => x.classList.remove('on')); b.classList.add('on'); } };
    $('#naok', m).onclick = () => { const s = $('#naslots .chipb.on', m); if (!s) return toast('Choose a time'); DB.appts.push({ id: uid('AP'), patient: p.id, name: pname(p), mobile: p.mobile, bdate: p.bdate, doc: f.doc.value, service: DB.services.find(x => x.doc === f.doc.value).id, date: f.date.value, time: s.textContent, status: 'Booked', source: f.src.value, created: T0() }); audit('Booked appointment for ' + pname(p)); saveDB(); closeModal(); toast('Appointment saved'); renderApp(CUR.mod, CUR.args); };
  })
});

/* ===== Patients ===== */
VIEWS.patients = (el) => {
  const q = SEARCHQ; SEARCHQ = '';
  const mine = ME.role === 'doctor' ? new Set(DB.visits.filter(v => v.doc === ME.doc).map(v => v.patient)) : null;
  const draw = (qq) => {
    let list = DB.patients.filter(p => (pname(p) + ' ' + p.pid + ' ' + p.mobile).toLowerCase().includes(qq.toLowerCase()));
    if (mine && !qq) list = list.filter(p => mine.has(p.id));
    $('#ptlist').innerHTML = table([['Patient'], ['Mobile'], ['Coverage'], ['Last visit'], ['', 'right']], list.slice(0, 60).map(p => { const lv = DB.visits.filter(v => v.patient === p.id).sort((a, b) => b.date.localeCompare(a.date))[0]; return '<tr class="click" onclick="go(\'#/app/patient/' + p.id + '\')"><td>' + patientCell(p) + '</td><td>' + esc(p.mobile) + '</td><td>' + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span> ' : '') + (p.phic ? '<span class="bd bl">PhilHealth</span> ' : '') + (p.senior ? '<span class="bd a">Senior</span>' : '') + (p.pwd ? '<span class="bd a">PWD</span>' : '') + '</td><td>' + (lv ? fdate(lv.date) : '-') + '</td><td class="right">' + ic('arrow') + '</td></tr>'; }), { cards: 1, empty: 'No patients found.' });
  };
  el.innerHTML = pgHead(mine ? 'My patients' : 'Patients', DB.patients.length + ' patient records. One record across clinic, lab, diagnostics and pharmacy.', ME.role === 'frontdesk' || ME.role === 'owner' ? '<button class="btn pri" data-act="newpt">' + ic('plus') + 'Register patient</button>' : '') + '<div class="card"><input class="inp mb12" id="ptq" placeholder="Search by name, patient ID or mobile" value="' + esc(q) + '" data-inp="ptq"><div id="ptlist"></div></div>';
  ACT.ptq = a => draw(a.value); draw(q);
};
VIEWS.patient = (el, args) => {
  const p = pat(args[0]); const tab = args[1] || 'timeline';
  const vs = DB.visits.filter(v => v.patient === p.id).sort((a, b) => b.date.localeCompare(a.date));
  const results = []; vs.forEach(v => v.items.forEach(it => { if (it.dept !== 'clinic') results.push({ v, it }); }));
  const tabs = [['timeline', 'Timeline'], ['results', 'Results'], ['rx', 'Prescriptions'], ['bills', 'Billing']].concat(p.prenatal ? [['prenatal', 'Prenatal']] : []).concat(p.growth ? [['growth', 'Growth & Vaccines']] : []).concat([['info', 'Information']]);
  let body = '';
  if (tab === 'timeline') body = '<div class="tl">' + vs.map(v => '<div class="tl-i"><div class="flex between wrap"><b>' + fdate(v.date) + ' &middot; ' + (v.doc ? doc(v.doc).name : 'Walk-in') + '</b>' + statusBadge(v.status) + '</div><div class="small muted">' + esc(v.complaint || '') + '</div>' + (v.note && v.note.a ? '<div class="small mt8"><b>Dx:</b> ' + esc(v.note.a) + '</div>' : '') + '<div class="mt8" style="display:flex;gap:4px;flex-wrap:wrap">' + svcChips(v) + '</div></div>').join('') + (vs.length ? '' : '<div class="muted">No visits yet.</div>') + '</div>';
  if (tab === 'results') body = table([['Date'], ['Test'], ['Status'], ['Ref.'], ['', 'right']], results.map(x => '<tr><td>' + fdate(x.v.date) + '</td><td>' + svc(x.it.svc).name + '</td><td>' + statusBadge(x.it.status) + '</td><td>' + (x.it.ref || '-') + '</td><td class="right">' + (x.it.result ? '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button>' : '') + '</td></tr>'), { cards: 1 });
  if (tab === 'rx') body = table([['Date'], ['Medicine'], ['Sig'], ['Qty']], vs.flatMap(v => v.rx.map(r => '<tr><td>' + fdate(v.date) + '</td><td class="b">' + esc(r.name) + '</td><td>' + esc(r.dose + ', ' + r.freq + ', ' + r.dur) + '</td><td>' + r.qty + '</td></tr>')), { empty: 'No prescriptions yet.' });
  if (tab === 'bills') body = table([['Date'], ['Bill no.'], ['Amount', 'num'], ['Status']], DB.bills.filter(b => b.patient === p.id).map(b => '<tr class="click" data-act="rcpt" data-id="' + b.id + '"><td>' + fdate(b.date) + '</td><td>' + b.no + '</td><td class="num">' + peso(sum(b.lines, l => l[2]) - (b.disc || 0)) + '</td><td>' + statusBadge(b.status) + '</td></tr>'));
  if (tab === 'prenatal') body = prenatalBlock(p, false);
  if (tab === 'growth') body = growthBlock(p, false);
  if (tab === 'info') body = '<dl class="kv">' + [['Patient ID', p.pid], ['Birthdate', fdate(p.bdate) + ' (' + ageTxt(p.bdate) + ')'], ['Sex', p.sex], ['Civil status', p.civil], ['Mobile', p.mobile], ['Address', p.address], ['HMO', p.hmo ? hmo(p.hmo.id).name + ' - ' + p.hmo.card : 'None'], ['PhilHealth', p.phic || 'None'], ['Allergies', p.allergies], ['History', p.history], ['Senior / PWD', (p.senior ? 'Senior' : '') + (p.pwd ? ' PWD' : '') || 'No'], ['Data privacy consent', 'Signed'], ['Registered', fdate(p.created)]].map(r => '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>').join('') + '</dl>';
  el.innerHTML = '<a class="small flex mb12" href="#/app/patients">' + ic('back') + 'All patients</a><div class="card mb12"><div class="flex between wrap"><div class="flex"><div class="av" style="width:54px;height:54px;font-size:18px;background:' + (p.sex === 'F' ? '#be185d' : '#1d4ed8') + '">' + initials(pname(p)) + '</div><div><h2 style="font-size:20px">' + esc(pname(p)) + '</h2><div class="muted small">' + p.pid + ' &middot; ' + ageTxt(p.bdate) + ' &middot; ' + (p.sex === 'F' ? 'Female' : 'Male') + ' &middot; ' + esc(p.mobile) + '</div></div></div><div class="flex wrap">' + (p.allergies !== 'None known' ? '<span class="bd r">Allergy: ' + esc(p.allergies) + '</span>' : '') + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + (p.senior ? '<span class="bd a">Senior</span>' : '') + (['owner', 'frontdesk'].includes(ME.role) ? '<button class="btn pri sm" data-act="ptvisit" data-id="' + p.id + '">' + ic('plus') + 'New visit</button>' : '') + '</div></div></div>' +
    '<div class="tabs">' + tabs.map(t => '<a class="tab' + (t[0] === tab ? ' on' : '') + '" href="#/app/patient/' + p.id + '/' + t[0] + '">' + t[1] + '</a>').join('') + '</div><div class="card">' + body + '</div>';
};
Object.assign(ACT, {
  ptvisit: a => openNewVisit(pat(a.dataset.id), {}),
  viewres: a => { const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i); modal(svc(it.svc).name, '<div id="rdoc">' + resultDoc(v, it) + '</div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#rdoc .doc\')">' + ic('print') + 'Print / PDF</button>' }); },
  rcpt: a => receiptModal(DB.bills.find(b => b.id === a.dataset.id))
});
function aogFrom(lmp) { const d = Math.floor((new Date(T0()) - new Date(lmp)) / 864e5); return Math.floor(d / 7) + 'w ' + (d % 7) + 'd'; }
function prenatalBlock(p, edit) {
  const pr = p.prenatal; const edd = addDays(pr.lmp, 280);
  return '<div class="grid4 mb12"><div><div class="small muted">LMP</div><div class="b">' + fdate(pr.lmp) + '</div></div><div><div class="small muted">AOG today</div><div class="b" style="color:var(--em)">' + aogFrom(pr.lmp) + '</div></div><div><div class="small muted">EDD</div><div class="b">' + fdate(edd) + '</div></div><div><div class="small muted">G/P</div><div class="b">' + pr.gp + '</div></div></div>' +
    table([['Date'], ['AOG'], ['Weight'], ['BP'], ['Fundic ht'], ['FHT'], ['Notes']], pr.visits.map(x => '<tr><td>' + fdate(x.date) + '</td><td>' + x.aog + '</td><td>' + x.wt + ' kg</td><td>' + x.bp + '</td><td>' + x.fh + '</td><td>' + x.fht + '</td><td>' + esc(x.note) + '</td></tr>')) +
    (edit ? '<div class="grid4 mt12" id="pnf"><input class="inp" name="wt" placeholder="Weight kg"><input class="inp" name="bp" placeholder="BP"><input class="inp" name="fh" placeholder="Fundic height"><input class="inp" name="fht" placeholder="FHT bpm"></div><div class="flex mt8"><input class="inp" id="pnnote" placeholder="Notes"><button class="btn" data-act="addpn" data-id="' + p.id + '">Add prenatal visit</button></div>' : '');
}
function growthBlock(p, edit) {
  const g = p.growth, W = 520, H = 170;
  const xs = g.points.map(x => x[0]), maxX = Math.max(...xs) + 6, maxW = 20;
  const X = m => 34 + (W - 44) * m / maxX, Y = w => 10 + (H - 34) * (1 - w / maxW);
  const band = [[0, 3.3, 2.5, 4.4], [12, 9.6, 7.7, 12], [24, 12.2, 9.7, 15.3], [36, 14.3, 11.3, 18.3], [48, 16.3, 12.7, 21]].filter(b => b[0] <= maxX + 12);
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-height:220px"><path d="M' + band.map(b => X(b[0]) + ' ' + Y(b[3])).join(' L') + ' L' + band.slice().reverse().map(b => X(b[0]) + ' ' + Y(b[2])).join(' L') + 'Z" fill="#16A34A" opacity=".1"/><path d="M' + band.map(b => X(b[0]) + ' ' + Y(b[1])).join(' L') + '" stroke="#16A34A" stroke-dasharray="4 4" fill="none" opacity=".6"/>' +
    '<path class="line-anim" d="M' + g.points.map(x => X(x[0]) + ' ' + Y(x[1])).join(' L') + '" stroke="#2563eb" stroke-width="2.5" fill="none"/>' + g.points.map(x => '<circle cx="' + X(x[0]) + '" cy="' + Y(x[1]) + '" r="4" fill="#2563eb"/>').join('') +
    [0, 12, 24, 36].map(m => '<text x="' + X(m) + '" y="' + (H - 6) + '" font-size="10" fill="var(--muted)" text-anchor="middle">' + m + ' mo</text>').join('') + [5, 10, 15, 20].map(w => '<text x="28" y="' + (Y(w) + 4) + '" font-size="10" fill="var(--muted)" text-anchor="end">' + w + '</text>').join('') + '</svg>';
  return '<div class="grid2"><div><div class="b mb8">Weight-for-age (kg)</div>' + svg + '<div class="xs muted">Shaded band: normal range (WHO reference, simplified for demo). Blue: patient.</div></div><div><div class="b mb8">Immunization schedule</div>' + g.vax.map((v, i) => '<label class="chk li"><input type="checkbox" ' + (v[2] ? 'checked' : '') + (edit ? ' data-chg="vax" data-p="' + p.id + '" data-i="' + i + '"' : ' disabled') + '><span class="grow">' + v[0] + '</span><span class="xs muted">' + v[1] + '</span>' + (v[2] ? '<span class="bd g">Given</span>' : '<span class="bd a">Due</span>') + '</label>').join('') + '</div></div>';
}
Object.assign(ACT, {
  addpn: a => { const p = pat(a.dataset.id), f = $('#pnf'); const g = n => $('[name=' + n + ']', f).value; p.prenatal.visits.push({ date: T0(), aog: aogFrom(p.prenatal.lmp).split(' ')[0], wt: g('wt') || '-', bp: g('bp') || '-', fh: g('fh') || '-', fht: g('fht') || '-', note: $('#pnnote').value }); saveDB(); toast('Prenatal visit added'); renderApp(CUR.mod, CUR.args); },
  vax: a => { const p = pat(a.dataset.p); p.growth.vax[+a.dataset.i][2] = a.checked; saveDB(); toast('Immunization record updated'); }
});

/* ===== Doctor: My Day ===== */
function pfToday(docId) {
  const d = doc(docId);
  if (d.dept === 'clinic') return sum(todayVisits().filter(v => v.doc === docId && v.items.some(i => i.dept === 'clinic' && i.status === 'Done')), () => d.pf);
  return sum(labItems().concat(imgItems()).filter(x => x.it.signed === d.name && x.v.date === T0()), x => svc(x.it.svc).price * d.readerFee);
}
VIEWS.today = (el) => {
  const d = doc(ME.doc), T = T0(), mine = todayVisits().filter(v => v.doc === ME.doc);
  if (d.dept !== 'clinic') {
    const so = signoffList();
    el.innerHTML = pgHead('Good day, ' + d.name.split(' ').slice(0, 2).join(' '), d.spec + ' &middot; results waiting for your sign-off', '') +
      '<div class="grid3 mb12 kgrid"><div class="card kpi"><div class="lbl">For sign-off</div><div class="val" data-count="' + so.length + '">0</div></div><div class="card kpi"><div class="lbl">Signed today</div><div class="val" data-count="' + labItems().concat(imgItems()).filter(x => x.it.signed === d.name && x.v.date === T).length + '">0</div></div><div class="card kpi"><div class="lbl">Reader fees today</div><div class="val" data-count="' + pfToday(ME.doc) + '" data-fmt="peso">0</div></div></div>' +
      '<div class="card"><div class="card-h"><h3>Waiting for your sign-off</h3><a href="#/app/results" class="small">Open results</a></div>' + signoffCards(so) + '</div>';
    return;
  }
  const waiting = mine.filter(v => ['Waiting', 'In consult'].includes(v.status));
  const seen = mine.filter(v => !['Waiting', 'In consult'].includes(v.status));
  const myAp = DB.appts.filter(a => a.doc === ME.doc && a.date === T && a.status === 'Booked');
  const newRes = DB.visits.filter(v => v.doc === ME.doc).flatMap(v => v.items.filter(i => i.dept !== 'clinic' && i.status === 'Released' && !i.ack).map(it => ({ v, it })));
  const outToday = d.blocked.includes(T);
  el.innerHTML = pgHead('Good ' + (new Date().getHours() < 12 ? 'morning' : 'afternoon') + ', ' + d.name.split(' ').slice(0, 2).join(' '), d.spec + ' &middot; ' + (d.sched[dowOf(T)] || 'No clinic today') + (outToday ? ' &middot; <b style="color:var(--red)">Marked out today</b>' : ''), '<button class="btn" data-act="late">' + ic('clock') + 'Running late</button><a class="btn" href="#/app/mysched">' + ic('cal') + 'Block a day</a>') +
    '<div class="grid4 mb12 kgrid">' + [['Waiting for you', waiting.length, ''], ['Seen today', seen.length, ''], ['New results', newRes.length, ''], ['PF today', pfToday(ME.doc), 'peso']].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + k[1] + '"' + (k[2] ? ' data-fmt="peso"' : '') + '>0</div></div>').join('') + '</div>' +
    '<div class="grid2"><div class="card"><div class="card-h"><h3>My queue</h3><span class="bd a">' + waiting.length + '</span></div><div class="list">' + (waiting.length ? waiting.map(v => { const p = pat(v.patient); return '<div class="li"><span class="qno" style="min-width:46px">' + v.queue + '</span><div class="grow"><div class="t">' + esc(pname(p)) + ' <span class="xs muted">' + ageTxt(p.bdate) + ' ' + p.sex + '</span></div><div class="xs muted">' + esc(v.complaint || '') + '</div></div>' + statusBadge(v.status) + '<a class="btn sm pri" href="#/app/consult/' + v.id + '">' + (v.status === 'In consult' ? 'Continue' : 'Start') + '</a></div>'; }).join('') : '<div class="muted small">No patients waiting.</div>') + '</div>' +
    '<div class="card-h mt16"><h3>Booked later today</h3></div><div class="list">' + (myAp.length ? myAp.map(a => '<div class="li"><b style="min-width:70px">' + a.time + '</b><div class="grow">' + esc(a.name) + '</div><span class="bd ' + (a.source === 'Online' ? 'g' : '') + '">' + a.source + '</span></div>').join('') : '<div class="muted small">None.</div>') + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>New results for my patients</h3></div><div class="list">' + (newRes.length ? newRes.map(x => '<div class="li"><span class="bd" style="background:' + deptColor(x.it.dept) + '22;color:' + deptColor(x.it.dept) + '">' + svc(x.it.svc).code + '</span><div class="grow"><div class="t">' + esc(pname(pat(x.v.patient))) + '</div><div class="xs muted">' + fdate(x.v.date) + ' &middot; ' + x.it.ref + '</div></div><button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button><button class="btn sm" data-act="ack" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + ic('check') + '</button></div>').join('') : '<div class="muted small">All results reviewed.</div>') + '</div>' +
    '<div class="card-h mt16"><h3>Seen today</h3></div><div class="list">' + seen.map(v => '<div class="li"><span class="qno" style="min-width:46px">' + v.queue + '</span><div class="grow">' + esc(pname(pat(v.patient))) + '</div>' + statusBadge(v.status) + '<a class="btn sm" href="#/app/consult/' + v.id + '">Open</a></div>').join('') + '</div></div></div>';
};
Object.assign(ACT, {
  ack: a => { const v = DB.visits.find(x => x.id === a.dataset.v); v.items.find(x => x.id === a.dataset.i).ack = true; saveDB(); toast('Result marked as reviewed'); renderApp(CUR.mod, CUR.args); },
  late: () => { const m = modal('Tell the front desk', '<div class="chips">' + ['Running 15 minutes late', 'Running 30 minutes late', 'Still at partner hospital, 1 hour', 'Cannot come in today'].map(t => '<button class="chipb" data-msg="' + t + '">' + t + '</button>').join('') + '</div><p class="small muted mt12">The front desk is notified right away and can inform waiting patients.</p>'); m.onclick = e => { const b = e.target.closest('[data-msg]'); if (b) { notify(ME.name + ': ' + b.dataset.msg, ['frontdesk', 'owner']); audit('Sent status: ' + b.dataset.msg); closeModal(); toast('Front desk notified'); } }; }
});

/* ===== Doctor: consultation ===== */
VIEWS.consult = (el, args) => {
  const v = DB.visits.find(x => x.id === args[0]); if (!v) { el.innerHTML = '<div class="card">Visit not found.</div>'; return; }
  if (ME.role === 'doctor' && v.status === 'Waiting') { v.status = 'In consult'; v.called = { k: 'clinic', t: Date.now() }; DB.lastCall = { q: v.queue, room: 'Clinic - ' + doc(v.doc).name, t: Date.now() }; audit('Started consult ' + v.vno); saveDB(); }
  const p = pat(v.patient), d = doc(v.doc), n = v.note || {}, vt = v.vitals || {};
  const prev = DB.visits.filter(x => x.patient === p.id && x.id !== v.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const orders = DB.services.filter(s => s.dept !== 'clinic');
  const have = new Set(v.items.map(i => i.svc));
  const meds = DB.items.filter(i => i.kind === 'med');
  const dxq = ['Acute upper respiratory infection', 'Essential hypertension', 'Type 2 diabetes mellitus', 'Urinary tract infection', 'Normal pregnancy, supervised', 'Acute gastroenteritis', 'Allergic rhinitis', 'Bronchial asthma'];
  const ro = v.status === 'Completed';
  el.innerHTML = '<a class="small flex mb12" href="#/app/today">' + ic('back') + 'My Day</a><div class="ws"><div class="col">' +
    '<div class="card pt-card"><div class="flex"><div class="av" style="width:48px;height:48px;background:' + (p.sex === 'F' ? '#be185d' : '#1d4ed8') + '">' + initials(pname(p)) + '</div><div><div class="nm">' + esc(pname(p)) + '</div><div class="small muted">' + ageTxt(p.bdate) + ' &middot; ' + (p.sex === 'F' ? 'Female' : 'Male') + ' &middot; ' + v.queue + '</div></div></div><div class="chips mt12">' + (p.allergies !== 'None known' ? '<span class="bd r">Allergy: ' + esc(p.allergies) + '</span>' : '<span class="bd">No known allergy</span>') + (p.history !== 'None' ? '<span class="bd a">' + esc(p.history) + '</span>' : '') + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + '</div><dl class="kv mt12"><dt>Complaint</dt><dd>' + esc(v.complaint || '-') + '</dd><dt>Payer</dt><dd>' + v.payer + '</dd></dl><a class="btn sm mt12" href="#/app/patient/' + p.id + '">Full chart</a></div>' +
    '<div class="card"><div class="card-h"><h3>Vitals</h3><span class="xs muted">Taken by nurse</span></div><div class="grid3" id="vit">' + [['bp', 'BP'], ['hr', 'HR'], ['rr', 'RR'], ['temp', 'Temp'], ['wt', 'Wt kg'], ['ht', 'Ht cm']].map(x => '<div class="fld"><label>' + x[1] + '</label><input class="inp" name="' + x[0] + '" value="' + esc(vt[x[0]] || '') + '"' + (ro ? ' disabled' : '') + '></div>').join('') + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>Previous visits</h3></div><div class="tl">' + (prev.length ? prev.map(x => '<div class="tl-i"><b class="small">' + fdate(x.date) + '</b><div class="xs muted">' + (x.doc ? doc(x.doc).short : 'Walk-in') + ' &middot; ' + esc((x.note && x.note.a) || x.complaint || '') + '</div></div>').join('') : '<div class="small muted">First visit.</div>') + '</div></div></div>' +
    '<div class="col"><div class="card"><div class="card-h"><h3>Consultation notes</h3><div class="seg" id="ctype"><button class="' + (v.tele ? '' : 'on') + '" data-t="0">In clinic</button><button class="' + (v.tele ? 'on' : '') + '" data-t="1">Teleconsult</button></div></div><div class="grid2" id="soap">' + [['s', 'Subjective'], ['o', 'Objective / PE'], ['a', 'Assessment / diagnosis'], ['p', 'Plan']].map(x => '<div class="fld"><label>' + x[1] + '</label><textarea class="inp" name="' + x[0] + '" rows="3"' + (ro ? ' disabled' : '') + '>' + esc(n[x[0]] || '') + '</textarea></div>').join('') + '</div><div class="chips mt8">' + dxq.map(x => '<button class="chipb" data-act="dx" data-t="' + x + '">' + x + '</button>').join('') + '</div></div>' +
    (p.prenatal && d.id === 'D1' ? '<div class="card"><div class="card-h"><h3>' + ic('baby') + ' Prenatal record</h3></div>' + prenatalBlock(p, !ro) + '</div>' : '') +
    (p.growth && d.id === 'D2' ? '<div class="card"><div class="card-h"><h3>Growth and immunization</h3></div>' + growthBlock(p, !ro) + '</div>' : '') +
    '<div class="card"><div class="card-h"><h3>Request lab and diagnostics</h3><span class="xs muted">Goes straight to the lab and diagnostics worklist</span></div><div class="chips">' + orders.map(s => '<button class="chipb' + (have.has(s.id) ? ' on' : '') + '" data-act="ord" data-s="' + s.id + '"' + (have.has(s.id) ? ' disabled' : '') + '>' + s.name + '</button>').join('') + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>Prescription</h3><span class="xs muted">From pharmacy stock</span></div><div id="rxl">' + rxTable(v, ro) + '</div>' + (ro ? '' : '<div class="grid4 mt12" id="rxf"><select class="inp" name="item">' + meds.map(i => '<option value="' + i.id + '">' + i.name + ' (' + stockOf(i) + ')</option>').join('') + '</select><input class="inp" name="dose" placeholder="Dose e.g. 1 tab"><input class="inp" name="freq" placeholder="e.g. 3x a day"><div class="flex"><input class="inp" name="dur" placeholder="Days" style="width:70px"><input class="inp" name="qty" placeholder="Qty" style="width:70px"><button class="btn" data-act="rxadd">' + ic('plus') + '</button></div></div>') + '</div>' +
    '<div class="card flex wrap between"><div class="flex wrap"><button class="btn" data-act="rxprint">' + ic('print') + 'Print Rx</button><button class="btn" data-act="medcert">' + ic('doc') + 'Medical certificate</button>' + (v.tele ? '<button class="btn" data-act="rxsend">' + ic('send') + 'Send Rx to patient</button>' : '') + '</div>' + (ro ? '<span class="bd g">Consultation completed</span>' : '<div class="flex"><button class="btn" data-act="csave">Save</button><button class="btn pri" data-act="cdone">' + ic('check') + 'Complete consultation</button></div>') + '</div></div></div>';
  ACT._v = v;
  $('#ctype').onclick = e => { const b = e.target.closest('[data-t]'); if (!b || ro) return; v.tele = b.dataset.t === '1'; saveConsult(v); renderApp('consult', [v.id]); };
};
function rxTable(v, ro) { return v.rx.length ? table([['Medicine'], ['Sig'], ['Qty'], ['']], v.rx.map((r, i) => '<tr><td class="b">' + esc(r.name) + '</td><td>' + esc(r.dose + ', ' + r.freq + ', ' + r.dur) + '</td><td>' + r.qty + '</td><td class="right">' + (ro ? '' : '<button class="btn sm ghost danger" data-act="rxdel" data-i="' + i + '">' + ic('x') + '</button>') + '</td></tr>')) : '<div class="muted small">No medicines yet.</div>'; }
function saveConsult(v) {
  $$('#vit input').forEach(i => v.vitals[i.name] = i.value);
  $$('#soap textarea').forEach(t => v.note[t.name] = t.value);
  saveDB();
}
function rxDoc(v) {
  const p = pat(v.patient), d = doc(v.doc);
  return '<div class="doc" style="max-width:520px;margin:auto"><div class="doc-h">' + brandMark(40) + '<div class="grow"><b>' + d.name + '</b><div style="font-size:11.5px;color:#555">' + d.spec + '<br>Vitalis Health Station &middot; ' + CLINIC.phone + '</div></div></div><table><tr><td>Patient: <b>' + esc(pname(p)) + '</b></td><td>Age/Sex: <b>' + ageTxt(p.bdate) + ' / ' + p.sex + '</b></td></tr><tr><td colspan="2">Date: <b>' + fdate(v.date) + '</b> &nbsp; Address: ' + esc(p.address) + '</td></tr></table><div style="font-size:34px;font-weight:800;color:#0B3D2E;margin:10px 0">&#8478;</div>' + (v.rx.length ? v.rx.map((r, i) => '<div style="margin-bottom:10px"><b>' + (i + 1) + '. ' + esc(r.name) + '</b> &nbsp; #' + r.qty + '<div style="padding-left:16px">Sig: ' + esc(r.dose + ', ' + r.freq + ' for ' + r.dur) + '</div></div>').join('') : '<div style="color:#999">No medicines.</div>') + '<div class="sig"><div style="flex:0 0 220px;margin-left:auto">' + d.name + '<br>License no. 0123456 &middot; PTR no. 7654321</div></div><div style="font-size:10.5px;color:#888;margin-top:10px">Verification code <span class="vcode">' + verifyCode({ ref: v.vno, svc: 'RX' }) + '</span></div></div>';
}
Object.assign(ACT, {
  dx: a => { const t = $('#soap [name=a]'); t.value = t.value ? t.value + '; ' + a.dataset.t : a.dataset.t; },
  ord: a => { const v = ACT._v; if (v.items.some(i => i.svc === a.dataset.s)) return; v.items.push({ id: uid('I'), svc: a.dataset.s, dept: svc(a.dataset.s).dept, status: 'Ordered' }); a.classList.add('on'); a.disabled = true; notify('New ' + deptName(svc(a.dataset.s).dept).toLowerCase() + ' request from ' + ME.name + ': ' + svc(a.dataset.s).name + ' (' + v.queue + ')', [svc(a.dataset.s).dept === 'lab' ? 'medtech' : 'radtech']); audit('Requested ' + svc(a.dataset.s).name + ' for ' + v.vno); saveDB(); toast(svc(a.dataset.s).name + ' requested'); },
  rxadd: () => { const v = ACT._v, f = $('#rxf'), g = n => $('[name=' + n + ']', f).value; const it = item(g('item')); v.rx.push({ item: it.id, name: it.name, dose: g('dose') || '1 ' + it.unit, freq: g('freq') || 'As directed', dur: (g('dur') || '7') + ' days', qty: +g('qty') || 10, disp: false }); saveConsult(v); $('#rxl').innerHTML = rxTable(v, false); $$('input', f).forEach(i => i.value = ''); },
  rxdel: a => { const v = ACT._v; v.rx.splice(+a.dataset.i, 1); saveDB(); $('#rxl').innerHTML = rxTable(v, false); },
  rxprint: () => { const v = ACT._v; saveConsult(v); modal('Prescription preview', '<div id="rxd">' + rxDoc(v) + '</div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#rxd .doc\')">' + ic('print') + 'Print / Save as PDF</button>' }); },
  rxsend: () => { toast('E-prescription sent to ' + pat(ACT._v.patient).mobile); audit('Sent e-prescription for ' + ACT._v.vno); },
  medcert: () => { const v = ACT._v, p = pat(v.patient), d = doc(v.doc); saveConsult(v); modal('Medical certificate', '<div id="mcd"><div class="doc"><div class="doc-h">' + brandMark(40) + '<div><b>Vitalis Health Station</b><div style="font-size:11.5px;color:#555">' + CLINIC.address + '</div></div></div><h3 style="text-align:center;letter-spacing:.1em;margin:14px 0">MEDICAL CERTIFICATE</h3><p>' + fdate(v.date) + '</p><p>This is to certify that <b>' + esc(pname(p)) + '</b>, ' + age(p.bdate) + ' years old, of ' + esc(p.address) + ', was seen and examined at this clinic on ' + fdate(v.date) + ' with the following diagnosis:</p><p style="padding-left:20px"><b>' + esc(v.note.a || '________________') + '</b></p><p>Recommendation: ' + esc(v.note.p || 'Rest and follow-up as advised.') + '</p><p>This certificate is issued upon the request of the patient for whatever purpose it may serve, except for medico-legal purposes.</p><div class="sig"><div style="flex:0 0 240px;margin-left:auto">' + d.name + '<br>License no. 0123456</div></div></div></div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#mcd .doc\')">' + ic('print') + 'Print / Save as PDF</button>' }); },
  csave: () => { saveConsult(ACT._v); toast('Saved'); },
  cdone: () => {
    const v = ACT._v; saveConsult(v);
    v.items.filter(i => i.dept === 'clinic').forEach(i => i.status = 'Done');
    const pendingTests = v.items.some(i => i.dept !== 'clinic' && i.status !== 'Released');
    v.status = pendingTests ? 'For tests' : 'For billing';
    if (v.rx.length) notify('Prescription for ' + pname(pat(v.patient)) + ' (' + v.queue + ') ready to dispense', ['pharmacist']);
    audit('Completed consultation ' + v.vno); saveDB();
    toast('Consultation completed. Patient sent ' + (pendingTests ? 'for tests' : 'to billing'));
    go('#/app/today');
  }
});

/* ===== Doctor: schedule ===== */
let CALM = 0;
VIEWS.mysched = (el) => {
  const d = doc(ME.doc), T = T0();
  const base = new Date(T + 'T00:00:00'); base.setDate(1); base.setMonth(base.getMonth() + CALM);
  const y = base.getFullYear(), mo = base.getMonth(), first = base.getDay(), dim = new Date(y, mo + 1, 0).getDate();
  let cells = DOW.map(x => '<div class="dh">' + x + '</div>').join('');
  for (let i = 0; i < first; i++) cells += '<div></div>';
  for (let k = 1; k <= dim; k++) {
    const iso = y + '-' + String(mo + 1).padStart(2, '0') + '-' + String(k).padStart(2, '0'), dw = dowOf(iso);
    const on = !!d.sched[dw], blk = d.blocked.includes(iso), n = DB.appts.filter(a => a.doc === d.id && a.date === iso && a.status === 'Booked').length;
    cells += '<div class="dc' + (on ? '' : ' off') + (blk ? ' blk' : '') + (iso === T ? ' today' : '') + '" data-act="blk" data-d="' + iso + '"' + (!on || iso < T ? ' style="pointer-events:none"' : '') + '><div class="n">' + k + '</div>' + (blk ? '<div class="xs" style="color:var(--red)">Out</div>' : on ? '<div class="xs muted">' + (n ? n + ' booked' : 'Clinic') + '</div>' : '') + '</div>';
  }
  el.innerHTML = pgHead('My Schedule', 'Tap a clinic day to mark yourself out (for example, at a partner hospital). Online booking closes that day automatically.', '') +
    '<div class="ws ws-21"><div class="card"><div class="card-h"><button class="btn sm" data-act="calm" data-d="-1">' + ic('back') + '</button><h3>' + MON[mo] + ' ' + y + '</h3><button class="btn sm" data-act="calm" data-d="1">' + ic('arrow') + '</button></div><div class="cal">' + cells + '</div><div class="legend mt12"><span><i class="dot" style="background:var(--em)"></i>Clinic day</span><span><i class="dot" style="background:var(--red)"></i>Out</span><span><i class="dot" style="background:var(--line)"></i>No clinic</span></div></div>' +
    '<div class="card"><div class="card-h"><h3>Weekly clinic hours</h3></div>' + [1, 2, 3, 4, 5, 6].map(k => '<div class="li"><b style="width:44px">' + DOW[k] + '</b><span class="grow small">' + (d.sched[k] || '<span class="muted">No clinic</span>') + '</span></div>').join('') + '<p class="small muted mt12">To change weekly hours, ask the front desk or owner. Day-off changes here are instant.</p></div></div>';
};
Object.assign(ACT, {
  calm: a => { CALM += +a.dataset.d; renderApp('mysched', []); },
  blk: a => {
    const d = doc(ME.doc), iso = a.dataset.d, i = d.blocked.indexOf(iso);
    if (i >= 0) { d.blocked.splice(i, 1); toast('You are back in clinic on ' + fdate(iso)); audit('Unblocked ' + iso); }
    else { d.blocked.push(iso); const n = DB.appts.filter(x => x.doc === d.id && x.date === iso && x.status === 'Booked').length; notify(d.name + ' is out on ' + fdate(iso) + (n ? '. ' + n + ' booked patients need to be moved.' : '.'), ['frontdesk', 'owner']); toast('Marked out on ' + fdate(iso) + '. Front desk notified.'); audit('Blocked ' + iso); }
    saveDB(); renderApp('mysched', []);
  }
});

/* ===== Doctor: earnings ===== */
VIEWS.earnings = (el) => {
  const d = doc(ME.doc), R = rngFactory(d.id.charCodeAt(1) * 77), T = T0();
  const days = []; for (let i = -364; i < 0; i++) { const iso = addDays(T, i); const on = d.dept === 'clinic' ? !!d.sched[dowOf(iso)] && !d.blocked.includes(iso) : dowOf(iso) !== 0; days.push({ iso, amt: on ? Math.round(d.dept === 'clinic' ? d.pf * (5 + Math.floor(R() * 9)) : 1500 + R() * 2500) : 0 }); }
  const today = pfToday(d.id), d30 = sum(days.slice(-30), x => x.amt) + today, yr = sum(days.filter(x => x.iso.slice(0, 4) === T.slice(0, 4)), x => x.amt) + today;
  const last14 = days.slice(-13).concat([{ iso: T, amt: today }]);
  const cut = []; for (let k = 0; k < 6; k++) { const end = addDays(T, -15 * k - (k ? 0 : 0)); const amt = sum(days.slice(Math.max(0, 364 - 15 * (k + 1)), 364 - 15 * k), x => x.amt); cut.push({ p: fdateS(addDays(end, -14)) + ' - ' + fdateS(end), amt, st: k === 0 ? 'In progress' : k === 1 ? 'For release' : 'Released' }); }
  el.innerHTML = pgHead('My Earnings', (d.dept === 'clinic' ? 'Professional fees (' + peso0(d.pf) + ' per consultation)' : 'Reader fees (' + Math.round(d.readerFee * 100) + '% of each signed result)') + '. Only you and the owner can see this.', '') +
    '<div class="grid3 mb12 kgrid">' + [['Today', today], ['Last 30 days', d30], ['This year', yr]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + k[1] + '" data-fmt="peso">0</div></div>').join('') + '</div>' +
    '<div class="grid2"><div class="card"><div class="card-h"><h3>Last 14 days</h3></div><div class="chart" style="height:200px">' + barChart(last14.map(x => fdateS(x.iso).split(' ')[1]), [{ name: 'PF', color: '#16A34A', data: last14.map(x => x.amt) }], { money: 1 }) + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>Payouts</h3><span class="xs muted">Every 15 days</span></div>' + table([['Period'], ['Amount', 'num'], ['Status']], cut.map(c => '<tr><td>' + c.p + '</td><td class="num b">' + peso(c.amt) + '</td><td>' + statusBadge(c.st === 'Released' ? 'Paid' : c.st === 'For release' ? 'Approved' : 'Pending').replace('Paid', 'Released').replace('Approved', 'For release').replace('Pending', 'In progress') + '</td></tr>')) + '</div></div>';
};

/* ===== Queue TV (inside system) ===== */
VIEWS.tv = (el) => {
  el.innerHTML = pgHead('Queue TV Display', 'Plug a TV into the front desk computer and open the display in full screen.', '<a class="btn pri" href="#/tvdisplay" target="_blank">' + ic('tv') + 'Open TV display</a>') +
    '<div class="card"><p>The display shows <b>Now serving</b> and <b>Next</b> for the Clinic, Laboratory and Diagnostics, with a chime each time a number is called from the front desk, a doctor\'s screen, the lab or diagnostics.</p><ol class="small muted"><li>Open the TV display in a new window and drag it to the TV screen.</li><li>Press F11 (Windows) or Control + Command + F (Mac) for full screen.</li><li>Click "Click to enable sound" once.</li></ol></div>';
};
/* ===== Laboratory & Diagnostics ===== */
let LABTAB = 'work', IMGTAB = 'work';
function refreshVisit(v) {
  const clinicDone = v.items.filter(i => i.dept === 'clinic').every(i => i.status === 'Done') || !v.doc;
  const testsDone = v.items.filter(i => i.dept !== 'clinic').every(i => i.status === 'Released');
  if (v.status === 'For tests' && testsDone && clinicDone) v.status = 'For billing';
  if (v.status === 'For tests' && !v.doc && !v.bill) v.status = 'For tests';
}
function tat(v, it) { if (!it.result || !it.result.at) return '-'; const st = parseRange(v.time + ' - ' + v.time); const at = it.result.at.split(' ')[1]; if (!st || !at) return '-'; const [h, m] = at.split(':').map(Number); const mins = h * 60 + m - st[0]; return mins > 0 ? (mins >= 60 ? Math.floor(mins / 60) + 'h ' : '') + (mins % 60) + 'm' : '-'; }
function workView(el, dept) {
  const isLab = dept === 'lab', tab = isLab ? LABTAB : IMGTAB, T = T0();
  const all = (isLab ? labItems() : imgItems()).filter(x => x.v.date === T || x.it.status !== 'Released');
  const sets = { work: all.filter(x => ['Ordered', 'In progress'].includes(x.it.status)), sign: all.filter(x => x.it.status === 'For sign-off'), done: all.filter(x => x.it.status === 'Released' && x.v.date === T) };
  const rows = sets[tab].map(x => {
    const p = pat(x.v.patient), s = svc(x.it.svc);
    let act = '';
    if (x.it.status === 'Ordered') act = '<button class="btn sm" data-act="wcall" data-v="' + x.v.id + '" data-d="' + dept + '">' + ic('bell') + 'Call</button> <button class="btn sm pri" data-act="wstart" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + (isLab ? 'Collect specimen' : 'Start exam') + '</button>';
    if (x.it.status === 'In progress') act = '<button class="btn sm pri" data-act="wenc" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + (isLab ? 'Encode result' : 'Write report') + '</button>';
    if (x.it.status === 'For sign-off') act = '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">Preview</button>';
    if (x.it.status === 'Released') act = '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + ic('print') + 'Print</button>';
    return '<tr><td class="qno">' + (x.v.queue || '-') + '</td><td>' + patientCell(p) + '</td><td><div class="b">' + s.name + '</div><div class="xs muted">' + (s.mod || s.code) + '</div></td><td class="small">' + (x.v.doc ? doc(x.v.doc).name : 'Walk-in') + (x.v.company ? '<div class="xs"><span class="bd">APE</span></div>' : '') + '</td><td>' + statusBadge(x.it.status) + '</td><td class="small">' + tat(x.v, x.it) + '</td><td class="right nowrap">' + act + '</td></tr>';
  });
  const cons = DB.items.filter(i => i.kind === 'cons' && i.dept === (isLab ? 'Laboratory' : 'Diagnostics'));
  el.innerHTML = pgHead(isLab ? 'Laboratory' : 'Diagnostics', isLab ? 'Specimen collection, result encoding and pathologist sign-off.' : 'X-ray, ultrasound, ECG and 2D echo with radiologist reading.', '<a class="btn" href="#/app/equipment">' + ic('wrench') + 'Equipment</a>') +
    '<div class="grid3 mb12 kgrid">' + [['work', 'Worklist', '#2563eb'], ['sign', 'For sign-off', '#d97706'], ['done', 'Released today', '#16A34A']].map(k => '<div class="card kpi" style="cursor:pointer;' + (tab === k[0] ? 'border-color:' + k[2] : '') + '" data-act="wtab" data-t="' + k[0] + '" data-d="' + dept + '"><div class="lbl">' + k[1] + '</div><div class="val" style="color:' + k[2] + '" data-count="' + sets[k[0]].length + '">0</div></div>').join('') + '</div>' +
    '<div class="card mb12">' + table([['Queue'], ['Patient'], ['Exam'], ['Requested by'], ['Status'], ['TAT'], ['', 'right']], rows, { cards: 1, empty: 'All caught up.' }) + '</div>' +
    '<div class="card"><div class="card-h"><h3>' + (isLab ? 'Laboratory' : 'Diagnostics') + ' consumables</h3><span class="xs muted">Deducted automatically per exam</span></div><div class="grid4">' + cons.map(c => { const s = stockOf(c), pct = Math.min(100, s / (c.reorder * 3) * 100); return '<div><div class="flex between small"><span class="b">' + c.name + '</span><span class="' + (s <= c.reorder ? 'bd r' : 'muted') + '">' + s + ' ' + c.unit + '</span></div><div class="pbar mt8"><i style="width:' + pct + '%;background:' + (s <= c.reorder ? 'var(--red)' : 'var(--em)') + '"></i></div></div>'; }).join('') + '</div></div>';
}
VIEWS.lab = el => workView(el, 'lab');
VIEWS.imaging = el => workView(el, 'imaging');
Object.assign(ACT, {
  wtab: a => { if (a.dataset.d === 'lab') LABTAB = a.dataset.t; else IMGTAB = a.dataset.t; renderApp(CUR.mod, CUR.args); },
  wcall: a => { const v = DB.visits.find(x => x.id === a.dataset.v); v.called = { k: a.dataset.d, t: Date.now() }; DB.lastCall = { q: v.queue, room: a.dataset.d === 'lab' ? 'Laboratory Window' : 'Diagnostics Room', t: Date.now() }; saveDB(); toast(v.queue + ' called on the TV display'); },
  wstart: a => {
    const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc);
    it.status = 'In progress'; it.started = nowTime();
    const used = (s.cons || []).map(c => { consume(c[0], c[1]); return c[1] + ' ' + item(c[0]).unit + ' ' + item(c[0]).name; });
    audit((s.dept === 'lab' ? 'Collected specimen' : 'Started exam') + ' ' + s.code + ' for ' + v.vno); saveDB();
    toast('Started. Used: ' + used.join(', ')); renderApp(CUR.mod, CUR.args);
  },
  wenc: a => {
    const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc), p = pat(v.patient);
    const body = s.fields ? '<div class="grid2">' + s.fields.map((f, i) => '<div class="fld"><label>' + f.n + (f.unit ? ' (' + f.unit + ')' : '') + (f.lo != null ? ' <span class="muted">ref ' + f.lo + ' - ' + f.hi + '</span>' : '') + '</label><input class="inp" name="f' + i + '" data-lo="' + (f.lo ?? '') + '" data-hi="' + (f.hi ?? '') + '"></div>').join('') + '</div><button type="button" class="btn sm mt12" id="fillnorm">Fill sample normal values</button>' :
      '<div class="fld"><label>Findings and impression</label><textarea class="inp" name="text" rows="9">' + esc(s.tpl) + '</textarea></div><div class="fld mt12"><label>Attach images (X-ray, ultrasound stills, ECG strip)</label><input class="inp" type="file" accept="image/*,.pdf,.dcm" multiple></div>';
    const m = modal((s.fields ? 'Encode result: ' : 'Write report: ') + s.name, '<div class="mb12">' + patientCell(p) + '</div><form id="encf">' + body + '</form>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="encok">Submit for sign-off</button>' });
    const fn = $('#fillnorm', m); if (fn) fn.onclick = () => { s.fields.forEach((f, i) => { const inp = $('[name=f' + i + ']', m); inp.value = f.lo != null ? (+(f.lo + (f.hi - f.lo) * 0.45).toFixed(f.hi < 2 ? 3 : 1)) : ({ Color: 'Yellow', Transparency: 'Clear', Protein: 'Negative', Glucose: 'Negative', Consistency: 'Formed', 'Ova/Parasites': 'None seen', Result: 'Negative' }[f.n] || 'Normal'); inp.dispatchEvent(new Event('input')); }); };
    m.addEventListener('input', e => { const t = e.target; if (t.dataset.lo === '' || t.dataset.lo == null) return; const n = parseFloat(t.value); t.style.color = !isNaN(n) && (n < +t.dataset.lo || n > +t.dataset.hi) ? 'var(--red)' : ''; t.style.fontWeight = t.style.color ? 700 : ''; });
    $('#encok', m).onclick = () => {
      const f = $('#encf', m);
      it.result = s.fields ? { values: s.fields.map((_, i) => f['f' + i].value), by: ME.name, at: T0() + ' ' + new Date().toTimeString().slice(0, 5) } : { text: f.text.value, by: ME.name, at: T0() + ' ' + new Date().toTimeString().slice(0, 5) };
      it.status = 'For sign-off';
      notify(s.name + ' for ' + pname(p) + ' is ready for sign-off', ['owner', s.dept === 'lab' ? 'D6' : 'D5']);
      audit('Encoded ' + s.code + ' for ' + v.vno); saveDB(); closeModal(); toast('Sent to ' + (s.dept === 'lab' ? 'pathologist' : 'radiologist') + ' for sign-off'); renderApp(CUR.mod, CUR.args);
    };
  }
});

/* ===== Results & sign-off ===== */
function signoffCards(list) {
  return list.length ? table([['Patient'], ['Exam'], ['Performed by'], ['', 'right']], list.map(x => '<tr><td>' + patientCell(pat(x.v.patient)) + '</td><td><div class="b">' + svc(x.it.svc).name + '</div><div class="xs muted">' + x.v.vno + '</div></td><td class="small">' + esc(x.it.result.by) + '</td><td class="right nowrap"><button class="btn sm pri" data-act="sign" data-v="' + x.v.id + '" data-i="' + x.it.id + '">Review and sign</button></td></tr>'), { cards: 1 }) : '<div class="muted small">Nothing waiting for sign-off.</div>';
}
VIEWS.results = (el) => {
  const so = ME.role === 'doctor' && !['D5', 'D6'].includes(ME.doc) ? [] : signoffList();
  const T = T0();
  let rel = labItems().concat(imgItems()).filter(x => x.it.status === 'Released' && x.v.date >= addDays(T, -7));
  if (ME.role === 'doctor' && !['D5', 'D6'].includes(ME.doc)) rel = labItems().concat(imgItems()).filter(x => x.v.doc === ME.doc && x.it.status === 'Released');
  if (ME.role === 'medtech') rel = rel.filter(x => x.it.dept === 'lab'); if (ME.role === 'radtech') rel = rel.filter(x => x.it.dept === 'imaging');
  el.innerHTML = pgHead('Results & Sign-off', 'Results are released to patients online only after sign-off. Every result carries a verification code.', '') +
    (ME.role !== 'doctor' || ['D5', 'D6'].includes(ME.doc) ? '<div class="card mb12"><div class="card-h"><h3>Waiting for sign-off</h3><span class="bd a">' + so.length + '</span></div>' + signoffCards(so) + '</div>' : '') +
    '<div class="card"><div class="card-h"><h3>' + (ME.role === 'doctor' && !['D5', 'D6'].includes(ME.doc) ? 'Results of my patients' : 'Released in the last 7 days') + '</h3></div>' + table([['Date'], ['Patient'], ['Exam'], ['Ref.'], ['Signed by'], ['', 'right']], rel.sort((a, b) => b.v.date.localeCompare(a.v.date)).map(x => '<tr><td class="nowrap">' + fdateS(x.v.date) + '</td><td>' + esc(pname(pat(x.v.patient))) + '</td><td>' + svc(x.it.svc).name + '</td><td class="b">' + x.it.ref + '</td><td class="small">' + esc(x.it.signed || '') + '</td><td class="right nowrap"><button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button> <button class="btn sm" data-act="sendres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + ic('send') + '</button></td></tr>'), { cards: 1 }) + '</div>';
};
Object.assign(ACT, {
  sign: a => {
    const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc);
    const signer = s.dept === 'lab' ? doc('D6').name : doc('D5').name;
    modal('Review and sign', '<div id="sdoc">' + resultDoc(v, it) + '</div><div class="fld mt12"><label>Remarks (optional)</label><input class="inp" id="srem"></div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn danger" id="sret">Return for correction</button><button class="btn pri" id="sok">' + ic('check') + 'Sign and release as ' + signer + '</button>', onOpen: m => {
      $('#sret', m).onclick = () => { it.status = 'In progress'; audit('Returned ' + s.code + ' for correction'); saveDB(); closeModal(); toast('Returned to ' + (s.dept === 'lab' ? 'laboratory' : 'diagnostics')); renderApp(CUR.mod, CUR.args); };
      $('#sok', m).onclick = () => {
        it.status = 'Released'; it.signed = signer; it.ref = 'R-' + (DB.seq.ref++); it.releasedAt = Date.now();
        refreshVisit(v);
        if (v.doc) notify('New result: ' + s.name + ' for ' + pname(pat(v.patient)), [v.doc]);
        audit('Signed and released ' + s.code + ' ' + it.ref); saveDB(); closeModal();
        toast('Released. Patient can view it online with ' + it.ref); renderApp(CUR.mod, CUR.args);
      };
    } });
  },
  sendres: a => { const v = DB.visits.find(x => x.id === a.dataset.v), p = pat(v.patient); toast('Result link sent to ' + p.mobile); audit('Sent result to patient ' + pname(p)); }
});

/* ===== Billing & cashier ===== */
function billLines(v) {
  const p = pat(v.patient); const lines = [];
  if (v.pkg) {
    const pk = DB.packages.find(x => x.id === v.pkg), comp = pk.items.filter(i => v.items.some(x => x.svc === i)), full = sum(comp, i => svc(i).price);
    comp.forEach(i => lines.push({ desc: svc(i).name + ' (package)', dept: svc(i).dept, amt: Math.round(svc(i).price / full * pk.price), disc: true }));
    v.items.filter(i => !pk.items.includes(i.svc)).forEach(i => lines.push({ desc: svc(i.svc).name, dept: i.dept, amt: svc(i.svc).price, disc: true }));
  } else v.items.forEach(i => lines.push({ desc: svc(i.svc).name, dept: i.dept, amt: svc(i.svc).price, disc: true }));
  v.rx.forEach(r => { const it = item(r.item); lines.push({ desc: r.name + ' x ' + r.qty, dept: 'pharmacy', amt: it.price * r.qty, disc: !!it.disc, rx: true }); });
  return lines;
}
VIEWS.billing = (el, args) => {
  const T = T0();
  if (args[0]) return billBuilder(el, DB.visits.find(v => v.id === args[0]));
  const due = DB.visits.filter(v => !v.bill && (v.status === 'For billing' || (v.date === T && v.status === 'For tests' && !v.doc)));
  const paid = DB.bills.filter(b => b.date === T);
  const byPayer = {}; paid.forEach(b => b.payers.forEach(p => byPayer[p.type] = (byPayer[p.type] || 0) + p.amount));
  el.innerHTML = pgHead('Billing & Cashier', 'One bill per visit for all departments. Split between cash, HMO, PhilHealth and company.', '<button class="btn" data-act="cashcount">' + ic('cash') + 'End-of-day cash count</button>') +
    '<div class="grid4 mb12 kgrid">' + ['Cash', 'HMO', 'PhilHealth', 'Company'].map(k => '<div class="card kpi"><div class="lbl">' + k + ' today</div><div class="val" data-count="' + (byPayer[k] || 0) + '" data-fmt="peso">0</div></div>').join('') + '</div>' +
    '<div class="card mb12"><div class="card-h"><h3>Waiting for payment</h3><span class="bd a">' + due.length + '</span></div>' + table([['Queue'], ['Patient'], ['Services'], ['Payer'], ['Estimate', 'num'], ['', 'right']], due.map(v => '<tr><td class="qno">' + v.queue + '</td><td>' + patientCell(pat(v.patient)) + '</td><td>' + svcChips(v) + (v.rx.length ? ' <span class="bd v">Rx</span>' : '') + '</td><td>' + v.payer + '</td><td class="num b">' + peso(sum(billLines(v), l => l.amt)) + '</td><td class="right"><a class="btn sm pri" href="#/app/billing/' + v.id + '">Open bill</a></td></tr>'), { cards: 1, empty: 'No patients waiting for payment.' }) + '</div>' +
    '<div class="card"><div class="card-h"><h3>Bills today</h3></div>' + table([['Bill no.'], ['Patient'], ['Time'], ['Paid by'], ['Total', 'num'], ['']], paid.map(b => '<tr class="click" data-act="rcpt" data-id="' + b.id + '"><td class="b">' + b.no + '</td><td>' + esc(pname(pat(b.patient))) + '</td><td>' + (b.paidAt || '').split(' ')[1] + '</td><td>' + b.payers.map(p => '<span class="bd">' + p.type + '</span>').join(' ') + '</td><td class="num">' + peso(sum(b.lines, l => l[2]) - (b.disc || 0)) + '</td><td>' + statusBadge(b.status) + '</td></tr>')) + '</div>';
};
function billBuilder(el, v) {
  const p = pat(v.patient), lines = billLines(v);
  const gross = sum(lines, l => l.amt);
  const eligible = p.senior || p.pwd;
  el.innerHTML = '<a class="small flex mb12" href="#/app/billing">' + ic('back') + 'Billing</a>' + pgHead('Bill for ' + esc(pname(p)), v.vno + ' &middot; Queue ' + v.queue + ' &middot; ' + (v.doc ? doc(v.doc).name : 'Walk-in'), '') +
    '<div class="ws ws-bill"><div class="card">' + table([['Item'], ['Department'], ['Amount', 'num']], lines.map(l => '<tr><td>' + esc(l.desc) + (l.rx && !l.disc ? ' <span class="xs muted">(not discountable)</span>' : '') + '</td><td><span class="dot" style="background:' + deptColor(l.dept) + '"></span> ' + deptName(l.dept) + '</td><td class="num">' + peso(l.amt) + '</td></tr>')) +
    '<div class="flex between mt12"><label class="chk"><input type="checkbox" id="scd" ' + (eligible ? 'checked' : '') + '> Senior citizen / PWD discount 20% ' + (eligible ? '<span class="bd a">' + (p.senior ? 'Senior' : 'PWD') + ' ID on file</span>' : '') + '</label></div>' +
    (v.payer === 'Company' ? '<div class="mt12 bd bl" style="padding:8px 12px">Corporate APE: ' + DB.companies.find(c => c.id === v.company).name + '. Charged to the company billing statement.</div>' : '') + '</div>' +
    '<div class="card"><div class="col" id="bsum"></div></div></div>';
  const draw = () => {
    const sc = $('#scd').checked;
    const disc = sc ? Math.round(sum(lines.filter(l => l.disc), l => l.amt) * 0.2 * 100) / 100 : 0;
    const net = gross - disc;
    const nonMed = sum(lines.filter(l => !l.rx), l => l.amt) * (sc ? 0.8 : 1);
    let def = { Cash: net, HMO: 0, PhilHealth: 0, Company: 0 };
    if (v.payer === 'HMO') def = { Cash: net - nonMed, HMO: nonMed, PhilHealth: 0, Company: 0 };
    if (v.payer === 'Company') def = { Cash: net - nonMed, HMO: 0, PhilHealth: 0, Company: nonMed };
    if (v.payer === 'PhilHealth') def = { Cash: Math.max(0, net - 500), HMO: 0, PhilHealth: Math.min(500, net), Company: 0 };
    $('#bsum').innerHTML = '<div class="flex between"><span class="muted">Subtotal</span><b>' + peso(gross) + '</b></div><div class="flex between"><span class="muted">Discount</span><b style="color:var(--red)">- ' + peso(disc) + '</b></div><div class="flex between" style="font-size:18px;border-top:1px solid var(--line);padding-top:10px"><b>Total</b><b>' + peso(net) + '</b></div>' +
      '<div class="b mt8">Who pays</div>' + ['Cash', 'HMO', 'PhilHealth', 'Company'].map(k => '<div class="flex"><span style="width:90px" class="small">' + k + '</span><input class="inp" type="number" step="0.01" data-pay="' + k + '" value="' + def[k].toFixed(2) + '"></div>').join('') +
      '<div class="grid2"><select class="inp" id="bhmo">' + DB.hmos.map(h => '<option value="' + h.id + '"' + (v.hmo === h.id || (p.hmo && p.hmo.id === h.id) ? ' selected' : '') + '>' + h.name + '</option>').join('') + '</select><input class="inp" id="bloa" placeholder="LOA no." value="' + esc(v.loa || '') + '"></div>' +
      '<div class="flex"><span style="width:90px" class="small">Cash received</span><input class="inp" type="number" id="btend" placeholder="0.00"></div><div class="flex between small"><span class="muted">Change</span><b id="bchg">' + peso(0) + '</b></div><div id="berr" class="small" style="color:var(--red)"></div><button class="btn pri lg" id="bpay">' + ic('check') + 'Receive payment</button>';
    const chk = () => { const tot = sum($$('[data-pay]'), i => +i.value || 0); const cash = +$('[data-pay=Cash]').value || 0, t = +$('#btend').value || 0; $('#bchg').textContent = peso(Math.max(0, t - cash)); $('#berr').textContent = Math.abs(tot - net) > 0.5 ? 'Payer split must add up to ' + peso(net) + ' (now ' + peso(tot) + ')' : ''; return Math.abs(tot - net) <= 0.5; };
    $('#bsum').oninput = chk; chk();
    $('#bpay').onclick = () => {
      if (!chk()) return;
      const payers = $$('[data-pay]').map(i => ({ type: i.dataset.pay, amount: +i.value || 0 })).filter(x => x.amount > 0);
      const hm = $('#bhmo').value, loa = $('#bloa').value || 'LOA-' + Math.floor(100000 + Math.random() * 899999);
      payers.forEach(x => { if (x.type === 'HMO') { x.hmo = hm; x.loa = loa; } });
      const b = { id: uid('B'), no: 'BL-' + (DB.seq.bill++), visit: v.id, patient: p.id, date: T0(), lines: lines.map(l => [l.desc, l.dept, l.amt]), disc, payers, status: 'Paid', paidAt: T0() + ' ' + nowTime(), cashier: ME.name };
      DB.bills.push(b); v.bill = b.id; v.status = 'Completed';
      payers.forEach(x => { if (x.type === 'HMO') DB.claims.push({ id: uid('CL'), hmo: hm, patient: pname(p), amount: x.amount, loa, date: T0(), status: 'Pending', kind: 'HMO', bill: b.no }); if (x.type === 'PhilHealth') DB.claims.push({ id: uid('CL'), hmo: 'PHIC', patient: pname(p), amount: x.amount, loa: p.phic || 'PhilHealth', date: T0(), status: 'Pending', kind: 'PhilHealth', bill: b.no }); });
      if (v.rx.length) notify('Paid: release medicines for ' + pname(p) + ' (' + v.queue + ')', ['pharmacist']);
      if (v.company) { const c = DB.companies.find(x => x.id === v.company); }
      audit('Received payment ' + b.no + ' (' + payers.map(x => x.type).join(' + ') + ')'); saveDB();
      receiptModal(b); toast('Payment received');
      setTimeout(() => { if (!$('#modal')) go('#/app/billing'); }, 100);
      $('#modal').addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.id === 'modal') go('#/app/billing'); });
    };
  };
  $('#scd').onchange = draw; draw();
}
function receiptModal(b) {
  if (!b) return;
  const p = pat(b.patient), tot = sum(b.lines, l => l[2]);
  modal('Receipt ' + b.no, '<div id="rcp"><div class="doc" style="max-width:440px;margin:auto"><div class="doc-h">' + brandMark(38) + '<div><b>Vitalis Health Station</b><div style="font-size:11px;color:#555">' + CLINIC.address + '</div></div></div><div class="flex between" style="font-size:12px"><span>Bill no. <b>' + b.no + '</b></span><span>' + fdate(b.date) + ' ' + ((b.paidAt || '').split(' ')[1] || '') + '</span></div><div style="font-size:12px;margin:6px 0 10px">Patient: <b>' + esc(pname(p)) + '</b> (' + p.pid + ')</div><table>' + b.lines.map(l => '<tr><td>' + esc(l[0]) + '</td><td style="text-align:right">' + peso(l[2]) + '</td></tr>').join('') + (b.disc ? '<tr><td>Senior / PWD discount</td><td style="text-align:right">- ' + peso(b.disc) + '</td></tr>' : '') + '<tr><td><b>Total</b></td><td style="text-align:right"><b>' + peso(tot - (b.disc || 0)) + '</b></td></tr></table><div style="margin-top:10px;font-size:12px">' + b.payers.map(x => '<div class="flex between"><span>' + x.type + (x.hmo ? ' (' + hmo(x.hmo).name + ', ' + x.loa + ')' : '') + '</span><span>' + peso(x.amount) + '</span></div>').join('') + '</div><div style="font-size:11px;color:#777;margin-top:12px">Cashier: ' + esc(b.cashier) + '. View lab and imaging results online using the reference number printed on your result slip.</div></div></div>', { foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#rcp .doc\')">' + ic('print') + 'Print</button>' });
}
ACT.cashcount = () => {
  const T = T0(), cash = sum(DB.bills.filter(b => b.date === T), b => sum(b.payers.filter(p => p.type === 'Cash'), p => p.amount)) + sum(DB.sales.filter(s => s.date === T), s => s.total) + 5000;
  const dens = [1000, 500, 200, 100, 50, 20, 10, 5, 1];
  const m = modal('End-of-day cash count', '<p class="small muted">Count the cash drawer. Opening fund: ' + peso(5000) + '. Expected cash: <b>' + peso(cash) + '</b></p><div class="grid3">' + dens.map(d => '<div class="fld"><label>' + peso0(d) + '</label><input class="inp" type="number" min="0" data-den="' + d + '" placeholder="0"></div>').join('') + '</div><div class="flex between mt12"><span>Counted</span><b id="ccnt">' + peso(0) + '</b></div><div class="flex between"><span>Variance</span><b id="cvar"></b></div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="ccok">Close cashier</button>' });
  const calc = () => { const c = sum($$('[data-den]', m), i => (+i.value || 0) * +i.dataset.den); $('#ccnt', m).textContent = peso(c); const vr = c - cash; $('#cvar', m).innerHTML = '<span style="color:' + (Math.abs(vr) < 1 ? 'var(--em)' : 'var(--red)') + '">' + (vr >= 0 ? '+' : '') + peso(vr) + '</span>'; return c; };
  m.oninput = calc; calc();
  $('#ccok', m).onclick = () => { const c = calc(); DB.cashcounts.unshift({ date: T, by: ME.name, expected: cash, counted: c, t: nowTime() }); audit('Closed cashier: counted ' + peso(c)); saveDB(); closeModal(); toast('Cashier closed for today'); };
};

/* ===== HMO & PhilHealth ===== */
let HMOTAB = 'claims';
VIEWS.hmo = (el) => {
  const T = T0(), open = DB.claims.filter(c => c.status !== 'Paid');
  const bucket = c => { const d = Math.floor((new Date(T) - new Date(c.date)) / 864e5); return d <= 30 ? 0 : d <= 60 ? 1 : d <= 90 ? 2 : 3; };
  const payers = DB.hmos.map(h => h.id).concat(['PHIC']);
  const aging = payers.map(id => { const b = [0, 0, 0, 0]; open.filter(c => c.hmo === id).forEach(c => b[bucket(c)] += c.amount); return { id, b }; });
  const tabs = '<div class="tabs">' + [['claims', 'Claims'], ['aging', 'Aging'], ['statements', 'Billing statements']].map(t => '<button class="tab' + (HMOTAB === t[0] ? ' on' : '') + '" data-act="hmotab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  let body = '';
  if (HMOTAB === 'claims') body = table([['Date'], ['Payer'], ['Patient'], ['LOA / ref.'], ['Amount', 'num'], ['Status'], ['', 'right']], DB.claims.slice().sort((a, b) => b.date.localeCompare(a.date)).map(c => '<tr><td class="nowrap">' + fdateS(c.date) + '</td><td class="b">' + hmo(c.hmo).name + '</td><td>' + esc(c.patient) + '</td><td class="small">' + esc(c.loa) + '</td><td class="num">' + peso(c.amount) + '</td><td>' + statusBadge(c.status) + '</td><td class="right nowrap">' + (c.status === 'Pending' ? '<button class="btn sm" data-act="clst" data-id="' + c.id + '" data-s="Billed">Mark billed</button>' : c.status === 'Billed' ? '<button class="btn sm pri" data-act="clst" data-id="' + c.id + '" data-s="Paid">Record payment</button>' : '') + '</td></tr>'), { cards: 1 });
  if (HMOTAB === 'aging') body = table([['Payer'], ['0-30 days', 'num'], ['31-60', 'num'], ['61-90', 'num'], ['Over 90', 'num'], ['Total', 'num']], aging.map(a => '<tr><td class="b">' + hmo(a.id).name + '</td>' + a.b.map((x, i) => '<td class="num" style="' + (i >= 2 && x ? 'color:var(--red);font-weight:700' : '') + '">' + (x ? peso0(x) : '-') + '</td>').join('') + '<td class="num b">' + peso0(sum(a.b)) + '</td></tr>')) + '<div class="chart mt16" style="height:200px">' + barChart(aging.map(a => hmo(a.id).name.split(' ')[0]), [['0-30', '#16A34A'], ['31-60', '#f59e0b'], ['61-90', '#f97316'], ['90+', '#dc2626']].map((s, i) => ({ name: s[0] + ' days', color: s[1], data: aging.map(a => a.b[i]) })), { money: 1 }) + '</div>';
  if (HMOTAB === 'statements') body = '<p class="small muted">Generate a billing statement of all pending claims for one HMO, then send it with the LOAs.</p><div class="grid3">' + payers.map(id => { const pc = DB.claims.filter(c => c.hmo === id && c.status === 'Pending'); return '<div class="card"><div class="b">' + hmo(id).name + '</div><div class="small muted">' + pc.length + ' pending claims</div><div class="kpi"><div class="val" style="font-size:20px">' + peso0(sum(pc, c => c.amount)) + '</div></div><button class="btn sm mt8" data-act="hmostmt" data-id="' + id + '"' + (pc.length ? '' : ' disabled') + '>' + ic('doc') + 'Generate statement</button></div>'; }).join('') + '</div>';
  el.innerHTML = pgHead('HMO & PhilHealth', 'Track every LOA from approval to payment.', '') +
    '<div class="grid4 mb12 kgrid">' + [['Pending (not yet billed)', sum(DB.claims.filter(c => c.status === 'Pending'), c => c.amount)], ['Billed, waiting payment', sum(DB.claims.filter(c => c.status === 'Billed'), c => c.amount)], ['Over 60 days', sum(open.filter(c => bucket(c) >= 2), c => c.amount)], ['Collected this month', sum(DB.claims.filter(c => c.status === 'Paid'), c => c.amount)]].map((k, i) => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val"' + (i === 2 ? ' style="color:var(--red)"' : '') + ' data-count="' + k[1] + '" data-fmt="peso">0</div></div>').join('') + '</div><div class="card">' + tabs + body + '</div>';
};
Object.assign(ACT, {
  hmotab: a => { HMOTAB = a.dataset.t; renderApp('hmo', []); },
  clst: a => { const c = DB.claims.find(x => x.id === a.dataset.id); c.status = a.dataset.s; audit('Claim ' + c.loa + ' marked ' + c.status.toLowerCase()); saveDB(); toast('Claim updated'); renderApp('hmo', []); },
  hmostmt: a => {
    const id = a.dataset.id, pc = DB.claims.filter(c => c.hmo === id && c.status === 'Pending');
    modal('Billing statement - ' + hmo(id).name, '<div id="hst"><div class="doc"><div class="doc-h">' + brandMark(40) + '<div class="grow"><b>Vitalis Health Station</b><div style="font-size:11.5px;color:#555">Statement of account</div></div><div class="right" style="font-size:12px">SOA-' + id + '-' + T0().replace(/-/g, '') + '<br>' + fdate(T0()) + '</div></div><p>To: <b>' + hmo(id).name + '</b></p><table><tr><th>Date</th><th>Patient</th><th>LOA</th><th style="text-align:right">Amount</th></tr>' + pc.map(c => '<tr><td>' + fdate(c.date) + '</td><td>' + esc(c.patient) + '</td><td>' + esc(c.loa) + '</td><td style="text-align:right">' + peso(c.amount) + '</td></tr>').join('') + '<tr><td colspan="3"><b>Total</b></td><td style="text-align:right"><b>' + peso(sum(pc, c => c.amount)) + '</b></td></tr></table><div class="sig"><div>Prepared by: ' + esc(ME.name) + '</div><div>Received by</div></div></div></div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn" onclick="printEl(\'#hst .doc\')">' + ic('print') + 'Print</button><button class="btn pri" id="hstok">Mark all as billed</button>', onOpen: m => { $('#hstok', m).onclick = () => { pc.forEach(c => c.status = 'Billed'); audit('Generated statement for ' + hmo(id).name); saveDB(); closeModal(); toast('Statement generated, ' + pc.length + ' claims billed'); renderApp('hmo', []); }; } });
  }
});

/* ===== Corporate APE ===== */
VIEWS.ape = (el, args) => {
  if (args[0]) return apeCompany(el, DB.companies.find(c => c.id === args[0]));
  el.innerHTML = pgHead('Corporate APE', 'Annual physical exams and pre-employment for partner companies, tracked per employee.', '<button class="btn pri" data-act="newco">' + ic('plus') + 'New company</button>') +
    '<div class="grid3">' + DB.companies.map(c => { const pk = DB.packages.find(p => p.id === c.pkg), tot = c.employees.length, done = c.employees.filter(e => e.done.length === pk.items.length).length; return '<a class="card" href="#/app/ape/' + c.id + '" style="color:inherit"><div class="flex"><div class="av" style="background:var(--deep)">' + ic('building') + '</div><div><div class="b">' + esc(c.name) + '</div><div class="xs muted">' + esc(c.contact) + '</div></div></div><div class="small mt12">' + pk.name + ' &middot; ' + peso0(pk.price) + ' per head</div><div class="flex between small mt12"><span>' + done + ' of ' + tot + ' completed</span><b>' + (tot ? Math.round(done / tot * 100) : 0) + '%</b></div><div class="pbar mt8"><i style="width:' + (tot ? done / tot * 100 : 0) + '%"></i></div><div class="xs muted mt8">Start: ' + fdate(c.start) + '</div></a>'; }).join('') + '</div>';
};
function apeCompany(el, c) {
  const pk = DB.packages.find(p => p.id === c.pkg);
  el.innerHTML = '<a class="small flex mb12" href="#/app/ape">' + ic('back') + 'All companies</a>' + pgHead(esc(c.name), pk.name + ' &middot; ' + c.employees.length + ' employees', '<button class="btn" data-act="cobulk" data-id="' + c.id + '">' + ic('plus') + 'Add employees</button><button class="btn pri" data-act="cosoa" data-id="' + c.id + '">' + ic('doc') + 'Company billing</button>') +
    '<div class="card">' + table([['Employee'], ['Department']].concat(pk.items.map(i => [svc(i).code, 'center'])).concat([['Clearance']]), c.employees.map((e, ei) => '<tr><td class="b">' + esc(e.name) + '</td><td class="small">' + esc(e.dept) + '</td>' + pk.items.map(i => '<td class="center"><span data-act="apetog" data-c="' + c.id + '" data-e="' + ei + '" data-s="' + i + '" style="cursor:pointer;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:7px;' + (e.done.includes(i) ? 'background:var(--em);color:#fff' : 'border:1.5px dashed var(--line)') + '">' + (e.done.includes(i) ? ic('check') : '') + '</span></td>').join('') + '<td><select class="inp" style="padding:5px 8px" data-chg="apeclr" data-c="' + c.id + '" data-e="' + ei + '">' + ['', 'Fit to work', 'Fit with findings', 'Pending review', 'Unfit'].map(x => '<option' + (e.cleared === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></td></tr>')) + '<p class="xs muted mt8">Tap a box to mark a test as done. In the live system this updates automatically when the lab and diagnostics release results.</p></div>';
}
Object.assign(ACT, {
  apetog: a => { const c = DB.companies.find(x => x.id === a.dataset.c), e = c.employees[+a.dataset.e], s = a.dataset.s; const i = e.done.indexOf(s); if (i >= 0) e.done.splice(i, 1); else e.done.push(s); saveDB(); renderApp('ape', [c.id]); },
  apeclr: a => { const c = DB.companies.find(x => x.id === a.dataset.c); c.employees[+a.dataset.e].cleared = a.value; audit('APE clearance updated for ' + c.employees[+a.dataset.e].name); saveDB(); },
  cobulk: a => { const c = DB.companies.find(x => x.id === a.dataset.id); const m = modal('Add employees to ' + esc(c.name), '<p class="small muted">Paste one employee per line: Name, Department. Copy straight from the company\'s Excel list.</p><textarea class="inp" id="bulk" rows="8" placeholder="Juan Dela Cruz, Warehouse"></textarea>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="bok">Add</button>' }); $('#bok', m).onclick = () => { const ls = $('#bulk', m).value.split('\n').map(x => x.trim()).filter(Boolean); ls.forEach(l => { const [n, d] = l.split(','); c.employees.push({ name: n.trim(), dept: (d || '').trim() || '-', done: [], cleared: '' }); }); audit('Added ' + ls.length + ' employees to ' + c.name); saveDB(); closeModal(); toast(ls.length + ' employees pre-registered'); renderApp('ape', [c.id]); }; },
  newco: () => { const m = modal('New company', '<form id="cof" class="col"><div class="fld"><label>Company name</label><input class="inp" name="n" required></div><div class="fld"><label>Contact person</label><input class="inp" name="c"></div><div class="fld"><label>Package</label><select class="inp" name="p">' + DB.packages.map(p => '<option value="' + p.id + '">' + p.name + ' - ' + peso0(p.price) + '</option>').join('') + '</select></div><div class="fld"><label>Start date</label><input class="inp" type="date" name="d" value="' + T0() + '"></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="cook">Save</button>' }); $('#cook', m).onclick = () => { const f = $('#cof', m); if (!f.reportValidity()) return; const c = { id: uid('CO'), name: f.n.value, contact: f.c.value, pkg: f.p.value, start: f.d.value, employees: [] }; DB.companies.push(c); audit('Added company ' + c.name); saveDB(); closeModal(); go('#/app/ape/' + c.id); }; },
  cosoa: a => { const c = DB.companies.find(x => x.id === a.dataset.id), pk = DB.packages.find(p => p.id === c.pkg), n = c.employees.filter(e => e.done.length).length; modal('Company billing statement', '<div id="cst"><div class="doc"><div class="doc-h">' + brandMark(40) + '<div class="grow"><b>Vitalis Health Station</b><div style="font-size:11.5px;color:#555">Corporate statement of account</div></div><div style="font-size:12px">' + fdate(T0()) + '</div></div><p>To: <b>' + esc(c.name) + '</b><br>Attention: ' + esc(c.contact) + '</p><table><tr><th>Employee</th><th>Tests done</th><th>Clearance</th><th style="text-align:right">Amount</th></tr>' + c.employees.filter(e => e.done.length).map(e => '<tr><td>' + esc(e.name) + '</td><td>' + e.done.length + ' / ' + pk.items.length + '</td><td>' + (e.cleared || '-') + '</td><td style="text-align:right">' + peso(pk.price) + '</td></tr>').join('') + '<tr><td colspan="3"><b>Total (' + n + ' employees x ' + peso0(pk.price) + ')</b></td><td style="text-align:right"><b>' + peso(n * pk.price) + '</b></td></tr></table><p style="font-size:12px;color:#666">Payment terms: 30 days from receipt of statement.</p></div></div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#cst .doc\')">' + ic('print') + 'Print / PDF</button>' }); }
});

/* ===== Finance ===== */
let FINTAB = 'overview';
VIEWS.finance = (el) => {
  const T = T0(), ym = T.slice(0, 7), prevYm = addDays(ym + '-01', -1).slice(0, 7);
  const rev = revenueToday();
  const mt = k => sum(DB.history.filter(x => x.date.slice(0, 7) === ym), x => x[k]) + rev[k];
  const dayN = +T.slice(8, 10); const pm = k => sum(DB.history.filter(x => x.date.slice(0, 7) === prevYm && +x.date.slice(8, 10) <= dayN), x => x[k]);
  const depts = ['clinic', 'lab', 'imaging', 'pharmacy'];
  const inc = sum(depts, mt), exp = sum(DB.expenses.filter(x => x.date.slice(0, 7) === ym || true), x => x.amount);
  const payrollEst = sum(DB.employees, e => e.rate);
  const pfEst = sum(DB.doctors, d => d.dept === 'clinic' ? d.pf * 7 * 12 : 30000);
  const tabs = '<div class="tabs">' + [['overview', 'Income statement'], ['pf', 'Doctor fees'], ['exp', 'Expenses'], ['cash', 'Cash counts']].map(t => '<button class="tab' + (FINTAB === t[0] ? ' on' : '') + '" data-act="fintab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  let body = '';
  if (FINTAB === 'overview') body = table([['Department'], ['This month to date', 'num'], ['Same days last month', 'num'], ['Change', 'num']], depts.map(k => { const a = mt(k), b = pm(k), ch = b ? (a / b - 1) * 100 : 0; return '<tr><td><span class="dot" style="background:' + deptColor(k) + '"></span> ' + deptName(k) + '</td><td class="num b">' + peso0(a) + '</td><td class="num">' + peso0(b) + '</td><td class="num" style="color:' + (ch >= 0 ? 'var(--em)' : 'var(--red)') + '">' + (b ? (ch >= 0 ? '+' : '') + ch.toFixed(1) + '%' : '-') + '</td></tr>'; }).concat(['<tr><td class="b">Total income</td><td class="num bb">' + peso0(inc) + '</td><td class="num b">' + peso0(sum(depts, pm)) + '</td><td></td></tr>', '<tr><td>Less: operating expenses</td><td class="num">(' + peso0(exp) + ')</td><td></td><td></td></tr>', '<tr><td>Less: payroll (monthly)</td><td class="num">(' + peso0(payrollEst) + ')</td><td></td><td></td></tr>', '<tr><td>Less: doctor and reader fees</td><td class="num">(' + peso0(pfEst) + ')</td><td></td><td></td></tr>', '<tr><td class="bb">Estimated net income</td><td class="num bb" style="color:var(--em)">' + peso0(inc - exp - payrollEst - pfEst) + '</td><td></td><td></td></tr>'])) + '<p class="xs muted mt8">Month to date. Payroll and doctor fees are estimates until the cut-off is posted.</p>';
  if (FINTAB === 'pf') body = table([['Doctor'], ['Basis'], ['This cut-off', 'num'], ['Status'], ['', 'right']], DB.doctors.map((d, i) => { const amt = d.dept === 'clinic' ? d.pf * (40 + i * 9) + pfToday(d.id) : Math.round(18000 + i * 1300 + pfToday(d.id)); const st = (DB.pfPaid || []).includes(d.id) ? 'Paid' : 'Pending'; return '<tr><td>' + d.name + '<div class="xs muted">' + d.spec + '</div></td><td class="small">' + (d.dept === 'clinic' ? peso0(d.pf) + ' per consult' : Math.round(d.readerFee * 100) + '% reader fee') + '</td><td class="num b">' + peso(amt) + '</td><td>' + statusBadge(st).replace('Paid', 'Released') + '</td><td class="right">' + (st === 'Pending' ? '<button class="btn sm" data-act="pfpay" data-id="' + d.id + '">Release</button>' : '') + '</td></tr>'; }));
  if (FINTAB === 'exp') body = '<div class="flex mb12" id="exf"><select class="inp" name="cat" style="max-width:160px"><option>Utilities</option><option>Rent</option><option>Supplies</option><option>Maintenance</option><option>Internet</option><option>Others</option></select><input class="inp" name="desc" placeholder="Description"><input class="inp" name="amt" type="number" placeholder="Amount" style="max-width:140px"><button class="btn pri" data-act="expadd">Add</button></div>' + table([['Date'], ['Category'], ['Description'], ['Amount', 'num']], DB.expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).map(x => '<tr><td>' + fdate(x.date) + '</td><td><span class="bd">' + x.cat + '</span></td><td>' + esc(x.desc) + '</td><td class="num">' + peso(x.amount) + '</td></tr>'));
  if (FINTAB === 'cash') body = table([['Date'], ['Closed by'], ['Expected', 'num'], ['Counted', 'num'], ['Variance', 'num']], DB.cashcounts.map(c => '<tr><td>' + fdate(c.date) + ' ' + c.t + '</td><td>' + esc(c.by) + '</td><td class="num">' + peso(c.expected) + '</td><td class="num">' + peso(c.counted) + '</td><td class="num" style="color:' + (Math.abs(c.counted - c.expected) < 1 ? 'var(--em)' : 'var(--red)') + '">' + peso(c.counted - c.expected) + '</td></tr>'), { empty: 'No cash counts yet. Close the cashier from Billing at the end of the day.' });
  el.innerHTML = pgHead('Finance', 'Income per department, expenses, doctor fees and cash control.', '<button class="btn" data-act="csv">' + ic('dl') + 'Export to Excel</button>') +
    '<div class="grid4 mb12 kgrid">' + [['Income this month', inc], ['Expenses this month', exp], ['Payroll (monthly)', payrollEst], ['Estimated net', inc - exp - payrollEst - pfEst]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + Math.round(k[1]) + '" data-fmt="peso">0</div></div>').join('') + '</div><div class="card">' + tabs + body + '</div>';
};
Object.assign(ACT, {
  fintab: a => { FINTAB = a.dataset.t; renderApp('finance', []); },
  pfpay: a => { DB.pfPaid = (DB.pfPaid || []).concat([a.dataset.id]); audit('Released doctor fee for ' + doc(a.dataset.id).name); saveDB(); toast('Doctor fee released'); renderApp('finance', []); },
  expadd: () => { const f = $('#exf'), g = n => $('[name=' + n + ']', f).value; if (!g('amt')) return; DB.expenses.push({ id: uid('X'), date: T0(), cat: g('cat'), desc: g('desc') || g('cat'), amount: +g('amt') }); audit('Added expense ' + g('desc')); saveDB(); toast('Expense added'); renderApp('finance', []); },
  csv: () => { const rows = [['Date', 'Clinic', 'Laboratory', 'Diagnostics', 'Pharmacy', 'Patients']].concat(DB.history.map(x => [x.date, x.clinic, x.lab, x.imaging, x.pharmacy, x.patients])); const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Vitalis-income-report.csv'; a.click(); toast('Report downloaded'); }
});
/* ===== Pharmacy ===== */
let CART = [], CARTSC = false;
VIEWS.pharmacy = (el) => {
  const T = T0();
  const rxq = DB.visits.filter(v => v.rx.length && v.rx.some(r => !r.disp) && v.date >= addDays(T, -1));
  const meds = DB.items.filter(i => i.kind === 'med');
  const sales = DB.sales.filter(s => s.date === T);
  el.innerHTML = pgHead('Pharmacy', 'Fill prescriptions from the clinic and sell to walk-in customers. Stock is deducted by earliest expiry first.', '<a class="btn" href="#/app/inventory">' + ic('box') + 'Inventory</a>') +
    '<div class="grid3 mb12 kgrid"><div class="card kpi"><div class="lbl">Prescriptions to fill</div><div class="val" data-count="' + rxq.length + '">0</div></div><div class="card kpi"><div class="lbl">Sales today</div><div class="val" data-count="' + sum(sales, s => s.total) + '" data-fmt="peso">0</div></div><div class="card kpi"><div class="lbl">Low stock medicines</div><div class="val" style="color:var(--red)" data-count="' + lowStock().filter(i => i.kind === 'med').length + '">0</div></div></div>' +
    '<div class="ws ws-11"><div class="card"><div class="card-h"><h3>Prescriptions from the clinic</h3></div><div class="list">' + (rxq.length ? rxq.map(v => { const paid = !!v.bill; return '<div class="li" style="align-items:flex-start"><span class="qno" style="min-width:46px">' + v.queue + '</span><div class="grow"><div class="t">' + esc(pname(pat(v.patient))) + '</div><div class="xs muted">' + doc(v.doc).name + '</div>' + v.rx.map(r => '<div class="small mt8">' + esc(r.name) + ' <b>#' + r.qty + '</b> <span class="muted">' + esc(r.freq) + '</span></div>').join('') + '</div><div class="col" style="align-items:flex-end;gap:6px">' + (paid ? '<span class="bd g">Paid</span><button class="btn sm pri" data-act="disp" data-id="' + v.id + '">Dispense</button>' : '<span class="bd a">Waiting for payment</span>') + '</div></div>'; }).join('') : '<div class="muted small">No prescriptions waiting.</div>') + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>Walk-in sale</h3><label class="chk small"><input type="checkbox" data-chg="cartsc" ' + (CARTSC ? 'checked' : '') + '> Senior / PWD 20%</label></div><select class="inp" data-chg="cartadd"><option value="">+ Add medicine</option>' + meds.map(i => '<option value="' + i.id + '"' + (stockOf(i) ? '' : ' disabled') + '>' + i.name + ' - ' + peso(i.price) + ' (' + stockOf(i) + ' left)</option>').join('') + '</select><div id="cart" class="mt12"></div></div></div>';
  drawCart();
};
function drawCart() {
  const c = $('#cart'); if (!c) return;
  const gross = sum(CART, x => item(x.id).price * x.qty), disc = CARTSC ? sum(CART.filter(x => item(x.id).disc), x => item(x.id).price * x.qty) * 0.2 : 0;
  c.innerHTML = CART.length ? table([['Medicine'], ['Qty'], ['Amount', 'num'], ['']], CART.map((x, i) => '<tr><td>' + item(x.id).name + (CARTSC && !item(x.id).disc ? '<div class="xs muted">Not covered by discount</div>' : '') + '</td><td><input class="inp" type="number" min="1" value="' + x.qty + '" style="width:72px;padding:5px 8px" data-chg="cartqty" data-i="' + i + '"></td><td class="num">' + peso(item(x.id).price * x.qty) + '</td><td><button class="btn sm ghost danger" data-act="cartdel" data-i="' + i + '">' + ic('x') + '</button></td></tr>')) +
    '<div class="flex between mt12"><span class="muted">Discount</span><b>- ' + peso(disc) + '</b></div><div class="flex between" style="font-size:18px"><b>Total</b><b>' + peso(gross - disc) + '</b></div><button class="btn pri lg mt12" style="width:100%" data-act="cartpay">' + ic('check') + 'Complete sale</button>' : '<div class="muted small">Add medicines to start a sale.</div>';
}
Object.assign(ACT, {
  cartadd: a => { if (!a.value) return; const ex = CART.find(x => x.id === a.value); if (ex) ex.qty++; else CART.push({ id: a.value, qty: 1 }); a.value = ''; drawCart(); },
  cartqty: a => { CART[+a.dataset.i].qty = Math.max(1, +a.value || 1); const keep = document.activeElement === a; drawCart(); },
  cartdel: a => { CART.splice(+a.dataset.i, 1); drawCart(); },
  cartsc: a => { CARTSC = a.checked; drawCart(); },
  cartpay: () => {
    const gross = sum(CART, x => item(x.id).price * x.qty), disc = CARTSC ? sum(CART.filter(x => item(x.id).disc), x => item(x.id).price * x.qty) * 0.2 : 0;
    CART.forEach(x => consume(x.id, x.qty));
    const s = { id: uid('S'), no: 'PH-' + (DB.seq.sale++), date: T0(), t: nowTime(), lines: CART.map(x => [item(x.id).name, x.qty, item(x.id).price * x.qty]), disc, total: gross - disc, by: ME.name };
    DB.sales.push(s); audit('Pharmacy sale ' + s.no + ' ' + peso(s.total)); saveDB();
    CART = []; CARTSC = false; toast('Sale ' + s.no + ' completed, ' + peso(s.total)); renderApp('pharmacy', []);
  },
  disp: a => { const v = DB.visits.find(x => x.id === a.dataset.id); v.rx.forEach(r => { if (!r.disp) { consume(r.item, r.qty); r.disp = true; } }); audit('Dispensed prescription for ' + v.vno); saveDB(); toast('Medicines released to ' + pname(pat(v.patient))); renderApp('pharmacy', []); }
});

/* ===== Inventory ===== */
let INVTAB = 'med';
VIEWS.inventory = (el) => {
  if (ME.role === 'medtech' || ME.role === 'radtech') INVTAB = INVTAB === 'med' ? 'cons' : INVTAB;
  const canDisc = ['owner', 'pharmacist'].includes(ME.role);
  let list = INVTAB === 'exp' ? [] : DB.items.filter(i => i.kind === INVTAB);
  if (ME.role === 'medtech') list = list.filter(i => i.dept === 'Laboratory'); if (ME.role === 'radtech') list = list.filter(i => i.dept === 'Diagnostics');
  const val = sum(DB.items, i => stockOf(i) * i.cost);
  const tabs = '<div class="tabs">' + [['med', 'Medicines'], ['cons', 'Clinic and lab consumables'], ['exp', 'Expiring soon']].filter(t => !(t[0] === 'med' && ['medtech', 'radtech'].includes(ME.role))).map(t => '<button class="tab' + (INVTAB === t[0] ? ' on' : '') + '" data-act="invtab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  let body;
  if (INVTAB === 'exp') body = table([['Item'], ['Lot'], ['Expiry'], ['Qty', 'num'], ['Status']], nearExpiry(120).map(x => { const d = Math.floor((new Date(x.b.exp) - new Date(T0())) / 864e5); return '<tr><td class="b">' + x.i.name + '</td><td>' + x.b.lot + '</td><td>' + fdate(x.b.exp) + '</td><td class="num">' + x.b.qty + '</td><td>' + (d < 0 ? '<span class="bd r">Expired</span>' : d <= 45 ? '<span class="bd r">' + d + ' days</span>' : '<span class="bd a">' + d + ' days</span>') + '</td></tr>'; }), { empty: 'Nothing expiring in the next 120 days.' });
  else body = table([['Item'], INVTAB === 'cons' ? ['Used by'] : ['Form'], ['Stock', 'num'], ['Reorder at', 'num'], ['Nearest expiry'], INVTAB === 'med' ? ['Price', 'num'] : ['Cost', 'num']].concat(INVTAB === 'med' ? [['Senior/PWD disc.', 'center']] : []).concat([['', 'right']]), list.map(i => { const s = stockOf(i), ne = i.batches.filter(b => b.qty > 0).sort((a, b) => a.exp.localeCompare(b.exp))[0]; return '<tr><td class="b">' + i.name + '</td><td class="small">' + (i.dept || i.form) + '</td><td class="num"><span class="' + (s <= i.reorder ? 'bd r' : 'b') + '">' + num(s) + ' ' + i.unit + '</span></td><td class="num muted">' + i.reorder + '</td><td class="small">' + (ne ? fdate(ne.exp) : '-') + '</td><td class="num">' + peso(i.price || i.cost) + '</td>' + (INVTAB === 'med' ? '<td class="center"><label class="chk" style="justify-content:center"><input type="checkbox" ' + (i.disc ? 'checked' : '') + (canDisc ? ' data-chg="disc" data-id="' + i.id + '"' : ' disabled') + '></label></td>' : '') + '<td class="right"><button class="btn sm" data-act="adj" data-id="' + i.id + '">Adjust</button></td></tr>'; }), { cards: 1 });
  el.innerHTML = pgHead('Inventory', 'Pharmacy medicines and consumables for the clinic, laboratory and diagnostics.', '<button class="btn" data-act="csvinv">' + ic('dl') + 'Export</button>' + (['owner', 'pharmacist'].includes(ME.role) ? '<a class="btn pri" href="#/app/purchasing">' + ic('truck') + 'Purchase order</a>' : '')) +
    '<div class="grid4 mb12 kgrid">' + [['Items', DB.items.length, ''], ['Low stock', lowStock().length, 'r'], ['Expiring in 60 days', nearExpiry(60).length, 'a'], ['Stock value (cost)', val, 'peso']].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" style="' + (k[2] === 'r' ? 'color:var(--red)' : k[2] === 'a' ? 'color:var(--amb)' : '') + '" data-count="' + Math.round(k[1]) + '"' + (k[2] === 'peso' ? ' data-fmt="peso"' : '') + '>0</div></div>').join('') + '</div><div class="card">' + tabs + body + '</div>';
};
Object.assign(ACT, {
  invtab: a => { INVTAB = a.dataset.t; renderApp('inventory', []); },
  disc: a => { item(a.dataset.id).disc = a.checked; audit('Senior/PWD discount ' + (a.checked ? 'on' : 'off') + ' for ' + item(a.dataset.id).name); saveDB(); toast('Discount setting saved'); },
  adj: a => {
    const it = item(a.dataset.id);
    const m = modal('Adjust stock: ' + it.name, '<div class="small muted mb12">Current stock: <b>' + stockOf(it) + ' ' + it.unit + '</b></div>' + table([['Lot'], ['Expiry'], ['Qty', 'num']], it.batches.map(b => '<tr><td>' + b.lot + '</td><td>' + fdate(b.exp) + '</td><td class="num">' + b.qty + '</td></tr>')) + '<form id="adf" class="grid2 mt12"><div class="fld"><label>Type</label><select class="inp" name="t"><option value="in">Stock in (new lot)</option><option value="out">Stock out</option></select></div><div class="fld"><label>Quantity</label><input class="inp" type="number" name="q" min="1" required></div><div class="fld"><label>Lot no. (stock in)</label><input class="inp" name="lot"></div><div class="fld"><label>Expiry (stock in)</label><input class="inp" type="date" name="exp" value="' + addDays(T0(), 365) + '"></div><div class="fld" style="grid-column:1/-1"><label>Reason</label><select class="inp" name="r"><option>Delivery</option><option>Damaged</option><option>Expired - disposed</option><option>Physical count correction</option><option>Internal use</option></select></div></form>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="adok">Save</button>' });
    $('#adok', m).onclick = () => { const f = $('#adf', m); if (!f.reportValidity()) return; const q = +f.q.value; if (f.t.value === 'in') it.batches.push({ lot: f.lot.value || 'LOT' + Date.now().toString().slice(-4), exp: f.exp.value, qty: q }); else consume(it.id, q); audit('Stock ' + f.t.value + ' ' + q + ' ' + it.name + ' (' + f.r.value + ')'); saveDB(); closeModal(); toast('Stock updated'); renderApp(CUR.mod, CUR.args); };
  },
  csvinv: () => { const rows = [['Item', 'Type', 'Stock', 'Unit', 'Reorder', 'Cost', 'Price']].concat(DB.items.map(i => ['"' + i.name + '"', i.kind, stockOf(i), i.unit, i.reorder, i.cost, i.price || ''])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = 'Vitalis-inventory.csv'; a.click(); toast('Inventory downloaded'); }
});

/* ===== Purchasing ===== */
VIEWS.purchasing = (el) => {
  const poTot = po => sum(po.lines, l => l[1] * l[2]);
  el.innerHTML = pgHead('Purchasing & Suppliers', 'Purchase orders, deliveries and supplier balances.', '<button class="btn" data-act="polow">' + ic('alert') + 'Order all low stock</button><button class="btn pri" data-act="ponew">' + ic('plus') + 'New purchase order</button>') +
    '<div class="grid3 mb12">' + DB.suppliers.map(s => { const bal = sum(DB.pos.filter(p => p.sup === s.id && p.status === 'Received'), poTot); return '<div class="card"><div class="b">' + s.name + '</div><div class="xs muted">' + s.contact + ' &middot; Terms ' + s.terms + '</div><div class="flex between mt12"><span class="small muted">Payable</span><b style="color:' + (bal ? 'var(--red)' : 'var(--em)') + '">' + peso(bal) + '</b></div></div>'; }).join('') + '</div>' +
    '<div class="card">' + table([['PO no.'], ['Date'], ['Supplier'], ['Items'], ['Amount', 'num'], ['Status'], ['', 'right']], DB.pos.slice().reverse().map(po => '<tr><td class="b">' + po.no + '</td><td>' + fdate(po.date) + '</td><td>' + DB.suppliers.find(s => s.id === po.sup).name + '</td><td class="small">' + po.lines.map(l => item(l[0]).name + ' x ' + l[1]).join(', ') + '</td><td class="num">' + peso(poTot(po)) + '</td><td>' + statusBadge(po.status) + '</td><td class="right nowrap">' + (po.status === 'Ordered' ? '<button class="btn sm pri" data-act="porecv" data-id="' + po.id + '">Receive delivery</button>' : po.status === 'Received' ? '<button class="btn sm" data-act="popay" data-id="' + po.id + '">Record payment</button>' : '') + '</td></tr>'), { cards: 1 }) + '</div>';
};
function newPO(lines) {
  const sups = {}; lines.forEach(l => { const s = item(l[0]).sup; (sups[s] = sups[s] || []).push(l); });
  Object.entries(sups).forEach(([s, ls]) => DB.pos.push({ id: uid('PO'), no: 'PO-' + new Date().getFullYear() + '-0' + (130 + DB.pos.length), sup: s, date: T0(), lines: ls, status: 'Ordered' }));
  audit('Created ' + Object.keys(sups).length + ' purchase order(s)'); saveDB();
  return Object.keys(sups).length;
}
Object.assign(ACT, {
  polow: () => { const n = newPO(lowStock().map(i => [i.id, i.reorder * 2, i.cost])); toast(n + ' purchase orders created from low stock'); renderApp('purchasing', []); },
  ponew: () => { const m = modal('New purchase order', '<div class="col" id="pol">' + [0, 1, 2].map(() => '<div class="grid3"><select class="inp" name="i"><option value="">Item</option>' + DB.items.map(i => '<option value="' + i.id + '">' + i.name + '</option>').join('') + '</select><input class="inp" type="number" name="q" placeholder="Qty"><input class="inp" type="number" name="c" placeholder="Unit cost"></div>').join('') + '</div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="pook">Create PO</button>' }); m.addEventListener('change', e => { if (e.target.name === 'i') { const c = e.target.parentElement.querySelector('[name=c]'); c.value = item(e.target.value).cost || ''; } }); $('#pook', m).onclick = () => { const ls = $$('#pol .grid3', m).map(r => [$('[name=i]', r).value, +$('[name=q]', r).value, +$('[name=c]', r).value]).filter(l => l[0] && l[1]); if (!ls.length) return toast('Add at least one item'); newPO(ls); closeModal(); toast('Purchase order created'); renderApp('purchasing', []); }; },
  porecv: a => { const po = DB.pos.find(x => x.id === a.dataset.id); po.lines.forEach(l => item(l[0]).batches.push({ lot: 'DR' + Date.now().toString().slice(-5), exp: addDays(T0(), 540), qty: l[1] })); po.status = 'Received'; audit('Received delivery ' + po.no); saveDB(); toast('Delivery received. Stock updated.'); renderApp('purchasing', []); },
  popay: a => { const po = DB.pos.find(x => x.id === a.dataset.id); po.status = 'Paid'; DB.expenses.push({ id: uid('X'), date: T0(), cat: 'Supplies', desc: 'Payment ' + po.no, amount: sum(po.lines, l => l[1] * l[2]) }); audit('Paid supplier ' + po.no); saveDB(); toast('Payment recorded'); renderApp('purchasing', []); }
});

/* ===== Equipment ===== */
VIEWS.equipment = (el) => {
  const T = T0();
  el.innerHTML = pgHead('Equipment', 'Calibration and preventive maintenance schedule for analyzers and imaging machines.', '') + '<div class="card">' + table([['Equipment'], ['Department'], ['Last calibration'], ['Next due'], ['Status'], ['', 'right']], DB.equipment.map(e => { const st = e.next < T ? 'Overdue' : e.next <= addDays(T, 14) ? 'Calibration due' : 'Operational'; return '<tr><td class="b">' + e.name + '</td><td>' + e.dept + '</td><td>' + fdate(e.last) + '</td><td>' + fdate(e.next) + '</td><td>' + statusBadge(st) + '</td><td class="right"><button class="btn sm" data-act="cal" data-id="' + e.id + '">Log calibration</button></td></tr>'; }), { cards: 1 }) + '</div>';
};
ACT.cal = a => { const e = DB.equipment.find(x => x.id === a.dataset.id); e.last = T0(); e.next = addDays(T0(), 180); e.status = 'Operational'; audit('Logged calibration for ' + e.name); saveDB(); toast('Calibration logged. Next due ' + fdate(e.next)); renderApp('equipment', []); };

/* ===== HR ===== */
let HRTAB = 'emp';
VIEWS.hr = (el) => {
  const pendL = DB.leaves.filter(l => l.status === 'Pending');
  const otReq = DB.dtr.filter(d => d.ot > 0 && !d.otApproved && !d.otRejected && d.date >= addDays(T0(), -15));
  const tabs = '<div class="tabs">' + [['emp', 'Employees'], ['leave', 'Leave requests (' + pendL.length + ')'], ['ot', 'Overtime (' + otReq.length + ')'], ['loans', 'Cash advances and loans']].map(t => '<button class="tab' + (HRTAB === t[0] ? ' on' : '') + '" data-act="hrtab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  let body = '';
  if (HRTAB === 'emp') body = table([['Employee'], ['Position'], ['Department'], ['Monthly rate', 'num'], ['Hired'], ['VL / SL'], ['', 'right']], DB.employees.map(e => '<tr class="click" data-act="empv" data-id="' + e.id + '"><td><div class="flex"><div class="av" style="width:30px;height:30px;font-size:11px">' + initials(e.name) + '</div><div><div class="b">' + e.name + '</div><div class="xs muted">' + e.no + '</div></div></div></td><td>' + e.position + '</td><td>' + e.dept + '</td><td class="num">' + peso(e.rate) + '</td><td>' + fdate(e.hired) + '</td><td>' + e.leave.VL + ' / ' + e.leave.SL + '</td><td class="right">' + ic('arrow') + '</td></tr>'), { cards: 1 });
  if (HRTAB === 'leave') body = table([['Employee'], ['Type'], ['Dates'], ['Days'], ['Reason'], ['Status'], ['', 'right']], DB.leaves.map(l => '<tr><td class="b">' + emp(l.emp).name + '</td><td>' + (l.type === 'VL' ? 'Vacation' : 'Sick') + '</td><td>' + fdateS(l.from) + (l.to !== l.from ? ' - ' + fdateS(l.to) : '') + '</td><td>' + l.days + '</td><td class="small">' + esc(l.reason) + '</td><td>' + statusBadge(l.status) + '</td><td class="right nowrap">' + (l.status === 'Pending' ? '<button class="btn sm pri" data-act="lv" data-id="' + l.id + '" data-s="Approved">Approve</button> <button class="btn sm danger" data-act="lv" data-id="' + l.id + '" data-s="Rejected">Reject</button>' : '') + '</td></tr>'), { cards: 1 }) + '<button class="btn mt12" data-act="lvnew">' + ic('plus') + 'File leave for an employee</button>';
  if (HRTAB === 'ot') body = table([['Employee'], ['Date'], ['Time out'], ['OT hours'], ['', 'right']], otReq.map((d, i) => '<tr><td class="b">' + emp(d.emp).name + '</td><td>' + fdate(d.date) + '</td><td>' + ftime(d.out) + '</td><td>' + d.ot + '</td><td class="right nowrap"><button class="btn sm pri" data-act="otok" data-e="' + d.emp + '" data-d="' + d.date + '">Approve</button> <button class="btn sm danger" data-act="otno" data-e="' + d.emp + '" data-d="' + d.date + '">Reject</button></td></tr>'), { cards: 1, empty: 'No overtime waiting for approval.' }) + '<p class="xs muted mt8">Only approved overtime is paid in payroll.</p>';
  if (HRTAB === 'loans') body = table([['Employee'], ['Type'], ['Amount', 'num'], ['Per cut-off', 'num'], ['Balance', 'num']], DB.employees.flatMap(e => e.loans.map(l => '<tr><td class="b">' + e.name + '</td><td>' + l.type + '</td><td class="num">' + peso(l.amount) + '</td><td class="num">' + peso(l.per) + '</td><td class="num b">' + peso(l.bal) + '</td></tr>'))) + '<button class="btn mt12" data-act="loannew">' + ic('plus') + 'New cash advance</button>';
  el.innerHTML = pgHead('Employees & Leave', DB.employees.length + ' employees. Doctors are paid through doctor fees in Finance.', '<a class="btn" href="#/kiosk" target="_blank">' + ic('clock') + 'Open time clock</a><button class="btn pri" data-act="empnew">' + ic('plus') + 'Add employee</button>') + '<div class="card">' + tabs + body + '</div>';
};
Object.assign(ACT, {
  hrtab: a => { HRTAB = a.dataset.t; renderApp('hr', []); },
  lv: a => { const l = DB.leaves.find(x => x.id === a.dataset.id); l.status = a.dataset.s; if (l.status === 'Approved') emp(l.emp).leave[l.type] -= l.days; audit('Leave ' + l.status.toLowerCase() + ' for ' + emp(l.emp).name); saveDB(); toast('Leave ' + l.status.toLowerCase()); renderApp('hr', []); },
  otok: a => { const d = DB.dtr.find(x => x.emp === a.dataset.e && x.date === a.dataset.d); d.otApproved = true; audit('Approved OT for ' + emp(d.emp).name); saveDB(); toast('Overtime approved'); renderApp('hr', []); },
  otno: a => { const d = DB.dtr.find(x => x.emp === a.dataset.e && x.date === a.dataset.d); d.otRejected = true; saveDB(); toast('Overtime rejected'); renderApp('hr', []); },
  empv: a => { const e = emp(a.dataset.id); modal(e.name, '<div class="flex mb12"><div class="av" style="width:50px;height:50px">' + initials(e.name) + '</div><div><div class="b">' + e.position + '</div><div class="small muted">' + e.no + ' &middot; ' + e.dept + '</div></div></div><dl class="kv">' + [['Monthly rate', peso(e.rate)], ['Daily rate', peso(e.rate * 12 / 313)], ['Schedule', e.sched], ['Date hired', fdate(e.hired)], ['SSS', e.sss], ['PhilHealth', e.phic], ['Pag-IBIG', e.hdmf], ['TIN', e.tin], ['Vacation leave', e.leave.VL + ' days'], ['Sick leave', e.leave.SL + ' days'], ['Time clock PIN', '****']].map(r => '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>').join('') + '</dl>', { foot: '<button class="btn pri" data-close>Close</button>' }); },
  lvnew: () => { const m = modal('File leave', '<form id="lvf" class="col"><div class="fld"><label>Employee</label><select class="inp" name="e">' + DB.employees.map(e => '<option value="' + e.id + '">' + e.name + '</option>').join('') + '</select></div><div class="grid3"><div class="fld"><label>Type</label><select class="inp" name="t"><option value="VL">Vacation</option><option value="SL">Sick</option></select></div><div class="fld"><label>From</label><input class="inp" type="date" name="f" value="' + addDays(T0(), 1) + '"></div><div class="fld"><label>To</label><input class="inp" type="date" name="to" value="' + addDays(T0(), 1) + '"></div></div><div class="fld"><label>Reason</label><input class="inp" name="r"></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="lvok">Submit</button>' }); $('#lvok', m).onclick = () => { const f = $('#lvf', m); DB.leaves.push({ id: uid('LV'), emp: f.e.value, type: f.t.value, from: f.f.value, to: f.to.value, days: Math.max(1, (new Date(f.to.value) - new Date(f.f.value)) / 864e5 + 1), reason: f.r.value, status: 'Pending' }); saveDB(); closeModal(); toast('Leave filed'); renderApp('hr', []); }; },
  loannew: () => { const m = modal('New cash advance', '<form id="lnf" class="col"><div class="fld"><label>Employee</label><select class="inp" name="e">' + DB.employees.map(e => '<option value="' + e.id + '">' + e.name + '</option>').join('') + '</select></div><div class="grid2"><div class="fld"><label>Amount</label><input class="inp" type="number" name="a" required></div><div class="fld"><label>Deduct per cut-off</label><input class="inp" type="number" name="p" required></div></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="lnok">Save</button>' }); $('#lnok', m).onclick = () => { const f = $('#lnf', m); if (!f.reportValidity()) return; emp(f.e.value).loans.push({ type: 'Cash advance', amount: +f.a.value, per: +f.p.value, bal: +f.a.value }); audit('Cash advance for ' + emp(f.e.value).name); saveDB(); closeModal(); toast('Cash advance saved'); renderApp('hr', []); }; },
  empnew: () => { const m = modal('Add employee', '<form id="enf" class="col"><div class="grid2"><div class="fld"><label>Full name</label><input class="inp" name="n" required></div><div class="fld"><label>Position</label><input class="inp" name="p" required></div></div><div class="grid3"><div class="fld"><label>Department</label><select class="inp" name="d"><option>Front Desk</option><option>Clinic</option><option>Laboratory</option><option>Diagnostics</option><option>Pharmacy</option><option>Admin</option></select></div><div class="fld"><label>Monthly rate</label><input class="inp" type="number" name="r" required></div><div class="fld"><label>Time clock PIN</label><input class="inp" name="pin" maxlength="4" required></div></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="enok">Save</button>' }); $('#enok', m).onclick = () => { const f = $('#enf', m); if (!f.reportValidity()) return; DB.employees.push({ id: uid('E'), no: 'VHS-E0' + (10 + DB.employees.length), name: f.n.value, position: f.p.value, dept: f.d.value, rate: +f.r.value, hired: T0(), pin: f.pin.value, type: 'Monthly', sched: '8:00 AM - 5:00 PM, Mon-Sat', sss: '-', phic: '-', hdmf: '-', tin: '-', leave: { VL: 0, SL: 0 }, loans: [] }); audit('Added employee ' + f.n.value); saveDB(); closeModal(); toast('Employee added'); renderApp('hr', []); }; }
});

/* ===== DTR ===== */
function cutoffs() {
  const T = T0(), out = []; let d = new Date(T + 'T00:00:00');
  let y = d.getFullYear(), m = d.getMonth(), half = d.getDate() <= 15 ? 1 : 2;
  for (let k = 0; k < 4; k++) {
    const last = new Date(y, m + 1, 0).getDate();
    const from = isoDate(new Date(y, m, half === 1 ? 1 : 16)), to = isoDate(new Date(y, m, half === 1 ? 15 : last));
    out.push({ from, to, label: MON[m] + ' ' + (half === 1 ? '1-15' : '16-' + last) + ', ' + y, current: k === 0 });
    if (half === 2) half = 1; else { half = 2; m--; if (m < 0) { m = 11; y--; } }
  }
  return out;
}
let DTRP = 1, DTRE = '';
VIEWS.dtr = (el) => {
  const T = T0(), cs = cutoffs(), c = cs[DTRP];
  const today = DB.employees.map(e => ({ e, r: DB.dtr.find(d => d.emp === e.id && d.date === T) }));
  const recs = DB.dtr.filter(d => d.date >= c.from && d.date <= c.to && (!DTRE || d.emp === DTRE)).sort((a, b) => b.date.localeCompare(a.date) || a.emp.localeCompare(b.emp));
  const summ = DB.employees.map(e => { const r = DB.dtr.filter(d => d.emp === e.id && d.date >= c.from && d.date <= c.to); return { e, pres: r.filter(x => x.status === 'Present').length, abs: r.filter(x => x.status === 'Absent').length, late: sum(r, x => x.late || 0), ot: sum(r.filter(x => x.otApproved), x => x.ot) }; });
  el.innerHTML = pgHead('Time Records (DTR)', 'Staff clock in and out with a PIN on the front desk time clock. Late, undertime and overtime are computed automatically.', '<a class="btn pri" href="#/kiosk" target="_blank">' + ic('clock') + 'Open time clock</a>') +
    '<div class="card mb12"><div class="card-h"><h3>Today, ' + fdate(T) + '</h3><span class="small muted">' + today.filter(x => x.r && x.r.status === 'Present').length + ' of ' + DB.employees.length + ' in</span></div><div class="grid4">' + today.map(x => '<div class="flex" style="padding:8px;border:1px solid var(--line);border-radius:10px"><div class="av" style="width:32px;height:32px;font-size:11px;background:' + (x.r && x.r.status === 'Present' ? 'var(--em)' : '#9ca3af') + '">' + initials(x.e.name) + '</div><div class="grow"><div class="small b">' + x.e.name + '</div><div class="xs muted">' + (x.r && x.r.status === 'Present' ? 'In ' + ftime(x.r.in) + (x.r.out ? ', out ' + ftime(x.r.out) : '') : x.r ? 'Absent' : 'Not yet in') + '</div></div>' + (x.r && x.r.late ? '<span class="bd a">Late ' + x.r.late + 'm</span>' : '') + '</div>').join('') + '</div></div>' +
    '<div class="card"><div class="card-h wrap"><h3>Cut-off summary</h3><div class="flex wrap"><select class="inp" data-chg="dtrp" style="width:auto">' + cs.map((x, i) => '<option value="' + i + '"' + (i === DTRP ? ' selected' : '') + '>' + x.label + (x.current ? ' (current)' : '') + '</option>').join('') + '</select><select class="inp" data-chg="dtre" style="width:auto"><option value="">All employees</option>' + DB.employees.map(e => '<option value="' + e.id + '"' + (DTRE === e.id ? ' selected' : '') + '>' + e.name + '</option>').join('') + '</select></div></div>' +
    table([['Employee'], ['Days present', 'num'], ['Absences', 'num'], ['Late (min)', 'num'], ['Approved OT (hrs)', 'num']], summ.filter(s => !DTRE || s.e.id === DTRE).map(s => '<tr><td class="b">' + s.e.name + '</td><td class="num">' + s.pres + '</td><td class="num" style="' + (s.abs ? 'color:var(--red)' : '') + '">' + s.abs + '</td><td class="num">' + s.late + '</td><td class="num">' + s.ot + '</td></tr>')) +
    '<div class="card-h mt16"><h3>Daily logs</h3></div>' + table([['Date'], ['Employee'], ['Time in'], ['Time out'], ['Late'], ['OT'], ['Status']], recs.slice(0, 80).map(d => '<tr><td class="nowrap">' + fdateS(d.date) + ' ' + DOW[dowOf(d.date)] + (HOLIDAYS[d.date] ? ' <span class="bd v">' + (HOLIDAYS[d.date][0] === 'R' ? 'Holiday' : 'Special') + '</span>' : '') + '</td><td>' + emp(d.emp).name + '</td><td>' + ftime(d.in) + '</td><td>' + (d.out ? ftime(d.out) : '-') + '</td><td>' + (d.late ? d.late + 'm' : '-') + '</td><td>' + (d.ot ? d.ot + 'h ' + (d.otApproved ? '<span class="bd g">OK</span>' : '<span class="bd a">For approval</span>') : '-') + '</td><td>' + statusBadge(d.status) + '</td></tr>'), { maxh: '420px', cards: 1 }) + '</div>';
};
Object.assign(ACT, { dtrp: a => { DTRP = +a.value; renderApp(CUR.mod, []); }, dtre: a => { DTRE = a.value; renderApp(CUR.mod, []); } });

/* ===== Payroll (PH 2026 rates) ===== */
function sssMSC(rate) { return Math.min(35000, Math.max(5000, Math.floor((rate + 250) / 500) * 500)); }
function wtaxSemi(x) {
  const B = [[10417, 0, 0], [16667, 0, .15], [33333, 937.5, .20], [83333, 4270.7, .25], [333333, 16770.7, .30], [Infinity, 91770.7, .35]];
  if (x <= 10417) return 0;
  const lo = [10417, 16667, 33333, 83333, 333333];
  for (let i = lo.length - 1; i >= 0; i--) if (x > lo[i]) return +(B[i + 1][1] + (x - lo[i]) * B[i + 1][2]).toFixed(2);
  return 0;
}
function computePay(e, c) {
  const daily = e.rate * 12 / 313, hourly = daily / 8, perMin = hourly / 60;
  const r = DB.dtr.filter(d => d.emp === e.id && d.date >= c.from && d.date <= c.to);
  const basic = e.rate / 2;
  const abs = r.filter(x => x.status === 'Absent').length * daily;
  const late = sum(r, x => x.late || 0) * perMin;
  const otH = sum(r.filter(x => x.otApproved), x => x.ot);
  const ot = otH * hourly * 1.25;
  let hol = 0; r.filter(x => x.status === 'Present' && HOLIDAYS[x.date]).forEach(x => hol += HOLIDAYS[x.date][0] === 'R' ? daily : daily * 0.3);
  const gross = basic - abs - late + ot + hol;
  const sss = sssMSC(e.rate) * 0.05 / 2, phic = Math.min(100000, Math.max(10000, e.rate)) * 0.025 / 2, hdmf = Math.min(200, e.rate * 0.02) / 2;
  const contrib = sss + phic + hdmf;
  const tax = wtaxSemi(gross - contrib);
  const loans = sum(e.loans.filter(l => l.bal > 0), l => Math.min(l.per, l.bal));
  const ded = contrib + tax + loans;
  const er = { sss: sssMSC(e.rate) * 0.10 / 2 + (sssMSC(e.rate) < 15000 ? 10 : 30) / 2, phic, hdmf };
  return { e, basic, abs, late, otH, ot, hol, gross, sss, phic, hdmf, tax, loans, ded, net: gross - ded, er, days: r.filter(x => x.status === 'Present').length };
}
let PAYP = 1, PAYTAB = 'run';
VIEWS.payroll = (el) => {
  const cs = cutoffs(), c = cs[PAYP];
  const key = c.from + '_' + c.to, posted = DB.payruns.find(p => p.key === key);
  const rows = DB.employees.map(e => computePay(e, c));
  const tot = k => sum(rows, r => r[k]);
  const erTot = sum(rows, r => r.er.sss + r.er.phic + r.er.hdmf);
  const tabs = '<div class="tabs">' + [['run', 'Payroll run'], ['gov', 'Government contributions'], ['13th', '13th month']].map(t => '<button class="tab' + (PAYTAB === t[0] ? ' on' : '') + '" data-act="paytab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  let body = '';
  if (PAYTAB === 'run') body = table([['Employee'], ['Basic', 'num'], ['Absences / late', 'num'], ['OT + holiday', 'num'], ['Gross', 'num'], ['SSS', 'num'], ['PhilHealth', 'num'], ['Pag-IBIG', 'num'], ['Tax', 'num'], ['Loans', 'num'], ['Net pay', 'num'], ['']], rows.map((r, i) => '<tr><td class="b nowrap">' + r.e.name + '<div class="xs muted">' + r.days + ' days</div></td><td class="num">' + peso(r.basic) + '</td><td class="num" style="color:var(--red)">' + (r.abs + r.late ? '- ' + peso(r.abs + r.late) : '-') + '</td><td class="num" style="color:var(--em)">' + (r.ot + r.hol ? '+ ' + peso(r.ot + r.hol) : '-') + '</td><td class="num b">' + peso(r.gross) + '</td><td class="num">' + peso(r.sss) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num">' + peso(r.tax) + '</td><td class="num">' + (r.loans ? peso(r.loans) : '-') + '</td><td class="num bb">' + peso(r.net) + '</td><td><button class="btn sm" data-act="slip" data-i="' + i + '">Payslip</button></td></tr>').concat(['<tr style="background:var(--soft)"><td class="bb">Total</td><td class="num b">' + peso(tot('basic')) + '</td><td class="num">' + peso(tot('abs') + tot('late')) + '</td><td class="num">' + peso(tot('ot') + tot('hol')) + '</td><td class="num bb">' + peso(tot('gross')) + '</td><td class="num">' + peso(tot('sss')) + '</td><td class="num">' + peso(tot('phic')) + '</td><td class="num">' + peso(tot('hdmf')) + '</td><td class="num">' + peso(tot('tax')) + '</td><td class="num">' + peso(tot('loans')) + '</td><td class="num bb">' + peso(tot('net')) + '</td><td></td></tr>'])) + '<p class="xs muted mt8">2026 rates: SSS 5% employee share of MSC (₱5,000 to ₱35,000), PhilHealth 2.5% (₱10,000 floor, ₱100,000 ceiling), Pag-IBIG 2% up to ₱200 a month, split across two cut-offs. Withholding tax per the BIR semi-monthly table. Daily rate = monthly x 12 / 313. OT at 125%, regular holiday worked +100%, special day worked +30%.</p>';
  if (PAYTAB === 'gov') body = table([['Employee'], ['SSS (EE)', 'num'], ['SSS (ER + EC)', 'num'], ['PhilHealth (EE)', 'num'], ['PhilHealth (ER)', 'num'], ['Pag-IBIG (EE)', 'num'], ['Pag-IBIG (ER)', 'num']], rows.map(r => '<tr><td class="b">' + r.e.name + '</td><td class="num">' + peso(r.sss) + '</td><td class="num">' + peso(r.er.sss) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num">' + peso(r.er.phic) + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num">' + peso(r.er.hdmf) + '</td></tr>')) + '<p class="small mt12">Employer share this cut-off: <b>' + peso(erTot) + '</b>. Remit monthly to SSS, PhilHealth and Pag-IBIG.</p>';
  if (PAYTAB === '13th') { const y = new Date().getFullYear(); body = table([['Employee'], ['Months worked in ' + y, 'num'], ['Basic earned', 'num'], ['13th month pay', 'num']], DB.employees.map(e => { const st = e.hired > y + '-01-01' ? new Date(e.hired) : new Date(y, 0, 1); const mo = Math.min(12, (new Date().getMonth() - st.getMonth()) + (new Date().getFullYear() - st.getFullYear()) * 12 + 1); const earned = e.rate * mo; return '<tr><td class="b">' + e.name + '</td><td class="num">' + mo + '</td><td class="num">' + peso(earned) + '</td><td class="num bb">' + peso(earned / 12) + '</td></tr>'; })) + '<p class="xs muted mt8">13th month pay = total basic salary earned in the year / 12. Due on or before December 24. Tax-exempt up to ₱90,000.</p>'; }
  el.innerHTML = pgHead('Payroll', 'Computed from time records, approved overtime, holidays, loans and 2026 government rates.', '<select class="inp" data-chg="payp" style="width:auto">' + cs.map((x, i) => '<option value="' + i + '"' + (i === PAYP ? ' selected' : '') + '>' + x.label + (x.current ? ' (in progress)' : '') + '</option>').join('') + '</select><button class="btn" data-act="paycsv">' + ic('dl') + 'Bank file / Excel</button>' + (posted ? '<span class="bd g" style="padding:8px 12px">Posted ' + fdate(posted.date) + '</span>' : '<button class="btn pri" data-act="paypost"' + (c.current ? ' disabled title="Cut-off not finished"' : '') + '>' + ic('check') + 'Approve and post</button>')) +
    '<div class="grid4 mb12 kgrid">' + [['Gross pay', tot('gross')], ['Deductions', tot('ded')], ['Net pay', tot('net')], ['Employer contributions', erTot]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + Math.round(k[1]) + '" data-fmt="peso">0</div></div>').join('') + '</div><div class="card">' + tabs + body + '</div>';
  ACT._payrows = rows; ACT._payc = c;
};
Object.assign(ACT, {
  payp: a => { PAYP = +a.value; renderApp('payroll', []); },
  paytab: a => { PAYTAB = a.dataset.t; renderApp('payroll', []); },
  paypost: () => { const c = ACT._payc; DB.payruns.push({ key: c.from + '_' + c.to, date: T0(), by: ME.name, net: sum(ACT._payrows, r => r.net) }); DB.employees.forEach(e => e.loans.forEach(l => l.bal = Math.max(0, l.bal - l.per))); audit('Posted payroll ' + c.label); saveDB(); toast('Payroll posted. Payslips are ready.'); renderApp('payroll', []); },
  paycsv: () => { const rows = [['Employee No', 'Name', 'Gross', 'SSS', 'PhilHealth', 'PagIBIG', 'Tax', 'Loans', 'Net']].concat(ACT._payrows.map(r => [r.e.no, '"' + r.e.name + '"', r.gross.toFixed(2), r.sss.toFixed(2), r.phic.toFixed(2), r.hdmf.toFixed(2), r.tax.toFixed(2), r.loans.toFixed(2), r.net.toFixed(2)])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = 'Vitalis-payroll-' + ACT._payc.from + '.csv'; a.click(); toast('Payroll file downloaded'); },
  slip: a => {
    const r = ACT._payrows[+a.dataset.i], c = ACT._payc, e = r.e;
    const line = (l, v, neg) => '<tr><td>' + l + '</td><td style="text-align:right">' + (neg ? '- ' : '') + peso(v) + '</td></tr>';
    modal('Payslip', '<div id="psl"><div class="doc" style="max-width:560px;margin:auto"><div class="doc-h">' + brandMark(40) + '<div class="grow"><b>Vitalis Health Station</b><div style="font-size:11.5px;color:#555">Payslip &middot; ' + c.label + '</div></div></div><table style="margin-bottom:10px"><tr><td>Employee: <b>' + e.name + '</b></td><td>No.: <b>' + e.no + '</b></td></tr><tr><td>Position: ' + e.position + '</td><td>Days worked: ' + r.days + '</td></tr></table><div style="display:grid;grid-template-columns:1fr 1fr;gap:18px"><div><b>Earnings</b><table>' + line('Basic pay (semi-monthly)', r.basic) + (r.ot ? line('Overtime (' + r.otH + ' hrs)', r.ot) : '') + (r.hol ? line('Holiday pay', r.hol) : '') + (r.abs ? line('Absences', r.abs, 1) : '') + (r.late ? line('Late / undertime', r.late, 1) : '') + '<tr><td><b>Gross pay</b></td><td style="text-align:right"><b>' + peso(r.gross) + '</b></td></tr></table></div><div><b>Deductions</b><table>' + line('SSS', r.sss) + line('PhilHealth', r.phic) + line('Pag-IBIG', r.hdmf) + line('Withholding tax', r.tax) + (r.loans ? line('Loans / cash advance', r.loans) : '') + '<tr><td><b>Total deductions</b></td><td style="text-align:right"><b>' + peso(r.ded) + '</b></td></tr></table></div></div><div style="margin-top:14px;background:#f0fdf4;border-radius:8px;padding:12px;display:flex;justify-content:space-between;font-size:16px"><b>Net pay</b><b>' + peso(r.net) + '</b></div><div class="sig"><div>Prepared by</div><div>Received by</div></div></div></div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#psl .doc\')">' + ic('print') + 'Print / PDF</button>' });
  }
});

/* ===== Audit log ===== */
VIEWS.audit = (el) => {
  el.innerHTML = pgHead('Audit Log', 'Every sign-in, change, payment and release is recorded with who and when.', '') + '<div class="card"><input class="inp mb12" placeholder="Filter by user or action" data-inp="audq"><div id="audl"></div></div>';
  const draw = q => $('#audl').innerHTML = table([['When'], ['User'], ['Action']], DB.audit.filter(a => (a.user + ' ' + a.act).toLowerCase().includes(q.toLowerCase())).slice(0, 150).map(a => '<tr><td class="nowrap small">' + new Date(a.t).toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + '</td><td class="b">' + esc(a.user) + '</td><td>' + esc(a.act) + '</td></tr>'), { cards: 1 });
  ACT.audq = a => draw(a.value); draw('');
};

/* ===== Settings ===== */
VIEWS.settings = (el) => {
  const owner = ME.role === 'owner';
  const perm = Object.keys(ROLE_MODS).map(r => '<tr><td class="b">' + ({ owner: 'Owner', frontdesk: 'Front desk / cashier', doctor: 'Doctor', medtech: 'Medical technologist', radtech: 'Radiologic technologist', pharmacist: 'Pharmacist', hr: 'HR and payroll' }[r]) + '</td><td class="small">' + ROLE_MODS[r].filter(m => m !== 'settings').map(m => modMeta(m)[1]).join(', ') + '</td></tr>').join('');
  el.innerHTML = pgHead('Settings', '', '') + '<div class="grid2">' +
    '<div class="card"><div class="card-h"><h3>Appearance</h3></div><div class="flex between"><span>Dark mode</span><button class="btn" data-act="dark">' + ic(DB.dark ? 'sun' : 'moon') + (DB.dark ? 'Switch to light' : 'Switch to dark') + '</button></div><div class="flex between mt12"><span>Sidebar</span><span class="small muted">Drag the sidebar edge to resize. Narrow it for icons only.</span></div></div>' +
    '<div class="card"><div class="card-h"><h3>Install on your phone</h3></div><div class="small"><b>iPhone (Safari):</b> tap Share, then Add to Home Screen.<br><b>Android (Chrome):</b> tap the menu, then Install app or Add to Home screen.<br><span class="muted">Vitalis then opens like an app, full screen, signed in.</span></div></div>' +
    (owner ? '<div class="card"><div class="card-h"><h3>Clinic profile</h3></div><dl class="kv">' + [['Name', CLINIC.name], ['Address', CLINIC.address], ['Phone', CLINIC.phone], ['Email', CLINIC.email], ['Hours', CLINIC.hours], ['Branches', 'Main Branch']].map(r => '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>').join('') + '</dl></div>' +
      '<div class="card"><div class="card-h"><h3>Roles and access</h3></div>' + table([['Role'], ['Can open']], [perm]) + '</div>' +
      '<div class="card" style="grid-column:1/-1"><div class="card-h"><h3>Services and prices</h3><span class="xs muted">Changes apply to new bills and the website</span></div>' + table([['Code'], ['Service'], ['Department'], ['Price', 'num']], DB.services.map(s => '<tr><td class="b">' + s.code + '</td><td>' + s.name + '</td><td>' + deptName(s.dept) + '</td><td class="num"><input class="inp" type="number" value="' + s.price + '" style="width:110px;text-align:right;padding:5px 8px" data-chg="price" data-id="' + s.id + '"></td></tr>'), { maxh: '360px' }) + '</div>' : '') +
    '<div class="card"><div class="card-h"><h3>Demo data</h3></div><p class="small muted">Puts all sample data back to the start of the demo.</p><button class="btn danger" data-act="reset">' + ic('refresh') + 'Reset demo data</button></div>' +
    '<div class="card"><div class="card-h"><h3>About</h3></div><p class="small">Vitalis Health Station system, version V1.1.1 (demo).<br>Built by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener">LedgeRays Systems</a>.</p></div></div>';
};
Object.assign(ACT, {
  price: a => { const s = svc(a.dataset.id); s.price = +a.value; audit('Changed price of ' + s.name + ' to ' + peso(s.price)); saveDB(); toast('Price updated'); },
  reset: () => { if (!confirmReset()) return; }
});
function confirmReset() { const m = modal('Reset demo data?', '<p>All changes made during the demo will be cleared and the sample data restored.</p>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="rsok">Reset</button>' }); $('#rsok', m).onclick = () => { resetDB(); closeModal(); toast('Demo data reset'); renderApp(CUR.mod, CUR.args); }; return true; }
/* ===== Boot ===== */
document.addEventListener('submit', e => e.preventDefault(), true);
loadDB();
window.addEventListener('hashchange', route);
let _rzT, _wasMob = isMobile();
window.addEventListener('resize', () => { clearTimeout(_rzT); _rzT = setTimeout(() => { if (isMobile() !== _wasMob) { _wasMob = isMobile(); if ($('.app')) renderApp(CUR.mod, CUR.args); } }, 200); });
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
