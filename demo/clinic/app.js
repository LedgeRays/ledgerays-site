/* Vitalis Health Station V1.1.4 - compiled from TypeScript. Built by LedgeRays Systems. */
"use strict";
/* Vitalis Health Station — demo data (sample only) */
const DB_KEY = 'vitalis_demo_v2';
const CLINIC = {
    name: 'Vitalis Health Station',
    short: 'Vitalis',
    tagline: 'Clinic, Laboratory, Diagnostics and Pharmacy in one place',
    address: 'Purok 3, Poblacion, Nabunturan, Davao de Oro',
    lat: 7.6015, lng: 125.9660, fence: 150,
    youtube: '8ibgkwouP4g',
    phone: '+63 900 123 4567',
    email: 'hello@vitalis-demo.ph',
    hours: 'Mon to Sat, 7:00 AM to 6:00 PM'
};
function rngFactory(seed) {
    let a = seed;
    return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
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
        { id: 'D7', name: 'Dr. Gabriel Torres', spec: 'General Practice', short: 'GP', dept: 'clinic', sched: { 1: '1:00 PM - 6:00 PM', 2: '8:00 AM - 12:00 PM', 3: '1:00 PM - 6:00 PM', 4: '8:00 AM - 12:00 PM', 5: '8:00 AM - 5:00 PM', 6: '1:00 PM - 5:00 PM' }, pf: 300, color: '#0d9488', blocked: [] },
        { id: 'D5', name: 'Dr. Liza Fernandez', spec: 'Radiology and Sonology', short: 'Radiologist', dept: 'imaging', sched: { 1: 'Reader', 2: 'Reader', 3: 'Reader', 4: 'Reader', 5: 'Reader', 6: 'Reader' }, pf: 0, readerFee: 0.25, color: '#ea580c', blocked: [] },
        { id: 'D6', name: 'Dr. Ramon Aquino', spec: 'Pathology', short: 'Pathologist', dept: 'lab', sched: { 1: 'Sign-off', 2: 'Sign-off', 3: 'Sign-off', 4: 'Sign-off', 5: 'Sign-off', 6: 'Sign-off' }, pf: 0, readerFee: 0.05, color: '#0f766e', blocked: [] }
    ];
    const L = (n, unit, lo, hi) => ({ n, unit, lo, hi });
    const services = [
        { id: 'C-OB', code: 'CON-OB', name: 'OB-GYN Consultation', dept: 'clinic', price: 600, doc: 'D1' },
        { id: 'C-PED', code: 'CON-PED', name: 'Pediatric Consultation', dept: 'clinic', price: 500, doc: 'D2' },
        { id: 'C-IM', code: 'CON-IM', name: 'Internal Medicine Consultation', dept: 'clinic', price: 600, doc: 'D3' },
        { id: 'C-FM', code: 'CON-FM', name: 'General Consultation', dept: 'clinic', price: 400, doc: 'D4' },
        { id: 'C-GP', code: 'CON-GP', name: 'General Practitioner Consultation', dept: 'clinic', price: 400, doc: 'D7' },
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
        if (i === 9 || i === 13 || i === 25)
            age = 3 + Math.floor(R() * 8); // children
        if (i === 28 || i === 19)
            age = 63 + Math.floor(R() * 10);
        const by = new Date().getFullYear() - age;
        const bd = by + '-' + String(1 + Math.floor(R() * 12)).padStart(2, '0') + '-' + String(1 + Math.floor(R() * 27)).padStart(2, '0');
        patients.push({
            id: 'PT' + (1001 + i), pid: 'VHS-' + String(24100 + i * 7).padStart(6, '0'), first: f, last: l, sex: female ? 'F' : 'M', bdate: bd,
            mobile: '09' + (10 + Math.floor(R() * 89)) + ' ' + (100 + Math.floor(R() * 899)) + ' ' + (1000 + Math.floor(R() * 8999)),
            address: pick(['Poblacion, Nabunturan', 'Magsaysay, Nabunturan', 'Poblacion, Mawab', 'Linda, Montevista', 'Poblacion, Compostela', 'San Roque, Maco', 'Poblacion, New Bataan', 'Mapawa, Maragusan']) + ', Davao de Oro',
            civil: age < 18 ? 'Single' : pick(['Single', 'Married', 'Married', 'Widowed']),
            senior: age >= 60, pwd: i === 17, hmo: (i % 4 === 1) ? { id: pick(hmos).id, card: '8800-' + (100000 + Math.floor(R() * 899999)) } : null,
            phic: (i % 3 === 0) ? '12-' + (100000000 + Math.floor(R() * 899999999)) + '-' + Math.floor(R() * 9) : '',
            allergies: i % 7 === 0 ? 'Penicillin' : 'None known', history: i % 5 === 0 ? 'Hypertension' : (i % 6 === 0 ? 'Asthma' : 'None'),
            consent: true, created: addDays(T, -Math.floor(R() * 400)), prenatal: null, growth: null
        });
    }
    // OB patient with prenatal record
    const ob = patients[4];
    ob.first = 'Kristine';
    ob.sex = 'F';
    ob.bdate = '1995-03-18';
    ob.civil = 'Married';
    ob.senior = false;
    ob.hmo = { id: 'H2', card: '8800-552190' };
    ob.prenatal = { lmp: addDays(T, -7 * 24), gp: 'G2P1 (1001)', visits: [
            { date: addDays(T, -7 * 14), aog: '10w', wt: 56, bp: '110/70', fh: '-', fht: '152', note: 'Started prenatal vitamins' },
            { date: addDays(T, -7 * 8), aog: '16w', wt: 58, bp: '110/70', fh: '15 cm', fht: '148', note: 'Normal' },
            { date: addDays(T, -7 * 3), aog: '21w', wt: 60, bp: '120/80', fh: '20 cm', fht: '146', note: 'Congenital anomaly scan requested' }
        ] };
    [[21, '1994-08-21'], [14, '1997-02-11'], [8, '1991-11-05'], [16, '1989-06-30']].forEach(([i, bd]) => { patients[i].bdate = bd; patients[i].senior = false; patients[i].civil = 'Married'; });
    // Pedia patient growth + immunizations
    const pd = patients[9];
    pd.first = 'Nathan';
    pd.sex = 'M';
    pd.bdate = addDays(T, -365 * 3 - 40);
    pd.growth = { points: [[6, 7.6, 67], [12, 9.4, 75], [18, 10.6, 81], [24, 12.0, 87], [30, 13.1, 92], [36, 14.0, 96]],
        vax: [['BCG', 'At birth', true], ['Hepatitis B', 'At birth', true], ['Pentavalent 1-3', '6, 10, 14 weeks', true], ['OPV / IPV', '6, 10, 14 weeks', true], ['PCV 1-3', '6, 10, 14 weeks', true], ['MMR 1', '9 months', true], ['MMR 2', '12 months', true], ['Influenza (yearly)', 'Every year', false], ['Typhoid', '2 years and up', false]] };
    // Users / demo accounts
    const users = [
        { u: 'owner', name: 'Clinic Owner', role: 'owner', title: 'Owner / Administrator' },
        { u: 'frontdesk', name: 'Jessa Lim', role: 'frontdesk', title: 'Front Desk / Cashier' },
        { u: 'dr.ob', name: 'Dr. Andrea Villanueva', role: 'doctor', doc: 'D1', title: 'OB-GYN' },
        { u: 'dr.pedia', name: 'Dr. Marco Santiago', role: 'doctor', doc: 'D2', title: 'Pediatrics' },
        { u: 'dr.gp', name: 'Dr. Gabriel Torres', role: 'doctor', doc: 'D7', title: 'General Practitioner' },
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
        { id: 'E8', no: 'VHS-E008', name: 'Rico Valdez', position: 'Utility and Messenger', dept: 'Admin', rate: 14500, hired: addDays(T, -130), pin: '8888' }
    ].map((e, i) => Object.assign(e, { bio: String(101 + i), status: i === 7 ? 'Probationary' : 'Regular', birthday: ['1995-12-19', '1990-03-08', '1993-07-22', '1991-12-28', '1989-01-15', '1994-05-30', '1996-09-02', '1998-12-14'][i], sex: ['F', 'M', 'F', 'M', 'F', 'F', 'F', 'M'][i], license: [null, null, ['PRC RMT', 1], ['PRC RRT', 0.3], ['PRC RPh', 0.9], ['PRC RN', 2.5], null, null][i], docs: { contract: true, sss: true, phic: true, hdmf: true, tin: true, nbi: i !== 7, medical: true, photo: true, bank: i !== 1 }, type: 'Monthly', sched: '8:00 AM - 5:00 PM, Mon-Sat', sss: '34-' + (1000000 + Math.floor(R() * 8999999)) + '-' + Math.floor(R() * 9), phic: '12-' + (100000000 + Math.floor(R() * 899999999)) + '-' + Math.floor(R() * 9), hdmf: '1212-' + (1000 + Math.floor(R() * 8999)) + '-' + (1000 + Math.floor(R() * 8999)), tin: '***-***-' + (100 + Math.floor(R() * 899)), leave: { VL: 5 + Math.floor(R() * 6), SL: 4 + Math.floor(R() * 6) }, loans: [] }));
    employees.forEach(e => { if (e.license) {
        e.license = { type: e.license[0], no: '0' + (100000 + Math.floor(R() * 899999)), exp: addDays(T, Math.round(e.license[1] * 365)) };
    } });
    employees[1].loans.push({ type: 'Cash advance', amount: 3000, per: 750, bal: 1500 });
    employees[7].loans.push({ type: 'SSS salary loan', amount: 12000, per: 500, bal: 8500 });
    // DTR — last 45 days
    const dtr = [];
    for (let d = -45; d <= 0; d++) {
        const date = addDays(T, d), dw = dowOf(date);
        if (dw === 0)
            continue;
        employees.forEach(e => {
            const r = R();
            if (d === 0 && r < 0.12)
                return; // not yet in today
            if (r > 0.96) {
                dtr.push({ emp: e.id, date, status: 'Absent' });
                return;
            }
            const lateMin = r < 0.15 ? 5 + Math.floor(R() * 25) : 0;
            const inT = 8 * 60 - Math.floor(R() * 12) + lateMin;
            const otH = R() < 0.12 ? 1 + Math.floor(R() * 2) : 0;
            const outT = d === 0 ? null : 17 * 60 + Math.floor(R() * 8) + otH * 60;
            const src = e.id === 'E8' && R() < 0.5 ? 'Mobile GPS' : (R() < 0.85 ? 'Biometric' : 'Kiosk');
            const gps = src === 'Mobile GPS' ? { lat: CLINIC.lat + (R() - 0.5) * 0.004, lng: CLINIC.lng + (R() - 0.5) * 0.004 } : null;
            dtr.push({ emp: e.id, date, in: inT, out: outT, late: Math.max(0, inT - 480), ot: otH, otApproved: otH > 0 ? R() < 0.8 : false, status: 'Present', src, gps });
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
        if (dw === 0) {
            history.push({ date, clinic: 0, lab: 0, imaging: 0, pharmacy: 0, patients: 0 });
            continue;
        }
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
    const onboarding = [
        { id: 'OB1', name: 'Liza Morales', position: 'Staff Nurse', dept: 'Clinic', start: addDays(T, 3), rate: 22000, licensed: true, done: ['contract', 'sss', 'phic', 'hdmf', 'tin', 'photo'] },
        { id: 'OB2', name: 'Paul Garcia', position: 'Pharmacy Assistant', dept: 'Pharmacy', start: addDays(T, -2), rate: 15500, licensed: false, done: ['contract', 'sss', 'phic', 'hdmf', 'tin', 'nbi', 'medical', 'photo', 'bank', 'orient'] }
    ];
    const discipline = [
        { id: 'DC1', emp: 'E2', date: addDays(T, -20), issue: 'Habitual tardiness (6 times in 30 days)', stage: 2, notes: 'Written explanation received' },
        { id: 'DC2', emp: 'E8', date: addDays(T, -45), issue: 'Unauthorized absence', stage: 4, notes: 'Written warning issued' }
    ];
    const evals = [['E1', [4, 5, 4, 4, 5]], ['E2', [3, 4, 3, 4, 4]], ['E3', [5, 4, 5, 4, 4]], ['E4', [4, 4, 4, 5, 4]], ['E5', [5, 5, 4, 4, 5]], ['E6', [4, 5, 5, 4, 5]], ['E7', [4, 4, 4, 4, 4]], ['E8', [3, 3, 4, 3, 4]]].map(x => ({ emp: x[0], scores: x[1], period: 'H2 ' + new Date().getFullYear() }));
    const training = [
        { emp: 'E3', title: 'Quality Control in Hematology', units: 8, date: addDays(T, -60) },
        { emp: 'E6', title: 'Basic Life Support (BLS)', units: 6, date: addDays(T, -30) },
        { emp: 'E5', title: 'Good Pharmacy Practice Update', units: 10, date: addDays(T, -90) },
        { emp: 'E4', title: 'Radiation Safety Refresher', units: 4, date: addDays(T, -15) }
    ];
    const roster = {};
    employees.forEach((e, i) => { roster[e.id] = [0, 1, 2, 3, 4, 5, 6].map(d => d === 0 ? 'OFF' : (i % 3 === 0 && d === 3 ? 'OFF' : (i === 1 || i === 4 ? (d % 2 ? 'MID' : 'PM') : 'AM'))); });
    const prices = { M1: { S1: 1.2, S2: 1.35, S3: 1.3 }, M2: { S1: 3.5, S2: 3.3, S3: 3.8 }, M5: { S1: 5, S2: 4.6, S3: 5.4 }, M6: { S1: 2, S2: 2.2, S3: 1.9 }, K3: { S1: 38, S2: 35, S3: 37 }, K10: { S1: 98, S2: 95, S3: 90 } };
    const moves = [];
    const approvals = [
        { id: 'AQ1', kind: 'Discount', text: 'Special discount 10% for Patricia Castro (financial hardship)', by: 'Jessa Lim', amount: 260, status: 'Pending', t: Date.now() - 3600000 },
        { id: 'AQ2', kind: 'Price change', text: 'Increase Lipid Profile from 650 to 700', by: 'Kristine Bautista, RMT', amount: 50, status: 'Pending', t: Date.now() - 7200000 },
        { id: 'AQ3', kind: 'Purchase order', text: 'PO-2026-0129 Imaging Solutions Trading (gel and X-ray film)', by: 'Joel Navarro, RRT', amount: 10660, status: 'Pending', t: Date.now() - 9600000 }
    ];
    const db = {
        v: 2, created: T, chart: { style: 'line', mix: 'donut', pal: 'clear' }, onboarding, discipline, evals, training, roster, prices, moves, approvals, docdtr: [], doctors, services, packages, hmos, suppliers, items, patients, users, employees, dtr, leaves, equipment, history, expenses, pos, companies,
        appts: [], visits: [], bills: [], claims: [], sales: [], payruns: [], audit: [], notifs: [], cashcounts: [], seq: { visit: 2611, bill: 5120, ref: 30400, sale: 880, queue: {} }
    };
    // Appointments: today + upcoming
    const apptSeed = [
        [0, 'D1', 'C-OB', '9:00 AM', 4, 'Checked in', 'Online'], [0, 'D1', 'C-OB', '9:30 AM', 21, 'Booked', 'Online'], [0, 'D1', 'C-OB', '10:30 AM', 14, 'Booked', 'Phone'],
        [0, 'D4', 'C-FM', '8:30 AM', 2, 'Checked in', 'Walk-in'], [0, 'D2', 'C-PED', '9:00 AM', 9, 'Checked in', 'Online'], [0, 'D4', 'C-FM', '11:00 AM', 15, 'Booked', 'Online'],
        [1, 'D3', 'C-IM', '9:00 AM', 19, 'Booked', 'Online'], [1, 'D2', 'C-PED', '1:30 PM', 13, 'Booked', 'Phone'], [2, 'D1', 'C-OB', '9:00 AM', 8, 'Booked', 'Online'],
        [2, 'D4', 'C-FM', '2:00 PM', 23, 'Booked', 'Online'], [0, 'D7', 'C-GP', '10:30 AM', 26, 'Booked', 'Online'], [1, 'D7', 'C-GP', '8:30 AM', 29, 'Booked', 'Phone'], [5, 'D3', 'C-IM', '10:00 AM', 28, 'Booked', 'Online'], [-1, 'D1', 'C-OB', '9:30 AM', 16, 'No-show', 'Online']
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
    const v8 = mkVisit(12, 'D7', ['C-GP'], 'Waiting', '9:35 AM', { complaint: 'Skin rash for 3 days' });
    mkVisit(24, 'D7', ['C-GP', 'L-CBC'], 'Waiting', '9:40 AM', { complaint: 'Fever and body pain' });
    // statuses of items
    const res = (sv, vals) => ({ values: vals, by: 'Kristine Bautista, RMT', at: T + ' 08:40' });
    v1.items[1].status = 'Released';
    v1.items[1].result = res('L-CBC', ['132', '0.40', '12.8', '4.6', '255', '78', '18']);
    v1.items[1].ref = 'R-' + (db.seq.ref++);
    v1.items[1].signed = 'Dr. Ramon Aquino';
    v1.items[2].status = 'Released';
    v1.items[2].result = res('L-UA', ['Yellow', 'Clear', '6.0', '1.015', 'Negative', 'Negative', '1-2', '0-1']);
    v1.items[2].ref = 'R-' + (db.seq.ref++);
    v1.items[2].signed = 'Dr. Ramon Aquino';
    v3.items[1].status = 'In progress';
    v3.items[2].status = 'For sign-off';
    v3.items[2].result = res('L-UA', ['Yellow', 'Slightly hazy', '6.5', '1.020', 'Trace', 'Negative', '3-5', '0-2']);
    v4.items[1].status = 'For sign-off';
    v4.items[1].result = res('L-CBC', ['145', '0.43', '7.2', '5.0', '280', '60', '32']);
    v4.items[4].status = 'In progress';
    v5.items[1].status = 'Released';
    v5.items[1].result = res('L-FBS', ['6.4']);
    v5.items[1].ref = 'R-' + (db.seq.ref++);
    v5.items[1].signed = 'Dr. Ramon Aquino';
    v5.items[2].status = 'Released';
    v5.items[2].result = res('L-LIP', ['5.9', '1.9', '1.1', '3.9']);
    v5.items[2].ref = 'R-' + (db.seq.ref++);
    v5.items[2].signed = 'Dr. Ramon Aquino';
    v5.items[3].status = 'For sign-off';
    v5.items[3].result = { text: services.find(s => s.id === 'I-ECG').tpl, by: 'Joel Navarro, RRT', at: T + ' 08:20' };
    // Past released result for the website demo lookup
    const pastP = patients[0];
    const pv = { id: id('V'), vno: 'V-2590', patient: pastP.id, date: addDays(T, -3), time: '10:15 AM', doc: 'D4', complaint: 'Pre-employment', status: 'Completed', vitals: {}, note: {}, rx: [], payer: 'Cash',
        items: [{ id: id('I'), svc: 'L-CBC', dept: 'lab', status: 'Released', ref: 'R-30188', signed: 'Dr. Ramon Aquino', result: { values: ['138', '0.41', '8.1', '4.8', '262', '58', '34'], by: 'Kristine Bautista, RMT', at: addDays(T, -3) + ' 11:05' } },
            { id: id('I'), svc: 'I-CXR', dept: 'imaging', status: 'Released', ref: 'R-30189', signed: 'Dr. Liza Fernandez', result: { text: services.find(s => s.id === 'I-CXR').tpl, by: 'Joel Navarro, RRT', at: addDays(T, -3) + ' 11:30' } }] };
    db.visits.unshift(pv);
    for (let k = 1; k <= 20; k++) {
        const pi = (k * 7) % 30, dd = addDays(T, -k * 3), dk = ['D1', 'D2', 'D3', 'D4', 'D7'][k % 5];
        if (dowOf(dd) === 0)
            continue;
        db.visits.unshift({ id: id('V'), vno: 'V-' + (2500 + k), patient: patients[pi].id, date: dd, time: '9:00 AM', doc: dk, complaint: 'Follow-up', status: 'Completed', vitals: { bp: (110 + (k % 4) * 8) + '/' + (70 + (k % 3) * 5), wt: 50 + k }, note: { a: ['Essential hypertension', 'Acute upper respiratory infection', 'Normal pregnancy, supervised', 'Type 2 diabetes mellitus', 'Allergic rhinitis'][k % 5], p: 'Follow-up in 2 weeks' }, rx: [], payer: 'Cash', items: [{ id: id('I'), svc: services.find(x => x.doc === dk).id, dept: 'clinic', status: 'Done' }], followup: k < 6 ? addDays(T, k) : null });
    }
    db.demoLookup = { ref: 'R-30188', bdate: pastP.bdate, name: pastP.first + ' ' + pastP.last };
    // Queue numbers
    let qn = 1;
    db.visits.filter(v => v.date === T).forEach(v => { v.queue = 'A' + String(qn++).padStart(3, '0'); });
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

"use strict";
/* ===== Core helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const peso = (n, d = 2) => '₱' + Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: d, maximumFractionDigits: d });
const peso0 = n => peso(n, 0);
const num = n => Number(n || 0).toLocaleString('en-PH');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fdate = iso => { if (!iso)
    return '-'; const d = new Date(iso.slice(0, 10) + 'T00:00:00'); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
const fdateS = iso => { const d = new Date(iso.slice(0, 10) + 'T00:00:00'); return MON[d.getMonth()] + ' ' + d.getDate(); };
const ftime = m => { if (m == null)
    return '-'; const h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM'; return ((h + 11) % 12 + 1) + ':' + String(mm).padStart(2, '0') + ' ' + ap; };
const nowTime = () => { const d = new Date(); return ftime(d.getHours() * 60 + d.getMinutes()); };
const ago = t => { const s = Math.round((Date.now() - t) / 1000); if (s < 60)
    return 'just now'; if (s < 3600)
    return Math.round(s / 60) + ' min ago'; if (s < 86400)
    return Math.round(s / 3600) + ' hr ago'; return Math.round(s / 86400) + ' d ago'; };
const age = bd => { const b = new Date(bd + 'T00:00:00'), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate()))
    a--; return a; };
const ageTxt = bd => { const a = age(bd); if (a >= 2)
    return a + ' yrs'; const m = Math.floor((Date.now() - new Date(bd)) / 2.63e9); return m + ' mos'; };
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
    try {
        const s = localStorage.getItem(DB_KEY);
        if (s) {
            const d = JSON.parse(s);
            if (d && d.v === 2 && d.created === todayISO()) {
                DB = d;
                if (DB.youtube)
                    CLINIC.youtube = DB.youtube;
                return;
            }
        }
    }
    catch (e) { }
    DB = seedDB();
    saveDB();
}
let _svT;
function saveDB() { clearTimeout(_svT); _svT = setTimeout(() => { try {
    localStorage.setItem(DB_KEY, JSON.stringify(DB));
}
catch (e) { } }, 150); }
function resetDB() { const ch = DB && DB.chart; DB = seedDB(); if (ch)
    DB.chart = ch; applyPalette(); try {
    localStorage.setItem(DB_KEY, JSON.stringify(DB));
}
catch (e) { } }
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
    const it = item(itemId);
    if (!it.batches)
        return 0;
    it.batches.sort((a, b) => a.exp.localeCompare(b.exp));
    let left = qty, cost = 0;
    for (const b of it.batches) {
        if (left <= 0)
            break;
        const t = Math.min(b.qty, left);
        b.qty -= t;
        left -= t;
    }
    it.batches = it.batches.filter(b => b.qty > 0 || it.batches.length === 1);
    return qty - left;
}
/* ===== UI: modal, toast ===== */
function modal(title, body, opts = {}) {
    closeModal();
    const m = document.createElement('div');
    m.className = 'mb';
    m.id = 'modal';
    m.innerHTML = '<div class="md ' + (opts.size || '') + '"><div class="md-h"><h3>' + title + '</h3><button class="ib" data-close>' + ic('x') + '</button></div><div class="md-b">' + body + '</div>' + (opts.foot ? '<div class="md-f">' + opts.foot + '</div>' : '') + '</div>';
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]'))
        closeModal(); });
    document.body.appendChild(m);
    if (opts.onOpen)
        opts.onOpen(m);
    return m;
}
function closeModal() { const m = $('#modal'); if (m)
    m.remove(); }
function toast(msg) {
    $$('.vtoast').forEach(t => t.remove());
    const t = document.createElement('div');
    t.className = 'vtoast';
    t.innerHTML = ic('checkc') + '<span>' + msg + '</span>';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
}
function printEl(sel) {
    const el = $(sel) || $(sel.replace(/\.doc$/, '.doc-paper'));
    if (!el)
        return;
    let st = document.getElementById('pgsz');
    if (!st) {
        st = document.createElement('style');
        st.id = 'pgsz';
        document.head.appendChild(st);
    }
    st.textContent = '@page{size:' + (el.classList.contains('half') ? '5.5in 8.5in' : el.classList.contains('doc-paper') ? 'letter' : 'auto') + ';margin:0}';
    el.classList.add('printable');
    window.print();
    setTimeout(() => el.classList.remove('printable'), 500);
}
function countUp(root) {
    $$('[data-count]', root).forEach(el => {
        const target = parseFloat(el.dataset.count), isPeso = el.dataset.fmt === 'peso', dur = 900, t0 = performance.now();
        const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = target * e; el.textContent = isPeso ? peso0(v) : num(Math.round(v)); if (k < 1)
            requestAnimationFrame(step); };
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
        const x = P.l + cw * i + (cw - bw) / 2;
        let base = H - P.b;
        series.forEach((s, si) => {
            const hh = (s.data[i] / max) * (H - P.t - P.b);
            if (hh <= 0)
                return;
            const rx = si === series.length - 1 ? 5 : 0;
            g += '<rect class="bar-anim" style="animation-delay:' + (i * 40) + 'ms" x="' + x + '" y="' + (base - hh) + '" width="' + bw + '" height="' + hh + '" rx="' + rx + '" fill="' + s.color + '"><title>' + esc(lb) + ' - ' + s.name + ': ' + (opt.money ? peso0(s.data[i]) : s.data[i]) + '</title></rect>';
            base -= hh;
        });
        if (labels.length <= 16 || i % 2 === 0)
            g += '<text x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10.5" fill="var(--muted)">' + esc(lb) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + g + '</svg>';
}
function donut(parts, center) {
    const total = sum(parts, p => p.value) || 1, R = 70, C = 2 * Math.PI * R;
    let off = 0, g = '';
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
    for (let k = 0; k <= 3; k++) {
        const y = P.t + (H - P.t - P.b) * k / 3;
        g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)" stroke-dasharray="3 4"/><text x="' + (P.l - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="var(--muted)">' + Math.round(max * (1 - k / 3)) + '</text>';
    }
    g += '<path d="' + area + '" fill="url(#lg' + (opt.id || '') + ')" class="fadein"/><path d="' + d + '" fill="none" stroke="' + (opt.color || '#16A34A') + '" stroke-width="2.5" stroke-linejoin="round" class="line-anim"/>';
    data.forEach((v, i) => { if (i === data.length - 1)
        g += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="4.5" fill="' + (opt.color || '#16A34A') + '" stroke="var(--card)" stroke-width="2"/>'; if (labels.length <= 15 || i % 2 === 0)
        g += '<text x="' + X(i) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + esc(labels[i]) + '</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + g + '</svg>';
}
function legend(items) { return '<div class="legend">' + items.map(i => '<span><i class="dot" style="background:' + i[1] + '"></i>' + i[0] + '</span>').join('') + '</div>'; }
/* ===== Session / roles ===== */
let ME = null;
function loadMe() { try {
    const u = sessionStorage.getItem('vhs_user');
    ME = u ? DB.users.find(x => x.u === u) || null : null;
}
catch (e) {
    ME = null;
} }
function login(u) { ME = DB.users.find(x => x.u === u); try {
    sessionStorage.setItem('vhs_user', u);
}
catch (e) { } audit('Signed in'); }
function logout() { if (ME)
    audit('Signed out'); ME = null; try {
    sessionStorage.removeItem('vhs_user');
}
catch (e) { } location.hash = '#/login'; }
const NAV = [
    ['Overview', [['dashboard', 'Dashboard', 'grid'], ['home', 'Dashboard', 'grid'], ['analytics', 'Analytics', 'chart'], ['approvals', 'Approvals', 'checkc']]],
    ['My work', [['today', 'My Dashboard', 'grid'], ['mysched', 'My Calendar', 'cal'], ['templates', 'Forms & Templates', 'doc'], ['earnings', 'My Earnings', 'wallet']]],
    ['Patient care', [['frontdesk', 'Front Desk & Queue', 'users'], ['appointments', 'Appointments', 'cal'], ['schedule', 'Doctors\' Schedule', 'clock'], ['patients', 'Patients', 'user']]],
    ['Services', [['lab', 'Laboratory', 'flask'], ['imaging', 'Diagnostics', 'scan'], ['results', 'Results & Sign-off', 'checkc'], ['pharmacy', 'Pharmacy', 'pill']]],
    ['Billing & Finance', [['billing', 'Billing & Cashier', 'receipt'], ['hmo', 'HMO & PhilHealth', 'shield'], ['ape', 'Corporate APE', 'brief'], ['finance', 'Finance', 'chart']]],
    ['Inventory', [['inventory', 'Inventory', 'box'], ['purchasing', 'Purchasing', 'truck'], ['equipment', 'Equipment', 'wrench']]],
    ['People', [['hrdash', 'HR Dashboard', 'grid'], ['hr', 'Employees (201)', 'idc'], ['onboard', 'Onboarding', 'user'], ['leave', 'Leave & Overtime', 'cal'], ['roster', 'Shift Roster', 'list'], ['dtr', 'Time Records (DTR)', 'clock'], ['payroll', 'Payroll', 'cash'], ['govreports', 'Gov\'t Reports', 'building'], ['relations', 'Discipline & Evaluation', 'shield']]],
    ['System', [['tv', 'Queue TV Display', 'tv'], ['audit', 'Audit Log', 'list'], ['settings', 'Settings', 'gear']]]
];
const ROLE_MODS = {
    owner: ['dashboard', 'analytics', 'approvals', 'frontdesk', 'appointments', 'schedule', 'patients', 'lab', 'imaging', 'results', 'pharmacy', 'billing', 'hmo', 'ape', 'finance', 'inventory', 'purchasing', 'equipment', 'hrdash', 'hr', 'onboard', 'leave', 'roster', 'dtr', 'payroll', 'govreports', 'relations', 'tv', 'audit', 'settings'],
    frontdesk: ['home', 'frontdesk', 'appointments', 'schedule', 'patients', 'billing', 'hmo', 'ape', 'tv', 'settings'],
    doctor: ['today', 'mysched', 'patients', 'results', 'templates', 'earnings', 'settings'],
    medtech: ['home', 'lab', 'results', 'patients', 'inventory', 'equipment', 'settings'],
    radtech: ['home', 'imaging', 'results', 'patients', 'inventory', 'equipment', 'settings'],
    pharmacist: ['home', 'pharmacy', 'inventory', 'purchasing', 'settings'],
    hr: ['hrdash', 'hr', 'onboard', 'leave', 'roster', 'dtr', 'payroll', 'govreports', 'relations', 'settings']
};
const MOB_TABS = {
    owner: ['dashboard', 'frontdesk', 'billing', 'payroll'],
    frontdesk: ['home', 'frontdesk', 'appointments', 'billing'],
    doctor: ['today', 'patients', 'results', 'mysched', 'earnings'],
    medtech: ['home', 'lab', 'results', 'patients', 'inventory'],
    radtech: ['home', 'imaging', 'results', 'patients', 'inventory'],
    pharmacist: ['home', 'pharmacy', 'inventory', 'purchasing'],
    hr: ['hrdash', 'hr', 'dtr', 'payroll']
};
const modMeta = id => { for (const g of NAV)
    for (const m of g[1])
        if (m[0] === id)
            return m; return [id, id, 'grid']; };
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
    document.body.classList.toggle('inapp', parts[0] === 'app');
    disposeCharts();
    if (parts[0] === 'verify')
        return renderVerify(parts[1]);
    if (parts[0] === '' || parts[0] === 'home')
        return renderSite(parts[1]);
    if (parts[0] === 'login')
        return renderLogin();
    if (parts[0] === 'kiosk')
        return renderKiosk();
    if (parts[0] === 'tvdisplay')
        return renderTV();
    if (parts[0] === 'app') {
        loadMe();
        if (!ME) {
            location.hash = '#/login';
            return;
        }
        const mod = parts[1] || ROLE_MODS[ME.role][0];
        if (!VIEWS[mod] || !can(mod) && !['consult', 'patient'].includes(mod)) {
            location.hash = '#/app/' + ROLE_MODS[ME.role][0];
            return;
        }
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
    drawSidebar(mod);
    drawTopbar(mod);
    drawBnav(mod);
    const view = $('#view');
    view.className = 'view';
    view.scrollTop = 0;
    disposeCharts();
    EC_Q = [];
    if (isMobile())
        app.classList.remove('mini');
    try {
        VIEWS[mod](view, args);
    }
    catch (e) {
        view.innerHTML = '<div class="card">Something went wrong: ' + esc(e.message) + '</div>';
        console.error(e);
    }
    Array.from(view.children).forEach((c, i) => { c.classList.add('fadein'); c.style.animationDelay = (i * 45) + 'ms'; });
    if (!$('.fill', view) && view.lastElementChild && view.children.length > 1)
        view.lastElementChild.classList.add('fill');
    countUp(view);
    requestAnimationFrame(mountCharts);
}
function navCount(m) {
    const T = todayISO();
    if (m === 'frontdesk')
        return DB.visits.filter(v => v.date === T && ['Waiting', 'For billing'].includes(v.status)).length;
    if (m === 'lab')
        return labItems().filter(x => ['Ordered', 'In progress'].includes(x.it.status)).length;
    if (m === 'imaging')
        return imgItems().filter(x => ['Ordered', 'In progress'].includes(x.it.status)).length;
    if (m === 'results')
        return signoffList().length;
    if (m === 'billing')
        return DB.visits.filter(v => v.date === T && v.status === 'For billing').length;
    if (m === 'today' && ME && ME.doc)
        return DB.visits.filter(v => v.date === T && v.doc === ME.doc && ['Waiting', 'In consult'].includes(v.status)).length;
    return 0;
}
function drawSidebar(mod) {
    const mods = ROLE_MODS[ME.role];
    let h = '<div class="sb-top">' + brandMark() + '<div class="brand-txt"><b>' + CLINIC.short + '</b><span>Health Station</span></div></div><nav class="sb-nav">';
    NAV.forEach(g => {
        const its = g[1].filter(m => mods.includes(m[0]));
        if (!its.length)
            return;
        h += '<div class="sb-g">' + g[0] + '</div>';
        its.forEach(m => { const c = navCount(m[0]); h += '<a class="sb-a' + (m[0] === mod || (mod === 'consult' && m[0] === 'today') || (mod === 'patient' && m[0] === 'patients') ? ' on' : '') + '" href="#/app/' + m[0] + '" title="' + m[1] + '">' + ic(m[2]) + '<span>' + m[1] + '</span>' + (c ? '<b class="cnt">' + c + '</b>' : '') + '</a>'; });
    });
    h += '</nav><div class="sb-user"><div class="av">' + initials(ME.name) + '<i class="on-dot"></i></div><div class="grow"><div class="nm">' + esc(ME.name) + '</div><div class="rl">' + esc(ME.title) + '</div></div><button class="ib" style="background:transparent;border-color:rgba(255,255,255,.12);color:#cfe2d8" data-act="logout" title="Sign out">' + ic('logout') + '</button></div><div class="sb-pw">Powered by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener">LedgeRays Systems</a></div>';
    $('.sb').innerHTML = h;
}
function drawTopbar(mod) {
    const m = modMeta(mod === 'consult' ? 'today' : mod === 'patient' ? 'patients' : mod);
    const title = mod === 'consult' ? 'Consultation' : mod === 'patient' ? 'Patient Chart' : m[1];
    const grp = (NAV.find(g => g[1].some(x => x[0] === m[0])) || ['Vitalis'])[0];
    const unread = DB.notifs.filter(n => isForMe(n) && !n.read).length;
    $('.tb').innerHTML = '<button class="ib mob-only" data-act="drawer">' + ic('menu') + '</button><button class="ib desk-only" data-act="mini" title="Collapse sidebar">' + ic('menu') + '</button><div class="grow"><h1>' + title + '</h1><div class="crumb hide-m">' + grp + ' <span style="opacity:.5">/</span> ' + title + ' &middot; ' + DOW[new Date().getDay()] + ', ' + fdate(todayISO()) + '</div></div>' +
        '<div class="tb-search"> ' + ic('search') + '<input class="inp" id="gsearch" placeholder="Search patient name or ID"></div>' +
        (ME.role === 'owner' ? '<select class="branch" data-act="branch"><option>Main Branch</option><option>+ Add branch</option></select>' : '') +
        '<button class="ib" data-act="dark" title="Light / dark">' + ic(DB.dark ? 'sun' : 'moon') + '</button>' +
        '<div style="position:relative"><button class="ib" data-act="notifs" title="Notifications">' + ic('bell') + (unread ? '<i class="pip"></i>' : '') + '</button></div>' +
        '<button class="ib mob-only tb-me" data-act="profile" title="Account"><span class="av" style="width:30px;height:30px;font-size:11px;background:var(--em)">' + initials(ME.name) + '</span></button>' +
        '<div class="tb-user hide-m"><div class="av" style="width:34px;height:34px;font-size:12px">' + initials(ME.name) + '</div><div><div class="b small">' + esc(ME.name.split(',')[0]) + '</div><div class="xs muted">' + esc(ME.title) + '</div></div></div>';
}
function isForMe(n) { return n.to.includes(ME.role) || (ME.doc && n.to.includes(ME.doc)); }
function drawBnav(mod) {
    const tabs = MOB_TABS[ME.role];
    let h = tabs.map(t => { const m = modMeta(t); return '<a href="#/app/' + t + '" class="' + (t === mod || (mod === 'consult' && t === 'today') || (mod === 'patient' && t === 'patients') ? 'on' : '') + '">' + ic(m[2]) + '<span>' + m[1].replace('Front Desk & Queue', 'Queue').replace('Results & Sign-off', 'Results').replace('Billing & Cashier', 'Billing').replace('My Calendar', 'Calendar').replace('My Dashboard', 'Home').replace('My Earnings', 'Earnings').replace('Employees & Leave', 'Employees').replace('Time Records (DTR)', 'DTR') + '</span></a>'; }).join('');
    if (tabs.length < 5)
        h += '<a data-act="drawer">' + ic('more') + '<span>More</span></a>';
    $('.bnav').innerHTML = h;
}
function initShell() {
    const app = $('.app');
    try {
        const w = parseInt(localStorage.getItem('vhs_sbw'));
        if (w)
            setSbw(w);
        else if (window.innerWidth < 1100)
            setSbw(76);
    }
    catch (e) { }
    const rsz = $('.rsz');
    rsz.addEventListener('pointerdown', e => {
        e.preventDefault();
        app.classList.add('resizing');
        rsz.setPointerCapture(e.pointerId);
        const mv = ev => setSbw(ev.clientX);
        const up = () => { app.classList.remove('resizing'); rsz.removeEventListener('pointermove', mv); rsz.removeEventListener('pointerup', up); try {
            localStorage.setItem('vhs_sbw', parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sbw')));
        }
        catch (e) { } };
        rsz.addEventListener('pointermove', mv);
        rsz.addEventListener('pointerup', up);
    });
    $('.scrim').addEventListener('click', () => app.classList.remove('drawer'));
    app.addEventListener('click', e => {
        const a = e.target.closest('[data-act]');
        if (!a || a.tagName === 'SELECT' || a.tagName === 'INPUT')
            return;
        const fn = ACT[a.dataset.act];
        if (fn) {
            e.preventDefault();
            fn(a, e);
        }
    });
    app.addEventListener('change', e => { const a = e.target.closest('[data-chg]'); if (a && ACT[a.dataset.chg])
        ACT[a.dataset.chg](a, e); if (e.target.dataset.act === 'branch' && e.target.value !== 'Main Branch') {
        e.target.value = 'Main Branch';
        modal('Add a branch', '<p>Multi-branch is ready in the system. Each branch gets its own queue, inventory and cashier, and the owner dashboard can show all branches combined or one at a time.</p><p class="muted small">Available in the full build.</p>', { foot: '<button class="btn pri" data-close>Got it</button>' });
    } });
    app.addEventListener('input', e => { const a = e.target.closest('[data-inp]'); if (a && ACT[a.dataset.inp])
        ACT[a.dataset.inp](a, e); });
    app.addEventListener('keydown', e => { if (e.target.id === 'gsearch' && e.key === 'Enter') {
        const q = e.target.value.trim();
        if (q) {
            SEARCHQ = q;
            go('#/app/patients');
            setTimeout(() => route(), 0);
        }
    } });
}
let SEARCHQ = '';
document.addEventListener('keydown', e => { if (e.key === 'Escape')
    closeModal(); });
function setSbw(w) {
    w = Math.max(72, Math.min(320, w));
    const mini = w < 150 && !isMobile();
    document.documentElement.style.setProperty('--sbw', (mini ? 76 : w) + 'px');
    $('.app').classList.toggle('mini', mini);
}
Object.assign(ACT, {
    logout: () => logout(),
    drawer: () => $('.app').classList.toggle('drawer'),
    mini: () => { const mini = $('.app').classList.contains('mini'); setSbw(mini ? 248 : 76); try {
        localStorage.setItem('vhs_sbw', mini ? 248 : 76);
    }
    catch (e) { } },
    dark: () => { DB.dark = !DB.dark; saveDB(); document.body.classList.toggle('dark', DB.dark); renderApp(CUR.mod, CUR.args); },
    profile: () => { modal('Account', '<div class="flex mb12"><div class="av" style="width:48px;height:48px;font-size:16px;background:var(--em)">' + initials(ME.name) + '</div><div><div class="b">' + esc(ME.name) + '</div><div class="small muted">' + esc(ME.title) + '</div></div></div><div class="vcol"><a class="btn" href="#/app/settings" onclick="closeModal()">' + ic('gear') + 'Settings</a><button class="btn" onclick="closeModal();ACT.dark()">' + ic(DB.dark ? 'sun' : 'moon') + (DB.dark ? 'Light mode' : 'Dark mode') + '</button><a class="btn" href="#/kiosk" onclick="closeModal()">' + ic('clock') + 'Staff time clock</a><button class="btn danger" onclick="closeModal();logout()">' + ic('logout') + 'Sign out</button></div>'); },
    notifs: (a) => {
        const ex = $('.drop');
        if (ex) {
            ex.remove();
            return;
        }
        const list = DB.notifs.filter(isForMe).slice(0, 8);
        const d = document.createElement('div');
        d.className = 'drop';
        d.innerHTML = '<div class="flex between" style="padding:6px 8px 10px"><b>Notifications</b><span class="xs muted">' + list.length + ' recent</span></div>' + (list.length ? list.map(n => '<div class="li" style="padding:9px 8px">' + '<i class="dot" style="background:' + (n.read ? 'var(--line)' : 'var(--em)') + '"></i><div class="grow"><div class="small">' + esc(n.text) + '</div><div class="xs muted">' + ago(n.t) + '</div></div></div>').join('') : '<div class="muted small" style="padding:8px">No notifications.</div>');
        a.parentElement.appendChild(d);
        list.forEach(n => n.read = true);
        saveDB();
        setTimeout(() => document.addEventListener('click', function h(e) { if (!d.contains(e.target)) {
            d.remove();
            document.removeEventListener('click', h);
        } }), 0);
        const pip = $('.pip', a);
        if (pip)
            pip.remove();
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

"use strict";
/* ===== Charts: Apache ECharts, palette and style chosen in Settings ===== */
const PALETTES = {
    clear: { name: 'Vitalis Clear', clinic: ['#16A34A', '#4ADE80'], lab: ['#2563EB', '#60A5FA'], imaging: ['#F59E0B', '#FCD34D'], pharmacy: ['#8B5CF6', '#C4B5FD'], extra: ['#0D9488', '#EC4899', '#64748B', '#84CC16'] },
    greens: { name: 'Emerald greens', clinic: ['#15803d', '#4ade80'], lab: ['#0f766e', '#2dd4bf'], imaging: ['#65a30d', '#bef264'], pharmacy: ['#0B3D2E', '#34d399'], extra: ['#22C55E', '#14B8A6', '#A3E635', '#166534'] },
    ocean: { name: 'Ocean', clinic: ['#0369A1', '#38BDF8'], lab: ['#0D9488', '#5EEAD4'], imaging: ['#1E40AF', '#93C5FD'], pharmacy: ['#0891B2', '#67E8F9'], extra: ['#0EA5E9', '#14B8A6', '#6366F1', '#64748B'] },
    sunset: { name: 'Sunset', clinic: ['#EA580C', '#FDBA74'], lab: ['#DB2777', '#F9A8D4'], imaging: ['#CA8A04', '#FDE047'], pharmacy: ['#7C3AED', '#C4B5FD'], extra: ['#F43F5E', '#F59E0B', '#8B5CF6', '#64748B'] }
};
const CHART_STYLES = [['line', 'Line'], ['area', 'Area'], ['grouped', 'Bars side by side'], ['stacked', 'Stacked bars'], ['hbar', 'Horizontal bars']];
const MIX_STYLES = [['donut', 'Donut'], ['pie', 'Pie'], ['bars', 'Bars']];
const PAL = { clinic: [], lab: [], imaging: [], pharmacy: [], em: [], teal: [], lime: [], deep: [], amber: ['#d97706', '#fcd34d'], red: ['#dc2626', '#fca5a5'], slate: ['#94a3b8', '#cbd5e1'] };
let SERIES_COLORS = [];
function chartPrefs() { return (typeof DB !== 'undefined' && DB && DB.chart) || { style: 'line', mix: 'donut', pal: 'clear' }; }
function applyPalette() {
    const p = PALETTES[chartPrefs().pal] || PALETTES.clear;
    ['clinic', 'lab', 'imaging', 'pharmacy'].forEach(k => PAL[k] = p[k]);
    PAL.em = p.clinic;
    PAL.teal = p.lab;
    PAL.lime = p.imaging;
    PAL.deep = p.pharmacy;
    SERIES_COLORS = [p.clinic[0], p.lab[0], p.imaging[0], p.pharmacy[0]].concat(p.extra);
    if (typeof document !== 'undefined') {
        const r = document.documentElement.style;
        r.setProperty('--c-clinic', p.clinic[0]);
        r.setProperty('--c-lab', p.lab[0]);
        r.setProperty('--c-imaging', p.imaging[0]);
        r.setProperty('--c-pharmacy', p.pharmacy[0]);
    }
}
applyPalette();
let EC_Q = [], EC_LIVE = [];
const hasEC = () => typeof window !== 'undefined' && !!window.echarts && typeof window.echarts.init === 'function';
function grad(c, horiz) { if (!hasEC())
    return c[0]; return new echarts.graphic.LinearGradient(0, horiz ? 0 : 1, horiz ? 1 : 0, 0, [{ offset: 0, color: c[0] }, { offset: 1, color: c[0] + 'CC' }]); }
function areaGrad(color, strong) { if (!hasEC())
    return color; return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: color + (strong ? '66' : '40') }, { offset: 1, color: color + '05' }]); }
function themeVars() {
    const dark = document.body.classList.contains('dark');
    return { dark, ink: dark ? '#e6efe9' : '#0f1f19', muted: dark ? '#93a69c' : '#6b7c74', line: dark ? '#1f3329' : '#edf1ee', card: dark ? '#10201a' : '#ffffff' };
}
function baseOpt() {
    const v = themeVars();
    return {
        textStyle: { fontFamily: 'Inter, system-ui, sans-serif', color: v.muted },
        animationDuration: 800, animationEasing: 'cubicOut', animationDurationUpdate: 400,
        tooltip: { backgroundColor: v.dark ? '#0d1b16' : 'rgba(255,255,255,.98)', borderColor: v.line, borderWidth: 1, padding: [10, 12], textStyle: { color: v.ink, fontSize: 12 }, extraCssText: 'border-radius:12px;box-shadow:0 10px 30px rgba(11,61,46,.15);' },
        grid: { left: 8, right: 12, top: 18, bottom: 6, containLabel: true }
    };
}
function axisCat(data, extra) { const v = themeVars(); return Object.assign({ type: 'category', data, axisLine: { show: true, lineStyle: { color: v.line } }, axisTick: { show: false }, axisLabel: { color: v.muted, fontSize: 11, margin: 10, hideOverlap: true } }, extra || {}); }
function axisVal(money, extra) { const v = themeVars(); return Object.assign({ type: 'value', splitNumber: 4, axisLabel: { color: v.muted, fontSize: 11, formatter: x => money ? (x >= 1e6 ? '₱' + (x / 1e6).toFixed(1) + 'M' : x >= 1000 ? '₱' + Math.round(x / 1000) + 'k' : '₱' + x) : x }, splitLine: { lineStyle: { color: v.line } } }, extra || {}); }
const moneyTip = p => { const arr = Array.isArray(p) ? p : [p]; return '<b>' + (arr[0].axisValueLabel || arr[0].name) + '</b><br>' + arr.map(x => x.marker + x.seriesName + ' <b style="float:right;margin-left:14px">' + peso0(x.value) + '</b>').join('<br>') + (arr.length > 1 ? '<div style="border-top:1px solid #e5e7eb;margin-top:6px;padding-top:6px">Total <b style="float:right">' + peso0(sum(arr, x => x.value || 0)) + '</b></div>' : ''); };
const legendOpt = () => ({ top: 0, right: 0, icon: 'circle', itemWidth: 9, itemHeight: 9, itemGap: 14, textStyle: { color: themeVars().muted, fontSize: 12 } });
/* Placeholders: return a div; options are queued and mounted after render */
function ec(opt, h, fb) { const id = 'ec' + Math.random().toString(36).slice(2, 9); EC_Q.push({ id, opt, fb }); return '<div class="ec" id="' + id + '" style="height:' + (h ? h + 'px' : '100%') + '"></div>'; }
function mountCharts() {
    const q = EC_Q;
    EC_Q = [];
    q.forEach(c => {
        const el = document.getElementById(c.id);
        if (!el)
            return;
        if (!hasEC()) {
            el.innerHTML = c.fb ? c.fb() : '<div class="ec-off">Charts load when connected to the internet.</div>';
            return;
        }
        try {
            const inst = echarts.init(el, null, { renderer: 'canvas', devicePixelRatio: Math.max(2, window.devicePixelRatio || 1) });
            const o = typeof c.opt === 'function' ? c.opt(el.clientWidth || 600) : c.opt;
            const b = baseOpt();
            if (o.tooltip)
                o.tooltip = Object.assign({}, b.tooltip, o.tooltip);
            inst.setOption(Object.assign(b, o));
            EC_LIVE.push(inst);
            if (window.ResizeObserver)
                new ResizeObserver(() => { try {
                    inst.resize();
                }
                catch (e) { } }).observe(el);
        }
        catch (e) {
            console.error(e);
            el.innerHTML = c.fb ? c.fb() : '';
        }
    });
}
function disposeCharts() { EC_LIVE.forEach(i => { try {
    i.dispose();
}
catch (e) { } }); EC_LIVE = []; }
/* Builders */
function ecStackBar(labels, series, opt = {}) {
    return ec(() => {
        const style = opt.style || chartPrefs().style, multi = series.length > 1;
        const leg = (opt.legend || multi) ? legendOpt() : undefined, top = leg ? 34 : 14;
        const tip = { trigger: 'axis', axisPointer: { type: style === 'line' || style === 'area' ? 'line' : 'shadow', shadowStyle: { color: 'rgba(15,31,25,.04)' } }, formatter: opt.money ? moneyTip : undefined };
        if (style === 'hbar')
            return { tooltip: tip, legend: leg, grid: { left: 6, right: 16, top, bottom: 4, containLabel: true }, yAxis: axisCat(labels, { inverse: true }), xAxis: axisVal(opt.money), series: series.map(s => ({ name: s.name, type: 'bar', barMaxWidth: 12, barGap: '20%', data: s.data, itemStyle: { color: s.c[0], borderRadius: [0, 6, 6, 0] }, emphasis: { focus: 'series' } })) };
        if (style === 'line' || style === 'area')
            return { tooltip: tip, legend: leg, grid: { left: 6, right: 12, top, bottom: 4, containLabel: true }, xAxis: axisCat(labels, { boundaryGap: false }), yAxis: axisVal(opt.money), series: series.map(s => ({ name: s.name, type: 'line', smooth: 0.35, data: s.data, symbol: 'circle', symbolSize: 6, showSymbol: series.length === 1 && labels.length < 10, lineStyle: { width: 2.6, color: s.c[0] }, itemStyle: { color: s.c[0], borderColor: '#fff', borderWidth: 2 }, areaStyle: style === 'area' || series.length === 1 ? { color: areaGrad(s.c[0], style === 'area') } : undefined, emphasis: { focus: 'series' } })) };
        const stacked = style === 'stacked' && multi;
        return { tooltip: tip, legend: leg, grid: { left: 6, right: 8, top, bottom: 4, containLabel: true }, xAxis: axisCat(labels), yAxis: axisVal(opt.money), series: series.map((s, i) => ({ name: s.name, type: 'bar', stack: stacked ? 'a' : undefined, barMaxWidth: stacked || !multi ? 26 : 10, barGap: '25%', data: s.data, itemStyle: { color: grad(s.c), borderRadius: !stacked || i === series.length - 1 ? [5, 5, 0, 0] : 0 }, emphasis: { focus: 'series' }, animationDelay: k => k * 25 })) };
    }, opt.h, () => barChart(labels, series.map(s => ({ name: s.name, color: s.c[0], data: s.data })), { money: opt.money, stacked: chartPrefs().style === 'stacked' }));
}
function ecArea(labels, data, opt = {}) {
    const color = opt.color || PAL.em[0];
    const st = chartPrefs().style;
    if (st === 'grouped' || st === 'stacked' || st === 'hbar')
        return ecStackBar(labels, [{ name: opt.name || 'Value', c: [color, color], data }].concat(opt.second ? [{ name: opt.second.name, c: [opt.second.color || PAL.teal[0], opt.second.color || PAL.teal[0]], data: opt.second.data }] : []), { money: opt.money, h: opt.h });
    return ec(() => ({
        tooltip: { trigger: 'axis', formatter: opt.money ? moneyTip : undefined },
        grid: { left: 6, right: 14, top: 16, bottom: 4, containLabel: true },
        xAxis: axisCat(labels, { boundaryGap: false }), yAxis: axisVal(opt.money),
        series: [{ name: opt.name || 'Value', type: 'line', smooth: 0.35, data, symbol: 'circle', symbolSize: 7, showSymbol: labels.length <= 14, lineStyle: { width: 3, color }, itemStyle: { color, borderColor: '#fff', borderWidth: 2 }, areaStyle: { color: areaGrad(color, st === 'area') },
                markLine: opt.avg ? { symbol: 'none', lineStyle: { color: themeVars().muted, type: [5, 5] }, label: { formatter: 'Average {c}', position: 'insideEndTop', color: themeVars().muted, fontSize: 10 }, data: [{ type: 'average' }], precision: 0 } : undefined }]
            .concat(opt.second ? [{ name: opt.second.name, type: 'line', smooth: 0.35, data: opt.second.data, showSymbol: false, lineStyle: { width: 2, type: [6, 5], color: opt.second.color || PAL.teal[0] }, itemStyle: { color: opt.second.color || PAL.teal[0] } }] : [])
    }), opt.h, () => lineChart(labels, data, { color }));
}
function ecDonut(parts, center, opt = {}) {
    const v = themeVars(), mix = opt.mix || chartPrefs().mix, total = sum(parts, p => p.value) || 1;
    if (mix === 'bars')
        return ecHBar(parts.map(p => p.label), parts.map(p => Math.round(p.value)), { money: opt.money, h: opt.h, colors: parts.map((p, i) => (p.c || [SERIES_COLORS[i]])[0]), pct: total });
    return ec((w) => {
        const nar = opt.legend && w < 460;
        return {
            tooltip: { trigger: 'item', formatter: p => p.marker + p.name + '<br><b>' + (opt.money ? peso0(p.value) : num(p.value)) + '</b> (' + p.percent + '%)' },
            legend: opt.legend ? { orient: nar ? 'horizontal' : 'vertical', right: nar ? 'center' : 4, left: nar ? 'center' : undefined, top: nar ? undefined : 'middle', bottom: nar ? 0 : undefined, width: nar ? '96%' : undefined, icon: 'circle', itemWidth: 9, itemGap: 12, textStyle: { color: v.ink, fontSize: 12, rich: { p: { color: v.muted, fontSize: 11, padding: [0, 0, 0, 4] } } }, formatter: n => { const x = parts.find(q => q.label === n); return n + ' {p|' + Math.round((x ? x.value : 0) / total * 100) + '%}'; } } : undefined,
            graphic: center && mix === 'donut' ? [{ type: 'text', left: opt.legend && !nar ? '25%' : 'center', top: nar ? '33%' : '41%', style: { text: center[0], fill: v.muted, fontSize: 11, textAlign: 'center', fontFamily: 'Inter' } }, { type: 'text', left: opt.legend && !nar ? '25%' : 'center', top: nar ? '41%' : '50%', style: { text: center[1], fill: v.ink, fontSize: 17, fontWeight: 800, textAlign: 'center', fontFamily: 'Inter' } }] : undefined,
            series: [{ type: 'pie', radius: mix === 'pie' ? ['0%', nar ? '64%' : '78%'] : (nar ? ['46%', '66%'] : ['56%', '80%']), center: [opt.legend && !nar ? '30%' : '50%', nar ? '40%' : '50%'], padAngle: mix === 'pie' ? 0 : 1.5, label: { show: false }, itemStyle: { borderRadius: mix === 'pie' ? 4 : 6, borderColor: v.card, borderWidth: 2 }, emphasis: { scale: true, scaleSize: 5 },
                    data: parts.map((p, i) => ({ name: p.label, value: Math.round(p.value), itemStyle: { color: (p.c || [SERIES_COLORS[i]])[0] } })) }]
        };
    }, opt.h, () => donut(parts.map((p, i) => ({ label: p.label, value: p.value, color: (p.c || [SERIES_COLORS[i]])[0] })), center));
}
function ecHBar(labels, data, opt = {}) {
    return ec(() => ({
        tooltip: { trigger: 'axis', axisPointer: { type: 'none' }, formatter: p => p[0].name + ': <b>' + (opt.money ? peso0(p[0].value) : num(p[0].value)) + (opt.unit || '') + '</b>' },
        grid: { left: 4, right: opt.pct ? 110 : 48, top: 6, bottom: 0, containLabel: true },
        xAxis: { type: 'value', show: false, max: opt.max }, yAxis: axisCat(labels, { inverse: true, axisLabel: { color: themeVars().ink, fontSize: 12, width: opt.lw || 130, overflow: 'truncate' } }),
        series: [{ type: 'bar', data: data.map((d, i) => ({ value: d, itemStyle: opt.colors ? { color: opt.colors[i] } : undefined })), barWidth: 12, showBackground: true, backgroundStyle: { color: themeVars().line, borderRadius: 8 }, itemStyle: { color: (opt.c || PAL.em)[0], borderRadius: 8 }, label: { show: true, position: 'right', color: themeVars().ink, fontWeight: 600, fontSize: 11, formatter: p => (opt.money ? peso0(p.value) : p.value + (opt.unit || '')) + (opt.pct ? '  (' + Math.round(p.value / opt.pct * 100) + '%)' : '') }, animationDelay: k => k * 60 }]
    }), opt.h, () => table([['Item'], ['Value', 'num']], labels.map((l, i) => '<tr><td>' + esc(l) + '</td><td class="num">' + (opt.money ? peso0(data[i]) : data[i]) + '</td></tr>')));
}
function ecGauge(value, max, label, opt = {}) {
    const v = themeVars();
    return ec(() => ({
        series: [{ type: 'gauge', startAngle: 215, endAngle: -35, min: 0, max, radius: '96%', center: ['50%', '58%'], progress: { show: true, roundCap: true, width: 14, itemStyle: { color: grad(opt.c || PAL.em, true) } }, pointer: { show: false }, axisLine: { roundCap: true, lineStyle: { width: 14, color: [[1, v.line]] } }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
                title: { offsetCenter: [0, '34%'], color: v.muted, fontSize: 11 }, detail: { offsetCenter: [0, '0%'], fontSize: 22, fontWeight: 800, color: v.ink, formatter: opt.fmt || (x => Math.round(x / max * 100) + '%') }, data: [{ value, name: label }] }]
    }), opt.h, () => '<div class="center"><div class="kpi"><div class="val">' + Math.round(value / max * 100) + '%</div><div class="lbl">' + label + '</div></div></div>');
}
function ecSpark(data, color) {
    return ec(() => ({ grid: { left: 0, right: 0, top: 4, bottom: 0 }, xAxis: { type: 'category', show: false, boundaryGap: false }, yAxis: { type: 'value', show: false, min: Math.min(...data) * 0.85 }, tooltip: { show: false },
        series: [{ type: 'line', data, smooth: 0.5, showSymbol: false, lineStyle: { width: 2, color }, areaStyle: { color: areaGrad(color) }, animationDuration: 1200 }] }), 38, () => '');
}
function ecHeatCal(days, opt = {}) {
    const v = themeVars(), first = days[0][0], last = days[days.length - 1][0];
    return ec(() => ({
        tooltip: { formatter: p => fdate(p.value[0]) + '<br><b>' + p.value[1] + '</b> patients' },
        visualMap: { show: false, min: 0, max: Math.max(...days.map(d => d[1])), inRange: { color: [v.dark ? '#12291f' : '#ecfdf3', '#86efac', '#16A34A', '#0B3D2E'] } },
        calendar: { range: [first, last], top: 24, left: 34, right: 8, bottom: 4, cellSize: ['auto', 15], splitLine: { show: false }, itemStyle: { borderColor: v.card, borderWidth: 3, color: v.line }, yearLabel: { show: false }, dayLabel: { color: v.muted, fontSize: 10, nameMap: ['S', 'M', 'T', 'W', 'T', 'F', 'S'] }, monthLabel: { color: v.muted, fontSize: 11 } },
        series: [{ type: 'heatmap', coordinateSystem: 'calendar', data: days, itemStyle: { borderRadius: 4 } }]
    }), opt.h, () => '');
}
function ecRadar(indicators, sets, opt = {}) {
    const v = themeVars();
    return ec(() => ({
        tooltip: {}, legend: sets.length > 1 ? { bottom: 0, textStyle: { color: v.muted } } : undefined,
        radar: { indicator: indicators.map(n => ({ name: n, max: 5 })), radius: '64%', splitNumber: 4, axisName: { color: v.muted, fontSize: 11 }, splitLine: { lineStyle: { color: v.line } }, splitArea: { areaStyle: { color: ['transparent'] } }, axisLine: { lineStyle: { color: v.line } } },
        series: [{ type: 'radar', data: sets.map((s, i) => ({ name: s.name, value: s.value, symbol: 'circle', symbolSize: 5, lineStyle: { width: 2, color: SERIES_COLORS[i] }, itemStyle: { color: SERIES_COLORS[i] }, areaStyle: { color: SERIES_COLORS[i] + '33' } })) }]
    }), opt.h, () => '');
}
function ecCombo(labels, bars, line, opt = {}) {
    return ec(() => ({
        tooltip: { trigger: 'axis', formatter: opt.money ? moneyTip : undefined }, legend: legendOpt(),
        grid: { left: 6, right: 8, top: 34, bottom: 4, containLabel: true }, xAxis: axisCat(labels), yAxis: [axisVal(opt.money), axisVal(false, { show: false })],
        series: [{ name: bars.name, type: 'bar', barWidth: '44%', data: bars.data, itemStyle: { color: grad(bars.c || PAL.em), borderRadius: [6, 6, 0, 0] } }, { name: line.name, type: 'line', yAxisIndex: 1, smooth: 0.4, data: line.data, symbol: 'circle', symbolSize: 7, lineStyle: { width: 3, color: line.color || PAL.lab[0] }, itemStyle: { color: line.color || PAL.lab[0], borderColor: '#fff', borderWidth: 2 } }]
    }), opt.h, () => barChart(labels, [{ name: bars.name, color: (bars.c || PAL.em)[0], data: bars.data }], { money: opt.money }));
}

"use strict";
/* ===== Public website (V1.1.2) ===== */
const DEPT_INFO = [
    ['clinic', 'Clinic', 'steth', '#dcfce7', '#15803d', 'General practice, OB-GYN, Pediatrics, Internal Medicine and Family Medicine under one roof.', ['Prenatal and well-baby care', 'Chronic illness follow-up', 'Medical certificates and clearances']],
    ['lab', 'Laboratory', 'flask', '#ccfbf1', '#0f766e', 'Complete laboratory tests, signed by our pathologist and released online.', ['CBC, urinalysis, fecalysis', 'Blood chemistry and HbA1c', 'Pre-employment panels']],
    ['imaging', 'Diagnostic Center', 'scan', '#ecfccb', '#4d7c0f', 'Digital X-ray, ultrasound, ECG and 2D echo read by a radiologist and sonologist.', ['X-ray and ultrasound', 'OB ultrasound with BPS', 'ECG and 2D echo']],
    ['pharmacy', 'Pharmacy', 'pill', '#d1fae5', '#065f46', 'Fill your prescription right after your check-up. Senior citizen and PWD discounts honored.', ['Prescription medicines', 'Prenatal vitamins', 'Pediatric medicines']]
];
function parseRange(s) {
    const m = String(s || '').match(/(\d+):(\d+)\s*(AM|PM)\s*-\s*(\d+):(\d+)\s*(AM|PM)/);
    if (!m)
        return null;
    const t = (h, mm, ap) => ((+h % 12) + (ap === 'PM' ? 12 : 0)) * 60 + +mm;
    return [t(m[1], m[2], m[3]), t(m[4], m[5], m[6])];
}
function docStatusOn(d, date) { const dw = dowOf(date); if (d.blocked.includes(date))
    return 'out'; return d.sched[dw] ? 'on' : 'none'; }
function slotsFor(docId, date) {
    if (!date)
        return { slots: [], msg: 'Choose a date first.' };
    const dw = dowOf(date);
    if (dw === 0)
        return { slots: [], msg: 'We are closed on Sundays.' };
    if (!docId) {
        const s = [];
        for (let m = 7 * 60; m <= 16 * 60; m += 60)
            s.push(ftime(m));
        return { slots: s, taken: [] };
    }
    const d = doc(docId);
    if (d.blocked.includes(date))
        return { slots: [], msg: d.name + ' is out on this date. Please choose another date or doctor.' };
    const r = d.sched[dw] && parseRange(d.sched[dw]);
    if (!r)
        return { slots: [], msg: d.name + ' has no clinic on ' + DOW[dw] + '. Clinic days: ' + Object.keys(d.sched).map(k => DOW[k]).join(', ') + '.' };
    const s = [];
    for (let m = r[0]; m < r[1]; m += 30)
        s.push(ftime(m));
    const taken = DB.appts.filter(a => a.doc === docId && a.date === date && a.status !== 'Cancelled').map(a => a.time);
    return { slots: s, taken };
}
function siteNav() {
    return '<div class="demo-ribbon">Sample website for demonstration only. Vitalis Health Station is a fictional clinic.</div><header class="s-nav"><div class="s-wrap"><a class="s-brand" data-scroll="top">' + brandMark(42) + '<div><b>Vitalis</b><span>Health Station</span></div></a>' +
        '<nav class="s-links">' + [['services', 'Services'], ['doctors', 'Doctors'], ['packages', 'Packages'], ['hmo', 'HMO'], ['results', 'Results'], ['contact', 'Contact']].map(l => '<a data-scroll="' + l[0] + '">' + l[1] + '</a>').join('') + '<a class="mob-only" data-go="#/login">Staff Login</a></nav>' +
        '<button class="btn pri hide-m" data-scroll="book">' + ic('cal') + 'Book appointment</button><a class="btn dark hide-m" href="#/login">' + ic('lock') + 'Staff Login</a><button class="ib s-burger" data-sact="burger">' + ic('menu') + '</button></div></header>';
}
function renderSite(section) {
    document.body.classList.remove('dark', 'inapp');
    const T = todayISO(), dw = dowOf(T);
    const clinicDocs = DB.doctors.filter(d => d.dept === 'clinic');
    const todayDocs = clinicDocs.filter(d => d.sched[dw]);
    const lastCall = DB.lastCall;
    let h = '<div class="site">' + siteNav();
    h += '<section class="s-hero" id="s-top"><div class="s-wrap"><div><div class="s-eyebrow" style="color:var(--lime)">Clinic &middot; Laboratory &middot; Diagnostics &middot; Pharmacy</div><h1>Complete care in <em>one visit</em>, with one record.</h1><p>See your doctor, get your laboratory tests, ultrasound or X-ray, and pick up your medicines in one place. Book online, skip the long wait, and get your results online.</p><div class="flex wrap" style="gap:12px"><button class="btn pri lg" data-scroll="book">' + ic('cal') + 'Book an appointment</button><button class="btn lg" style="background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.3)" data-scroll="results">' + ic('doc') + 'Get my results</button></div>' +
        '<div class="trust">' + [['shield', 'HMO and PhilHealth accepted'], ['checkc', 'Results signed by specialists'], ['clock', 'Open Monday to Saturday']].map(x => '<span>' + ic(x[0]) + x[1] + '</span>').join('') + '</div>' +
        '<div class="stats"><div><b>4</b><span>Services in one center</span></div><div><b>' + DB.doctors.length + '</b><span>Doctors and specialists</span></div><div><b>24 hrs</b><span>Most results released</span></div></div></div>' +
        '<div class="hero-card"><div class="flex between" style="margin-bottom:12px"><div class="small" style="color:#b5d3c5;font-weight:700;letter-spacing:.08em">TODAY AT VITALIS</div><span class="bd" style="background:rgba(163,230,53,.18);color:var(--lime)">' + DOW[dw] + ', ' + fdateS(T) + '</span></div>' +
        (todayDocs.length ? todayDocs.slice(0, 4).map(d => { const st = docStatusOn(d, T); return '<div class="hrow"><div class="ic" style="background:' + d.color + '">' + ic('steth') + '</div><div class="grow"><b>' + d.name + '</b><div class="small" style="color:#b5d3c5">' + d.spec + ' &middot; ' + d.sched[dw] + '</div></div><span class="bd" style="background:' + (st === 'out' ? 'rgba(248,113,113,.2);color:#fca5a5' : 'rgba(163,230,53,.18);color:var(--lime)') + '">' + (st === 'out' ? 'Out today' : 'In clinic') + '</span></div>'; }).join('') : '<div class="hrow">Clinic closed today.</div>') +
        '<div class="hrow"><div class="ic" style="background:#0f766e">' + ic('flask') + '</div><div class="grow"><b>Laboratory and Diagnostics</b><div class="small" style="color:#b5d3c5">Walk-in, 7:00 AM to 5:00 PM</div></div>' + (lastCall ? '<div class="right"><div class="xs" style="color:#b5d3c5">Now serving</div><b style="color:var(--lime);font-size:18px">' + lastCall.q + '</b></div>' : '') + '</div></div></div></section>';
    // services
    h += '<section class="s-sec" id="s-services"><div class="s-wrap"><div class="s-head"><div><div class="s-eyebrow">Our services</div><h2 class="s-title">Everything you need under one roof</h2></div><p class="s-lead" style="max-width:460px">One patient record follows you from the consultation room to the laboratory, the diagnostic center and the pharmacy.</p></div><div class="s-grid4">' +
        DEPT_INFO.map(d => '<div class="s-card"><div class="ic" style="background:' + d[3] + ';color:' + d[4] + '">' + ic(d[2]) + '</div><h3>' + d[1] + '</h3><p>' + d[5] + '</p><ul>' + d[6].map(x => '<li>' + x + '</li>').join('') + '</ul></div>').join('') + '</div>' +
        '<div class="steps">' + [['Book online', 'Pick a doctor or test and a time that works for you.'], ['Get your queue number', 'Check in at the front desk and watch your number on the screen.'], ['Consult, lab and imaging', 'Your doctor\'s requests go straight to the laboratory and diagnostics.'], ['Results online, medicines ready', 'View results online and get your medicines before you leave.']].map(s => '<div class="step"><h4>' + s[0] + '</h4><p>' + s[1] + '</p></div>').join('') + '</div></div></section>';
    // doctors + schedule (synced)
    const weekDays = [1, 2, 3, 4, 5, 6].map(k => { const d0 = addDays(T, (k - dw + 7) % 7 - (k < dw ? 7 : 0)); return addDays(T, k - (dw === 0 ? 7 : dw)); });
    h += '<section class="s-sec alt" id="s-doctors"><div class="s-wrap"><div class="s-head"><div><div class="s-eyebrow">Our doctors</div><h2 class="s-title">Doctors in the clinic today</h2></div><p class="s-lead" style="max-width:460px">This schedule comes straight from the clinic system. When a doctor is out, that day closes for booking automatically.</p></div>' +
        '<div class="today-strip">' + (todayDocs.length ? todayDocs.map(d => { const st = docStatusOn(d, T); return '<div class="tc"><div class="doc-av" style="background:' + d.color + ';width:46px;height:46px;font-size:15px">' + initials(d.name) + '</div><div class="grow"><b>' + d.name + '</b><div class="small" style="color:#5a7268">' + d.short + ' &middot; ' + d.sched[dw] + '</div></div><span class="bd ' + (st === 'out' ? 'r' : 'g') + '">' + (st === 'out' ? 'Out' : 'Today') + '</span></div>'; }).join('') : '<div class="tc">The clinic is closed today.</div>') + '</div>' +
        '<div class="sched-wrap"><table class="sched-tbl"><thead><tr><th>Doctor</th>' + weekDays.map(d => '<th class="' + (d === T ? 'today' : '') + '">' + DOW[dowOf(d)] + ' ' + fdateS(d).split(' ')[1] + '</th>').join('') + '<th></th></tr></thead><tbody>' +
        clinicDocs.map(d => '<tr><td><div class="flex"><div class="doc-av" style="background:' + d.color + ';width:34px;height:34px;font-size:12px;border-radius:10px">' + initials(d.name) + '</div><div><b>' + d.name + '</b><div class="small" style="color:#5a7268">' + d.spec + '</div></div></div></td>' + weekDays.map(day => { const st = docStatusOn(d, day); return '<td class="' + st + (day === T ? ' today' : '') + '">' + (st === 'on' ? d.sched[dowOf(day)].replace(/:00/g, '') : st === 'out' ? 'Out' : '-') + '</td>'; }).join('') + '<td><button class="btn sm pri" data-sact="bookdoc" data-id="' + d.id + '">Book</button></td></tr>').join('') + '</tbody></table></div>' +
        '<div class="s-grid3">' + DB.doctors.filter(d => d.dept !== 'clinic').map(d => '<div class="s-card doc-card"><div class="doc-av" style="background:' + d.color + '">' + initials(d.name) + '</div><div><h3>' + d.name + '</h3><div style="color:#5a7268;font-size:14px">' + d.spec + '</div><div class="small mt8" style="color:#5a7268">Reads and signs ' + (d.dept === 'lab' ? 'laboratory' : 'X-ray, ultrasound and ECG') + ' results</div></div></div>').join('') + '</div></div></section>';
    // packages
    h += '<section class="s-sec" id="s-packages"><div class="s-wrap"><div class="s-head"><div><div class="s-eyebrow">Packages</div><h2 class="s-title">Health packages</h2></div><p class="s-lead" style="max-width:460px">Bundled tests at one price. Companies can book annual physical exams for the whole team.</p></div><div class="s-grid4">' +
        DB.packages.map((p, i) => '<div class="s-card pkg' + (i === 0 ? ' feat' : '') + '">' + (i === 0 ? '<span class="tag">Most booked</span>' : '') + '<h3>' + p.name + '</h3><div class="price">' + peso0(p.price) + '</div><p>' + p.desc + '</p><ul>' + p.items.map(x => '<li>' + svc(x).name + '</li>').join('') + '</ul><button class="btn ' + (i === 0 ? '' : 'pri') + ' mt12" style="' + (i === 0 ? 'background:var(--lime);color:#0B3D2E;border-color:var(--lime)' : '') + '" data-sact="bookpkg" data-id="' + p.id + '">Book this package</button></div>').join('') + '</div></div></section>';
    h += '<section class="s-sec alt" id="s-hmo"><div class="s-wrap"><div class="s-eyebrow">HMO and PhilHealth</div><h2 class="s-title">Accredited partners</h2><p class="s-lead">Bring your HMO card and a valid ID. We process your LOA at the front desk.</p><div class="hmo-row">' + DB.hmos.map(x => '<div>' + x.name + '</div>').join('') + '<div>PhilHealth</div></div></div></section>';
    // booking
    h += '<section class="s-sec" id="s-book"><div class="s-wrap s-split"><div><div class="s-eyebrow">Online booking</div><h2 class="s-title">Book your visit in a minute</h2><p class="s-lead">Choose a doctor or service, pick a time, and you are in the queue. Your booking goes straight to our front desk.</p><div class="mt16">' +
        [['checkc', 'No account needed'], ['clock', 'Shorter waiting time at the clinic'], ['bell', 'Confirmation by text message'], ['shield', 'Your data is protected under the Data Privacy Act']].map(x => '<div class="flex" style="margin:12px 0;color:#335447"><span style="color:var(--em);background:#dcfce7;border-radius:10px;padding:6px;display:grid">' + ic(x[0]) + '</span>' + x[1] + '</div>').join('') + '</div></div>' +
        '<form class="s-form vcol" id="bookForm"><div class="grid2"><div class="fld"><label>Full name</label><input class="inp" name="name" required placeholder="Juan Dela Cruz"></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required></div></div>' +
        '<div class="grid2"><div class="fld"><label>Mobile number</label><input class="inp" name="mobile" required placeholder="09XX XXX XXXX"></div><div class="fld"><label>Service</label><select class="inp" name="type"><option value="consult">Doctor consultation</option><option value="lab">Laboratory test</option><option value="imaging">Ultrasound / X-ray / ECG</option><option value="package">Health package</option></select></div></div>' +
        '<div class="fld" id="bk-doc"><label>Doctor</label><select class="inp" name="doc">' + clinicDocs.map(d => '<option value="' + d.id + '">' + d.name + ' - ' + d.spec + '</option>').join('') + '</select></div>' +
        '<div class="fld hide" id="bk-svc"><label>Test / package</label><select class="inp" name="svc"></select></div>' +
        '<div class="fld"><label>Date</label><input class="inp" type="date" name="date" min="' + T + '" value="' + addDays(T, 1) + '"></div><div class="fld"><label>Available time</label><div class="slots" id="slots"></div></div>' +
        '<label class="chk"><input type="checkbox" required checked> I agree to the clinic\'s data privacy notice.</label><button class="btn pri lg" type="submit">' + ic('cal') + 'Confirm booking</button></form></div></section>';
    // results
    const dl = DB.demoLookup;
    h += '<section class="s-sec alt" id="s-results"><div class="s-wrap s-split"><div><div class="s-eyebrow">Online results</div><h2 class="s-title">View and download your results</h2><p class="s-lead">Results appear here the moment our pathologist or radiologist signs them in the clinic system. Enter the reference number on your result slip and your birthdate.</p>' +
        '<div class="s-card mt16" style="height:auto"><b>Verify a printed result</b><p class="small" style="margin:4px 0 10px">Employers and schools can scan the QR code on a result, or enter its verification code here.</p><form id="verF" class="flex"><input class="inp" name="code" placeholder="VHS-XXXXXX" style="max-width:220px"><button class="btn" type="submit">Verify</button></form></div></div>' +
        '<form class="s-form vcol" id="resForm"><div class="fld"><label>Reference number</label><input class="inp" name="ref" required placeholder="R-00000"></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required></div><button class="btn pri lg" type="submit">' + ic('doc') + 'View my result</button><div class="small" style="color:#557066;background:#f4f8f5;border-radius:12px;padding:12px">Demo: reference <b>' + dl.ref + '</b>, birthdate <b>' + fdate(dl.bdate) + '</b>. <a data-sact="filldemo" style="cursor:pointer">Fill it for me</a></div></form></div></section>';
    // CTA + contact
    h += '<section class="s-sec" style="padding-bottom:40px"><div class="s-wrap"><div class="cta-band"><div style="position:relative;z-index:1"><h3>Company annual physical exam?</h3><p style="color:#cfe5da;margin:6px 0 0">We handle bulk registration, per-employee tracking and one billing statement.</p></div><button class="btn lg" style="background:var(--lime);color:#0B3D2E;border-color:var(--lime);position:relative;z-index:1" data-scroll="contact">Talk to us</button></div></div></section>';
    const bb = (CLINIC.lng - 0.006) + ',' + (CLINIC.lat - 0.004) + ',' + (CLINIC.lng + 0.006) + ',' + (CLINIC.lat + 0.004);
    h += '<section class="s-sec" id="s-contact" style="padding-top:40px"><div class="s-wrap s-split"><div><div class="s-eyebrow">Visit us</div><h2 class="s-title">Open six days a week</h2><div class="vcol mt16" style="color:#335447;gap:14px">' + [['pin', CLINIC.address], ['clock', CLINIC.hours], ['phone', CLINIC.phone], ['mail', CLINIC.email]].map(x => '<div class="flex"><span style="color:var(--em);background:#dcfce7;border-radius:10px;padding:6px;display:grid">' + ic(x[0]) + '</span>' + x[1] + '</div>').join('') + '</div></div><iframe class="map-frame" style="height:300px;border-radius:22px;border:1px solid #e6efe9" loading="lazy" title="Map" src="https://www.openstreetmap.org/export/embed.html?bbox=' + bb + '&layer=mapnik&marker=' + CLINIC.lat + ',' + CLINIC.lng + '"></iframe></div></section>';
    h += '<footer class="s-foot"><div class="s-wrap"><div><div class="flex" style="color:#fff">' + brandMark(38) + '<div><b>Vitalis Health Station</b><div class="small" style="color:var(--lime)">' + CLINIC.tagline + '</div></div></div><p class="mt12" style="max-width:340px">Complete care in one visit, one record for every patient.</p></div><div><h4>Patients</h4><a data-scroll="book">Book appointment</a><a data-scroll="results">Online results</a><a data-scroll="packages">Packages</a></div><div><h4>Services</h4><a data-scroll="services">Clinic</a><a data-scroll="services">Laboratory</a><a data-scroll="services">Diagnostics</a><a data-scroll="services">Pharmacy</a></div><div><h4>Staff</h4><a href="#/login">Staff Login</a><a href="#/kiosk">Staff time clock</a><a href="#/tvdisplay">Queue display</a></div></div><div class="s-legal"><span>&copy; ' + new Date().getFullYear() + ' Vitalis Health Station (sample). All rights reserved.</span><span>Website and system by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener" style="display:inline;color:#fff">LedgeRays Systems</a></span></div></footer></div>';
    const root = $('#root');
    root.innerHTML = h;
    window.scrollTo(0, 0);
    root.onclick = siteClick;
    initBooking();
    $('#resForm').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target); lookupResult(f.get('ref').trim().toUpperCase(), f.get('bdate')); });
    $('#verF').addEventListener('submit', e => { e.preventDefault(); const c = e.target.code.value.trim().toUpperCase(); if (c)
        location.hash = '#/verify/' + c; });
    if (section)
        setTimeout(() => scrollToSec(section), 50);
}
function scrollToSec(id) { const el = $('#s-' + id); if (el)
    window.scrollTo({ top: el.offsetTop - 74, behavior: 'smooth' }); $('.s-links') && $('.s-links').classList.remove('open'); }
function siteClick(e) {
    const s = e.target.closest('[data-scroll]');
    if (s) {
        e.preventDefault();
        scrollToSec(s.dataset.scroll);
        return;
    }
    const g = e.target.closest('[data-go]');
    if (g) {
        location.hash = g.dataset.go;
        return;
    }
    const a = e.target.closest('[data-sact]');
    if (!a)
        return;
    const k = a.dataset.sact;
    if (k === 'burger')
        $('.s-links').classList.toggle('open');
    if (k === 'bookdoc') {
        const f = $('#bookForm');
        f.type.value = 'consult';
        f.doc.value = a.dataset.id;
        f.type.dispatchEvent(new Event('change'));
        scrollToSec('book');
    }
    if (k === 'bookpkg') {
        const f = $('#bookForm');
        f.type.value = 'package';
        f.type.dispatchEvent(new Event('change'));
        f.svc.value = a.dataset.id;
        scrollToSec('book');
    }
    if (k === 'filldemo') {
        const f = $('#resForm');
        f.ref.value = DB.demoLookup.ref;
        f.bdate.value = DB.demoLookup.bdate;
    }
    if (k === 'slot') {
        $$('.slot').forEach(x => x.classList.remove('on'));
        a.classList.add('on');
    }
}
function initBooking() {
    const f = $('#bookForm');
    const fillSvc = () => {
        const t = f.type.value;
        $('#bk-doc').classList.toggle('hide', t !== 'consult');
        $('#bk-svc').classList.toggle('hide', t === 'consult');
        if (t === 'package')
            f.svc.innerHTML = DB.packages.map(p => '<option value="' + p.id + '">' + p.name + ' - ' + peso0(p.price) + '</option>').join('');
        else if (t !== 'consult')
            f.svc.innerHTML = DB.services.filter(s => s.dept === t).map(s => '<option value="' + s.id + '">' + s.name + ' - ' + peso0(s.price) + '</option>').join('');
        drawSlots();
    };
    const drawSlots = () => {
        const r = slotsFor(f.type.value === 'consult' ? f.doc.value : null, f.date.value);
        $('#slots').innerHTML = r.msg ? '<div class="small" style="color:#b45309;background:#fef3c7;padding:10px 12px;border-radius:12px">' + r.msg + '</div>' : r.slots.map(s => '<button type="button" class="slot' + ((r.taken || []).includes(s) ? ' x' : '') + '" data-sact="slot">' + s + '</button>').join('');
    };
    f.type.addEventListener('change', fillSvc);
    f.doc.addEventListener('change', drawSlots);
    f.date.addEventListener('change', drawSlots);
    fillSvc();
    f.addEventListener('submit', e => {
        e.preventDefault();
        const sl = $('.slot.on');
        if (!sl) {
            $('#slots').insertAdjacentHTML('beforeend', '<div class="small" style="color:#dc2626;width:100%">Please choose a time.</div>');
            return;
        }
        const fd = new FormData(f), t = fd.get('type');
        const name = fd.get('name').trim(), bdate = fd.get('bdate');
        const ex = DB.patients.find(p => (pname(p)).toLowerCase() === name.toLowerCase() && p.bdate === bdate);
        const sid = t === 'consult' ? DB.services.find(s => s.doc === fd.get('doc') && s.id.startsWith('C-') && s.id !== 'C-PE').id : fd.get('svc');
        const ap = { id: uid('AP'), patient: ex ? ex.id : null, name, mobile: fd.get('mobile'), bdate, doc: t === 'consult' ? fd.get('doc') : null, service: sid, date: fd.get('date'), time: sl.textContent, status: 'Booked', source: 'Online', created: todayISO() };
        DB.appts.push(ap);
        notify('New online booking: ' + name + ' on ' + fdateS(ap.date) + ', ' + ap.time + (ap.doc ? ' with ' + doc(ap.doc).name : ''), ['owner', 'frontdesk'].concat(ap.doc ? [ap.doc] : []));
        audit('Online booking received for ' + name);
        saveDB();
        const nm = sid.startsWith('P-') ? DB.packages.find(p => p.id === sid).name : svc(sid).name;
        modal('Booking confirmed', '<div class="center"><div style="width:68px;height:68px;border-radius:50%;background:#dcfce7;color:#16A34A;display:grid;place-items:center;margin:0 auto 12px">' + ic('check') + '</div><h3 style="font-size:20px">See you, ' + esc(name.split(' ')[0]) + '!</h3><p class="muted">' + esc(nm) + (ap.doc ? ' with ' + doc(ap.doc).name : '') + '<br><b>' + fdate(ap.date) + ', ' + ap.time + '</b></p><div class="vcode">Booking no. BK-' + ap.id.slice(-6).toUpperCase() + '</div><p class="small muted mt12">A text confirmation is sent to ' + esc(ap.mobile) + '. Please arrive 15 minutes early.</p></div>', { foot: '<a class="btn" href="#/login">Open Staff Login</a><button class="btn pri" data-close>Done</button>' });
        f.reset();
        f.date.value = addDays(todayISO(), 1);
        fillSvc();
    });
}
function findResult(ref) { for (const v of DB.visits)
    for (const it of v.items)
        if (it.ref === ref)
            return { v, it }; return null; }
function findByCode(code) { for (const v of DB.visits)
    for (const it of v.items)
        if (it.ref && verifyCode(it) === code)
            return { v, it }; return null; }
function lookupResult(ref, bdate) {
    const r = findResult(ref);
    if (!r || pat(r.v.patient).bdate !== bdate) {
        modal('Result not found', '<p>We could not find a released result with that reference number and birthdate. Please check your result slip, or call us at ' + CLINIC.phone + '.</p>', { foot: '<button class="btn pri" data-close>OK</button>' });
        return;
    }
    modal('Your result', '<div id="resdoc" class="paper-wrap">' + resultDoc(r.v, r.it) + '</div>', { size: 'xl', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#resdoc .doc-paper\')">' + ic('dl') + 'Download / Print PDF</button>' });
}
function verifyCode(it) { let h = 0; const s = (it.ref || '') + it.svc; for (const c of s)
    h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'VHS-' + h.toString(36).toUpperCase().slice(0, 6); }
function verifyUrl(code) { return location.origin + location.pathname + '#/verify/' + code; }
function qrSvg(text) {
    try {
        if (window.qrcode) {
            const q = qrcode(0, 'M');
            q.addData(text);
            q.make();
            return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
        }
    }
    catch (e) { }
    return '<div style="width:74px;height:74px;border:1px dashed #16a34a;display:grid;place-items:center;font-size:9px;text-align:center;color:#16a34a">QR</div>';
}
function clinicHead(sub) { return '<div class="hd">' + brandMark(46) + '<div style="flex:1"><b style="font-size:17px;color:#0B3D2E">Vitalis Health Station</b><div style="font-size:11.5px;color:#555">' + (sub ? sub + ' &middot; ' : '') + CLINIC.address + '<br>' + CLINIC.phone + ' &middot; ' + CLINIC.email + '</div></div></div>'; }
function resultDoc(v, it) {
    const p = pat(v.patient), s = svc(it.svc), r = it.result || {};
    let body = '';
    if (s.fields) {
        body = '<table><thead><tr><th>Test</th><th>Result</th><th>Unit</th><th>Reference range</th><th>Flag</th></tr></thead><tbody>' + s.fields.map((f, i) => {
            const val = (r.values || [])[i] || '';
            const n = parseFloat(val);
            let flag = '';
            if (f.lo != null && !isNaN(n)) {
                if (n < f.lo)
                    flag = 'L';
                else if (n > f.hi)
                    flag = 'H';
            }
            return '<tr><td>' + f.n + '</td><td class="' + (flag ? 'flag-' + flag : '') + '"><b>' + esc(val) + '</b></td><td>' + f.unit + '</td><td>' + (f.lo != null ? f.lo + ' - ' + f.hi : '') + '</td><td class="flag-' + flag + '">' + flag + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    else
        body = '<div style="white-space:pre-wrap;line-height:1.7">' + esc(r.text || '') + '</div>';
    const signer = it.signed || (s.dept === 'lab' ? 'Dr. Ramon Aquino' : 'Dr. Liza Fernandez');
    const code = verifyCode(it);
    return '<div class="doc-paper">' + clinicHead(s.dept === 'lab' ? 'Clinical Laboratory' : 'Diagnostic Center') +
        '<table style="margin-bottom:12px"><tr><td>Patient: <b>' + esc(pname(p)) + '</b></td><td>Age/Sex: <b>' + ageTxt(p.bdate) + ' / ' + p.sex + '</b></td><td>Ref. no.: <b>' + (it.ref || 'PENDING') + '</b></td></tr><tr><td>Requested by: <b>' + (v.doc ? doc(v.doc).name : 'Walk-in') + '</b></td><td>Date: <b>' + fdate(v.date) + '</b></td><td>Patient ID: <b>' + p.pid + '</b></td></tr></table>' +
        '<div class="ttl">' + s.name.toUpperCase() + '</div>' + body +
        '<div class="ft"><div class="flex" style="gap:10px;align-items:center"><div class="qr">' + (it.status === 'Released' ? qrSvg(verifyUrl(code)) : '') + '</div><div style="font-size:10.5px;color:#555">Scan to verify, or enter<br><span class="vcode">' + code + '</span> on our website</div></div><div class="vcol" style="gap:22px"><div class="sigl">' + esc(r.by || '') + '<br><span style="color:#777">Performed by</span></div><div class="sigl">' + (it.status === 'Released' ? esc(signer) : '&nbsp;') + '<br><span style="color:#777">' + (s.dept === 'lab' ? 'Pathologist' : 'Radiologist / Sonologist') + '</span></div></div></div>' +
        '<div style="font-size:10px;color:#888;margin-top:12px;text-align:center">' + (it.status === 'Released' ? 'Electronically signed and released. ' : 'Not yet released. ') + 'This result is valid without a wet signature.</div></div>';
}
function renderVerify(code) {
    document.body.classList.remove('dark', 'inapp');
    const r = code ? findByCode(decodeURIComponent(code)) : null;
    $('#root').onclick = null;
    $('#root').innerHTML = '<div class="verify"><div class="s-form" style="max-width:480px;width:100%;background:#fff"><div class="flex" style="margin-bottom:16px">' + brandMark(40) + '<div><b>Vitalis Health Station</b><div class="small" style="color:#557066">Result verification</div></div></div>' +
        (r ? '<div class="center"><div style="width:64px;height:64px;border-radius:50%;background:#dcfce7;color:#16A34A;display:grid;place-items:center;margin:0 auto 10px">' + ic('check') + '</div><h3 style="font-size:20px">Genuine result</h3><p style="color:#557066">This result was issued and signed by Vitalis Health Station.</p></div><dl class="kv" style="margin-top:10px">' + [['Patient', pat(r.v.patient).first[0] + '. ' + pat(r.v.patient).last], ['Examination', svc(r.it.svc).name], ['Date', fdate(r.v.date)], ['Reference', r.it.ref], ['Signed by', r.it.signed || '-'], ['Code', decodeURIComponent(code)]].map(x => '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>').join('') + '</dl>' :
            '<div class="center"><div style="width:64px;height:64px;border-radius:50%;background:#fee2e2;color:#dc2626;display:grid;place-items:center;margin:0 auto 10px">' + ic('x') + '</div><h3 style="font-size:20px">Not found</h3><p style="color:#557066">We could not find a released result with code <b>' + esc(decodeURIComponent(code || '')) + '</b>.</p></div>') +
        '<a class="btn mt16" style="width:100%" href="#/">' + ic('back') + 'Back to website</a></div></div>';
}
/* ===== Login (V1.1.2) ===== */
const ROLE_LOOK = { owner: ['#0B3D2E', 'grid'], frontdesk: ['#16A34A', 'users'], doctor: ['#0d9488', 'steth'], medtech: ['#0f766e', 'flask'], radtech: ['#65a30d', 'scan'], pharmacist: ['#15803d', 'pill'], hr: ['#334155', 'idc'] };
function renderLogin() {
    document.body.classList.remove('dark', 'inapp');
    loadMe();
    if (ME) {
        location.hash = '#/app';
        return;
    }
    const T = todayISO(), tv = DB.visits.filter(v => v.date === T).length;
    const tc = cls => '<a class="btn ' + cls + '" href="#/kiosk">' + ic('clock') + 'Staff time clock</a>';
    $('#root').innerHTML = '<div class="login2"><div class="l-art"><a class="flex" href="#/" style="color:#fff">' + brandMark(42) + '<div><b style="font-size:17px">Vitalis Health Station</b><div style="color:var(--lime);letter-spacing:.12em;text-transform:uppercase;font-size:10.5px;font-weight:700">Staff Portal</div></div></a>' +
        '<div class="l-mid"><h2>Clinic, lab, diagnostics, pharmacy, finance and HR. <em>One system.</em></h2><p>Each staff member sees only what their role needs. Doctors can sign in from their phone, wherever they are.</p>' +
        '<div class="l-stats"><div class="glass"><div class="small">Patients today</div><b>' + tv + '</b></div><div class="glass"><div class="small">Doctors in clinic</div><b>' + DB.doctors.filter(d => d.dept === 'clinic' && d.sched[dowOf(T)]).length + '</b></div><div class="glass"><div class="small">Now serving</div><b style="color:var(--lime)">' + (DB.lastCall ? DB.lastCall.q : 'A001') + '</b></div></div>' +
        '<div class="l-tc">' + tc('lime') + '<span class="small" style="color:#b5d3c5">Clock in and out with your PIN</span></div></div>' +
        '<div class="flex wrap small" style="gap:16px;color:#b5d3c5">' + [['shield', 'Role-based access'], ['phone', 'Works on mobile'], ['list', 'Full audit trail'], ['lock', 'Data Privacy Act ready']].map(x => '<span class="flex">' + ic(x[0]) + x[1] + '</span>').join('') + '</div></div>' +
        '<div class="l-form"><div class="box"><a href="#/" class="small flex l-back">' + ic('back') + 'Back to website</a><div class="flex">' + brandMark(38) + '<div><h2 class="l-ttl">Welcome back</h2><div class="small" style="color:#557066">Sign in to your Vitalis account</div></div></div>' +
        '<form id="lf" class="l-f"><div class="l-input">' + ic('user') + '<input class="inp" name="u" autocomplete="username" placeholder="Username" required></div><div class="l-input">' + ic('lock') + '<input class="inp" type="password" name="p" autocomplete="current-password" placeholder="Password" required></div><div id="lerr" class="small" style="color:#dc2626"></div><button class="btn pri lg" type="submit">Sign in ' + ic('arrow') + '</button></form>' +
        '<div class="l-div"><span></span><b>DEMO ACCOUNTS &middot; PASSWORD demo1234</b><span></span></div><div class="roles">' +
        DB.users.map(a => { const lk = ROLE_LOOK[a.role]; return '<button class="role" data-u="' + a.u + '" title="' + esc(a.name) + '"><span class="ri" style="background:' + lk[0] + '">' + ic(lk[1]) + '</span><span class="rt"><b>' + esc(a.name.replace(/, (RMT|RRT|RPh)/, '')) + '</b><span>' + esc(a.title) + '</span></span></button>'; }).join('') + '</div>' +
        '<div class="l-tc-m">' + tc('') + '</div></div></div></div>';
    $('#root').onclick = e => { const b = e.target.closest('[data-u]'); if (b) {
        login(b.dataset.u);
        location.hash = '#/app';
    } };
    $('#lf').addEventListener('submit', e => {
        e.preventDefault();
        const u = e.target.u.value.trim().toLowerCase(), p = e.target.p.value;
        if (DB.users.find(x => x.u === u) && p === 'demo1234') {
            login(u);
            location.hash = '#/app';
        }
        else
            $('#lerr').textContent = 'Incorrect username or password.';
    });
}
/* ===== Staff time clock with GPS ===== */
let KTIMER, KPOS = null;
function haversine(a, b, c, d) { const R = 6371000, r = x => x * Math.PI / 180; const dl = r(c - a), dn = r(d - b); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
const distTxt = m => m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(1) + ' km';
function isPhoneDevice() { return true; }
const LOC_HELP = 'Turn on location: iPhone/iPad Settings > Privacy & Security > Location Services > Chrome or Safari > While Using. On a laptop, allow location when the browser asks.';
function renderKiosk() {
    document.body.classList.remove('dark', 'inapp');
    const mobile = true;
    let pin = '', noLoc = false;
    $('#root').innerHTML = '<div class="kiosk"><div class="kbox"><div class="flex" style="justify-content:center;margin-bottom:6px">' + brandMark(34) + '<b>Vitalis Staff Time Clock</b></div><div class="kmode" id="kmode">' + ic('pin') + '<span>Checking your location...</span>' + '</div><div class="clock mt8" id="kclock"></div><div id="kdate" style="color:#b5d3c5;font-size:13px"></div><div class="pin" id="kpin"></div><div id="kmsg" style="font-weight:600"></div><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'back'].map(k => '<button data-k="' + k + '" aria-label="' + (k === 'back' ? 'Delete last digit' : k === 'C' ? 'Clear' : k) + '">' + (k === 'back' ? '&#9003;' : k) + '</button>').join('') + '</div><div class="small mt12" style="color:#9cc5b2">Enter your 4-digit PIN by tapping or typing. Demo PINs: 1111 to 8888.</div><div class="xs mt8" id="khelp" style="color:#fcd34d"></div><div class="flex between mt12 small"><a href="#/" style="color:#cfe5da">Website</a><a href="#/login" style="color:#cfe5da">Staff Login</a></div></div></div>';
    const tick = () => { const d = new Date(); const c = $('#kclock'); if (!c) {
        clearInterval(KTIMER);
        return;
    } c.textContent = d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit', second: '2-digit' }); $('#kdate').textContent = d.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); };
    clearInterval(KTIMER);
    tick();
    KTIMER = setInterval(tick, 1000);
    const draw = () => $('#kpin').innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i < pin.length ? 'f' : '') + '"></i>').join('');
    draw();
    const showPos = () => { if (!KPOS)
        return; const dist = haversine(KPOS.lat, KPOS.lng, CLINIC.lat, CLINIC.lng); $('#kmode').innerHTML = ic('pin') + '<span>' + (dist <= CLINIC.fence ? 'Inside clinic area (' + distTxt(dist) + ')' : 'Outside clinic area (' + distTxt(dist) + ' away)') + '</span>'; };
    KPOS = null;
    const locFail = () => { noLoc = true; $('#kmode').innerHTML = ic('alert') + '<span>Location is off. Punches are saved but flagged for HR.</span>'; const h = $('#khelp'); if (h)
        h.textContent = LOC_HELP; };
    if (navigator.geolocation)
        navigator.geolocation.getCurrentPosition(p => { KPOS = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; showPos(); }, locFail, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    else
        locFail();
    const press = k => {
        if (k === 'C')
            pin = '';
        else if (k === 'back')
            pin = pin.slice(0, -1);
        else if (/^\d$/.test(k) && pin.length < 4)
            pin += k;
        draw();
        if (pin.length === 4) {
            const e2 = DB.employees.find(x => x.pin === pin);
            const T = todayISO(), d = new Date(), m = d.getHours() * 60 + d.getMinutes();
            if (!e2)
                $('#kmsg').innerHTML = '<span style="color:#fca5a5">PIN not recognized.</span>';
            else if (!KPOS && !noLoc)
                $('#kmsg').innerHTML = '<span style="color:#fcd34d">Still getting your location. Try again in a moment.</span>';
            else {
                const gps = KPOS ? { lat: KPOS.lat, lng: KPOS.lng } : null, dist = gps ? haversine(gps.lat, gps.lng, CLINIC.lat, CLINIC.lng) : null;
                const src = gps ? 'Mobile GPS' : 'No location', where = gps ? (dist <= CLINIC.fence ? ' &middot; inside clinic (' + distTxt(dist) + ')' : ' &middot; ' + distTxt(dist) + ' from clinic, flagged for HR') : ' &middot; no location, flagged for HR';
                let rec = DB.dtr.find(r => r.emp === e2.id && r.date === T);
                if (!rec || rec.status === 'Absent') {
                    rec = { emp: e2.id, date: T, in: m, out: null, late: Math.max(0, m - 480), ot: 0, status: 'Present', src, gps, dist, flag: !gps || dist > CLINIC.fence };
                    DB.dtr = DB.dtr.filter(r => !(r.emp === e2.id && r.date === T));
                    DB.dtr.push(rec);
                    $('#kmsg').innerHTML = '<span style="color:var(--lime)">Good day, ' + e2.name.split(' ')[0] + '! Time in ' + ftime(m) + '</span><div class="small" style="color:#cfe5da">' + src + where + (rec.late ? ' &middot; late ' + rec.late + ' min' : '') + '</div>';
                }
                else if (!rec.out) {
                    rec.out = m;
                    rec.ot = Math.max(0, Math.floor((m - 1020) / 60));
                    rec.gpsOut = gps;
                    rec.srcOut = src;
                    $('#kmsg').innerHTML = '<span style="color:var(--lime)">Thank you, ' + e2.name.split(' ')[0] + '! Time out ' + ftime(m) + '</span><div class="small" style="color:#cfe5da">' + src + where + '</div>';
                }
                else
                    $('#kmsg').innerHTML = '<span style="color:#fcd34d">' + e2.name.split(' ')[0] + ', you already timed out today.</span>';
                DB.audit.unshift({ t: Date.now(), user: e2.name, act: 'Time clock punch (' + src + ')' });
                saveDB();
            }
            pin = '';
            setTimeout(draw, 300);
        }
    };
    $('#root').onclick = e => { const b = e.target.closest('[data-k]'); if (b)
        press(b.dataset.k); };
    document.onkeydown = e => { if (!$('.kiosk')) {
        document.onkeydown = null;
        return;
    } if (/^[0-9]$/.test(e.key))
        press(e.key);
    else if (e.key === 'Backspace') {
        e.preventDefault();
        press('back');
    }
    else if (e.key === 'Escape' || e.key === 'Delete')
        press('C'); };
}
/* ===== Queue TV: 70% video, 30% queue ===== */
let TVT, TVLAST = 0, AUDIO = null, TVSOUND = false;
function chime() { try {
    AUDIO = AUDIO || new (window.AudioContext || window.webkitAudioContext)();
    [[880, 0], [660, .32], [990, .64]].forEach(([f, t]) => { const o = AUDIO.createOscillator(), g = AUDIO.createGain(); o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(AUDIO.destination); g.gain.setValueAtTime(.0001, AUDIO.currentTime + t); g.gain.exponentialRampToValueAtTime(.35, AUDIO.currentTime + t + .03); g.gain.exponentialRampToValueAtTime(.0001, AUDIO.currentTime + t + .7); o.start(AUDIO.currentTime + t); o.stop(AUDIO.currentTime + t + .75); });
}
catch (e) { } }
function ytCmd(func, args) { const f = $('#ytv'); if (f && f.contentWindow)
    f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*'); }
function announce(call) {
    chime();
    if (!TVSOUND)
        return;
    ytCmd('setVolume', [12]);
    setTimeout(() => { try {
        const u = new SpeechSynthesisUtterance('Now serving, ' + call.q.split('').join(' ') + '. Please proceed to ' + call.room + '.');
        u.lang = 'en-US';
        u.rate = 0.92;
        u.onend = () => ytCmd('setVolume', [60]);
        speechSynthesis.speak(u);
    }
    catch (e) {
        ytCmd('setVolume', [60]);
    } }, 1500);
    setTimeout(() => ytCmd('setVolume', [60]), 9000);
}
function tvQueues() {
    const T = todayISO(), vs = DB.visits.filter(v => v.date === T);
    const called = k => vs.filter(v => v.called && v.called.k === k).sort((a, b) => b.called.t - a.called.t)[0];
    const rows = [];
    DB.doctors.filter(d => d.dept === 'clinic' && d.sched[dowOf(T)]).forEach((d, i) => {
        const mine = vs.filter(v => v.doc === d.id), now = mine.filter(v => v.called && v.called.k === 'clinic').sort((a, b) => b.called.t - a.called.t)[0];
        rows.push({ n: 'Clinic ' + (i + 1) + ' &middot; ' + d.name.replace('Dr. ', 'Dr. ').split(' ').slice(0, 3).join(' '), now: now ? now.queue : '-', next: mine.filter(v => v.status === 'Waiting' && v !== now).map(v => v.queue) });
    });
    const dep = (k, n, pend) => { const now = called(k); rows.push({ n, now: now ? now.queue : '-', next: vs.filter(pend).filter(v => v !== now).map(v => v.queue) }); };
    dep('lab', 'Laboratory', v => v.items.some(i => i.dept === 'lab' && i.status === 'Ordered'));
    dep('imaging', 'Diagnostics (X-ray, Ultrasound, ECG)', v => v.items.some(i => i.dept === 'imaging' && i.status === 'Ordered'));
    dep('cashier', 'Cashier', v => v.status === 'For billing');
    dep('pharmacy', 'Pharmacy', v => v.rx && v.rx.some(r => !r.disp) && v.bill);
    return rows;
}
function renderTV() {
    document.body.classList.remove('dark', 'inapp');
    const yt = CLINIC.youtube;
    const T = todayISO();
    const docsToday = DB.doctors.filter(d => d.dept === 'clinic' && d.sched[dowOf(T)] && !d.blocked.includes(T)).map(d => d.name + ' (' + d.short + ') ' + d.sched[dowOf(T)]).join('   •   ');
    $('#root').onclick = null;
    $('#root').innerHTML = '<div class="tv2"><div class="vid"><iframe id="ytv" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube.com/embed/' + yt + '?autoplay=1&mute=1&loop=1&playlist=' + yt + '&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin) + '"></iframe><div class="bar" style="bottom:36px"><button class="btn sm" id="tvsnd" style="background:var(--lime);color:#0B3D2E;border-color:var(--lime)">' + ic('bell') + 'Turn on sound and announcements</button><a href="#/" class="small" style="color:#cfe5da;margin-left:auto">Exit</a></div></div>' +
        '<div class="side"><div class="flex between"><div class="flex">' + brandMark(38) + '<div><b>Vitalis</b><div class="xs" style="color:var(--lime);letter-spacing:.1em">HEALTH STATION</div></div></div><div class="right"><div style="font-size:26px;font-weight:800;font-variant-numeric:tabular-nums" id="tvclock"></div><div class="xs" style="color:#9cc5b2" id="tvdate"></div></div></div><div id="tvnow"></div><div class="xs" style="color:#9cc5b2;font-weight:700;letter-spacing:.1em;margin-top:2px">ALL SERVICES</div><div id="tvlist" class="vcol" style="gap:8px;overflow:hidden;flex:1"></div></div>' +
        '<div class="ticker"><span>Doctors in clinic today: ' + (docsToday || 'No clinic today') + '   •   Senior citizens, PWD and pregnant patients, please approach the front desk for the priority lane.   •   Get your results online at our website.</span></div></div>';
    $('#tvsnd').onclick = () => { TVSOUND = true; chime(); ytCmd('unMute'); ytCmd('setVolume', [60]); ytCmd('playVideo'); $('#tvsnd').innerHTML = ic('check') + 'Sound on'; setTimeout(() => { const b = $('#tvsnd'); if (b)
        b.style.opacity = '.35'; }, 1500); };
    const draw = () => {
        if (!$('#tvlist')) {
            clearInterval(TVT);
            return;
        }
        try {
            const s = localStorage.getItem(DB_KEY);
            if (s)
                DB = JSON.parse(s);
        }
        catch (e) { }
        const d = new Date();
        $('#tvclock').textContent = d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' });
        $('#tvdate').textContent = d.toLocaleDateString('en-PH', { weekday: 'long', month: 'short', day: 'numeric' });
        const last = DB.lastCall;
        $('#tvnow').innerHTML = '<div class="now' + (last && last.t !== TVLAST && TVLAST ? ' flash' : '') + '"><div class="xs" style="font-weight:800;letter-spacing:.12em">NOW SERVING</div><div class="q">' + (last ? last.q : '---') + '</div><div style="font-weight:700;font-size:15px">' + (last ? esc(last.room) : 'Please wait for your number') + '</div></div>';
        $('#tvlist').innerHTML = tvQueues().map(r => '<div class="svc"><div class="n">' + r.n + '</div><div class="q">' + r.now + '</div><div class="nx">Next: ' + (r.next.slice(0, 3).join(', ') || '-') + '</div></div>').join('');
        if (last && last.t !== TVLAST) {
            if (TVLAST)
                announce(last);
            TVLAST = last.t;
        }
    };
    clearInterval(TVT);
    TVLAST = 0;
    draw();
    TVT = setInterval(draw, 2000);
}
function callQueue(v, k, room) { v.called = { k, t: Date.now() }; DB.lastCall = { q: v.queue, room, t: Date.now(), k }; saveDB(); toast(v.queue + ' called on the TV: ' + room); }

"use strict";
/* ===== Shared computations ===== */
const T0 = () => todayISO();
function todayVisits() { return DB.visits.filter(v => v.date === T0()); }
function revenueToday() {
    const r = { clinic: 0, lab: 0, imaging: 0, pharmacy: 0 };
    DB.bills.filter(b => b.status === 'Paid' && b.date === T0()).forEach(b => { const f = 1 - (b.disc || 0) / Math.max(1, sum(b.lines, l => l[2])); b.lines.forEach(l => r[l[1]] += l[2] * f); });
    DB.sales.filter(s => s.date === T0()).forEach(s => r.pharmacy += s.total);
    return r;
}
function labItems() { const o = []; DB.visits.forEach(v => v.items.forEach(it => { if (it.dept === 'lab')
    o.push({ v, it }); })); return o; }
function imgItems() { const o = []; DB.visits.forEach(v => v.items.forEach(it => { if (it.dept === 'imaging')
    o.push({ v, it }); })); return o; }
function signoffList() {
    const all = labItems().concat(imgItems()).filter(x => x.it.status === 'For sign-off');
    if (!ME || ME.role !== 'doctor')
        return all;
    if (ME.doc === 'D6')
        return all.filter(x => x.it.dept === 'lab');
    if (ME.doc === 'D5')
        return all.filter(x => x.it.dept === 'imaging');
    return [];
}
function lowStock() { return DB.items.filter(i => stockOf(i) <= i.reorder); }
function nearExpiry(days = 60) { const lim = addDays(T0(), days), o = []; DB.items.forEach(i => i.batches.forEach(b => { if (b.qty > 0 && b.exp <= lim)
    o.push({ i, b }); })); return o.sort((a, b) => a.b.exp.localeCompare(b.b.exp)); }
function svcChips(v) { return v.items.map(it => '<span class="bd" style="background:' + deptColor(it.dept) + '22;color:' + deptColor(it.dept) + '">' + svc(it.svc).code + '</span>').join(' '); }
function nextQueue() { const T = T0(); DB.seq.queue[T] = DB.seq.queue[T] || 1; return 'A' + String(DB.seq.queue[T]++).padStart(3, '0'); }
/* ===== Dashboard (owner) ===== */
function clinicRoom(docId) { const ds = DB.doctors.filter(d => d.dept === 'clinic'); return 'Clinic Room ' + (ds.findIndex(d => d.id === docId) + 1) + ', ' + doc(docId).name; }
function kpiCard(lbl, val, sub, icn, fmt, col, link, spark, trend) {
    return '<a class="card kpi k" href="#/app/' + link + '" style="color:inherit"><div class="ic" style="background:' + col + '1f;color:' + col + '">' + ic(icn) + '</div><div class="lbl">' + lbl + '</div><div class="val" data-count="' + val + '"' + (fmt ? ' data-fmt="peso"' : '') + '>0</div><div class="sub">' + (trend != null ? '<span class="trend ' + (trend >= 0 ? 'up' : 'dn') + '">' + (trend >= 0 ? '&#9650; ' : '&#9660; ') + Math.abs(trend).toFixed(0) + '%</span> ' : '') + sub + '</div>' + (spark ? '<div class="spark">' + ecSpark(spark, col) + '</div>' : '') + '</a>';
}
VIEWS.dashboard = (el) => {
    el.classList.add('fit');
    const T = T0(), tv = todayVisits(), rev = revenueToday(), revT = sum(Object.values(rev));
    const pend = labItems().concat(imgItems()).filter(x => x.it.status !== 'Released' && x.v.date === T).length;
    const hmoAR = sum(DB.claims.filter(c => c.status !== 'Paid'), c => c.amount);
    const low = lowStock(), present = DB.dtr.filter(d => d.date === T && d.status === 'Present').length;
    const H = DB.history.filter(x => dowOf(x.date) !== 0).slice(-13);
    const labels = H.map(x => fdateS(x.date));
    const keys = [['clinic', 'Clinic'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics'], ['pharmacy', 'Pharmacy']];
    const ser = keys.map(([k, n]) => ({ name: n, c: PAL[k], data: H.map(x => x[k]) }));
    const month = DB.history.filter(x => x.date.slice(0, 7) === T.slice(0, 7));
    const mix = keys.map(([k, n]) => ({ label: n, c: PAL[k], value: sum(month, x => x[k]) + rev[k] }));
    const mixT = sum(mix, m => m.value);
    const pts = H.map(x => x.patients);
    const daily = H.map(x => x.clinic + x.lab + x.imaging + x.pharmacy);
    const avgDay = sum(daily) / daily.length;
    const q = { Waiting: 0, 'In consult': 0, 'For tests': 0, 'For billing': 0, Completed: 0 };
    tv.forEach(v => q[v.status] = (q[v.status] || 0) + 1);
    const alerts = [];
    DB.approvals.filter(a => a.status === 'Pending').length && alerts.push(['bl', 'checkc', DB.approvals.filter(a => a.status === 'Pending').length + ' items waiting for your approval', 'approvals']);
    low.slice(0, 3).forEach(i => alerts.push(['r', 'box', i.name + ' is low (' + stockOf(i) + ' ' + i.unit + ' left)', 'inventory']));
    nearExpiry(45).slice(0, 2).forEach(x => alerts.push(['a', 'alert', x.i.name + ' lot ' + x.b.lot + ' expires ' + fdateS(x.b.exp), 'inventory']));
    DB.equipment.filter(e => e.next <= addDays(T, 14)).forEach(e => alerts.push([e.next < T ? 'r' : 'a', 'wrench', e.name + (e.next < T ? ' calibration overdue' : ' calibration due ' + fdateS(e.next)), 'equipment']));
    DB.employees.filter(e => e.license && e.license.exp < addDays(T, 120)).forEach(e => alerts.push(['a', 'idc', e.name + ' ' + e.license.type + ' license expires ' + fdateS(e.license.exp), 'hr']));
    const old = DB.claims.filter(c => c.status === 'Billed' && c.date < addDays(T, -60));
    if (old.length)
        alerts.push(['r', 'shield', old.length + ' HMO claims unpaid over 60 days (' + peso0(sum(old, c => c.amount)) + ')', 'hmo']);
    const flow = Object.entries(q);
    el.innerHTML = pgHead('Good ' + (new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'), 'Here is how ' + CLINIC.name + ' is doing today, ' + DOW[new Date().getDay()] + ', ' + fdate(T) + '.', '<a class="btn" href="#/app/analytics">' + ic('chart') + 'Analytics</a><a class="btn" href="#/app/approvals">' + ic('checkc') + 'Approvals <span class="bd bl">' + DB.approvals.filter(a => a.status === 'Pending').length + '</span></a><a class="btn pri" href="#/app/frontdesk">' + ic('plus') + 'New visit</a>') +
        '<div class="dash"><div class="kgrid" style="display:contents">' +
        kpiCard('Revenue today', revT, 'so far, avg ' + peso0(avgDay) + '/day', 'cash', 1, '#16A34A', 'finance', daily.slice(-10).concat([revT])) +
        kpiCard('Patients today', tv.length, q.Completed + ' done, ' + (tv.length - q.Completed) + ' in progress', 'users', 0, '#0d9488', 'frontdesk', pts.slice(-10)) +
        kpiCard('Pending results', pend, 'Lab and diagnostics', 'flask', 0, '#14B8A6', 'results') +
        kpiCard('HMO receivables', hmoAR, DB.claims.filter(c => c.status !== 'Paid').length + ' open claims', 'shield', 1, '#65a30d', 'hmo') +
        kpiCard('Low stock items', low.length, 'Medicines and consumables', 'box', 0, '#dc2626', 'inventory') +
        kpiCard('Staff present', present, 'of ' + DB.employees.length + ' employees', 'clock', 0, '#0B3D2E', 'dtr') + '</div>' +
        '<div class="card s8"><div class="card-h"><h3>Revenue by department</h3><span class="sub">Last 13 clinic days</span></div><div class="chart">' + ecStackBar(labels, ser, { money: 1, legend: 1 }) + '</div></div>' +
        '<div class="card s4"><div class="card-h"><h3>Revenue mix</h3><span class="sub">' + MON[new Date().getMonth()] + ' to date</span></div><div class="chart">' + ecDonut(mix, ['This month', '₱' + Math.round(mixT / 1000) + 'k'], { money: 1, legend: 1 }) + '</div></div>' +
        '<div class="card s4"><div class="card-h"><h3>Live patient flow</h3><a class="small" href="#/app/frontdesk">Open queue</a></div><div class="chart">' + ecHBar(flow.map(f => f[0]), flow.map(f => f[1]), { lw: 80, colors: ['#F59E0B', PAL.lab[0], PAL.pharmacy[0], PAL.imaging[0], PAL.clinic[0]] }) + '</div></div>' +
        '<div class="card s4"><div class="card-h"><h3>Needs attention</h3><span class="bd r">' + alerts.length + '</span></div><div class="list">' + alerts.map(a => '<a class="li" href="#/app/' + a[3] + '" style="color:inherit"><span class="bd ' + a[0] + '" style="padding:5px">' + ic(a[1]) + '</span><div class="grow small">' + esc(a[2]) + '</div>' + ic('arrow') + '</a>').join('') + '</div></div>' +
        '<div class="card s4"><div class="card-h"><h3>Patients per day</h3><span class="sub">with average</span></div><div class="chart">' + ecArea(labels, pts, { color: PAL.lab[0], name: 'Patients', avg: 1 }) + '</div></div></div>';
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
    return '<form id="regf" class="vcol"><div class="grid2"><div class="fld"><label>First name</label><input class="inp" name="first" required value="' + esc(pre.first || fn || '') + '"></div><div class="fld"><label>Last name</label><input class="inp" name="last" required value="' + esc(pre.last || ln.join(' ')) + '"></div></div>' +
        '<div class="grid3"><div class="fld"><label>Sex</label><select class="inp" name="sex">' + o(['F', 'M'], pre.sex) + '</select></div><div class="fld"><label>Birthdate</label><input class="inp" type="date" name="bdate" required value="' + (pre.bdate || '') + '"></div><div class="fld"><label>Civil status</label><select class="inp" name="civil">' + o(['Single', 'Married', 'Widowed', 'Separated'], pre.civil) + '</select></div></div>' +
        '<div class="grid2"><div class="fld"><label>Mobile</label><input class="inp" name="mobile" value="' + esc(pre.mobile || '') + '"></div><div class="fld"><label>Address</label><input class="inp" name="address" value="' + esc(pre.address || '') + '"></div></div>' +
        '<div class="grid3"><div class="fld"><label>HMO</label><select class="inp" name="hmo"><option value="">None</option>' + DB.hmos.map(h => '<option value="' + h.id + '">' + h.name + '</option>').join('') + '</select></div><div class="fld"><label>HMO card no.</label><input class="inp" name="card"></div><div class="fld"><label>PhilHealth no.</label><input class="inp" name="phic"></div></div>' +
        '<div class="grid2"><div class="fld"><label>Allergies</label><input class="inp" name="allergies" value="None known"></div><div class="fld"><label>Medical history</label><input class="inp" name="history" value="None"></div></div>' +
        '<div class="flex wrap" style="gap:18px"><label class="chk"><input type="checkbox" name="senior"> Senior citizen</label><label class="chk"><input type="checkbox" name="pwd"> PWD</label><label class="chk"><input type="checkbox" name="consent" required checked> Data privacy consent signed</label></div></form>';
}
function savePatient(f) {
    const d = Object.fromEntries(new FormData(f));
    const p = { id: uid('PT'), pid: 'VHS-' + String(24400 + DB.patients.length).padStart(6, '0'), first: d.first, last: d.last, sex: d.sex, bdate: d.bdate, civil: d.civil, mobile: d.mobile, address: d.address, senior: !!d.senior || age(d.bdate) >= 60, pwd: !!d.pwd, hmo: d.hmo ? { id: d.hmo, card: d.card } : null, phic: d.phic, allergies: d.allergies, history: d.history, consent: true, created: T0() };
    DB.patients.push(p);
    audit('Registered patient ' + pname(p));
    saveDB();
    return p;
}
function visitForm(p, pre = {}) {
    const groups = [['clinic', 'Consultation'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics']];
    return '<form id="vf" class="vcol"><div class="card" style="padding:12px;background:var(--soft)">' + patientCell(p) + (p.allergies && p.allergies !== 'None known' ? '<div class="mt8"><span class="bd r">Allergy: ' + esc(p.allergies) + '</span></div>' : '') + '</div>' +
        '<div class="grid2"><div class="fld"><label>Doctor</label><select class="inp" name="doc"><option value="">No consultation (walk-in tests)</option>' + DB.doctors.filter(d => d.dept === 'clinic').map(d => '<option value="' + d.id + '"' + (pre.doc === d.id ? ' selected' : '') + '>' + d.name + ' (' + d.short + ')' + (d.sched[dowOf(T0())] ? '' : ' - not in today') + '</option>').join('') + '</select></div><div class="fld"><label>Chief complaint / purpose</label><input class="inp" name="complaint" value="' + esc(pre.complaint || '') + '"></div></div>' +
        '<div class="fld"><label>Package</label><div class="chips">' + DB.packages.map(k => '<button type="button" class="chipb" data-pkg="' + k.id + '">' + k.name + ' ' + peso0(k.price) + '</button>').join('') + '</div></div>' +
        groups.map(g => '<div class="fld"><label>' + g[1] + '</label><div class="chips">' + DB.services.filter(s => s.dept === g[0]).map(s => '<button type="button" class="chipb' + ((pre.svcs || []).includes(s.id) ? ' on' : '') + '" data-svc="' + s.id + '">' + s.name + ' <span class="muted">' + peso0(s.price) + '</span></button>').join('') + '</div></div>').join('') +
        '<div class="grid3"><div class="fld"><label>Payer</label><select class="inp" name="payer"><option' + (p.hmo ? '' : ' selected') + '>Cash</option><option' + (p.hmo ? ' selected' : '') + '>HMO</option><option>PhilHealth</option><option>Company</option></select></div><div class="fld"><label>HMO</label><select class="inp" name="hmo"><option value="">-</option>' + DB.hmos.map(h => '<option value="' + h.id + '"' + (p.hmo && p.hmo.id === h.id ? ' selected' : '') + '>' + h.name + '</option>').join('') + '</select></div><div class="fld"><label>LOA / approval no.</label><input class="inp" name="loa" placeholder="LOA-000000"></div></div><div class="small muted" id="vtotal"></div></form>';
}
function bindVisitForm(m) {
    const upd = () => { const ids = $$('[data-svc].on', m).map(b => b.dataset.svc); $('#vtotal', m).innerHTML = ids.length + ' services selected &middot; Estimated <b>' + peso0(sum(ids, i => svc(i).price)) + '</b>'; };
    m.addEventListener('click', e => {
        const b = e.target.closest('[data-svc]');
        if (b) {
            b.classList.toggle('on');
            upd();
        }
        const k = e.target.closest('[data-pkg]');
        if (k) {
            const pk = DB.packages.find(x => x.id === k.dataset.pkg);
            k.classList.toggle('on');
            pk.items.forEach(i => { const bb = $('[data-svc="' + i + '"]', m); bb && bb.classList.toggle('on', k.classList.contains('on')); });
            const f = $('#vf', m);
            if (pk.items.includes('C-OB'))
                f.doc.value = 'D1';
            else if (pk.items.some(i => i.startsWith('C-')) && !f.doc.value)
                f.doc.value = 'D4';
            upd();
        }
    });
    const f = $('#vf', m);
    f.doc.addEventListener('change', () => { const s = DB.services.find(x => x.doc === f.doc.value && x.id.startsWith('C-') && x.id !== 'C-PE'); $$('[data-svc^="C-"]', m).forEach(b => { if (b.dataset.svc !== 'C-MC' && b.dataset.svc !== 'C-PE')
        b.classList.remove('on'); }); if (s)
        $('[data-svc="' + s.id + '"]', m).classList.add('on'); upd(); });
    upd();
}
function createVisit(p, m) {
    const f = $('#vf', m), d = Object.fromEntries(new FormData(f));
    const ids = $$('[data-svc].on', m).map(b => b.dataset.svc);
    if (!ids.length) {
        toast('Choose at least one service');
        return null;
    }
    const pkg = $('[data-pkg].on', m);
    const v = { id: uid('V'), vno: 'V-' + (DB.seq.visit++), patient: p.id, date: T0(), time: nowTime(), doc: d.doc || null, complaint: d.complaint, status: d.doc ? 'Waiting' : 'For tests', items: ids.map(s => ({ id: uid('I'), svc: s, dept: svc(s).dept, status: svc(s).dept === 'clinic' ? 'Pending' : 'Ordered', result: null, ref: null })), vitals: {}, note: {}, rx: [], bill: null, payer: d.payer, hmo: d.hmo || null, loa: d.loa, pkg: pkg ? pkg.dataset.pkg : null, queue: nextQueue() };
    DB.visits.push(v);
    audit('Created visit ' + v.vno + ' for ' + pname(p));
    if (v.doc)
        notify('New patient in your queue: ' + pname(p) + ' (' + v.queue + ')', [v.doc]);
    if (v.items.some(i => i.dept === 'lab'))
        notify('New lab request ' + v.queue + ' - ' + pname(p), ['medtech']);
    if (v.items.some(i => i.dept === 'imaging'))
        notify('New diagnostics request ' + v.queue + ' - ' + pname(p), ['radtech']);
    saveDB();
    return v;
}
function openNewVisit(p, pre, after) {
    const m = modal('New visit', visitForm(p, pre), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="vsave">' + ic('check') + 'Create visit and queue number</button>' });
    bindVisitForm(m);
    $('#vsave', m).onclick = () => { const v = createVisit(p, m); if (v) {
        closeModal();
        if (after)
            after(v);
        toast('Queue number ' + v.queue + ' assigned to ' + pname(p));
        renderApp(CUR.mod, CUR.args);
    } };
}
function pickPatient(cb) {
    const m = modal('Select patient', '<input class="inp" id="pq" placeholder="Search name or patient ID" autofocus><div id="pres" class="list mt12" style="max-height:340px"></div><button class="btn mt12" id="pnew">' + ic('plus') + 'Register a new patient</button>', { size: 'lg' });
    const draw = () => { const q = $('#pq', m).value.toLowerCase(); $('#pres', m).innerHTML = DB.patients.filter(p => (pname(p) + ' ' + p.pid).toLowerCase().includes(q)).slice(0, 12).map(p => '<div class="li" style="cursor:pointer" data-pp="' + p.id + '">' + patientCell(p) + '<span class="grow"></span>' + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + '</div>').join(''); };
    $('#pq', m).oninput = draw;
    draw();
    m.addEventListener('click', e => { const r = e.target.closest('[data-pp]'); if (r)
        cb(pat(r.dataset.pp)); });
    $('#pnew', m).onclick = () => openReg({}, cb);
}
function openReg(pre, cb) {
    const m = modal('Register new patient', regForm(pre), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="rsave">Save patient</button>' });
    $('#rsave', m).onclick = () => { const f = $('#regf', m); if (!f.reportValidity())
        return; const p = savePatient(f); toast('Patient ' + pname(p) + ' registered (' + p.pid + ')'); if (cb)
        cb(p);
    else {
        closeModal();
        renderApp(CUR.mod, CUR.args);
    } };
}
function visitModal(v) {
    const p = pat(v.patient);
    const st = v.items.map(it => '<tr><td><span class="dot" style="background:' + deptColor(it.dept) + '"></span> ' + svc(it.svc).name + '</td><td>' + deptName(it.dept) + '</td><td>' + statusBadge(it.status) + '</td><td class="num">' + peso0(svc(it.svc).price) + '</td></tr>').join('');
    const btns = [];
    if (v.status === 'Waiting')
        btns.push('<button class="btn" data-vact="call">' + ic('bell') + 'Call to clinic</button>');
    if (v.items.some(i => i.dept !== 'clinic' && i.status === 'Ordered'))
        btns.push('<button class="btn" data-vact="calllab">' + ic('bell') + 'Call to lab / diagnostics</button>');
    if (v.status !== 'Completed' && v.status !== 'For billing')
        btns.push('<button class="btn" data-vact="addsvc">' + ic('plus') + 'Add services</button>');
    if (v.status === 'For billing' || (v.status === 'For tests' && !v.doc))
        btns.push('<button class="btn pri" data-vact="bill">' + ic('receipt') + 'Go to billing</button>');
    if (v.status === 'Completed' && v.bill)
        btns.push('<button class="btn pri" data-vact="receipt">' + ic('print') + 'View receipt</button>');
    const m = modal('Visit ' + v.vno + ' &middot; Queue ' + v.queue, '<div class="flex between wrap">' + patientCell(p) + statusBadge(v.status) + '</div><div class="grid3 mt12 small"><div><span class="muted">Doctor</span><div class="b">' + (v.doc ? doc(v.doc).name : 'None') + '</div></div><div><span class="muted">Payer</span><div class="b">' + v.payer + (v.hmo ? ' - ' + hmo(v.hmo).name : '') + (v.company ? ' - ' + DB.companies.find(c => c.id === v.company).name : '') + '</div></div><div><span class="muted">Complaint</span><div class="b">' + esc(v.complaint || '-') + '</div></div></div><div class="mt12">' + table([['Service'], ['Department'], ['Status'], ['Price', 'num']], [st]) + '</div>', { size: 'lg', foot: '<a class="btn ghost" href="#/app/patient/' + p.id + '">Open patient chart</a><span class="grow"></span>' + btns.join('') });
    m.addEventListener('click', e => {
        const b = e.target.closest('[data-vact]');
        if (!b)
            return;
        const k = b.dataset.vact;
        if (k === 'call' || k === 'calllab') {
            const dep = k === 'call' ? 'clinic' : (v.items.some(i => i.dept === 'lab' && i.status === 'Ordered') ? 'lab' : 'imaging');
            callQueue(v, dep, dep === 'clinic' ? clinicRoom(v.doc) : dep === 'lab' ? 'Laboratory Window' : 'Diagnostics Room');
        }
        if (k === 'bill')
            go('#/app/billing/' + v.id);
        if (k === 'receipt') {
            closeModal();
            receiptModal(DB.bills.find(x => x.id === v.bill));
        }
        if (k === 'addsvc') {
            const mm = modal('Add services to ' + v.queue, visitForm(p, { doc: v.doc }), { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="addok">Add</button>' });
            bindVisitForm(mm);
            $('[name=doc]', mm).closest('.fld').classList.add('hide');
            $('#addok', mm).onclick = () => { $$('[data-svc].on', mm).forEach(b2 => { const s = b2.dataset.svc; if (!v.items.some(i => i.svc === s))
                v.items.push({ id: uid('I'), svc: s, dept: svc(s).dept, status: svc(s).dept === 'clinic' ? 'Pending' : 'Ordered' }); }); if (v.status === 'Completed')
                v.status = 'For tests'; audit('Added services to ' + v.vno); saveDB(); closeModal(); toast('Services added'); renderApp(CUR.mod, CUR.args); };
        }
    });
}
Object.assign(ACT, {
    newpt: () => openReg({}),
    newvisit: () => pickPatient(p => openNewVisit(p, {})),
    visit: a => visitModal(DB.visits.find(v => v.id === a.dataset.id)),
    checkin: a => {
        const ap = DB.appts.find(x => x.id === a.dataset.id);
        const go2 = p => { ap.patient = p.id; ap.status = 'Checked in'; saveDB(); const pre = { doc: ap.doc, svcs: ap.service && !ap.service.startsWith('P-') ? [ap.service] : [], complaint: ap.doc ? 'Scheduled consultation' : 'Scheduled service' }; openNewVisit(p, pre); if (ap.service && ap.service.startsWith('P-'))
            setTimeout(() => { const b = $('[data-pkg="' + ap.service + '"]'); b && b.click(); }, 50); };
        if (ap.patient)
            go2(pat(ap.patient));
        else {
            toast('New patient: complete the registration');
            openReg({ name: ap.name, bdate: ap.bdate, mobile: ap.mobile }, go2);
        }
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
        const m = modal('New appointment for ' + esc(pname(p)), '<form id="naf" class="vcol"><div class="fld"><label>Doctor</label><select class="inp" name="doc">' + DB.doctors.filter(d => d.dept === 'clinic').map(d => '<option value="' + d.id + '">' + d.name + '</option>').join('') + '</select></div><div class="fld"><label>Date</label><input class="inp" type="date" name="date" value="' + addDays(T0(), 1) + '"></div><div class="fld"><label>Time</label><div class="chips" id="naslots"></div></div><div class="fld"><label>Source</label><select class="inp" name="src"><option>Phone</option><option>Walk-in</option><option>Messenger</option></select></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="naok">Save</button>' });
        const f = $('#naf', m), draw = () => { const r = slotsFor(f.doc.value, f.date.value); $('#naslots', m).innerHTML = r.msg ? '<span class="small" style="color:var(--amb)">' + r.msg + '</span>' : r.slots.map(s => '<button type="button" class="chipb" ' + ((r.taken || []).includes(s) ? 'disabled style="opacity:.35"' : '') + '>' + s + '</button>').join(''); };
        f.doc.onchange = draw;
        f.date.onchange = draw;
        draw();
        $('#naslots', m).onclick = e => { const b = e.target.closest('.chipb'); if (b) {
            $$('.chipb', m).forEach(x => x.classList.remove('on'));
            b.classList.add('on');
        } };
        $('#naok', m).onclick = () => { const s = $('#naslots .chipb.on', m); if (!s)
            return toast('Choose a time'); DB.appts.push({ id: uid('AP'), patient: p.id, name: pname(p), mobile: p.mobile, bdate: p.bdate, doc: f.doc.value, service: DB.services.find(x => x.doc === f.doc.value).id, date: f.date.value, time: s.textContent, status: 'Booked', source: f.src.value, created: T0() }); audit('Booked appointment for ' + pname(p)); saveDB(); closeModal(); toast('Appointment saved'); renderApp(CUR.mod, CUR.args); };
    })
});
/* ===== Patients ===== */
VIEWS.patients = (el) => {
    const q = SEARCHQ;
    SEARCHQ = '';
    const mine = ME.role === 'doctor' ? new Set(DB.visits.filter(v => v.doc === ME.doc).map(v => v.patient)) : null;
    const draw = (qq) => {
        let list = DB.patients.filter(p => (pname(p) + ' ' + p.pid + ' ' + p.mobile).toLowerCase().includes(qq.toLowerCase()));
        if (mine && !qq)
            list = list.filter(p => mine.has(p.id));
        $('#ptlist').innerHTML = table([['Patient'], ['Mobile'], ['Coverage'], ['Last visit'], ['', 'right']], list.slice(0, 60).map(p => { const lv = DB.visits.filter(v => v.patient === p.id).sort((a, b) => b.date.localeCompare(a.date))[0]; return '<tr class="click" onclick="go(\'#/app/patient/' + p.id + '\')"><td>' + patientCell(p) + '</td><td>' + esc(p.mobile) + '</td><td>' + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span> ' : '') + (p.phic ? '<span class="bd bl">PhilHealth</span> ' : '') + (p.senior ? '<span class="bd a">Senior</span>' : '') + (p.pwd ? '<span class="bd a">PWD</span>' : '') + '</td><td>' + (lv ? fdate(lv.date) : '-') + '</td><td class="right">' + ic('arrow') + '</td></tr>'; }), { cards: 1, empty: 'No patients found.' });
    };
    el.innerHTML = pgHead(mine ? 'My patients' : 'Patients', DB.patients.length + ' patient records. One record across clinic, lab, diagnostics and pharmacy.', ME.role === 'frontdesk' || ME.role === 'owner' ? '<button class="btn pri" data-act="newpt">' + ic('plus') + 'Register patient</button>' : '') + '<div class="card"><input class="inp mb12" id="ptq" placeholder="Search by name, patient ID or mobile" value="' + esc(q) + '" data-inp="ptq"><div id="ptlist"></div></div>';
    ACT.ptq = a => draw(a.value);
    draw(q);
};
VIEWS.patient = (el, args) => {
    const p = pat(args[0]);
    const tab = args[1] || 'timeline';
    const vs = DB.visits.filter(v => v.patient === p.id).sort((a, b) => b.date.localeCompare(a.date));
    const results = [];
    vs.forEach(v => v.items.forEach(it => { if (it.dept !== 'clinic')
        results.push({ v, it }); }));
    const tabs = [['timeline', 'Timeline'], ['results', 'Results'], ['rx', 'Prescriptions'], ['bills', 'Billing']].concat(p.prenatal ? [['prenatal', 'Prenatal']] : []).concat(p.growth ? [['growth', 'Growth & Vaccines']] : []).concat([['info', 'Information']]);
    let body = '';
    if (tab === 'timeline')
        body = '<div class="tl">' + vs.map(v => '<div class="tl-i"><div class="flex between wrap"><b>' + fdate(v.date) + ' &middot; ' + (v.doc ? doc(v.doc).name : 'Walk-in') + '</b>' + statusBadge(v.status) + '</div><div class="small muted">' + esc(v.complaint || '') + '</div>' + (v.note && v.note.a ? '<div class="small mt8"><b>Dx:</b> ' + esc(v.note.a) + '</div>' : '') + '<div class="mt8" style="display:flex;gap:4px;flex-wrap:wrap">' + svcChips(v) + '</div></div>').join('') + (vs.length ? '' : '<div class="muted">No visits yet.</div>') + '</div>';
    if (tab === 'results')
        body = table([['Date'], ['Test'], ['Status'], ['Ref.'], ['', 'right']], results.map(x => '<tr><td>' + fdate(x.v.date) + '</td><td>' + svc(x.it.svc).name + '</td><td>' + statusBadge(x.it.status) + '</td><td>' + (x.it.ref || '-') + '</td><td class="right">' + (x.it.result ? '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button>' : '') + '</td></tr>'), { cards: 1 });
    if (tab === 'rx')
        body = table([['Date'], ['Medicine'], ['Sig'], ['Qty']], vs.flatMap(v => v.rx.map(r => '<tr><td>' + fdate(v.date) + '</td><td class="b">' + esc(r.name) + '</td><td>' + esc(r.dose + ', ' + r.freq + ', ' + r.dur) + '</td><td>' + r.qty + '</td></tr>')), { empty: 'No prescriptions yet.' });
    if (tab === 'bills')
        body = table([['Date'], ['Bill no.'], ['Amount', 'num'], ['Status']], DB.bills.filter(b => b.patient === p.id).map(b => '<tr class="click" data-act="rcpt" data-id="' + b.id + '"><td>' + fdate(b.date) + '</td><td>' + b.no + '</td><td class="num">' + peso(sum(b.lines, l => l[2]) - (b.disc || 0)) + '</td><td>' + statusBadge(b.status) + '</td></tr>'));
    if (tab === 'prenatal')
        body = prenatalBlock(p, false);
    if (tab === 'growth')
        body = growthBlock(p, false);
    if (tab === 'info')
        body = '<dl class="kv">' + [['Patient ID', p.pid], ['Birthdate', fdate(p.bdate) + ' (' + ageTxt(p.bdate) + ')'], ['Sex', p.sex], ['Civil status', p.civil], ['Mobile', p.mobile], ['Address', p.address], ['HMO', p.hmo ? hmo(p.hmo.id).name + ' - ' + p.hmo.card : 'None'], ['PhilHealth', p.phic || 'None'], ['Allergies', p.allergies], ['History', p.history], ['Senior / PWD', (p.senior ? 'Senior' : '') + (p.pwd ? ' PWD' : '') || 'No'], ['Data privacy consent', 'Signed'], ['Registered', fdate(p.created)]].map(r => '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>').join('') + '</dl>';
    el.innerHTML = '<a class="small flex mb12" href="#/app/patients">' + ic('back') + 'All patients</a><div class="card mb12"><div class="flex between wrap"><div class="flex"><div class="av" style="width:54px;height:54px;font-size:18px;background:' + (p.sex === 'F' ? '#be185d' : '#1d4ed8') + '">' + initials(pname(p)) + '</div><div><h2 style="font-size:20px">' + esc(pname(p)) + '</h2><div class="muted small">' + p.pid + ' &middot; ' + ageTxt(p.bdate) + ' &middot; ' + (p.sex === 'F' ? 'Female' : 'Male') + ' &middot; ' + esc(p.mobile) + '</div></div></div><div class="flex wrap">' + (p.allergies !== 'None known' ? '<span class="bd r">Allergy: ' + esc(p.allergies) + '</span>' : '') + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + (p.senior ? '<span class="bd a">Senior</span>' : '') + (['owner', 'frontdesk'].includes(ME.role) ? '<button class="btn pri sm" data-act="ptvisit" data-id="' + p.id + '">' + ic('plus') + 'New visit</button>' : '') + '</div></div></div>' +
        '<div class="tabs">' + tabs.map(t => '<a class="tab' + (t[0] === tab ? ' on' : '') + '" href="#/app/patient/' + p.id + '/' + t[0] + '">' + t[1] + '</a>').join('') + '</div><div class="card">' + body + '</div>';
};
Object.assign(ACT, {
    ptvisit: a => openNewVisit(pat(a.dataset.id), {}),
    viewres: a => { const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i); modal(svc(it.svc).name, '<div id="rdoc" class="paper-wrap">' + resultDoc(v, it) + '</div>', { size: 'xl', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#rdoc .doc\')">' + ic('print') + 'Print / PDF</button>' }); },
    rcpt: a => receiptModal(DB.bills.find(b => b.id === a.dataset.id))
});
function aogFrom(lmp) { const d = Math.floor((new Date(T0()) - new Date(lmp)) / 864e5); return Math.floor(d / 7) + 'w ' + (d % 7) + 'd'; }
function prenatalBlock(p, edit) {
    const pr = p.prenatal;
    const edd = addDays(pr.lmp, 280);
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

"use strict";
/* ===== Doctors: shared ===== */
function pfToday(docId) {
    const d = doc(docId);
    if (d.dept === 'clinic')
        return sum(todayVisits().filter(v => v.doc === docId && v.items.some(i => i.dept === 'clinic' && i.status === 'Done')), () => d.pf);
    return sum(labItems().concat(imgItems()).filter(x => x.it.signed === d.name && x.v.date === T0()), x => svc(x.it.svc).price * d.readerFee);
}
function docLic(d) { let h = 0; for (const c of d.id + d.name)
    h = (h * 31 + c.charCodeAt(0)) >>> 0; return { prc: String(100000 + h % 899999).padStart(7, '0'), ptr: String(2026000 + h % 9999), s2: 'S2-' + String(10000 + h % 89999) }; }
const ICD = [['J06.9', 'Acute upper respiratory infection'], ['J00', 'Acute nasopharyngitis (common cold)'], ['J02.9', 'Acute pharyngitis'], ['J18.9', 'Pneumonia, unspecified'], ['J45.9', 'Asthma'], ['J30.4', 'Allergic rhinitis'], ['A09', 'Acute gastroenteritis'], ['K29.7', 'Gastritis'], ['K21.9', 'Gastroesophageal reflux disease'], ['N39.0', 'Urinary tract infection'], ['I10', 'Essential (primary) hypertension'], ['E11.9', 'Type 2 diabetes mellitus'], ['E78.5', 'Dyslipidemia'], ['E66.9', 'Obesity'], ['D50.9', 'Iron deficiency anemia'], ['A90', 'Dengue fever'], ['A01.0', 'Typhoid fever'], ['B35.4', 'Tinea corporis'], ['L30.9', 'Dermatitis'], ['L50.9', 'Urticaria'], ['M54.5', 'Low back pain'], ['M79.1', 'Myalgia'], ['R51', 'Headache'], ['G43.9', 'Migraine'], ['R50.9', 'Fever, unspecified'], ['Z34.9', 'Supervision of normal pregnancy'], ['O21.0', 'Mild hyperemesis gravidarum'], ['O24.4', 'Gestational diabetes'], ['N94.6', 'Dysmenorrhea'], ['N76.0', 'Acute vaginitis'], ['Z00.1', 'Routine child health examination'], ['Z23', 'Encounter for immunization'], ['H66.9', 'Otitis media'], ['B01.9', 'Varicella (chickenpox)'], ['Z00.0', 'General adult medical examination'], ['Z02.1', 'Pre-employment examination'], ['F41.9', 'Anxiety disorder'], ['I20.9', 'Angina pectoris'], ['N20.0', 'Kidney stone'], ['K35.8', 'Acute appendicitis']];
const ORDER_SETS = [['Fever workup', ['L-CBC', 'L-UA']], ['Prenatal panel', ['L-CBC', 'L-UA', 'I-OBUTZ']], ['Diabetes panel', ['L-FBS', 'L-A1C', 'L-LIP', 'L-CREA']], ['Hypertension panel', ['L-LIP', 'L-CREA', 'L-FBS', 'I-ECG']], ['Pre-employment', ['L-CBC', 'L-UA', 'L-FA', 'I-CXR']], ['Cough over 2 weeks', ['L-CBC', 'I-CXR']]];
const FAVS = { D1: [['M8', '1 cap', 'Once daily', 30, 30], ['M7', '1 cap', 'Once daily', 30, 30], ['M11', '1 cap', 'Every 8 hours as needed', 3, 9]], D2: [['M3', '5 mL', 'Every 8 hours', 7, 1], ['M10', '5 mL', 'Every 8 hours', 5, 1], ['M14', '1 mL', 'Once daily', 14, 1], ['M12', '1 sachet', 'After each loose stool', 3, 6]], D3: [['M5', '1 tab', 'Once daily', 30, 30], ['M13', '1 tab', 'Once daily', 30, 30], ['M6', '1 tab', 'Twice daily after meals', 30, 60]], D4: [['M1', '1 tab', 'Every 4 hours as needed', 3, 10], ['M2', '1 cap', 'Every 8 hours', 7, 21], ['M4', '1 tab', 'Once daily at bedtime', 7, 7]], D7: [['M1', '1 tab', 'Every 4 hours as needed', 3, 10], ['M2', '1 cap', 'Every 8 hours', 7, 21], ['M4', '1 tab', 'Once daily at bedtime', 7, 7], ['M11', '1 cap', 'Every 8 hours as needed', 3, 9]] };
const GP_TPL = [['Common cold', { s: 'Runny nose, sneezing and mild sore throat for 2 days. No fever.', o: 'Afebrile, clear nasal discharge, throat slightly injected, clear breath sounds.', a: 'J00 - Acute nasopharyngitis (common cold)', p: 'Increase fluids, rest. Cetirizine at bedtime. Return if fever or difficulty breathing.' }], ['Fever (no focus)', { s: 'Fever for 2 days, body pain, no cough or colds.', o: 'T 38.4, no rashes, no abdominal tenderness.', a: 'R50.9 - Fever, unspecified', p: 'Paracetamol for fever. CBC and urinalysis. Watch for dengue warning signs.' }], ['Hypertension follow-up', { s: 'For BP follow-up, compliant with medicines. No chest pain.', o: 'BP within target, regular heart rate.', a: 'I10 - Essential (primary) hypertension', p: 'Continue maintenance. Low-salt diet. Follow-up in 1 month.' }], ['Gastroenteritis', { s: 'Loose stools 4 times since yesterday, mild cramps. No blood.', o: 'Mildly dehydrated, hyperactive bowel sounds.', a: 'A09 - Acute gastroenteritis', p: 'Oral rehydration salts after each loose stool. Fecalysis. Soft diet.' }]];
/* ===== Doctor: My Day ===== */
VIEWS.today = (el) => {
    const d = doc(ME.doc), T = T0(), mine = todayVisits().filter(v => v.doc === ME.doc);
    const clk = DB.docdtr.find(x => x.doc === ME.doc && x.date === T);
    const clkBtn = '<button class="btn" data-act="docclock">' + ic('pin') + (clk ? (clk.out ? 'Timed out ' + ftime(clk.out) : 'Time out (in ' + ftime(clk.in) + ')') : 'Time in with GPS') + '</button>';
    if (d.dept !== 'clinic') {
        const so = signoffList();
        const signed = labItems().concat(imgItems()).filter(x => x.it.signed === d.name);
        el.innerHTML = '<div class="hero-strip mb12"><div class="flex between wrap" style="position:relative;z-index:1"><div><div class="small muted">' + DOW[new Date().getDay()] + ', ' + fdate(T) + '</div><h2 style="font-size:24px;font-weight:800">Good day, ' + d.name.split(' ').slice(0, 2).join(' ') + '</h2><div class="muted">' + d.spec + ' &middot; ' + so.length + ' results waiting for your sign-off</div></div><div class="flex wrap">' + clkBtn + '<a class="btn pri" href="#/app/results">' + ic('checkc') + 'Open sign-off</a></div></div></div>' +
            '<div class="grid3 mb12 kgrid"><div class="card kpi"><div class="lbl">For sign-off</div><div class="val" data-count="' + so.length + '">0</div></div><div class="card kpi"><div class="lbl">Signed today</div><div class="val" data-count="' + signed.filter(x => x.v.date === T).length + '">0</div></div><div class="card kpi"><div class="lbl">Reader fees today</div><div class="val" data-count="' + pfToday(ME.doc) + '" data-fmt="peso">0</div></div></div>' +
            '<div class="card"><div class="card-h"><h3>Waiting for your sign-off</h3></div>' + signoffCards(so) + '</div>';
        return;
    }
    const waiting = mine.filter(v => ['Waiting', 'In consult'].includes(v.status));
    const seen = mine.filter(v => !['Waiting', 'In consult'].includes(v.status));
    const myAp = DB.appts.filter(a => a.doc === ME.doc && a.date === T && a.status === 'Booked');
    const newRes = DB.visits.filter(v => v.doc === ME.doc).flatMap(v => v.items.filter(i => i.dept !== 'clinic' && i.status === 'Released' && !i.ack).map(it => ({ v, it })));
    const fups = DB.visits.filter(v => v.doc === ME.doc && v.followup && v.followup >= T && v.followup <= addDays(T, 7));
    const week = [];
    for (let i = -6; i <= 0; i++) {
        const dd = addDays(T, i);
        week.push([fdateS(dd), DB.visits.filter(v => v.doc === ME.doc && v.date === dd).length + (i < 0 && d.sched[dowOf(dd)] ? 4 + ((i * 7 + 13) % 5) : 0)]);
    }
    const outToday = d.blocked.includes(T);
    const agenda = waiting.map(v => ({ t: v.time, html: '<div><div class="b">' + esc(pname(pat(v.patient))) + ' <span class="xs muted">' + ageTxt(pat(v.patient).bdate) + ' ' + pat(v.patient).sex + '</span></div><div class="xs muted">' + v.queue + ' &middot; ' + esc(v.complaint || '') + '</div></div>', act: statusBadge(v.status) + ' <a class="btn sm pri" href="#/app/consult/' + v.id + '">' + (v.status === 'In consult' ? 'Continue' : 'Start') + '</a>' }))
        .concat(myAp.map(a => ({ t: a.time, html: '<div><div class="b">' + esc(a.name) + '</div><div class="xs muted">Booked &middot; ' + a.source + '</div></div>', act: '<span class="bd">Not arrived</span>' })));
    el.innerHTML = '<div class="hero-strip mb12"><div class="flex between wrap" style="position:relative;z-index:1;gap:12px"><div><div class="small muted">' + DOW[new Date().getDay()] + ', ' + fdate(T) + ' &middot; ' + (d.sched[dowOf(T)] || 'No clinic today') + '</div><h2 style="font-size:24px;font-weight:800;margin:2px 0">Good ' + (new Date().getHours() < 12 ? 'morning' : 'afternoon') + ', ' + d.name.split(' ').slice(0, 2).join(' ') + '</h2><div class="muted">' + d.spec + (outToday ? ' &middot; <b style="color:#fca5a5">Marked out today</b>' : ' &middot; ' + waiting.length + ' patients waiting') + '</div></div><div class="flex wrap">' + clkBtn + '<button class="btn" data-act="late">' + ic('clock') + 'Running late</button><a class="btn pri" href="#/app/mysched">' + ic('cal') + 'My calendar</a></div></div></div>' +
        '<div class="grid4 mb12 kgrid">' + [['Waiting for you', waiting.length, '', '#d97706'], ['Seen today', seen.length, '', '#16A34A'], ['New results', newRes.length, '', '#0d9488'], ['Professional fee today', pfToday(ME.doc), 'peso', '#0B3D2E']].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" style="color:' + k[3] + '" data-count="' + k[1] + '"' + (k[2] ? ' data-fmt="peso"' : '') + '>0</div></div>').join('') + '</div>' +
        '<div class="grid2"><div class="card"><div class="card-h"><h3>Today\'s agenda</h3><span class="bd a">' + agenda.length + '</span></div><div class="agenda">' + (agenda.length ? agenda.map(x => '<div class="slot-row"><span class="tm">' + x.t + '</span>' + x.html + '<div class="flex">' + x.act + '</div></div>').join('') : '<div class="muted small">No patients waiting.</div>') + '</div>' +
        (seen.length ? '<div class="card-h mt16"><h3>Seen today</h3></div><div class="list">' + seen.map(v => '<div class="li"><span class="qno" style="min-width:46px">' + v.queue + '</span><div class="grow">' + esc(pname(pat(v.patient))) + '</div>' + statusBadge(v.status) + '<a class="btn sm" href="#/app/consult/' + v.id + '">Open</a></div>').join('') + '</div>' : '') + '</div>' +
        '<div class="vcol"><div class="card"><div class="card-h"><h3>Results inbox</h3><span class="bd g">' + newRes.length + ' new</span></div><div class="list">' + (newRes.length ? newRes.map(x => '<div class="li"><span class="bd" style="background:' + deptColor(x.it.dept) + '22;color:' + deptColor(x.it.dept) + '">' + svc(x.it.svc).code + '</span><div class="grow"><div class="t">' + esc(pname(pat(x.v.patient))) + '</div><div class="xs muted">' + fdate(x.v.date) + ' &middot; ' + x.it.ref + '</div></div><button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button><button class="btn sm" data-act="ack" data-v="' + x.v.id + '" data-i="' + x.it.id + '" title="Mark reviewed">' + ic('check') + '</button></div>').join('') : '<div class="muted small">All results reviewed.</div>') + '</div></div>' +
        '<div class="card"><div class="card-h"><h3>Follow-ups this week</h3></div><div class="list">' + (fups.length ? fups.map(v => '<a class="li" href="#/app/patient/' + v.patient + '" style="color:inherit"><b class="small" style="min-width:60px">' + fdateS(v.followup) + '</b><div class="grow small">' + esc(pname(pat(v.patient))) + '<div class="xs muted">' + esc((v.note && v.note.a) || '') + '</div></div>' + ic('arrow') + '</a>').join('') : '<div class="muted small">None this week.</div>') + '</div></div>' +
        '<div class="card"><div class="card-h"><h3>Patients this week</h3></div>' + ecStackBar(week.map(w => w[0]), [{ name: 'Patients', c: PAL.teal, data: week.map(w => w[1]) }], { h: 170, stack: false }) + '</div></div></div>';
};
Object.assign(ACT, {
    ack: a => { const v = DB.visits.find(x => x.id === a.dataset.v); v.items.find(x => x.id === a.dataset.i).ack = true; saveDB(); toast('Result marked as reviewed'); renderApp(CUR.mod, CUR.args); },
    late: () => { const m = modal('Tell the front desk', '<div class="chips">' + ['Running 15 minutes late', 'Running 30 minutes late', 'Still at partner hospital, 1 hour', 'Cannot come in today'].map(t => '<button class="chipb" data-msg="' + t + '">' + t + '</button>').join('') + '</div><p class="small muted mt12">The front desk is notified right away and can inform waiting patients.</p>'); m.onclick = e => { const b = e.target.closest('[data-msg]'); if (b) {
        notify(ME.name + ': ' + b.dataset.msg, ['frontdesk', 'owner']);
        audit('Sent status: ' + b.dataset.msg);
        closeModal();
        toast('Front desk notified');
    } }; },
    docclock: () => {
        const T = T0(), now = new Date(), m = now.getHours() * 60 + now.getMinutes();
        const save = gps => { let r = DB.docdtr.find(x => x.doc === ME.doc && x.date === T); const dist = gps ? haversine(gps.lat, gps.lng, CLINIC.lat, CLINIC.lng) : null; if (!r) {
            r = { doc: ME.doc, date: T, in: m, gps, dist };
            DB.docdtr.push(r);
        }
        else if (!r.out) {
            r.out = m;
            r.gpsOut = gps;
        }
        else {
            toast('Already timed out today');
            return;
        } audit(ME.name + ' time ' + (r.out ? 'out' : 'in') + (gps ? ' (GPS ' + distTxt(dist) + ' from clinic)' : ' (no location)')); saveDB(); toast('Time ' + (r.out ? 'out' : 'in') + ' recorded' + (gps ? ', ' + (dist <= CLINIC.fence ? 'inside clinic' : distTxt(dist) + ' from clinic') : ', no location')); renderApp(CUR.mod, CUR.args); };
        if (navigator.geolocation) {
            toast('Getting your location...');
            navigator.geolocation.getCurrentPosition(p => save({ lat: p.coords.latitude, lng: p.coords.longitude }), () => { save(null); modal('Location is off', '<p>' + LOC_HELP + '</p><p class="small muted">Your time was saved without a location and flagged for HR.</p>', { foot: '<button class="btn pri" data-close>OK</button>' }); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
        }
        else
            save(null);
    }
});
/* ===== Doctor: consultation (tabbed) ===== */
let CTAB = 'notes';
VIEWS.consult = (el, args) => {
    const v = DB.visits.find(x => x.id === args[0]);
    if (!v) {
        el.innerHTML = '<div class="card">Visit not found.</div>';
        return;
    }
    if (args[1])
        CTAB = args[1];
    if (ME.role === 'doctor' && v.status === 'Waiting') {
        v.status = 'In consult';
        callQueue(v, 'clinic', clinicRoom(v.doc));
        audit('Started consult ' + v.vno);
    }
    const p = pat(v.patient), d = doc(v.doc), n = v.note || {}, vt = v.vitals || {};
    v.dx = v.dx || [];
    const prev = DB.visits.filter(x => x.patient === p.id && x.id !== v.id).sort((a, b) => b.date.localeCompare(a.date));
    const ro = v.status === 'Completed';
    const spec = (p.prenatal && d.id === 'D1') || (p.growth && d.id === 'D2') || d.id === 'D3' || d.id === 'D7' || d.id === 'D4';
    const tabs = [['notes', 'Notes & diagnosis'], ['orders', 'Lab & diagnostics'], ['rx', 'Prescription'], ['docs', 'Documents']].concat(spec ? [['spec', d.id === 'D1' ? 'Prenatal' : d.id === 'D2' ? 'Growth & vaccines' : d.id === 'D3' ? 'Chronic care' : 'Quick templates']] : []).concat([['hist', 'History']]);
    if (!tabs.some(t => t[0] === CTAB))
        CTAB = 'notes';
    let body = '';
    if (CTAB === 'notes')
        body = '<div class="flex between wrap mb12"><div class="seg" id="ctype"><button class="' + (v.tele ? '' : 'on') + '" data-t="0">In clinic</button><button class="' + (v.tele ? 'on' : '') + '" data-t="1">Teleconsult</button></div><span class="xs muted">Chief complaint: <b>' + esc(v.complaint || '-') + '</b></span></div><div class="grid2" id="soap">' + [['s', 'Subjective (history)'], ['o', 'Objective (physical exam)'], ['a', 'Assessment'], ['p', 'Plan']].map(x => '<div class="fld"><label>' + x[1] + '</label><textarea class="inp" name="' + x[0] + '" rows="4"' + (ro ? ' disabled' : '') + '>' + esc(n[x[0]] || '') + '</textarea></div>').join('') + '</div>' +
            '<div class="fld mt12"><label>Diagnosis (ICD-10)</label><div class="flex"><input class="inp" id="icdq" placeholder="Search diagnosis or ICD-10 code, e.g. hypertension, J06" data-inp="icdq"' + (ro ? ' disabled' : '') + '></div><div class="chips mt8" id="icdres"></div><div class="chips mt8" id="dxl">' + dxChips(v, ro) + '</div></div>';
    if (CTAB === 'orders') {
        const have = new Set(v.items.map(i => i.svc));
        body = '<div class="fld"><label>Order sets</label><div class="chips">' + ORDER_SETS.map(s => '<button class="chipb" data-act="ordset" data-s="' + s[1].join(',') + '"' + (ro ? ' disabled' : '') + '>' + ic('plus') + s[0] + '</button>').join('') + '</div></div>' + ['lab', 'imaging'].map(dp => '<div class="fld mt12"><label>' + deptName(dp) + '</label><div class="chips">' + DB.services.filter(s => s.dept === dp).map(s => '<button class="chipb' + (have.has(s.id) ? ' on' : '') + '" data-act="ord" data-s="' + s.id + '"' + (have.has(s.id) || ro ? ' disabled' : '') + '>' + s.name + '</button>').join('') + '</div></div>').join('') + '<div class="card mt12" style="background:var(--soft)"><div class="card-h"><h3>Requested this visit</h3><button class="btn sm" data-act="docprev" data-k="labreq">' + ic('print') + 'Print request form</button></div>' + table([['Exam'], ['Department'], ['Status']], v.items.filter(i => i.dept !== 'clinic').map(i => '<tr><td>' + svc(i.svc).name + '</td><td>' + deptName(i.dept) + '</td><td>' + statusBadge(i.status) + '</td></tr>'), { empty: 'No requests yet.' }) + '</div>';
    }
    if (CTAB === 'rx') {
        const meds = DB.items.filter(i => i.kind === 'med');
        const fav = FAVS[d.id] || [];
        const wt = parseFloat(vt.wt);
        body = (p.allergies !== 'None known' ? '<div class="bd r mb12" style="padding:8px 12px">' + ic('alert') + 'Allergy: ' + esc(p.allergies) + '</div>' : '') + '<div class="fld"><label>Favorites for ' + d.short + '</label><div class="chips">' + fav.map(f => '<button class="chipb" data-act="rxfav" data-f="' + f.join('|') + '"' + (ro ? ' disabled' : '') + '>' + ic('plus') + item(f[0]).name + '</button>').join('') + '</div></div>' +
            (d.id === 'D2' && wt ? '<div class="card mt12" style="background:var(--soft)"><b class="small">Dose by weight (' + wt + ' kg)</b><div class="small mt8">Paracetamol 10 to 15 mg/kg/dose: <b>' + Math.round(wt * 10) + ' to ' + Math.round(wt * 15) + ' mg</b> every 4 to 6 hours (' + (wt * 10 / 24).toFixed(1) + ' to ' + (wt * 15 / 24).toFixed(1) + ' mL of 120 mg/5 mL)</div><div class="small">Amoxicillin 25 to 45 mg/kg/day: <b>' + Math.round(wt * 25) + ' to ' + Math.round(wt * 45) + ' mg/day</b> divided every 8 hours (' + (wt * 25 / 3 / 50).toFixed(1) + ' to ' + (wt * 45 / 3 / 50).toFixed(1) + ' mL of 250 mg/5 mL per dose)</div><div class="xs muted mt8">Reference only. The doctor confirms the final dose.</div></div>' : '') +
            '<div class="mt12" id="rxl">' + rxTable(v, ro) + '</div>' + (ro ? '' : '<div class="grid4 mt12" id="rxf"><select class="inp" name="item">' + meds.map(i => '<option value="' + i.id + '">' + i.name + ' (' + stockOf(i) + ')</option>').join('') + '</select><input class="inp" name="dose" placeholder="Dose, e.g. 1 tab"><input class="inp" name="freq" placeholder="How often, e.g. 3x a day"><div class="flex"><input class="inp" name="dur" placeholder="Days" style="width:70px"><input class="inp" name="qty" placeholder="Qty" style="width:70px"><button class="btn pri" data-act="rxadd">' + ic('plus') + '</button></div></div>') +
            '<div class="flex wrap mt12"><button class="btn" data-act="docprev" data-k="rx">' + ic('print') + 'Preview prescription</button>' + (v.tele ? '<button class="btn" data-act="rxsend">' + ic('send') + 'Send e-prescription to patient</button>' : '') + '</div>';
    }
    if (CTAB === 'docs')
        body = '<p class="small muted">Every document is filled in from this consultation. Preview, adjust and print or save as PDF.</p><div class="grid3">' + DOC_TYPES.map(t => '<div class="mini-doc" data-act="docprev" data-k="' + t[0] + '"><div class="ico">' + ic(t[2]) + '</div><div><div class="b">' + t[1] + '</div><div class="xs muted">' + t[3] + '</div></div></div>').join('') + '</div>';
    if (CTAB === 'spec') {
        if (d.id === 'D1' && p.prenatal)
            body = prenatalBlock(p, !ro);
        else if (d.id === 'D2' && p.growth)
            body = growthBlock(p, !ro);
        else if (d.id === 'D3') {
            const pv = prev.filter(x => x.vitals && x.vitals.bp).slice(0, 8).reverse();
            const bps = pv.map(x => +String(x.vitals.bp).split('/')[0] || 0);
            body = '<div class="b mb8">Blood pressure trend (systolic)</div>' + ecArea(pv.map(x => fdateS(x.date)).concat(['Today']), bps.concat([+String(vt.bp || '0').split('/')[0] || bps[bps.length - 1] || 120]), { color: '#0d9488', name: 'Systolic BP', h: 220, avg: 1 }) + '<div class="grid3 mt12">' + [['Target BP', 'Below 130/80'], ['Last FBS', '6.4 mmol/L (high)'], ['Last lipid', 'LDL 3.9 (high)']].map(x => '<div class="card"><div class="xs muted">' + x[0] + '</div><div class="b">' + x[1] + '</div></div>').join('') + '</div>';
        }
        else
            body = '<p class="small muted">Tap a template to fill the notes. You can edit everything after.</p><div class="grid2">' + GP_TPL.map((t, i) => '<div class="mini-doc" data-act="gptpl" data-i="' + i + '"><div class="ico">' + ic('doc') + '</div><div><div class="b">' + t[0] + '</div><div class="xs muted">' + esc(t[1].a) + '</div></div></div>').join('') + '</div>';
    }
    if (CTAB === 'hist')
        body = '<div class="tl">' + (prev.length ? prev.map(x => '<div class="tl-i"><div class="flex between"><b>' + fdate(x.date) + '</b><span class="xs muted">' + (x.doc ? doc(x.doc).short : 'Walk-in') + '</span></div><div class="small">' + esc((x.note && x.note.a) || x.complaint || '') + '</div><div class="mt8" style="display:flex;gap:4px;flex-wrap:wrap">' + svcChips(x) + '</div></div>').join('') : '<div class="muted small">First visit.</div>') + '</div>';
    el.innerHTML = '<div class="flex between wrap mb12"><a class="small flex" href="#/app/today">' + ic('back') + 'My Day</a><span class="xs muted">' + v.vno + ' &middot; Queue ' + v.queue + ' &middot; ' + d.name + '</span></div><div class="ws ws-c"><div class="vcol">' +
        '<div class="card pt-card"><div class="flex"><div class="av" style="width:50px;height:50px;font-size:16px;background:' + (p.sex === 'F' ? '#be185d' : '#1d4ed8') + '">' + initials(pname(p)) + '</div><div><div class="nm">' + esc(pname(p)) + '</div><div class="small muted">' + ageTxt(p.bdate) + ' &middot; ' + (p.sex === 'F' ? 'Female' : 'Male') + ' &middot; ' + p.pid + '</div></div></div><div class="chips mt12">' + (p.allergies !== 'None known' ? '<span class="bd r">' + ic('alert') + 'Allergy: ' + esc(p.allergies) + '</span>' : '<span class="bd">No known allergy</span>') + (p.history !== 'None' ? '<span class="bd a">' + esc(p.history) + '</span>' : '') + (p.hmo ? '<span class="bd v">' + hmo(p.hmo.id).name + '</span>' : '') + (v.tele ? '<span class="bd bl">Teleconsult</span>' : '') + '</div><a class="btn sm mt12" href="#/app/patient/' + p.id + '">Full chart</a></div>' +
        '<div class="card"><div class="card-h"><h3>Vitals</h3><span class="xs muted">Taken by the nurse</span></div><div class="grid3 keep3" id="vit">' + [['bp', 'BP'], ['hr', 'HR'], ['rr', 'RR'], ['temp', 'Temp'], ['wt', 'Wt kg'], ['ht', 'Ht cm']].map(x => '<div class="fld"><label>' + x[1] + '</label><input class="inp" name="' + x[0] + '" value="' + esc(vt[x[0]] || '') + '"' + (ro ? ' disabled' : '') + '></div>').join('') + '</div>' + (vt.wt && vt.ht ? '<div class="xs muted mt8">BMI ' + (vt.wt / Math.pow(vt.ht / 100, 2)).toFixed(1) + '</div>' : '') + '</div>' +
        '<div class="card"><div class="card-h"><h3>Last visits</h3></div><div class="tl">' + (prev.length ? prev.slice(0, 3).map(x => '<div class="tl-i"><b class="small">' + fdate(x.date) + '</b><div class="xs muted">' + (x.doc ? doc(x.doc).short : 'Walk-in') + ' &middot; ' + esc((x.note && x.note.a) || x.complaint || '') + '</div></div>').join('') : '<div class="small muted">First visit.</div>') + '</div></div></div>' +
        '<div class="vcol"><div class="card"><div class="tabs">' + tabs.map(t => '<button class="tab' + (CTAB === t[0] ? ' on' : '') + '" data-act="ctab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + body + '</div>' +
        '<div class="sticky-foot flex wrap between">' + (ro ? '<span class="bd g">Consultation completed</span><button class="btn" data-act="docprev" data-k="rx">' + ic('print') + 'Prescription</button>' : '<div class="flex wrap"><span class="small muted">Follow-up</span><input class="inp" type="date" id="fupd" value="' + (v.followup || addDays(T0(), 14)) + '" style="width:auto"><button class="btn" data-act="fup">' + ic('cal') + 'Book follow-up</button></div><div class="flex"><button class="btn" data-act="csave">Save</button><button class="btn pri" data-act="cdone">' + ic('check') + 'Complete consultation</button></div>') + '</div></div></div>';
    ACT._v = v;
    const ct = $('#ctype');
    if (ct)
        ct.onclick = e => { const b = e.target.closest('[data-t]'); if (!b || ro)
            return; saveConsult(v); v.tele = b.dataset.t === '1'; saveDB(); renderApp('consult', [v.id]); };
};
function dxChips(v, ro) { return (v.dx || []).map((x, i) => '<span class="chipb on">' + esc(x) + (ro ? '' : ' <span data-act="dxdel" data-i="' + i + '" style="cursor:pointer;margin-left:4px">&times;</span>') + '</span>').join(''); }
function rxTable(v, ro) { return v.rx.length ? table([['Medicine'], ['Sig'], ['Qty'], ['']], v.rx.map((r, i) => '<tr><td class="b">' + esc(r.name) + '</td><td>' + esc(r.dose + ', ' + r.freq + ', ' + r.dur) + '</td><td>' + r.qty + '</td><td class="right">' + (ro ? '' : '<button class="btn sm ghost danger" data-act="rxdel" data-i="' + i + '">' + ic('x') + '</button>') + '</td></tr>')) : '<div class="muted small">No medicines yet. Tap a favorite or add below.</div>'; }
function saveConsult(v) {
    $$('#vit input').forEach(i => v.vitals[i.name] = i.value);
    $$('#soap textarea').forEach(t => v.note[t.name] = t.value);
    saveDB();
}
Object.assign(ACT, {
    ctab: a => { saveConsult(ACT._v); CTAB = a.dataset.t; renderApp('consult', [ACT._v.id]); },
    icdq: a => { const q = a.value.toLowerCase(); $('#icdres').innerHTML = q.length < 2 ? '' : ICD.filter(x => (x[0] + ' ' + x[1]).toLowerCase().includes(q)).slice(0, 8).map(x => '<button class="chipb" data-act="dxadd" data-t="' + x[0] + ' - ' + x[1] + '">' + ic('plus') + '<b>' + x[0] + '</b> ' + x[1] + '</button>').join(''); },
    dxadd: a => { const v = ACT._v; if (!v.dx.includes(a.dataset.t))
        v.dx.push(a.dataset.t); const t = $('#soap [name=a]'); if (t && !t.value.includes(a.dataset.t))
        t.value = (t.value ? t.value + '; ' : '') + a.dataset.t; saveConsult(v); $('#dxl').innerHTML = dxChips(v); $('#icdres').innerHTML = ''; $('#icdq').value = ''; },
    dxdel: a => { const v = ACT._v; v.dx.splice(+a.dataset.i, 1); saveDB(); $('#dxl').innerHTML = dxChips(v); },
    gptpl: a => { const v = ACT._v, t = GP_TPL[+a.dataset.i][1]; Object.assign(v.note, t); const code = t.a.split(' - '); if (!v.dx.includes(t.a))
        v.dx.push(t.a); saveDB(); CTAB = 'notes'; toast('Template applied. Edit as needed.'); renderApp('consult', [v.id]); },
    ord: a => { const v = ACT._v, s = svc(a.dataset.s); if (v.items.some(i => i.svc === s.id))
        return; v.items.push({ id: uid('I'), svc: s.id, dept: s.dept, status: 'Ordered' }); notify('New ' + deptName(s.dept).toLowerCase() + ' request from ' + ME.name + ': ' + s.name + ' (' + v.queue + ')', [s.dept === 'lab' ? 'medtech' : 'radtech']); audit('Requested ' + s.name + ' for ' + v.vno); saveDB(); toast(s.name + ' requested'); renderApp('consult', [v.id]); },
    ordset: a => { const v = ACT._v; let n = 0; a.dataset.s.split(',').forEach(sid => { if (!v.items.some(i => i.svc === sid)) {
        v.items.push({ id: uid('I'), svc: sid, dept: svc(sid).dept, status: 'Ordered' });
        n++;
    } }); notify('New requests from ' + ME.name + ' (' + v.queue + ')', ['medtech', 'radtech']); audit('Order set for ' + v.vno); saveDB(); toast(n + ' tests requested'); renderApp('consult', [v.id]); },
    rxfav: a => { const v = ACT._v, f = a.dataset.f.split('|'), it = item(f[0]); const p = pat(v.patient); if (p.allergies && /penicillin/i.test(p.allergies) && /amox/i.test(it.name)) {
        modal('Allergy warning', '<div class="bd r" style="padding:10px 12px;display:block">' + esc(pname(p)) + ' is allergic to <b>' + esc(p.allergies) + '</b>. ' + it.name + ' is a penicillin-type antibiotic.</div><p class="small mt12">Choose another medicine or confirm that you want to continue.</p>', { foot: '<button class="btn" data-close>Choose another</button><button class="btn danger" id="alok">Add anyway</button>', onOpen: m => { $('#alok', m).onclick = () => { v.rx.push({ item: it.id, name: it.name, dose: f[1], freq: f[2], dur: f[3] + ' days', qty: +f[4], disp: false }); saveDB(); closeModal(); renderApp('consult', [v.id]); }; } });
        return;
    } v.rx.push({ item: it.id, name: it.name, dose: f[1], freq: f[2], dur: f[3] + ' days', qty: +f[4], disp: false }); saveDB(); $('#rxl').innerHTML = rxTable(v, false); toast(it.name + ' added'); },
    rxadd: () => { const v = ACT._v, f = $('#rxf'), g = n => $('[name=' + n + ']', f).value; const it = item(g('item')); v.rx.push({ item: it.id, name: it.name, dose: g('dose') || '1 ' + it.unit, freq: g('freq') || 'As directed', dur: (g('dur') || '7') + ' days', qty: +g('qty') || 10, disp: false }); saveDB(); $('#rxl').innerHTML = rxTable(v, false); $$('input', f).forEach(i => i.value = ''); },
    rxdel: a => { const v = ACT._v; v.rx.splice(+a.dataset.i, 1); saveDB(); $('#rxl').innerHTML = rxTable(v, false); },
    rxsend: () => { toast('E-prescription sent to ' + pat(ACT._v.patient).mobile); audit('Sent e-prescription for ' + ACT._v.vno); },
    csave: () => { saveConsult(ACT._v); toast('Saved'); },
    fup: () => { const v = ACT._v, dte = $('#fupd').value, p = pat(v.patient); v.followup = dte; const r = slotsFor(v.doc, dte); const time = r.slots && r.slots.find(s => !(r.taken || []).includes(s)); if (!time) {
        toast(r.msg || 'No open slot on that date');
        saveDB();
        return;
    } DB.appts.push({ id: uid('AP'), patient: p.id, name: pname(p), mobile: p.mobile, bdate: p.bdate, doc: v.doc, service: DB.services.find(s => s.doc === v.doc && s.id !== 'C-PE').id, date: dte, time, status: 'Booked', source: 'Follow-up', created: T0() }); audit('Booked follow-up for ' + pname(p)); saveDB(); toast('Follow-up booked ' + fdate(dte) + ', ' + time + '. Patient notified by text.'); },
    cdone: () => {
        const v = ACT._v;
        saveConsult(v);
        v.items.filter(i => i.dept === 'clinic').forEach(i => i.status = 'Done');
        const pendingTests = v.items.some(i => i.dept !== 'clinic' && i.status !== 'Released');
        v.status = pendingTests ? 'For tests' : 'For billing';
        if (v.rx.length)
            notify('Prescription for ' + pname(pat(v.patient)) + ' (' + v.queue + ') ready', ['pharmacist']);
        audit('Completed consultation ' + v.vno);
        saveDB();
        toast('Consultation completed. Patient sent ' + (pendingTests ? 'for tests' : 'to billing'));
        CTAB = 'notes';
        go('#/app/today');
    },
    docprev: a => openDoc(a.dataset.k, ACT._v)
});
/* ===== Document templates ===== */
const DOC_TYPES = [['rx', 'Prescription', 'pill', 'Medicines with sig and quantity'], ['labreq', 'Lab & diagnostic request', 'flask', 'Tests requested with clinical notes'], ['medcert', 'Medical certificate', 'doc', 'Diagnosis and rest days'], ['fit', 'Fit-to-work certificate', 'checkc', 'Work clearance after illness or exam'], ['referral', 'Referral letter', 'send', 'To a specialist or hospital'], ['clearance', 'Medical clearance', 'shield', 'For procedures, school or travel']];
function docSign(d) { const L = docLic(d); return '<div class="ft"><div style="font-size:10.5px;color:#666">Verification code <span class="vcode">' + verifyCode({ ref: 'DOC' + d.id, svc: d.name }) + '</span></div><div class="sigl"><b>' + d.name + '</b><br>' + d.spec + '<br>PRC Lic. ' + L.prc + ' &middot; PTR ' + L.ptr + (d.id === 'D3' || d.id === 'D7' ? ' &middot; ' + L.s2 : '') + '</div></div>'; }
function docPatientRow(p, v) { return '<table style="margin-bottom:12px"><tr><td>Name: <b>' + esc(pname(p)) + '</b></td><td>Age/Sex: <b>' + ageTxt(p.bdate) + ' / ' + p.sex + '</b></td><td>Date: <b>' + fdate(v.date) + '</b></td></tr><tr><td colspan="3">Address: ' + esc(p.address) + '</td></tr></table>'; }
function docHtml(k, v, o) {
    const p = pat(v.patient), d = doc(v.doc || 'D7'), n = v.note || {}, dx = (v.dx && v.dx.length ? v.dx.join('; ') : n.a) || '________________________';
    if (k === 'rx')
        return '<div class="doc-paper' + (o.half ? ' half' : '') + '">' + clinicHead(d.spec) + docPatientRow(p, v) + '<div style="font-size:40px;font-weight:800;color:#0B3D2E;line-height:1;margin:6px 0 10px">&#8478;</div>' + (v.rx.length ? v.rx.map((r, i) => '<div style="margin-bottom:12px"><b>' + (i + 1) + '. ' + esc(r.name) + '</b> <span style="float:right">#' + r.qty + '</span><div style="padding-left:18px;color:#333">Sig: ' + esc(r.dose + ', ' + r.freq + ' for ' + r.dur) + '</div></div>').join('') : '<div style="color:#999;min-height:120px">No medicines prescribed.</div>') + (v.followup ? '<div style="margin-top:10px">Follow-up: <b>' + fdate(v.followup) + '</b></div>' : '') + docSign(d) + '</div>';
    if (k === 'labreq') {
        const reqs = v.items.filter(i => i.dept !== 'clinic');
        return '<div class="doc-paper">' + clinicHead('Laboratory and Diagnostic Request') + '<div class="ttl">LABORATORY / DIAGNOSTIC REQUEST</div>' + docPatientRow(p, v) + '<p>Clinical impression: <b>' + esc(dx) + '</b></p><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;margin:10px 0">' + DB.services.filter(s => s.dept !== 'clinic').map(s => '<div><span class="ck">' + (reqs.some(r => r.svc === s.id) ? '&#10003;' : '') + '</span>' + s.name + '</div>').join('') + '</div><p>Remarks: ' + esc(o.remarks || 'Fasting 8 to 10 hours for blood chemistry.') + '</p>' + docSign(d) + '</div>';
    }
    if (k === 'medcert')
        return '<div class="doc-paper">' + clinicHead() + '<div class="ttl">MEDICAL CERTIFICATE</div><p style="text-align:right">' + fdate(v.date) + '</p><p>To whom it may concern:</p><p>This is to certify that <span class="ln">' + esc(pname(p)) + '</span>, ' + age(p.bdate) + ' years old, ' + (p.sex === 'F' ? 'female' : 'male') + ', of ' + esc(p.address) + ', was seen and examined at this clinic on ' + fdate(v.date) + ' with the following diagnosis:</p><p style="padding-left:24px"><b>' + esc(dx) + '</b></p><p>Recommendation: ' + esc(o.rec || n.p || 'Rest and follow-up as advised.') + (o.rest ? ' Advised rest for <b>' + o.rest + ' day(s)</b>, from ' + fdate(v.date) + ' to ' + fdate(addDays(v.date, +o.rest - 1)) + '.' : '') + '</p><p>This certificate is issued upon the request of the patient for whatever purpose it may serve, except for medico-legal purposes.</p>' + docSign(d) + '</div>';
    if (k === 'fit')
        return '<div class="doc-paper">' + clinicHead() + '<div class="ttl">FIT-TO-WORK CERTIFICATE</div><p style="text-align:right">' + fdate(v.date) + '</p><p>This is to certify that <span class="ln">' + esc(pname(p)) + '</span>, ' + age(p.bdate) + ' years old, has been examined and is found <b>physically fit to return to work</b> effective <b>' + fdate(o.eff || v.date) + '</b>.</p><p>Remarks: ' + esc(o.remarks || 'No restrictions.') + '</p>' + docSign(d) + '</div>';
    if (k === 'referral')
        return '<div class="doc-paper">' + clinicHead() + '<div class="ttl">REFERRAL LETTER</div><p style="text-align:right">' + fdate(v.date) + '</p><p>To: <b>' + esc(o.to || 'Attending Physician, Davao de Oro Provincial Hospital') + '</b></p><p>Dear Doctor,</p><p>Respectfully referring to you <b>' + esc(pname(p)) + '</b>, ' + age(p.bdate) + ' years old, ' + (p.sex === 'F' ? 'female' : 'male') + ', for <b>' + esc(o.reason || 'further evaluation and management') + '</b>.</p><table><tr><td style="width:30%">Chief complaint</td><td>' + esc(v.complaint || '-') + '</td></tr><tr><td>History</td><td>' + esc(n.s || '-') + '</td></tr><tr><td>Findings</td><td>' + esc(n.o || '-') + '</td></tr><tr><td>Vitals</td><td>BP ' + esc(v.vitals.bp || '-') + ', HR ' + esc(v.vitals.hr || '-') + ', T ' + esc(v.vitals.temp || '-') + '</td></tr><tr><td>Impression</td><td><b>' + esc(dx) + '</b></td></tr><tr><td>Medicines given</td><td>' + (v.rx.map(r => esc(r.name)).join(', ') || 'None') + '</td></tr></table><p class="mt12">Thank you very much.</p>' + docSign(d) + '</div>';
    if (k === 'clearance')
        return '<div class="doc-paper">' + clinicHead() + '<div class="ttl">MEDICAL CLEARANCE</div><p style="text-align:right">' + fdate(v.date) + '</p><p>This is to certify that <span class="ln">' + esc(pname(p)) + '</span>, ' + age(p.bdate) + ' years old, was examined on ' + fdate(v.date) + '. Based on history, physical examination' + (v.items.some(i => i.dept !== 'clinic') ? ' and the attached laboratory and diagnostic results' : '') + ', the patient is <b>medically cleared</b> for <b>' + esc(o.purpose || 'the intended activity') + '</b>.</p><p>Vitals: BP ' + esc(v.vitals.bp || '-') + ', HR ' + esc(v.vitals.hr || '-') + '. Remarks: ' + esc(o.remarks || 'None') + '</p>' + docSign(d) + '</div>';
    return '';
}
const DOC_FIELDS = { medcert: [['rest', 'Rest days', '3'], ['rec', 'Recommendation', '']], fit: [['eff', 'Effective date', 'date'], ['remarks', 'Remarks', 'No restrictions.']], referral: [['to', 'Refer to', 'Attending Physician, Davao de Oro Provincial Hospital'], ['reason', 'Reason', 'further evaluation and management']], clearance: [['purpose', 'Cleared for', 'minor surgical procedure'], ['remarks', 'Remarks', 'None']], labreq: [['remarks', 'Remarks', 'Fasting 8 to 10 hours for blood chemistry.']], rx: [] };
function openDoc(k, v) {
    if (v && v.vitals)
        try {
            saveConsult(v);
        }
        catch (e) { }
    const o = {};
    const flds = DOC_FIELDS[k] || [];
    flds.forEach(f => o[f[0]] = f[2] === 'date' ? T0() : f[2]);
    const title = (DOC_TYPES.find(t => t[0] === k) || [0, 'Document'])[1];
    const m = modal(title + ' preview', (k === 'rx' ? '<div class="flex wrap mb12" style="gap:16px"><span class="small b">Paper</span><label class="chk"><input type="radio" name="psz" value="0" checked> US Letter (8.5 x 11 in)</label><label class="chk"><input type="radio" name="psz" value="1"> Half letter (5.5 x 8.5 in)</label></div>' : '<div class="small muted mb12">Paper: US Letter (8.5 x 11 in)</div>') + (flds.length ? '<div class="grid' + Math.min(3, flds.length) + ' mb12" id="dfl">' + flds.map(f => '<div class="fld"><label>' + f[1] + '</label><input class="inp" name="' + f[0] + '" ' + (f[2] === 'date' ? 'type="date"' : '') + ' value="' + esc(o[f[0]]) + '"></div>').join('') + '</div>' : '') + '<div id="dprev" class="paper-wrap">' + docHtml(k, v, o) + '</div>', { size: 'xl', foot: '<span class="small muted grow">Sample template with clinic letterhead</span><button class="btn" data-close>Close</button>' + (v.tele ? '<button class="btn" onclick="toast(\'Sent to patient by text and email\')">' + ic('send') + 'Send to patient</button>' : '') + '<button class="btn pri" onclick="printEl(\'#dprev .doc-paper\')">' + ic('print') + 'Print / Save as PDF</button>' });
    m.addEventListener('input', e => { if (e.target.closest('#dfl')) {
        o[e.target.name] = e.target.value;
        $('#dprev', m).innerHTML = docHtml(k, v, o);
    } });
    m.addEventListener('change', e => { if (e.target.name === 'psz') {
        o.half = e.target.value === '1';
        $('#dprev', m).innerHTML = docHtml(k, v, o);
    } });
    audit('Previewed ' + title.toLowerCase() + ' for ' + v.vno);
}
VIEWS.templates = (el) => {
    const d = doc(ME.doc || 'D7');
    const sample = DB.visits.find(v => v.doc === d.id && v.rx.length) || DB.visits.find(v => v.doc && v.rx.length) || DB.visits[0];
    el.innerHTML = pgHead('Forms & Templates', 'Sample templates with the clinic letterhead. In a consultation, every form fills in automatically from your notes.', '') +
        '<div class="grid3">' + DOC_TYPES.map(t => '<div class="mini-doc" data-act="tplprev" data-k="' + t[0] + '"><div class="ico">' + ic(t[2]) + '</div><div><div class="b">' + t[1] + '</div><div class="xs muted">' + t[3] + '</div></div></div>').join('') + '</div><div class="card mt12"><div class="card-h"><h3>Live preview: Prescription</h3><span class="sub">Sample patient</span></div><div class="paper-wrap" style="max-height:540px">' + docHtml('rx', sample, {}) + '</div></div>';
    ACT._tplv = sample;
};
ACT.tplprev = a => openDoc(a.dataset.k, ACT._tplv);
/* ===== Doctor: calendar ===== */
let CALM = 0;
VIEWS.mysched = (el) => {
    const d = doc(ME.doc), T = T0();
    const base = new Date(T + 'T00:00:00');
    base.setDate(1);
    base.setMonth(base.getMonth() + CALM);
    const y = base.getFullYear(), mo = base.getMonth(), first = base.getDay(), dim = new Date(y, mo + 1, 0).getDate();
    let cells = DOW.map(x => '<div class="dh">' + x + '</div>').join('');
    for (let i = 0; i < first; i++)
        cells += '<div></div>';
    for (let k = 1; k <= dim; k++) {
        const iso = y + '-' + String(mo + 1).padStart(2, '0') + '-' + String(k).padStart(2, '0'), dw = dowOf(iso);
        const on = !!d.sched[dw], blk = d.blocked.includes(iso), n = DB.appts.filter(a => a.doc === d.id && a.date === iso && a.status === 'Booked').length;
        cells += '<div class="dc' + (on ? '' : ' off') + (blk ? ' blk' : '') + (iso === T ? ' today' : '') + '" data-act="blk" data-d="' + iso + '"' + (!on || iso < T ? ' style="pointer-events:none"' : '') + '><div class="n">' + k + '</div>' + (blk ? '<div class="xs" style="color:var(--red)">Out</div>' : on ? '<div class="xs muted">' + (n ? '<b style="color:var(--em)">' + n + ' booked</b>' : 'Clinic') + '</div>' : '') + '</div>';
    }
    const upcoming = DB.appts.filter(a => a.doc === d.id && a.date >= T && a.status === 'Booked').sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 10);
    el.innerHTML = pgHead('My Calendar', 'Tap a clinic day to mark yourself out. The website and online booking update right away.', '<a class="btn" href="#/" target="_blank">' + ic('arrow') + 'See it on the website</a>') +
        '<div class="ws ws-21"><div class="card"><div class="card-h"><button class="btn sm" data-act="calm" data-d="-1">' + ic('back') + '</button><h3>' + MON[mo] + ' ' + y + '</h3><button class="btn sm" data-act="calm" data-d="1">' + ic('arrow') + '</button></div><div class="cal">' + cells + '</div><div class="legend mt12"><span><i class="dot" style="background:var(--em)"></i>Clinic day</span><span><i class="dot" style="background:var(--red)"></i>Out</span><span><i class="dot" style="background:var(--line)"></i>No clinic</span></div></div>' +
        '<div class="vcol"><div class="card"><div class="card-h"><h3>Weekly clinic hours</h3></div>' + [1, 2, 3, 4, 5, 6].map(k => '<div class="li"><b style="width:44px">' + DOW[k] + '</b><span class="grow small">' + (d.sched[k] || '<span class="muted">No clinic</span>') + '</span></div>').join('') + '</div><div class="card"><div class="card-h"><h3>Upcoming bookings</h3></div><div class="agenda">' + (upcoming.length ? upcoming.map(a => '<div class="slot-row"><span class="tm">' + fdateS(a.date) + '<br>' + a.time + '</span><div class="small b">' + esc(a.name) + '</div><span class="bd">' + a.source + '</span></div>').join('') : '<div class="muted small">No bookings.</div>') + '</div></div></div></div>';
};
Object.assign(ACT, {
    calm: a => { CALM += +a.dataset.d; renderApp('mysched', []); },
    blk: a => {
        const d = doc(ME.doc), iso = a.dataset.d, i = d.blocked.indexOf(iso);
        if (i >= 0) {
            d.blocked.splice(i, 1);
            toast('Back in clinic on ' + fdate(iso));
            audit('Unblocked ' + iso);
        }
        else {
            d.blocked.push(iso);
            const n = DB.appts.filter(x => x.doc === d.id && x.date === iso && x.status === 'Booked').length;
            notify(d.name + ' is out on ' + fdate(iso) + (n ? '. ' + n + ' booked patients need to be moved.' : '.'), ['frontdesk', 'owner']);
            toast('Marked out on ' + fdate(iso) + '. Website and front desk updated.');
            audit('Blocked ' + iso);
        }
        saveDB();
        renderApp('mysched', []);
    }
});
/* ===== Doctor: earnings ===== */
VIEWS.earnings = (el) => {
    const d = doc(ME.doc), R = rngFactory(d.id.charCodeAt(1) * 77), T = T0();
    const days = [];
    for (let i = -364; i < 0; i++) {
        const iso = addDays(T, i);
        const on = d.dept === 'clinic' ? !!d.sched[dowOf(iso)] && !d.blocked.includes(iso) : dowOf(iso) !== 0;
        days.push({ iso, amt: on ? Math.round(d.dept === 'clinic' ? d.pf * (5 + Math.floor(R() * 9)) : 1500 + R() * 2500) : 0 });
    }
    const today = pfToday(d.id), d30 = sum(days.slice(-30), x => x.amt) + today, yr = sum(days.filter(x => x.iso.slice(0, 4) === T.slice(0, 4)), x => x.amt) + today;
    const last = days.slice(-29).filter(x => x.amt).concat([{ iso: T, amt: today }]);
    const months = [];
    for (let k = 5; k >= 0; k--) {
        const dt = new Date();
        dt.setDate(1);
        dt.setMonth(dt.getMonth() - k);
        const ym = isoDate(dt).slice(0, 7);
        months.push([MON[dt.getMonth()], sum(days.filter(x => x.iso.slice(0, 7) === ym), x => x.amt) + (k === 0 ? today : 0)]);
    }
    const cut = [];
    for (let k = 0; k < 6; k++) {
        const end = addDays(T, -15 * k);
        const amt = sum(days.slice(Math.max(0, 364 - 15 * (k + 1)), 364 - 15 * k), x => x.amt);
        cut.push({ p: fdateS(addDays(end, -14)) + ' - ' + fdateS(end), amt, st: k === 0 ? 'In progress' : k === 1 ? 'For release' : 'Released' });
    }
    el.innerHTML = pgHead('My Earnings', (d.dept === 'clinic' ? 'Professional fees (' + peso0(d.pf) + ' per consultation)' : 'Reader fees (' + Math.round(d.readerFee * 100) + '% of each signed result)') + '. Only you and the owner can see this.', '') +
        '<div class="grid3 mb12 kgrid">' + [['Today', today], ['Last 30 days', d30], ['This year', yr]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + k[1] + '" data-fmt="peso">0</div></div>').join('') + '</div>' +
        '<div class="grid2"><div class="card"><div class="card-h"><h3>Daily fees</h3><span class="sub">Last 30 days</span></div>' + ecArea(last.map(x => fdateS(x.iso)), last.map(x => x.amt), { money: 1, color: '#16A34A', name: 'Fee', h: 230, avg: 1 }) + '</div>' +
        '<div class="card"><div class="card-h"><h3>By month</h3></div>' + ecStackBar(months.map(m => m[0]), [{ name: 'Fees', c: PAL.em, data: months.map(m => m[1]) }], { money: 1, h: 230, stack: false }) + '</div></div>' +
        '<div class="card mt12"><div class="card-h"><h3>Payouts</h3><span class="sub">Every 15 days</span></div>' + table([['Period'], ['Amount', 'num'], ['Status']], cut.map(c => '<tr><td>' + c.p + '</td><td class="num b">' + peso(c.amt) + '</td><td><span class="bd ' + (c.st === 'Released' ? 'g' : c.st === 'For release' ? 'bl' : 'a') + '">' + c.st + '</span></td></tr>')) + '</div>';
};
/* ===== Doctors' schedule (front desk / owner) — synced with website ===== */
let SCHW = 0;
VIEWS.schedule = (el) => {
    const T = T0(), dw = dowOf(T);
    const mon = addDays(T, (dw === 0 ? -6 : 1 - dw) + SCHW * 7);
    const days = [0, 1, 2, 3, 4, 5].map(i => addDays(mon, i));
    const ds = DB.doctors.filter(d => d.dept === 'clinic');
    let g = '<div class="h" style="text-align:left">Doctor</div>' + days.map(d => '<div class="h' + (d === T ? ' today' : '') + '">' + DOW[dowOf(d)] + ' ' + fdateS(d).split(' ')[1] + '</div>').join('');
    ds.forEach(d => { g += '<div class="dname"><div class="av" style="width:30px;height:30px;font-size:11px;background:' + d.color + '">' + initials(d.name) + '</div><div><div class="b small">' + d.name + '</div><div class="xs muted">' + d.short + '</div></div></div>' + days.map(day => { const st = docStatusOn(d, day); const n = DB.appts.filter(a => a.doc === d.id && a.date === day && a.status === 'Booked').length; return '<div class="cell ' + st + '" data-act="schcell" data-d="' + d.id + '" data-day="' + day + '">' + (st === 'on' ? '<span>' + d.sched[dowOf(day)].replace(/:00/g, '').replace(' - ', '-') + '</span>' + (n ? '<span class="xs">' + n + ' booked</span>' : '') : st === 'out' ? 'Out' : '-') + '</div>'; }).join(''); });
    const todayIn = ds.filter(d => docStatusOn(d, T) === 'on');
    el.innerHTML = pgHead('Doctors\' Schedule', 'One calendar for every doctor. Changes show on the website and in online booking right away.', '<button class="btn" data-act="schw" data-d="-1">' + ic('back') + 'Prev week</button><button class="btn" data-act="schw" data-d="0">This week</button><button class="btn" data-act="schw" data-d="1">Next week' + ic('arrow') + '</button><a class="btn pri" href="#/" target="_blank">' + ic('arrow') + 'View website</a>') +
        '<div class="grid4 mb12 kgrid">' + ds.slice(0, 4).map(d => '<div class="card kpi"><div class="lbl">' + d.short + '</div><div class="b">' + d.name + '</div><div class="sub">' + (docStatusOn(d, T) === 'on' ? '<span class="bd g">In today</span> ' + d.sched[dw] : docStatusOn(d, T) === 'out' ? '<span class="bd r">Out today</span>' : '<span class="bd">No clinic today</span>') + '</div></div>').join('') + '</div>' +
        '<div class="card"><div class="card-h"><h3>Week of ' + fdate(mon) + '</h3><div class="legend"><span><i class="dot" style="background:#86efac"></i>Clinic</span><span><i class="dot" style="background:#fca5a5"></i>Out</span><span><i class="dot" style="background:var(--line)"></i>No clinic</span></div></div><div class="wk-wrap"><div class="wk">' + g + '</div></div><p class="xs muted mt12">Tap a cell to mark a doctor out for that day or to change their regular hours. ' + todayIn.length + ' doctors in clinic today.</p></div>';
};
Object.assign(ACT, {
    schw: a => { SCHW = +a.dataset.d === 0 ? 0 : SCHW + +a.dataset.d; renderApp('schedule', []); },
    schcell: a => {
        const d = doc(a.dataset.d), day = a.dataset.day, dw = dowOf(day), st = docStatusOn(d, day);
        const m = modal(d.name + ', ' + DOW[dw] + ' ' + fdate(day), '<div class="vcol"><label class="chk"><input type="radio" name="sc" value="on" ' + (st === 'on' ? 'checked' : '') + '> In clinic this day</label><label class="chk"><input type="radio" name="sc" value="out" ' + (st === 'out' ? 'checked' : '') + '> Out this day (partner hospital, leave)</label><div class="fld mt8"><label>Regular hours every ' + DOW[dw] + '</label><input class="inp" id="schh" value="' + esc(d.sched[dw] || '') + '" placeholder="e.g. 9:00 AM - 12:00 PM (blank = no clinic)"></div></div>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="schok">Save and update website</button>' });
        $('#schok', m).onclick = () => { const v = $('input[name=sc]:checked', m); const hrs = $('#schh', m).value.trim(); if (hrs && !parseRange(hrs)) {
            toast('Use the format 9:00 AM - 12:00 PM');
            return;
        } if (hrs)
            d.sched[dw] = hrs;
        else
            delete d.sched[dw]; const i = d.blocked.indexOf(day); if (v && v.value === 'out' && i < 0)
            d.blocked.push(day); if (v && v.value === 'on' && i >= 0)
            d.blocked.splice(i, 1); notify('Schedule updated: ' + d.name + ', ' + fdate(day), [d.id, 'frontdesk', 'owner']); audit('Updated schedule of ' + d.name); saveDB(); closeModal(); toast('Schedule saved. Website updated.'); renderApp('schedule', []); };
    }
});
/* ===== Owner: analytics ===== */
VIEWS.analytics = (el) => {
    const T = T0(), ds = DB.doctors.filter(d => d.dept === 'clinic');
    const R = rngFactory(42);
    const perf = ds.map(d => { const days = Object.keys(d.sched).length; const pts = Math.round(days * 4.3 * (6 + R() * 6)); return { d, pts, rev: pts * (svc(DB.services.find(s => s.doc === d.id).id).price), ns: Math.round(3 + R() * 9) }; });
    const heat = DB.history.slice(-90).map(x => [x.date, x.patients]);
    const top = {};
    DB.visits.forEach(v => v.items.forEach(it => top[it.svc] = (top[it.svc] || 0) + 1));
    const topL = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const payers = { Cash: 0, HMO: 0, PhilHealth: 0, Company: 0 };
    DB.bills.forEach(b => b.payers.forEach(p => payers[p.type] += p.amount));
    payers.HMO += sum(DB.claims, c => c.kind === 'HMO' ? c.amount : 0);
    payers.PhilHealth += sum(DB.claims, c => c.kind === 'PhilHealth' ? c.amount : 0);
    payers.Cash += 180000;
    payers.Company += 42000;
    const month = DB.history.filter(x => x.date.slice(0, 7) === T.slice(0, 7));
    const rev = revenueToday();
    const mtd = sum(month, x => x.clinic + x.lab + x.imaging + x.pharmacy) + sum(Object.values(rev));
    const target = 1600000;
    const tats = labItems().filter(x => x.it.result && x.it.result.at).length;
    el.innerHTML = pgHead('Analytics', 'How each doctor, service and payer is performing.', '<button class="btn" data-act="csv">' + ic('dl') + 'Export to Excel</button>') +
        '<div class="grid3 mb12"><div class="card"><div class="card-h"><h3>Monthly revenue target</h3><span class="sub">' + peso0(mtd) + ' of ' + peso0(target) + '</span></div>' + ecGauge(mtd, target, 'of target', { h: 190 }) + '</div><div class="card"><div class="card-h"><h3>Payer mix</h3></div>' + ecDonut(Object.entries(payers).map(([k, v], i) => ({ label: k, value: v, c: [[PAL.em, PAL.teal, PAL.lime, PAL.deep][i][0], [PAL.em, PAL.teal, PAL.lime, PAL.deep][i][1]] })), ['All payers', ''], { money: 1, legend: 1, h: 190 }) + '</div><div class="card"><div class="card-h"><h3>Lab results within 2 hours</h3></div>' + ecGauge(88, 100, 'turnaround target', { h: 190, c: PAL.teal }) + '</div></div>' +
        '<div class="grid2 mb12"><div class="card"><div class="card-h"><h3>Patients by doctor</h3><span class="sub">This month (estimate)</span></div>' + ecHBar(perf.map(p => p.d.name), perf.map(p => p.pts), { c: PAL.em, lw: 150, h: 230 }) + '</div><div class="card"><div class="card-h"><h3>Top services</h3></div>' + ecHBar(topL.map(t => svc(t[0]).name), topL.map(t => t[1]), { c: PAL.teal, lw: 170, h: 230 }) + '</div></div>' +
        '<div class="card mb12"><div class="card-h"><h3>Patient volume</h3><span class="sub">Last 90 days, darker means busier</span></div>' + ecHeatCal(heat, { h: 170 }) + '</div>' +
        '<div class="card"><div class="card-h"><h3>Doctor performance</h3></div>' + table([['Doctor'], ['Clinic days'], ['Patients (month)', 'num'], ['Consult revenue', 'num'], ['No-show rate', 'num'], ['Avg. consult', 'num']], perf.map(p => '<tr><td><div class="flex"><div class="av" style="width:28px;height:28px;font-size:10px;background:' + p.d.color + '">' + initials(p.d.name) + '</div><b>' + p.d.name + '</b></div></td><td class="small">' + Object.keys(p.d.sched).map(k => DOW[k]).join(', ') + '</td><td class="num">' + p.pts + '</td><td class="num b">' + peso0(p.rev) + '</td><td class="num">' + p.ns + '%</td><td class="num">' + (12 + p.ns) + ' min</td></tr>')) + '</div>';
};
/* ===== Owner: approvals ===== */
VIEWS.approvals = (el) => {
    const L = DB.leaves.filter(l => l.status === 'Pending'), O = DB.dtr.filter(d => d.ot > 0 && !d.otApproved && !d.otRejected && d.date >= addDays(T0(), -15)), A = DB.approvals.filter(a => a.status === 'Pending');
    const row = (kind, text, by, amt, acts) => '<tr><td><span class="bd ' + ({ Leave: 'bl', Overtime: 'v', Discount: 'a', 'Price change': 'a', 'Purchase order': 'g' }[kind] || '') + '">' + kind + '</span></td><td>' + text + '</td><td class="small">' + esc(by) + '</td><td class="num">' + (amt ? peso(amt) : '-') + '</td><td class="right nowrap">' + acts + '</td></tr>';
    el.innerHTML = pgHead('Approvals', 'Everything waiting for your decision in one place. Staff are notified right away.', '') +
        '<div class="grid4 mb12 kgrid">' + [['Total pending', L.length + O.length + A.length], ['Leave', L.length], ['Overtime', O.length], ['Discounts, prices, POs', A.length]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + k[1] + '">0</div></div>').join('') + '</div>' +
        '<div class="card">' + table([['Type'], ['Request'], ['From'], ['Amount', 'num'], ['', 'right']], A.map(a => row(a.kind, esc(a.text), a.by, a.amount, '<button class="btn sm pri" data-act="apv" data-id="' + a.id + '" data-s="Approved">Approve</button> <button class="btn sm danger" data-act="apv" data-id="' + a.id + '" data-s="Rejected">Reject</button>'))
        .concat(L.map(l => row('Leave', emp(l.emp).name + ': ' + leaveName(l.type) + ', ' + fdateS(l.from) + (l.to !== l.from ? ' to ' + fdateS(l.to) : '') + ' (' + l.days + ' day/s)', emp(l.emp).name, 0, '<button class="btn sm pri" data-act="lv" data-id="' + l.id + '" data-s="Approved">Approve</button> <button class="btn sm danger" data-act="lv" data-id="' + l.id + '" data-s="Rejected">Reject</button>')))
        .concat(O.map(d => row('Overtime', emp(d.emp).name + ': ' + d.ot + ' hr on ' + fdate(d.date), emp(d.emp).name, d.ot * emp(d.emp).rate * 12 / 313 / 8 * 1.25, '<button class="btn sm pri" data-act="otok" data-e="' + d.emp + '" data-d="' + d.date + '">Approve</button> <button class="btn sm danger" data-act="otno" data-e="' + d.emp + '" data-d="' + d.date + '">Reject</button>'))), { cards: 1, empty: 'All caught up. Nothing to approve.' }) + '</div>';
};
ACT.apv = a => { const x = DB.approvals.find(y => y.id === a.dataset.id); x.status = a.dataset.s; if (x.kind === 'Price change' && x.status === 'Approved')
    svc('L-LIP').price = 700; audit(x.kind + ' ' + x.status.toLowerCase() + ': ' + x.text); notify('Your request was ' + x.status.toLowerCase() + ': ' + x.text, ['frontdesk', 'medtech', 'radtech']); saveDB(); toast(x.kind + ' ' + x.status.toLowerCase()); renderApp(CUR.mod, CUR.args); };
/* ===== Queue TV (inside system) ===== */
VIEWS.tv = (el) => {
    el.innerHTML = pgHead('Queue TV Display', 'Connect a TV to the front desk computer and open the display in full screen.', '<a class="btn pri" href="#/tvdisplay" target="_blank">' + ic('tv') + 'Open TV display</a>') +
        '<div class="grid2"><div class="card"><div class="card-h"><h3>Layout</h3></div><div style="display:grid;grid-template-columns:70% 30%;height:180px;border-radius:12px;overflow:hidden;border:1px solid var(--line)"><div style="background:#0f172a;color:#fff;display:grid;place-items:center">' + ic('tv') + '&nbsp;YouTube video (70%)</div><div style="background:var(--deep);color:#fff;padding:10px;font-size:12px"><div style="background:var(--lime);color:var(--deep);border-radius:8px;padding:6px;text-align:center;font-weight:800">NOW SERVING</div><div class="mt8">Clinic, Lab, Diagnostics, Cashier, Pharmacy</div></div></div><p class="small muted mt12">Video: youtube.com/watch?v=' + CLINIC.youtube + '</p></div>' +
        '<div class="card"><div class="card-h"><h3>How to set up</h3></div><ol class="small" style="padding-left:18px;line-height:1.8"><li>Open the TV display and drag the window to the TV screen.</li><li>Press F11 (Windows) or Control + Command + F (Mac) for full screen.</li><li>Click "Turn on sound and announcements" once.</li><li>Each time a number is called anywhere in the clinic, the TV chimes and a voice announces the number and the room, while the video volume lowers.</li></ol></div></div>';
};

"use strict";
/* ===== Laboratory & Diagnostics ===== */
let LABTAB = 'work', IMGTAB = 'work';
function refreshVisit(v) {
    const clinicDone = v.items.filter(i => i.dept === 'clinic').every(i => i.status === 'Done') || !v.doc;
    const testsDone = v.items.filter(i => i.dept !== 'clinic').every(i => i.status === 'Released');
    if (v.status === 'For tests' && testsDone && clinicDone)
        v.status = 'For billing';
    if (v.status === 'For tests' && !v.doc && !v.bill)
        v.status = 'For tests';
}
function tat(v, it) { if (!it.result || !it.result.at)
    return '-'; const st = parseRange(v.time + ' - ' + v.time); const at = it.result.at.split(' ')[1]; if (!st || !at)
    return '-'; const [h, m] = at.split(':').map(Number); const mins = h * 60 + m - st[0]; return mins > 0 ? (mins >= 60 ? Math.floor(mins / 60) + 'h ' : '') + (mins % 60) + 'm' : '-'; }
function workView(el, dept) {
    const isLab = dept === 'lab', tab = isLab ? LABTAB : IMGTAB, T = T0();
    const all = (isLab ? labItems() : imgItems()).filter(x => x.v.date === T || x.it.status !== 'Released');
    const sets = { work: all.filter(x => ['Ordered', 'In progress'].includes(x.it.status)), sign: all.filter(x => x.it.status === 'For sign-off'), done: all.filter(x => x.it.status === 'Released' && x.v.date === T) };
    const rows = sets[tab].map(x => {
        const p = pat(x.v.patient), s = svc(x.it.svc);
        let act = '';
        if (x.it.status === 'Ordered')
            act = '<button class="btn sm" data-act="wcall" data-v="' + x.v.id + '" data-d="' + dept + '">' + ic('bell') + 'Call</button> <button class="btn sm pri" data-act="wstart" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + (isLab ? 'Collect specimen' : 'Start exam') + '</button>';
        if (x.it.status === 'In progress')
            act = '<button class="btn sm pri" data-act="wenc" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + (isLab ? 'Encode result' : 'Write report') + '</button>';
        if (x.it.status === 'For sign-off')
            act = '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">Preview</button>';
        if (x.it.status === 'Released')
            act = '<button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + ic('print') + 'Print</button>';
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
    wtab: a => { if (a.dataset.d === 'lab')
        LABTAB = a.dataset.t;
    else
        IMGTAB = a.dataset.t; renderApp(CUR.mod, CUR.args); },
    wcall: a => { const v = DB.visits.find(x => x.id === a.dataset.v); v.called = { k: a.dataset.d, t: Date.now() }; DB.lastCall = { q: v.queue, room: a.dataset.d === 'lab' ? 'Laboratory Window' : 'Diagnostics Room', t: Date.now() }; saveDB(); toast(v.queue + ' called on the TV display'); },
    wstart: a => {
        const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc);
        it.status = 'In progress';
        it.started = nowTime();
        const used = (s.cons || []).map(c => { consumeLog(c[0], c[1], 'Used: ' + s.code + ' ' + v.vno); return c[1] + ' ' + item(c[0]).unit + ' ' + item(c[0]).name; });
        audit((s.dept === 'lab' ? 'Collected specimen' : 'Started exam') + ' ' + s.code + ' for ' + v.vno);
        saveDB();
        toast('Started. Used: ' + used.join(', '));
        renderApp(CUR.mod, CUR.args);
    },
    wenc: a => {
        const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc), p = pat(v.patient);
        const body = s.fields ? '<div class="grid2">' + s.fields.map((f, i) => '<div class="fld"><label>' + f.n + (f.unit ? ' (' + f.unit + ')' : '') + (f.lo != null ? ' <span class="muted">ref ' + f.lo + ' - ' + f.hi + '</span>' : '') + '</label><input class="inp" name="f' + i + '" data-lo="' + (f.lo ?? '') + '" data-hi="' + (f.hi ?? '') + '"></div>').join('') + '</div><button type="button" class="btn sm mt12" id="fillnorm">Fill sample normal values</button>' :
            '<div class="fld"><label>Findings and impression</label><textarea class="inp" name="text" rows="9">' + esc(s.tpl) + '</textarea></div><div class="fld mt12"><label>Attach images (X-ray, ultrasound stills, ECG strip)</label><input class="inp" type="file" accept="image/*,.pdf,.dcm" multiple></div>';
        const m = modal((s.fields ? 'Encode result: ' : 'Write report: ') + s.name, '<div class="mb12">' + patientCell(p) + '</div><form id="encf">' + body + '</form>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="encok">Submit for sign-off</button>' });
        const fn = $('#fillnorm', m);
        if (fn)
            fn.onclick = () => { s.fields.forEach((f, i) => { const inp = $('[name=f' + i + ']', m); inp.value = f.lo != null ? (+(f.lo + (f.hi - f.lo) * 0.45).toFixed(f.hi < 2 ? 3 : 1)) : ({ Color: 'Yellow', Transparency: 'Clear', Protein: 'Negative', Glucose: 'Negative', Consistency: 'Formed', 'Ova/Parasites': 'None seen', Result: 'Negative' }[f.n] || 'Normal'); inp.dispatchEvent(new Event('input')); }); };
        m.addEventListener('input', e => { const t = e.target; if (t.dataset.lo === '' || t.dataset.lo == null)
            return; const n = parseFloat(t.value); t.style.color = !isNaN(n) && (n < +t.dataset.lo || n > +t.dataset.hi) ? 'var(--red)' : ''; t.style.fontWeight = t.style.color ? 700 : ''; });
        $('#encok', m).onclick = () => {
            const f = $('#encf', m);
            it.result = s.fields ? { values: s.fields.map((_, i) => f['f' + i].value), by: ME.name, at: T0() + ' ' + new Date().toTimeString().slice(0, 5) } : { text: f.text.value, by: ME.name, at: T0() + ' ' + new Date().toTimeString().slice(0, 5) };
            it.status = 'For sign-off';
            notify(s.name + ' for ' + pname(p) + ' is ready for sign-off', ['owner', s.dept === 'lab' ? 'D6' : 'D5']);
            audit('Encoded ' + s.code + ' for ' + v.vno);
            saveDB();
            closeModal();
            toast('Sent to ' + (s.dept === 'lab' ? 'pathologist' : 'radiologist') + ' for sign-off');
            renderApp(CUR.mod, CUR.args);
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
    if (ME.role === 'doctor' && !['D5', 'D6'].includes(ME.doc))
        rel = labItems().concat(imgItems()).filter(x => x.v.doc === ME.doc && x.it.status === 'Released');
    if (ME.role === 'medtech')
        rel = rel.filter(x => x.it.dept === 'lab');
    if (ME.role === 'radtech')
        rel = rel.filter(x => x.it.dept === 'imaging');
    el.innerHTML = pgHead('Results & Sign-off', 'Results are released to patients online only after sign-off. Every result carries a verification code.', '') +
        (ME.role !== 'doctor' || ['D5', 'D6'].includes(ME.doc) ? '<div class="card mb12"><div class="card-h"><h3>Waiting for sign-off</h3><span class="bd a">' + so.length + '</span></div>' + signoffCards(so) + '</div>' : '') +
        '<div class="card"><div class="card-h"><h3>' + (ME.role === 'doctor' && !['D5', 'D6'].includes(ME.doc) ? 'Results of my patients' : 'Released in the last 7 days') + '</h3></div>' + table([['Date'], ['Patient'], ['Exam'], ['Ref.'], ['Signed by'], ['', 'right']], rel.sort((a, b) => b.v.date.localeCompare(a.v.date)).map(x => '<tr><td class="nowrap">' + fdateS(x.v.date) + '</td><td>' + esc(pname(pat(x.v.patient))) + '</td><td>' + svc(x.it.svc).name + '</td><td class="b">' + x.it.ref + '</td><td class="small">' + esc(x.it.signed || '') + '</td><td class="right nowrap"><button class="btn sm" data-act="viewres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">View</button> <button class="btn sm" data-act="sendres" data-v="' + x.v.id + '" data-i="' + x.it.id + '">' + ic('send') + '</button></td></tr>'), { cards: 1 }) + '</div>';
};
Object.assign(ACT, {
    sign: a => {
        const v = DB.visits.find(x => x.id === a.dataset.v), it = v.items.find(x => x.id === a.dataset.i), s = svc(it.svc);
        const signer = s.dept === 'lab' ? doc('D6').name : doc('D5').name;
        modal('Review and sign', '<div id="sdoc" class="paper-wrap">' + resultDoc(v, it) + '</div><div class="fld mt12"><label>Remarks (optional)</label><input class="inp" id="srem"></div>', { size: 'xl', foot: '<button class="btn" data-close>Cancel</button><button class="btn danger" id="sret">Return for correction</button><button class="btn pri" id="sok">' + ic('check') + 'Sign and release as ' + signer + '</button>', onOpen: m => {
                $('#sret', m).onclick = () => { it.status = 'In progress'; audit('Returned ' + s.code + ' for correction'); saveDB(); closeModal(); toast('Returned to ' + (s.dept === 'lab' ? 'laboratory' : 'diagnostics')); renderApp(CUR.mod, CUR.args); };
                $('#sok', m).onclick = () => {
                    it.status = 'Released';
                    it.signed = signer;
                    it.ref = 'R-' + (DB.seq.ref++);
                    it.releasedAt = Date.now();
                    refreshVisit(v);
                    if (v.doc)
                        notify('New result: ' + s.name + ' for ' + pname(pat(v.patient)), [v.doc]);
                    audit('Signed and released ' + s.code + ' ' + it.ref);
                    saveDB();
                    closeModal();
                    toast('Released. Patient can view it online with ' + it.ref);
                    renderApp(CUR.mod, CUR.args);
                };
            } });
    },
    sendres: a => { const v = DB.visits.find(x => x.id === a.dataset.v), p = pat(v.patient); toast('Result link sent to ' + p.mobile); audit('Sent result to patient ' + pname(p)); }
});
/* ===== Billing & cashier ===== */
function billLines(v) {
    const p = pat(v.patient);
    const lines = [];
    if (v.pkg) {
        const pk = DB.packages.find(x => x.id === v.pkg), comp = pk.items.filter(i => v.items.some(x => x.svc === i)), full = sum(comp, i => svc(i).price);
        comp.forEach(i => lines.push({ desc: svc(i).name + ' (package)', dept: svc(i).dept, amt: Math.round(svc(i).price / full * pk.price), disc: true }));
        v.items.filter(i => !pk.items.includes(i.svc)).forEach(i => lines.push({ desc: svc(i.svc).name, dept: i.dept, amt: svc(i.svc).price, disc: true }));
    }
    else
        v.items.forEach(i => lines.push({ desc: svc(i.svc).name, dept: i.dept, amt: svc(i.svc).price, disc: true }));
    v.rx.forEach(r => { const it = item(r.item); lines.push({ desc: r.name + ' x ' + r.qty, dept: 'pharmacy', amt: it.price * r.qty, disc: !!it.disc, rx: true }); });
    return lines;
}
VIEWS.billing = (el, args) => {
    const T = T0();
    if (args[0])
        return billBuilder(el, DB.visits.find(v => v.id === args[0]));
    const due = DB.visits.filter(v => !v.bill && (v.status === 'For billing' || (v.date === T && v.status === 'For tests' && !v.doc)));
    const paid = DB.bills.filter(b => b.date === T);
    const byPayer = {};
    paid.forEach(b => b.payers.forEach(p => byPayer[p.type] = (byPayer[p.type] || 0) + p.amount));
    el.innerHTML = pgHead('Billing & Cashier', 'One bill per visit for all departments. Split between cash, HMO, PhilHealth and company.', '<button class="btn" data-act="cashcount">' + ic('cash') + 'End-of-day cash count</button>') +
        '<div class="grid4 mb12 kgrid">' + ['Cash', 'HMO', 'PhilHealth', 'Company'].map(k => '<div class="card kpi"><div class="lbl">' + k + ' today</div><div class="val" data-count="' + (byPayer[k] || 0) + '" data-fmt="peso">0</div></div>').join('') + '</div>' +
        '<div class="card mb12"><div class="card-h"><h3>Waiting for payment</h3><span class="bd a">' + due.length + '</span></div>' + table([['Queue'], ['Patient'], ['Services'], ['Payer'], ['Estimate', 'num'], ['', 'right']], due.map(v => '<tr><td class="qno">' + v.queue + '</td><td>' + patientCell(pat(v.patient)) + '</td><td>' + svcChips(v) + (v.rx.length ? ' <span class="bd v">Rx</span>' : '') + '</td><td>' + v.payer + '</td><td class="num b">' + peso(sum(billLines(v), l => l.amt)) + '</td><td class="right nowrap"><button class="btn sm" data-act="callcash" data-id="' + v.id + '">' + ic('bell') + 'Call</button> <a class="btn sm pri" href="#/app/billing/' + v.id + '">Open bill</a></td></tr>'), { cards: 1, empty: 'No patients waiting for payment.' }) + '</div>' +
        '<div class="card"><div class="card-h"><h3>Bills today</h3></div>' + table([['Bill no.'], ['Patient'], ['Time'], ['Paid by'], ['Total', 'num'], ['']], paid.map(b => '<tr class="click" data-act="rcpt" data-id="' + b.id + '"><td class="b">' + b.no + '</td><td>' + esc(pname(pat(b.patient))) + '</td><td>' + (b.paidAt || '').split(' ')[1] + '</td><td>' + b.payers.map(p => '<span class="bd">' + p.type + '</span>').join(' ') + '</td><td class="num">' + peso(sum(b.lines, l => l[2]) - (b.disc || 0)) + '</td><td>' + statusBadge(b.status) + '</td></tr>')) + '</div>';
};
function billBuilder(el, v) {
    const p = pat(v.patient), lines = billLines(v);
    const gross = sum(lines, l => l.amt);
    const eligible = p.senior || p.pwd;
    el.innerHTML = '<a class="small flex mb12" href="#/app/billing">' + ic('back') + 'Billing</a>' + pgHead('Bill for ' + esc(pname(p)), v.vno + ' &middot; Queue ' + v.queue + ' &middot; ' + (v.doc ? doc(v.doc).name : 'Walk-in'), '') +
        '<div class="ws ws-bill"><div class="card">' + table([['Item'], ['Department'], ['Amount', 'num']], lines.map(l => '<tr><td>' + esc(l.desc) + (l.rx && !l.disc ? ' <span class="xs muted">(not discountable)</span>' : '') + '</td><td><span class="dot" style="background:' + deptColor(l.dept) + '"></span> ' + deptName(l.dept) + '</td><td class="num">' + peso(l.amt) + '</td></tr>')) +
        '<div class="flex between mt12"><label class="chk"><input type="checkbox" id="scd" ' + (eligible ? 'checked' : '') + '> Senior citizen / PWD discount 20% ' + (eligible ? '<span class="bd a">' + (p.senior ? 'Senior' : 'PWD') + ' ID on file</span>' : '') + '</label></div>' +
        ((v.payer === 'HMO' || p.hmo) ? '<div class="card mt12" style="background:var(--soft)"><div class="b small mb8">HMO checklist</div><div class="check-grid">' + ['LOA approved by HMO', 'HMO card verified (active)', 'Valid government ID', 'Claim form signed by patient', 'Doctor\'s diagnosis on claim form', 'Results attached for diagnostics'].map((t, i) => '<label class="chk small"><input type="checkbox" ' + (i < 3 ? 'checked' : '') + '> ' + t + '</label>').join('') + '</div></div>' : '') +
        (v.payer === 'Company' ? '<div class="mt12 bd bl" style="padding:8px 12px">Corporate APE: ' + DB.companies.find(c => c.id === v.company).name + '. Charged to the company billing statement.</div>' : '') + '</div>' +
        '<div class="card"><div class="vcol" id="bsum"></div></div></div>';
    const draw = () => {
        const sc = $('#scd').checked;
        const disc = sc ? Math.round(sum(lines.filter(l => l.disc), l => l.amt) * 0.2 * 100) / 100 : 0;
        const net = gross - disc;
        const nonMed = sum(lines.filter(l => !l.rx), l => l.amt) * (sc ? 0.8 : 1);
        let def = { Cash: net, HMO: 0, PhilHealth: 0, Company: 0 };
        if (v.payer === 'HMO')
            def = { Cash: net - nonMed, HMO: nonMed, PhilHealth: 0, Company: 0 };
        if (v.payer === 'Company')
            def = { Cash: net - nonMed, HMO: 0, PhilHealth: 0, Company: nonMed };
        if (v.payer === 'PhilHealth')
            def = { Cash: Math.max(0, net - 500), HMO: 0, PhilHealth: Math.min(500, net), Company: 0 };
        $('#bsum').innerHTML = '<div class="flex between"><span class="muted">Subtotal</span><b>' + peso(gross) + '</b></div><div class="flex between"><span class="muted">Discount</span><b style="color:var(--red)">- ' + peso(disc) + '</b></div><div class="flex between" style="font-size:18px;border-top:1px solid var(--line);padding-top:10px"><b>Total</b><b>' + peso(net) + '</b></div>' +
            '<div class="b mt8">Who pays</div>' + ['Cash', 'HMO', 'PhilHealth', 'Company'].map(k => '<div class="flex"><span style="width:90px" class="small">' + k + '</span><input class="inp" type="number" step="0.01" data-pay="' + k + '" value="' + def[k].toFixed(2) + '"></div>').join('') +
            '<div class="grid2"><select class="inp" id="bhmo">' + DB.hmos.map(h => '<option value="' + h.id + '"' + (v.hmo === h.id || (p.hmo && p.hmo.id === h.id) ? ' selected' : '') + '>' + h.name + '</option>').join('') + '</select><input class="inp" id="bloa" placeholder="LOA no." value="' + esc(v.loa || '') + '"></div>' +
            '<div class="flex"><span style="width:90px" class="small">Cash received</span><input class="inp" type="number" id="btend" placeholder="0.00"></div><div class="flex between small"><span class="muted">Change</span><b id="bchg">' + peso(0) + '</b></div><div id="berr" class="small" style="color:var(--red)"></div><button class="btn pri lg" id="bpay">' + ic('check') + 'Receive payment</button>';
        const chk = () => { const tot = sum($$('[data-pay]'), i => +i.value || 0); const cash = +$('[data-pay=Cash]').value || 0, t = +$('#btend').value || 0; $('#bchg').textContent = peso(Math.max(0, t - cash)); $('#berr').textContent = Math.abs(tot - net) > 0.5 ? 'Payer split must add up to ' + peso(net) + ' (now ' + peso(tot) + ')' : ''; return Math.abs(tot - net) <= 0.5; };
        $('#bsum').oninput = chk;
        chk();
        $('#bpay').onclick = () => {
            if (!chk())
                return;
            const payers = $$('[data-pay]').map(i => ({ type: i.dataset.pay, amount: +i.value || 0 })).filter(x => x.amount > 0);
            const hm = $('#bhmo').value, loa = $('#bloa').value || 'LOA-' + Math.floor(100000 + Math.random() * 899999);
            payers.forEach(x => { if (x.type === 'HMO') {
                x.hmo = hm;
                x.loa = loa;
            } });
            const b = { id: uid('B'), no: 'BL-' + (DB.seq.bill++), visit: v.id, patient: p.id, date: T0(), lines: lines.map(l => [l.desc, l.dept, l.amt]), disc, payers, status: 'Paid', paidAt: T0() + ' ' + nowTime(), cashier: ME.name };
            DB.bills.push(b);
            v.bill = b.id;
            v.status = 'Completed';
            payers.forEach(x => { if (x.type === 'HMO')
                DB.claims.push({ id: uid('CL'), hmo: hm, patient: pname(p), amount: x.amount, loa, date: T0(), status: 'Pending', kind: 'HMO', bill: b.no }); if (x.type === 'PhilHealth')
                DB.claims.push({ id: uid('CL'), hmo: 'PHIC', patient: pname(p), amount: x.amount, loa: p.phic || 'PhilHealth', date: T0(), status: 'Pending', kind: 'PhilHealth', bill: b.no }); });
            if (v.rx.length)
                notify('Paid: release medicines for ' + pname(p) + ' (' + v.queue + ')', ['pharmacist']);
            if (v.company) {
                const c = DB.companies.find(x => x.id === v.company);
            }
            audit('Received payment ' + b.no + ' (' + payers.map(x => x.type).join(' + ') + ')');
            saveDB();
            receiptModal(b);
            toast('Payment received');
            setTimeout(() => { if (!$('#modal'))
                go('#/app/billing'); }, 100);
            $('#modal').addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target.id === 'modal')
                go('#/app/billing'); });
        };
    };
    $('#scd').onchange = draw;
    draw();
}
function receiptModal(b) {
    if (!b)
        return;
    const p = pat(b.patient), tot = sum(b.lines, l => l[2]);
    modal('Receipt ' + b.no, '<div id="rcp"><div class="doc" style="max-width:440px;margin:auto"><div class="doc-h">' + brandMark(38) + '<div><b>Vitalis Health Station</b><div style="font-size:11px;color:#555">' + CLINIC.address + '</div></div></div><div class="flex between" style="font-size:12px"><span>Bill no. <b>' + b.no + '</b></span><span>' + fdate(b.date) + ' ' + ((b.paidAt || '').split(' ')[1] || '') + '</span></div><div style="font-size:12px;margin:6px 0 10px">Patient: <b>' + esc(pname(p)) + '</b> (' + p.pid + ')</div><table>' + b.lines.map(l => '<tr><td>' + esc(l[0]) + '</td><td style="text-align:right">' + peso(l[2]) + '</td></tr>').join('') + (b.disc ? '<tr><td>Senior / PWD discount</td><td style="text-align:right">- ' + peso(b.disc) + '</td></tr>' : '') + '<tr><td><b>Total</b></td><td style="text-align:right"><b>' + peso(tot - (b.disc || 0)) + '</b></td></tr></table><div style="margin-top:10px;font-size:12px">' + b.payers.map(x => '<div class="flex between"><span>' + x.type + (x.hmo ? ' (' + hmo(x.hmo).name + ', ' + x.loa + ')' : '') + '</span><span>' + peso(x.amount) + '</span></div>').join('') + '</div><div style="font-size:11px;color:#777;margin-top:12px">Cashier: ' + esc(b.cashier) + '. View lab and imaging results online using the reference number printed on your result slip.</div></div></div>', { foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#rcp .doc\')">' + ic('print') + 'Print</button>' });
}
ACT.callcash = a => { const v = DB.visits.find(x => x.id === a.dataset.id); callQueue(v, 'cashier', 'Cashier Window'); };
ACT.cashcount = () => {
    const T = T0(), cash = sum(DB.bills.filter(b => b.date === T), b => sum(b.payers.filter(p => p.type === 'Cash'), p => p.amount)) + sum(DB.sales.filter(s => s.date === T), s => s.total) + 5000;
    const dens = [1000, 500, 200, 100, 50, 20, 10, 5, 1];
    const m = modal('End-of-day cash count', '<p class="small muted">Count the cash drawer. Opening fund: ' + peso(5000) + '. Expected cash: <b>' + peso(cash) + '</b></p><div class="grid3">' + dens.map(d => '<div class="fld"><label>' + peso0(d) + '</label><input class="inp" type="number" min="0" data-den="' + d + '" placeholder="0"></div>').join('') + '</div><div class="flex between mt12"><span>Counted</span><b id="ccnt">' + peso(0) + '</b></div><div class="flex between"><span>Variance</span><b id="cvar"></b></div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="ccok">Close cashier</button>' });
    const calc = () => { const c = sum($$('[data-den]', m), i => (+i.value || 0) * +i.dataset.den); $('#ccnt', m).textContent = peso(c); const vr = c - cash; $('#cvar', m).innerHTML = '<span style="color:' + (Math.abs(vr) < 1 ? 'var(--em)' : 'var(--red)') + '">' + (vr >= 0 ? '+' : '') + peso(vr) + '</span>'; return c; };
    m.oninput = calc;
    calc();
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
    if (HMOTAB === 'claims')
        body = table([['Date'], ['Payer'], ['Patient'], ['LOA / ref.'], ['Amount', 'num'], ['Status'], ['', 'right']], DB.claims.slice().sort((a, b) => b.date.localeCompare(a.date)).map(c => '<tr><td class="nowrap">' + fdateS(c.date) + '</td><td class="b">' + hmo(c.hmo).name + '</td><td>' + esc(c.patient) + '</td><td class="small">' + esc(c.loa) + '</td><td class="num">' + peso(c.amount) + '</td><td>' + statusBadge(c.status) + '</td><td class="right nowrap">' + (c.status === 'Pending' ? '<button class="btn sm" data-act="clst" data-id="' + c.id + '" data-s="Billed">Mark billed</button>' : c.status === 'Billed' ? '<button class="btn sm pri" data-act="clst" data-id="' + c.id + '" data-s="Paid">Record payment</button>' : '') + '</td></tr>'), { cards: 1 });
    if (HMOTAB === 'aging')
        body = table([['Payer'], ['0-30 days', 'num'], ['31-60', 'num'], ['61-90', 'num'], ['Over 90', 'num'], ['Total', 'num']], aging.map(a => '<tr><td class="b">' + hmo(a.id).name + '</td>' + a.b.map((x, i) => '<td class="num" style="' + (i >= 2 && x ? 'color:var(--red);font-weight:700' : '') + '">' + (x ? peso0(x) : '-') + '</td>').join('') + '<td class="num b">' + peso0(sum(a.b)) + '</td></tr>')) + '<div class="mt16">' + ecStackBar(aging.map(a => hmo(a.id).name), [['0-30', PAL.em], ['31-60', PAL.lime], ['61-90', PAL.amber], ['90+', PAL.red]].map((s, i) => ({ name: s[0] + ' days', c: s[1], data: aging.map(a => a.b[i]) })), { money: 1, legend: 1, h: 260 }) + '</div>';
    if (HMOTAB === 'statements')
        body = '<p class="small muted">Generate a billing statement of all pending claims for one HMO, then send it with the LOAs.</p><div class="grid3">' + payers.map(id => { const pc = DB.claims.filter(c => c.hmo === id && c.status === 'Pending'); return '<div class="card"><div class="b">' + hmo(id).name + '</div><div class="small muted">' + pc.length + ' pending claims</div><div class="kpi"><div class="val" style="font-size:20px">' + peso0(sum(pc, c => c.amount)) + '</div></div><button class="btn sm mt8" data-act="hmostmt" data-id="' + id + '"' + (pc.length ? '' : ' disabled') + '>' + ic('doc') + 'Generate statement</button></div>'; }).join('') + '</div>';
    const byP = payers.map(id => ({ label: hmo(id).name, value: sum(open.filter(c => c.hmo === id), c => c.amount) })).filter(x => x.value);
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
    if (args[0])
        return apeCompany(el, DB.companies.find(c => c.id === args[0]));
    el.innerHTML = pgHead('Corporate APE', 'Annual physical exams and pre-employment for partner companies, tracked per employee.', '<button class="btn pri" data-act="newco">' + ic('plus') + 'New company</button>') +
        '<div class="grid3">' + DB.companies.map(c => { const pk = DB.packages.find(p => p.id === c.pkg), tot = c.employees.length, done = c.employees.filter(e => e.done.length === pk.items.length).length; return '<a class="card" href="#/app/ape/' + c.id + '" style="color:inherit"><div class="flex"><div class="av" style="background:var(--deep)">' + ic('building') + '</div><div><div class="b">' + esc(c.name) + '</div><div class="xs muted">' + esc(c.contact) + '</div></div></div><div class="small mt12">' + pk.name + ' &middot; ' + peso0(pk.price) + ' per head</div><div class="flex between small mt12"><span>' + done + ' of ' + tot + ' completed</span><b>' + (tot ? Math.round(done / tot * 100) : 0) + '%</b></div><div class="pbar mt8"><i style="width:' + (tot ? done / tot * 100 : 0) + '%"></i></div><div class="xs muted mt8">Start: ' + fdate(c.start) + '</div></a>'; }).join('') + '</div>';
};
function apeCompany(el, c) {
    const pk = DB.packages.find(p => p.id === c.pkg);
    el.innerHTML = '<a class="small flex mb12" href="#/app/ape">' + ic('back') + 'All companies</a>' + pgHead(esc(c.name), pk.name + ' &middot; ' + c.employees.length + ' employees', '<button class="btn" data-act="cobulk" data-id="' + c.id + '">' + ic('plus') + 'Add employees</button><button class="btn pri" data-act="cosoa" data-id="' + c.id + '">' + ic('doc') + 'Company billing</button>') +
        '<div class="card">' + table([['Employee'], ['Department']].concat(pk.items.map(i => [svc(i).code, 'center'])).concat([['Clearance']]), c.employees.map((e, ei) => '<tr><td class="b">' + esc(e.name) + '</td><td class="small">' + esc(e.dept) + '</td>' + pk.items.map(i => '<td class="center"><span data-act="apetog" data-c="' + c.id + '" data-e="' + ei + '" data-s="' + i + '" style="cursor:pointer;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:7px;' + (e.done.includes(i) ? 'background:var(--em);color:#fff' : 'border:1.5px dashed var(--line)') + '">' + (e.done.includes(i) ? ic('check') : '') + '</span></td>').join('') + '<td><select class="inp" style="padding:5px 8px" data-chg="apeclr" data-c="' + c.id + '" data-e="' + ei + '">' + ['', 'Fit to work', 'Fit with findings', 'Pending review', 'Unfit'].map(x => '<option' + (e.cleared === x ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></td></tr>')) + '<p class="xs muted mt8">Tap a box to mark a test as done. In the live system this updates automatically when the lab and diagnostics release results.</p></div>';
}
Object.assign(ACT, {
    apetog: a => { const c = DB.companies.find(x => x.id === a.dataset.c), e = c.employees[+a.dataset.e], s = a.dataset.s; const i = e.done.indexOf(s); if (i >= 0)
        e.done.splice(i, 1);
    else
        e.done.push(s); saveDB(); renderApp('ape', [c.id]); },
    apeclr: a => { const c = DB.companies.find(x => x.id === a.dataset.c); c.employees[+a.dataset.e].cleared = a.value; audit('APE clearance updated for ' + c.employees[+a.dataset.e].name); saveDB(); },
    cobulk: a => { const c = DB.companies.find(x => x.id === a.dataset.id); const m = modal('Add employees to ' + esc(c.name), '<p class="small muted">Paste one employee per line: Name, Department. Copy straight from the company\'s Excel list.</p><textarea class="inp" id="bulk" rows="8" placeholder="Juan Dela Cruz, Warehouse"></textarea>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="bok">Add</button>' }); $('#bok', m).onclick = () => { const ls = $('#bulk', m).value.split('\n').map(x => x.trim()).filter(Boolean); ls.forEach(l => { const [n, d] = l.split(','); c.employees.push({ name: n.trim(), dept: (d || '').trim() || '-', done: [], cleared: '' }); }); audit('Added ' + ls.length + ' employees to ' + c.name); saveDB(); closeModal(); toast(ls.length + ' employees pre-registered'); renderApp('ape', [c.id]); }; },
    newco: () => { const m = modal('New company', '<form id="cof" class="vcol"><div class="fld"><label>Company name</label><input class="inp" name="n" required></div><div class="fld"><label>Contact person</label><input class="inp" name="c"></div><div class="fld"><label>Package</label><select class="inp" name="p">' + DB.packages.map(p => '<option value="' + p.id + '">' + p.name + ' - ' + peso0(p.price) + '</option>').join('') + '</select></div><div class="fld"><label>Start date</label><input class="inp" type="date" name="d" value="' + T0() + '"></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="cook">Save</button>' }); $('#cook', m).onclick = () => { const f = $('#cof', m); if (!f.reportValidity())
        return; const c = { id: uid('CO'), name: f.n.value, contact: f.c.value, pkg: f.p.value, start: f.d.value, employees: [] }; DB.companies.push(c); audit('Added company ' + c.name); saveDB(); closeModal(); go('#/app/ape/' + c.id); }; },
    cosoa: a => { const c = DB.companies.find(x => x.id === a.dataset.id), pk = DB.packages.find(p => p.id === c.pkg), n = c.employees.filter(e => e.done.length).length; modal('Company billing statement', '<div id="cst"><div class="doc"><div class="doc-h">' + brandMark(40) + '<div class="grow"><b>Vitalis Health Station</b><div style="font-size:11.5px;color:#555">Corporate statement of account</div></div><div style="font-size:12px">' + fdate(T0()) + '</div></div><p>To: <b>' + esc(c.name) + '</b><br>Attention: ' + esc(c.contact) + '</p><table><tr><th>Employee</th><th>Tests done</th><th>Clearance</th><th style="text-align:right">Amount</th></tr>' + c.employees.filter(e => e.done.length).map(e => '<tr><td>' + esc(e.name) + '</td><td>' + e.done.length + ' / ' + pk.items.length + '</td><td>' + (e.cleared || '-') + '</td><td style="text-align:right">' + peso(pk.price) + '</td></tr>').join('') + '<tr><td colspan="3"><b>Total (' + n + ' employees x ' + peso0(pk.price) + ')</b></td><td style="text-align:right"><b>' + peso(n * pk.price) + '</b></td></tr></table><p style="font-size:12px;color:#666">Payment terms: 30 days from receipt of statement.</p></div></div>', { size: 'lg', foot: '<button class="btn" data-close>Close</button><button class="btn pri" onclick="printEl(\'#cst .doc\')">' + ic('print') + 'Print / PDF</button>' }); }
});
/* ===== Finance ===== */
let FINTAB = 'overview';
VIEWS.finance = (el) => {
    const T = T0(), ym = T.slice(0, 7), prevYm = addDays(ym + '-01', -1).slice(0, 7);
    const rev = revenueToday();
    const mt = k => sum(DB.history.filter(x => x.date.slice(0, 7) === ym), x => x[k]) + rev[k];
    const dayN = +T.slice(8, 10);
    const pm = k => sum(DB.history.filter(x => x.date.slice(0, 7) === prevYm && +x.date.slice(8, 10) <= dayN), x => x[k]);
    const depts = ['clinic', 'lab', 'imaging', 'pharmacy'];
    const inc = sum(depts, mt), exp = sum(DB.expenses.filter(x => x.date.slice(0, 7) === ym || true), x => x.amount);
    const payrollEst = sum(DB.employees, e => e.rate);
    const pfEst = sum(DB.doctors, d => d.dept === 'clinic' ? d.pf * 7 * 12 : 30000);
    const tabs = '<div class="tabs">' + [['overview', 'Income statement'], ['pf', 'Doctor fees'], ['exp', 'Expenses'], ['cash', 'Cash counts']].map(t => '<button class="tab' + (FINTAB === t[0] ? ' on' : '') + '" data-act="fintab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    let body = '';
    if (FINTAB === 'overview')
        body = table([['Department'], ['This month to date', 'num'], ['Same days last month', 'num'], ['Change', 'num']], depts.map(k => { const a = mt(k), b = pm(k), ch = b ? (a / b - 1) * 100 : 0; return '<tr><td><span class="dot" style="background:' + deptColor(k) + '"></span> ' + deptName(k) + '</td><td class="num b">' + peso0(a) + '</td><td class="num">' + peso0(b) + '</td><td class="num" style="color:' + (ch >= 0 ? 'var(--em)' : 'var(--red)') + '">' + (b ? (ch >= 0 ? '+' : '') + ch.toFixed(1) + '%' : '-') + '</td></tr>'; }).concat(['<tr><td class="b">Total income</td><td class="num bb">' + peso0(inc) + '</td><td class="num b">' + peso0(sum(depts, pm)) + '</td><td></td></tr>', '<tr><td>Less: operating expenses</td><td class="num">(' + peso0(exp) + ')</td><td></td><td></td></tr>', '<tr><td>Less: payroll (monthly)</td><td class="num">(' + peso0(payrollEst) + ')</td><td></td><td></td></tr>', '<tr><td>Less: doctor and reader fees</td><td class="num">(' + peso0(pfEst) + ')</td><td></td><td></td></tr>', '<tr><td class="bb">Estimated net income</td><td class="num bb" style="color:var(--em)">' + peso0(inc - exp - payrollEst - pfEst) + '</td><td></td><td></td></tr>'])) + '<p class="xs muted mt8">Month to date. Payroll and doctor fees are estimates until the cut-off is posted.</p>';
    if (FINTAB === 'pf')
        body = table([['Doctor'], ['Basis'], ['This cut-off', 'num'], ['Status'], ['', 'right']], DB.doctors.map((d, i) => { const amt = d.dept === 'clinic' ? d.pf * (40 + i * 9) + pfToday(d.id) : Math.round(18000 + i * 1300 + pfToday(d.id)); const st = (DB.pfPaid || []).includes(d.id) ? 'Paid' : 'Pending'; return '<tr><td>' + d.name + '<div class="xs muted">' + d.spec + '</div></td><td class="small">' + (d.dept === 'clinic' ? peso0(d.pf) + ' per consult' : Math.round(d.readerFee * 100) + '% reader fee') + '</td><td class="num b">' + peso(amt) + '</td><td>' + statusBadge(st).replace('Paid', 'Released') + '</td><td class="right">' + (st === 'Pending' ? '<button class="btn sm" data-act="pfpay" data-id="' + d.id + '">Release</button>' : '') + '</td></tr>'; }));
    if (FINTAB === 'exp')
        body = '<div class="flex mb12" id="exf"><select class="inp" name="cat" style="max-width:160px"><option>Utilities</option><option>Rent</option><option>Supplies</option><option>Maintenance</option><option>Internet</option><option>Others</option></select><input class="inp" name="desc" placeholder="Description"><input class="inp" name="amt" type="number" placeholder="Amount" style="max-width:140px"><button class="btn pri" data-act="expadd">Add</button></div>' + table([['Date'], ['Category'], ['Description'], ['Amount', 'num']], DB.expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).map(x => '<tr><td>' + fdate(x.date) + '</td><td><span class="bd">' + x.cat + '</span></td><td>' + esc(x.desc) + '</td><td class="num">' + peso(x.amount) + '</td></tr>'));
    if (FINTAB === 'cash')
        body = table([['Date'], ['Closed by'], ['Expected', 'num'], ['Counted', 'num'], ['Variance', 'num']], DB.cashcounts.map(c => '<tr><td>' + fdate(c.date) + ' ' + c.t + '</td><td>' + esc(c.by) + '</td><td class="num">' + peso(c.expected) + '</td><td class="num">' + peso(c.counted) + '</td><td class="num" style="color:' + (Math.abs(c.counted - c.expected) < 1 ? 'var(--em)' : 'var(--red)') + '">' + peso(c.counted - c.expected) + '</td></tr>'), { empty: 'No cash counts yet. Close the cashier from Billing at the end of the day.' });
    const H6 = [];
    for (let k = 5; k >= 0; k--) {
        const dt = new Date();
        dt.setDate(1);
        dt.setMonth(dt.getMonth() - k);
        const ymk = isoDate(dt).slice(0, 7);
        const inc6 = sum(DB.history.filter(x => x.date.slice(0, 7) === ymk), x => x.clinic + x.lab + x.imaging + x.pharmacy) + (k === 0 ? sum(Object.values(rev)) : 0);
        H6.push([MON[dt.getMonth()], Math.round(inc6), k === 0 ? Math.round(inc6 * 0.62) : Math.round(inc6 * 0.58 + 60000)]);
    }
    const charts = FINTAB === 'overview' ? '<div class="grid2 mb12"><div class="card"><div class="card-h"><h3>Income and net income</h3><span class="sub">Last 6 months</span></div>' + ecCombo(H6.map(x => x[0]), { name: 'Income', data: H6.map(x => x[1]), c: PAL.em }, { name: 'Net income', data: H6.map(x => Math.max(0, x[1] - x[2])), color: '#0B3D2E' }, { money: 1, h: 230 }) + '</div><div class="card"><div class="card-h"><h3>Where the money goes</h3><span class="sub">This month</span></div>' + ecDonut([{ label: 'Payroll', value: payrollEst, c: PAL.em }, { label: 'Doctor fees', value: pfEst, c: PAL.teal }, { label: 'Operating expenses', value: exp, c: PAL.lime }, { label: 'Net income', value: Math.max(0, inc - exp - payrollEst - pfEst), c: PAL.deep }], ['Income', '₱' + Math.round(inc / 1000) + 'k'], { money: 1, legend: 1, h: 230 }) + '</div></div>' : '';
    el.innerHTML = pgHead('Finance', 'Income per department, expenses, doctor fees and cash control.', '<button class="btn" data-act="csv">' + ic('dl') + 'Export to Excel</button>') +
        '<div class="grid4 mb12 kgrid">' + [['Income this month', inc], ['Expenses this month', exp], ['Payroll (monthly)', payrollEst], ['Estimated net', inc - exp - payrollEst - pfEst]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + Math.round(k[1]) + '" data-fmt="peso">0</div></div>').join('') + '</div>' + charts + '<div class="card">' + tabs + body + '</div>';
};
Object.assign(ACT, {
    fintab: a => { FINTAB = a.dataset.t; renderApp('finance', []); },
    pfpay: a => { DB.pfPaid = (DB.pfPaid || []).concat([a.dataset.id]); audit('Released doctor fee for ' + doc(a.dataset.id).name); saveDB(); toast('Doctor fee released'); renderApp('finance', []); },
    expadd: () => { const f = $('#exf'), g = n => $('[name=' + n + ']', f).value; if (!g('amt'))
        return; DB.expenses.push({ id: uid('X'), date: T0(), cat: g('cat'), desc: g('desc') || g('cat'), amount: +g('amt') }); audit('Added expense ' + g('desc')); saveDB(); toast('Expense added'); renderApp('finance', []); },
    csv: () => { const rows = [['Date', 'Clinic', 'Laboratory', 'Diagnostics', 'Pharmacy', 'Patients']].concat(DB.history.map(x => [x.date, x.clinic, x.lab, x.imaging, x.pharmacy, x.patients])); const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Vitalis-income-report.csv'; a.click(); toast('Report downloaded'); }
});

"use strict";
/* ===== Stock movement log ===== */
function logMove(itemId, qty, reason) { DB.moves = DB.moves || []; DB.moves.unshift({ t: Date.now(), date: T0(), item: itemId, qty, reason, by: ME ? ME.name : 'System' }); if (DB.moves.length > 400)
    DB.moves.length = 400; }
function seedMoves() {
    if (DB.moves && DB.moves.length)
        return;
    DB.moves = [];
    const R = rngFactory(7);
    for (let i = 30; i >= 1; i--) {
        const date = addDays(T0(), -i);
        if (dowOf(date) === 0)
            continue;
        [['M1', 'Sold'], ['M2', 'Dispensed'], ['K1', 'Used: CBC'], ['K3', 'Used: CBC'], ['K5', 'Used: UA'], ['K10', 'Used: Ultrasound'], ['M5', 'Dispensed']].forEach(([id, r]) => { if (R() < 0.55)
            DB.moves.push({ t: new Date(date + 'T10:00:00').getTime(), date, item: id, qty: -Math.ceil(R() * (id.startsWith('K') ? 6 : 30)), reason: r, by: 'Staff' }); });
    }
    DB.moves.push({ t: new Date(addDays(T0(), -10) + 'T09:00:00').getTime(), date: addDays(T0(), -10), item: 'K3', qty: 400, reason: 'Delivery PO-2026-0124', by: 'Joel Navarro' });
    DB.moves.sort((a, b) => b.t - a.t);
}
function consumeLog(id, qty, reason) { const n = consume(id, qty); logMove(id, -qty, reason || 'Used'); return n; }
/* ===== Pharmacy ===== */
let CART = [], CARTSC = false;
VIEWS.pharmacy = (el) => {
    const T = T0();
    const rxq = DB.visits.filter(v => v.rx.length && v.rx.some(r => !r.disp) && v.date >= addDays(T, -1));
    const meds = DB.items.filter(i => i.kind === 'med');
    const sales = DB.sales.filter(s => s.date === T);
    const hrs = {};
    sales.forEach(s => { const h = (s.t || '9:00 AM').replace(/:\d\d/, ''); hrs[h] = (hrs[h] || 0) + s.total; });
    el.innerHTML = pgHead('Pharmacy', 'Fill clinic prescriptions and serve walk-in customers. Stock is taken from the earliest-expiring batch first.', '<a class="btn" href="#/app/inventory">' + ic('box') + 'Inventory</a>') +
        '<div class="grid4 mb12 kgrid"><div class="card kpi"><div class="lbl">Prescriptions to fill</div><div class="val" data-count="' + rxq.length + '">0</div></div><div class="card kpi"><div class="lbl">Sales today</div><div class="val" data-count="' + sum(sales, s => s.total) + '" data-fmt="peso">0</div></div><div class="card kpi"><div class="lbl">Transactions</div><div class="val" data-count="' + sales.length + '">0</div></div><div class="card kpi"><div class="lbl">Low stock medicines</div><div class="val" style="color:var(--red)" data-count="' + lowStock().filter(i => i.kind === 'med').length + '">0</div></div></div>' +
        '<div class="ws ws-11"><div class="card"><div class="card-h"><h3>Prescriptions from the clinic</h3></div><div class="list">' + (rxq.length ? rxq.map(v => { const paid = !!v.bill, p = pat(v.patient); return '<div class="li" style="align-items:flex-start"><span class="qno" style="min-width:46px">' + v.queue + '</span><div class="grow"><div class="t">' + esc(pname(p)) + (p.allergies !== 'None known' ? ' <span class="bd r">Allergy: ' + esc(p.allergies) + '</span>' : '') + '</div><div class="xs muted">' + doc(v.doc).name + '</div>' + v.rx.map(r => '<div class="small mt8">' + esc(r.name) + ' <b>#' + r.qty + '</b> <span class="muted">' + esc(r.freq) + '</span></div>').join('') + '</div><div class="vcol" style="align-items:flex-end;gap:6px">' + (paid ? '<span class="bd g">Paid</span><div class="flex"><button class="btn sm" data-act="callph" data-id="' + v.id + '">' + ic('bell') + '</button><button class="btn sm pri" data-act="disp" data-id="' + v.id + '">Dispense</button></div>' : '<span class="bd a">Waiting for payment</span>') + '</div></div>'; }).join('') : '<div class="muted small">No prescriptions waiting.</div>') + '</div></div>' +
        '<div class="card"><div class="card-h"><h3>Walk-in sale</h3><label class="chk small"><input type="checkbox" data-chg="cartsc" ' + (CARTSC ? 'checked' : '') + '> Senior / PWD 20%</label></div><select class="inp" data-chg="cartadd"><option value="">+ Add medicine</option>' + meds.map(i => '<option value="' + i.id + '"' + (stockOf(i) ? '' : ' disabled') + '>' + i.name + ' - ' + peso(i.price) + ' (' + stockOf(i) + ' left)</option>').join('') + '</select><div id="cart" class="mt12"></div><div class="card-h mt16"><h3>Sales today</h3></div>' + table([['No.'], ['Time'], ['Items'], ['Total', 'num']], sales.slice().reverse().slice(0, 8).map(s => '<tr><td class="b">' + s.no + '</td><td>' + s.t + '</td><td class="small">' + s.lines.map(l => l[0] + ' x' + l[1]).join(', ') + '</td><td class="num">' + peso(s.total) + '</td></tr>')) + '</div></div>';
    drawCart();
};
function drawCart() {
    const c = $('#cart');
    if (!c)
        return;
    const gross = sum(CART, x => item(x.id).price * x.qty), disc = CARTSC ? sum(CART.filter(x => item(x.id).disc), x => item(x.id).price * x.qty) * 0.2 : 0;
    c.innerHTML = CART.length ? table([['Medicine'], ['Qty'], ['Amount', 'num'], ['']], CART.map((x, i) => '<tr><td>' + item(x.id).name + (CARTSC && !item(x.id).disc ? '<div class="xs muted">Not covered by discount</div>' : '') + '</td><td><input class="inp" type="number" min="1" value="' + x.qty + '" style="width:72px;padding:5px 8px" data-chg="cartqty" data-i="' + i + '"></td><td class="num">' + peso(item(x.id).price * x.qty) + '</td><td><button class="btn sm ghost danger" data-act="cartdel" data-i="' + i + '">' + ic('x') + '</button></td></tr>')) +
        '<div class="flex between mt12"><span class="muted">Discount</span><b>- ' + peso(disc) + '</b></div><div class="flex between" style="font-size:18px"><b>Total</b><b>' + peso(gross - disc) + '</b></div><button class="btn pri lg mt12" style="width:100%" data-act="cartpay">' + ic('check') + 'Complete sale</button>' : '<div class="muted small">Add medicines to start a sale.</div>';
}
Object.assign(ACT, {
    cartadd: a => { if (!a.value)
        return; const ex = CART.find(x => x.id === a.value); if (ex)
        ex.qty++;
    else
        CART.push({ id: a.value, qty: 1 }); a.value = ''; drawCart(); },
    cartqty: a => { CART[+a.dataset.i].qty = Math.max(1, +a.value || 1); drawCart(); },
    cartdel: a => { CART.splice(+a.dataset.i, 1); drawCart(); },
    cartsc: a => { CARTSC = a.checked; drawCart(); },
    cartpay: () => {
        const gross = sum(CART, x => item(x.id).price * x.qty), disc = CARTSC ? sum(CART.filter(x => item(x.id).disc), x => item(x.id).price * x.qty) * 0.2 : 0;
        CART.forEach(x => consumeLog(x.id, x.qty, 'Sold (walk-in)'));
        const s = { id: uid('S'), no: 'PH-' + (DB.seq.sale++), date: T0(), t: nowTime(), lines: CART.map(x => [item(x.id).name, x.qty, item(x.id).price * x.qty]), disc, total: gross - disc, by: ME.name };
        DB.sales.push(s);
        audit('Pharmacy sale ' + s.no + ' ' + peso(s.total));
        saveDB();
        CART = [];
        CARTSC = false;
        toast('Sale ' + s.no + ' completed, ' + peso(s.total));
        renderApp('pharmacy', []);
    },
    callph: a => { const v = DB.visits.find(x => x.id === a.dataset.id); callQueue(v, 'pharmacy', 'Pharmacy Window'); },
    disp: a => {
        const v = DB.visits.find(x => x.id === a.dataset.id), p = pat(v.patient);
        const go2 = () => { v.rx.forEach(r => { if (!r.disp) {
            consumeLog(r.item, r.qty, 'Dispensed ' + v.vno);
            r.disp = true;
        } }); audit('Dispensed prescription for ' + v.vno); saveDB(); closeModal(); toast('Medicines released to ' + pname(p)); renderApp('pharmacy', []); };
        const risky = /penicillin/i.test(p.allergies || '') && v.rx.some(r => /amox/i.test(r.name));
        if (risky)
            modal('Allergy check', '<div class="bd r" style="display:block;padding:10px 12px">' + esc(pname(p)) + ' is allergic to <b>' + esc(p.allergies) + '</b>, and this prescription has a penicillin-type medicine.</div><p class="small mt12">Call the prescribing doctor before releasing.</p>', { foot: '<button class="btn" data-close>Hold</button><button class="btn danger" id="dok">Doctor confirmed, release</button>', onOpen: m => $('#dok', m).onclick = go2 });
        else
            go2();
    }
});
/* ===== Inventory ===== */
let INVTAB = 'overview';
VIEWS.inventory = (el) => {
    seedMoves();
    if ((ME.role === 'medtech' || ME.role === 'radtech') && ['overview', 'med', 'reorder'].includes(INVTAB))
        INVTAB = 'cons';
    const canDisc = ['owner', 'pharmacist'].includes(ME.role);
    const scope = it => ME.role === 'medtech' ? it.dept === 'Laboratory' : ME.role === 'radtech' ? it.dept === 'Diagnostics' : true;
    const val = sum(DB.items, i => stockOf(i) * i.cost);
    const tabsDef = [['overview', 'Overview'], ['med', 'Medicines'], ['cons', 'Consumables'], ['exp', 'Batches & expiry'], ['moves', 'Movements'], ['count', 'Stock count'], ['transfer', 'Transfers'], ['reorder', 'Reorder']].filter(t => !(['medtech', 'radtech'].includes(ME.role) && ['overview', 'med', 'reorder'].includes(t[0])));
    const tabs = '<div class="tabs">' + tabsDef.map(t => '<button class="tab' + (INVTAB === t[0] ? ' on' : '') + '" data-act="invtab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    let body = '';
    if (INVTAB === 'overview') {
        const cats = [['Medicines', sum(DB.items.filter(i => i.kind === 'med'), i => stockOf(i) * i.cost), PAL.em], ['Laboratory', sum(DB.items.filter(i => i.dept === 'Laboratory'), i => stockOf(i) * i.cost), PAL.teal], ['Diagnostics', sum(DB.items.filter(i => i.dept === 'Diagnostics'), i => stockOf(i) * i.cost), PAL.lime], ['Clinic', sum(DB.items.filter(i => i.dept === 'Clinic'), i => stockOf(i) * i.cost), PAL.deep]];
        const months = [];
        for (let k = 0; k < 6; k++) {
            const dt = new Date();
            dt.setDate(1);
            dt.setMonth(dt.getMonth() + k);
            const ym = isoDate(dt).slice(0, 7);
            months.push([MON[dt.getMonth()], sum(DB.items, i => sum(i.batches.filter(b => b.exp.slice(0, 7) === ym), b => b.qty * i.cost))]);
        }
        const used = {};
        DB.moves.filter(m => m.qty < 0).forEach(m => used[m.item] = (used[m.item] || 0) - m.qty);
        const topU = Object.entries(used).sort((a, b) => b[1] - a[1]).slice(0, 7);
        body = '<div class="grid3"><div class="card"><div class="card-h"><h3>Stock value by area</h3></div>' + ecDonut(cats.map(c => ({ label: c[0], value: c[1], c: c[2] })), ['Total', '₱' + Math.round(val / 1000) + 'k'], { money: 1, legend: 1, h: 220 }) + '</div><div class="card"><div class="card-h"><h3>Value expiring by month</h3></div>' + ecStackBar(months.map(m => m[0]), [{ name: 'Expiring', c: PAL.amber, data: months.map(m => Math.round(m[1])) }], { money: 1, h: 220, stack: false }) + '</div><div class="card"><div class="card-h"><h3>Most used (30 days)</h3></div>' + ecHBar(topU.map(t => item(t[0]).name), topU.map(t => t[1]), { c: PAL.teal, lw: 140, h: 220 }) + '</div></div>' +
            '<div class="card mt12"><div class="card-h"><h3>Below reorder level</h3><button class="btn sm pri" data-act="invtab" data-t="reorder">Create purchase orders</button></div>' + table([['Item'], ['Stock', 'num'], ['Reorder at', 'num'], ['Supplier']], lowStock().map(i => '<tr><td class="b">' + i.name + '</td><td class="num"><span class="bd r">' + stockOf(i) + ' ' + i.unit + '</span></td><td class="num">' + i.reorder + '</td><td class="small">' + DB.suppliers.find(s => s.id === i.sup).name + '</td></tr>')) + '</div>';
    }
    if (INVTAB === 'med' || INVTAB === 'cons') {
        const list = DB.items.filter(i => i.kind === INVTAB && scope(i));
        body = table([['Item'], INVTAB === 'cons' ? ['Used by'] : ['Form'], ['Stock level'], ['Stock', 'num'], ['Nearest expiry'], INVTAB === 'med' ? ['Price', 'num'] : ['Cost', 'num']].concat(INVTAB === 'med' ? [['Senior/PWD disc.', 'center']] : []).concat([['', 'right']]), list.map(i => { const s = stockOf(i), ne = i.batches.filter(b => b.qty > 0).sort((a, b) => a.exp.localeCompare(b.exp))[0], pct = Math.min(100, s / (i.reorder * 3) * 100); return '<tr><td class="b">' + i.name + '</td><td class="small">' + (i.dept || i.form) + '</td><td style="min-width:110px"><div class="pbar"><i style="width:' + pct + '%;background:' + (s <= i.reorder ? 'var(--red)' : pct < 50 ? 'var(--amb)' : 'var(--em)') + '"></i></div></td><td class="num"><span class="' + (s <= i.reorder ? 'bd r' : 'b') + '">' + num(s) + ' ' + i.unit + '</span></td><td class="small">' + (ne ? fdate(ne.exp) : '-') + '</td><td class="num">' + peso(i.price || i.cost) + '</td>' + (INVTAB === 'med' ? '<td class="center"><label class="chk" style="justify-content:center"><input type="checkbox" ' + (i.disc ? 'checked' : '') + (canDisc ? ' data-chg="disc" data-id="' + i.id + '"' : ' disabled') + '></label></td>' : '') + '<td class="right"><button class="btn sm" data-act="adj" data-id="' + i.id + '">Adjust</button></td></tr>'; }), { cards: 1 });
    }
    if (INVTAB === 'exp')
        body = table([['Item'], ['Lot'], ['Expiry'], ['Qty', 'num'], ['Value', 'num'], ['Status']], DB.items.filter(scope).flatMap(i => i.batches.filter(b => b.qty > 0).map(b => ({ i, b }))).sort((a, b) => a.b.exp.localeCompare(b.b.exp)).map(x => { const d = Math.floor((new Date(x.b.exp) - new Date(T0())) / 864e5); return '<tr><td class="b">' + x.i.name + '</td><td>' + x.b.lot + '</td><td>' + fdate(x.b.exp) + '</td><td class="num">' + x.b.qty + '</td><td class="num">' + peso(x.b.qty * x.i.cost) + '</td><td>' + (d < 0 ? '<span class="bd r">Expired</span>' : d <= 60 ? '<span class="bd r">' + d + ' days</span>' : d <= 180 ? '<span class="bd a">' + d + ' days</span>' : '<span class="bd g">OK</span>') + '</td></tr>'; }), { cards: 1 });
    if (INVTAB === 'moves')
        body = table([['When'], ['Item'], ['Qty', 'num'], ['Reason'], ['By']], DB.moves.filter(m => scope(item(m.item))).slice(0, 120).map(m => '<tr><td class="nowrap small">' + fdateS(m.date) + '</td><td class="b">' + item(m.item).name + '</td><td class="num" style="color:' + (m.qty > 0 ? 'var(--em)' : 'var(--red)') + '">' + (m.qty > 0 ? '+' : '') + m.qty + '</td><td class="small">' + esc(m.reason) + '</td><td class="small">' + esc(m.by) + '</td></tr>'), { cards: 1 });
    if (INVTAB === 'count')
        body = '<p class="small muted">Type the counted quantity. Differences are posted as adjustments with one click.</p>' + table([['Item'], ['System qty', 'num'], ['Counted', 'num'], ['Variance', 'num']], DB.items.filter(scope).map(i => '<tr><td class="b">' + i.name + '</td><td class="num">' + stockOf(i) + '</td><td class="num"><input class="inp cnt" type="number" data-id="' + i.id + '" data-sys="' + stockOf(i) + '" value="' + stockOf(i) + '" style="width:90px;text-align:right;padding:5px 8px" data-inp="cntv"></td><td class="num" id="var-' + i.id + '">0</td></tr>')) + '<button class="btn pri mt12" data-act="cntpost">' + ic('check') + 'Post count adjustments</button>';
    if (INVTAB === 'transfer')
        body = '<p class="small muted">Move stock from the main storeroom to a department.</p><div class="grid4" id="trf"><select class="inp" name="i">' + DB.items.map(i => '<option value="' + i.id + '">' + i.name + '</option>').join('') + '</select><select class="inp" name="to"><option>Clinic</option><option>Laboratory</option><option>Diagnostics</option><option>Pharmacy</option></select><input class="inp" type="number" name="q" placeholder="Quantity"><button class="btn pri" data-act="trfok">Transfer</button></div>' + '<div class="mt12">' + table([['When'], ['Item'], ['Qty', 'num'], ['To']], DB.moves.filter(m => /^Transfer/.test(m.reason)).map(m => '<tr><td>' + fdateS(m.date) + '</td><td>' + item(m.item).name + '</td><td class="num">' + (-m.qty) + '</td><td>' + m.reason.replace('Transfer to ', '') + '</td></tr>'), { empty: 'No transfers yet.' }) + '</div>';
    if (INVTAB === 'reorder')
        body = '<p class="small muted">Suggested order = enough for about 2 months, grouped by best supplier price.</p>' + table([['Item'], ['Stock', 'num'], ['Suggested qty', 'num'], ['Best supplier'], ['Unit cost', 'num'], ['Amount', 'num']], lowStock().map(i => { const pr = DB.prices[i.id] || {}; const best = Object.entries(pr).sort((a, b) => a[1] - b[1])[0]; const sup = best ? best[0] : i.sup, cost = best ? best[1] : i.cost; return '<tr><td class="b">' + i.name + '</td><td class="num">' + stockOf(i) + '</td><td class="num">' + i.reorder * 2 + '</td><td class="small">' + DB.suppliers.find(s => s.id === sup).name + '</td><td class="num">' + peso(cost) + '</td><td class="num">' + peso(cost * i.reorder * 2) + '</td></tr>'; })) + '<button class="btn pri mt12" data-act="polow">' + ic('truck') + 'Create purchase orders</button>';
    el.innerHTML = pgHead('Inventory', 'Pharmacy medicines and consumables for the clinic, laboratory and diagnostics.', '<button class="btn" data-act="csvinv">' + ic('dl') + 'Export</button>' + (['owner', 'pharmacist'].includes(ME.role) ? '<a class="btn pri" href="#/app/purchasing">' + ic('truck') + 'Purchasing</a>' : '')) +
        '<div class="grid4 mb12 kgrid">' + [['Items', DB.items.filter(scope).length, ''], ['Low stock', lowStock().filter(scope).length, 'r'], ['Expiring in 60 days', nearExpiry(60).filter(x => scope(x.i)).length, 'a'], ['Stock value (cost)', val, 'peso']].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" style="' + (k[2] === 'r' ? 'color:var(--red)' : k[2] === 'a' ? 'color:var(--amb)' : '') + '" data-count="' + Math.round(k[1]) + '"' + (k[2] === 'peso' ? ' data-fmt="peso"' : '') + '>0</div></div>').join('') + '</div><div class="card fill">' + tabs + body + '</div>';
};
Object.assign(ACT, {
    invtab: a => { INVTAB = a.dataset.t; renderApp('inventory', []); },
    disc: a => { item(a.dataset.id).disc = a.checked; audit('Senior/PWD discount ' + (a.checked ? 'on' : 'off') + ' for ' + item(a.dataset.id).name); saveDB(); toast('Discount setting saved'); },
    cntv: a => { const v = (+a.value || 0) - +a.dataset.sys; const c = $('#var-' + a.dataset.id); c.textContent = (v > 0 ? '+' : '') + v; c.style.color = v ? 'var(--red)' : ''; },
    cntpost: () => { let n = 0; $$('.cnt').forEach(i => { const v = (+i.value || 0) - +i.dataset.sys; if (v) {
        const it = item(i.dataset.id);
        if (v > 0)
            it.batches.push({ lot: 'CNT' + Date.now().toString().slice(-4), exp: addDays(T0(), 365), qty: v });
        else
            consume(it.id, -v);
        logMove(it.id, v, 'Physical count adjustment');
        n++;
    } }); audit('Posted stock count (' + n + ' adjustments)'); saveDB(); toast(n + ' adjustments posted'); renderApp('inventory', []); },
    trfok: () => { const f = $('#trf'), g = n => $('[name=' + n + ']', f).value; const q = +g('q'); if (!q)
        return toast('Enter a quantity'); logMove(g('i'), -q, 'Transfer to ' + g('to')); audit('Transferred ' + q + ' ' + item(g('i')).name + ' to ' + g('to')); saveDB(); toast('Transferred to ' + g('to')); renderApp('inventory', []); },
    adj: a => {
        const it = item(a.dataset.id);
        const m = modal('Adjust stock: ' + it.name, '<div class="small muted mb12">Current stock: <b>' + stockOf(it) + ' ' + it.unit + '</b></div>' + table([['Lot'], ['Expiry'], ['Qty', 'num']], it.batches.map(b => '<tr><td>' + b.lot + '</td><td>' + fdate(b.exp) + '</td><td class="num">' + b.qty + '</td></tr>')) + '<form id="adf" class="grid2 mt12"><div class="fld"><label>Type</label><select class="inp" name="t"><option value="in">Stock in (new lot)</option><option value="out">Stock out</option></select></div><div class="fld"><label>Quantity</label><input class="inp" type="number" name="q" min="1" required></div><div class="fld"><label>Lot no. (stock in)</label><input class="inp" name="lot"></div><div class="fld"><label>Expiry (stock in)</label><input class="inp" type="date" name="exp" value="' + addDays(T0(), 365) + '"></div><div class="fld" style="grid-column:1/-1"><label>Reason</label><select class="inp" name="r"><option>Delivery</option><option>Damaged</option><option>Expired, disposed</option><option>Physical count correction</option><option>Internal use</option></select></div></form>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="adok">Save</button>' });
        $('#adok', m).onclick = () => { const f = $('#adf', m); if (!f.reportValidity())
            return; const q = +f.q.value; if (f.t.value === 'in') {
            it.batches.push({ lot: f.lot.value || 'LOT' + Date.now().toString().slice(-4), exp: f.exp.value, qty: q });
            logMove(it.id, q, f.r.value);
        }
        else
            consumeLog(it.id, q, f.r.value); audit('Stock ' + f.t.value + ' ' + q + ' ' + it.name + ' (' + f.r.value + ')'); saveDB(); closeModal(); toast('Stock updated'); renderApp(CUR.mod, CUR.args); };
    },
    csvinv: () => { const rows = [['Item', 'Type', 'Stock', 'Unit', 'Reorder', 'Cost', 'Price']].concat(DB.items.map(i => ['"' + i.name + '"', i.kind, stockOf(i), i.unit, i.reorder, i.cost, i.price || ''])); dlCsv(rows, 'Vitalis-inventory.csv'); }
});
function dlCsv(rows, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' })); a.download = name; a.click(); toast(name + ' downloaded'); }
/* ===== Purchasing ===== */
VIEWS.purchasing = (el) => {
    const poTot = po => sum(po.lines, l => l[1] * l[2]);
    el.innerHTML = pgHead('Purchasing & Suppliers', 'Purchase orders, deliveries, supplier balances and price comparison.', '<button class="btn" data-act="polow">' + ic('alert') + 'Order all low stock</button><button class="btn pri" data-act="ponew">' + ic('plus') + 'New purchase order</button>') +
        '<div class="grid3 mb12">' + DB.suppliers.map(s => { const bal = sum(DB.pos.filter(p => p.sup === s.id && p.status === 'Received'), poTot); return '<div class="card"><div class="flex"><div class="av" style="background:var(--deep)">' + ic('truck') + '</div><div><div class="b">' + s.name + '</div><div class="xs muted">' + s.contact + ' &middot; Terms ' + s.terms + '</div></div></div><div class="flex between mt12"><span class="small muted">Payable</span><b style="color:' + (bal ? 'var(--red)' : 'var(--em)') + '">' + peso(bal) + '</b></div></div>'; }).join('') + '</div>' +
        '<div class="card mb12"><div class="card-h"><h3>Price comparison</h3><span class="sub">Lowest price highlighted</span></div>' + table([['Item']].concat(DB.suppliers.map(s => [s.name.split(' ').slice(0, 2).join(' '), 'num'])), Object.entries(DB.prices).map(([id, pr]) => { const mn = Math.min(...Object.values(pr)); return '<tr><td class="b">' + item(id).name + '</td>' + DB.suppliers.map(s => '<td class="num"' + (pr[s.id] === mn ? ' style="color:var(--em);font-weight:800"' : '') + '>' + (pr[s.id] != null ? peso(pr[s.id]) : '-') + '</td>').join('') + '</tr>'; })) + '</div>' +
        '<div class="card">' + table([['PO no.'], ['Date'], ['Supplier'], ['Items'], ['Amount', 'num'], ['Status'], ['', 'right']], DB.pos.slice().reverse().map(po => '<tr><td class="b">' + po.no + '</td><td>' + fdate(po.date) + '</td><td>' + DB.suppliers.find(s => s.id === po.sup).name + '</td><td class="small">' + po.lines.map(l => item(l[0]).name + ' x ' + l[1]).join(', ') + '</td><td class="num">' + peso(poTot(po)) + '</td><td>' + statusBadge(po.status) + '</td><td class="right nowrap">' + (po.status === 'Ordered' ? '<button class="btn sm pri" data-act="porecv" data-id="' + po.id + '">Receive delivery</button>' : po.status === 'Received' ? '<button class="btn sm" data-act="popay" data-id="' + po.id + '">Record payment</button>' : '') + '</td></tr>'), { cards: 1 }) + '</div>';
};
function newPO(lines) {
    const sups = {};
    lines.forEach(l => { const s = l[3] || item(l[0]).sup; (sups[s] = sups[s] || []).push(l.slice(0, 3)); });
    Object.entries(sups).forEach(([s, ls]) => DB.pos.push({ id: uid('PO'), no: 'PO-' + new Date().getFullYear() + '-0' + (130 + DB.pos.length), sup: s, date: T0(), lines: ls, status: 'Ordered' }));
    audit('Created ' + Object.keys(sups).length + ' purchase order(s)');
    saveDB();
    return Object.keys(sups).length;
}
Object.assign(ACT, {
    polow: () => { const n = newPO(lowStock().map(i => { const pr = DB.prices[i.id] || {}; const best = Object.entries(pr).sort((a, b) => a[1] - b[1])[0]; return [i.id, i.reorder * 2, best ? best[1] : i.cost, best ? best[0] : i.sup]; })); toast(n + ' purchase orders created at the best prices'); go('#/app/purchasing'); },
    ponew: () => { const m = modal('New purchase order', '<div class="vcol" id="pol">' + [0, 1, 2].map(() => '<div class="grid3"><select class="inp" name="i"><option value="">Item</option>' + DB.items.map(i => '<option value="' + i.id + '">' + i.name + '</option>').join('') + '</select><input class="inp" type="number" name="q" placeholder="Qty"><input class="inp" type="number" name="c" placeholder="Unit cost"></div>').join('') + '</div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="pook">Create PO</button>' }); m.addEventListener('change', e => { if (e.target.name === 'i') {
        const c = e.target.parentElement.querySelector('[name=c]');
        c.value = item(e.target.value).cost || '';
    } }); $('#pook', m).onclick = () => { const ls = $$('#pol .grid3', m).map(r => [$('[name=i]', r).value, +$('[name=q]', r).value, +$('[name=c]', r).value]).filter(l => l[0] && l[1]); if (!ls.length)
        return toast('Add at least one item'); newPO(ls); closeModal(); toast('Purchase order created'); renderApp('purchasing', []); }; },
    porecv: a => { const po = DB.pos.find(x => x.id === a.dataset.id); po.lines.forEach(l => { item(l[0]).batches.push({ lot: 'DR' + Date.now().toString().slice(-5), exp: addDays(T0(), 540), qty: l[1] }); logMove(l[0], l[1], 'Delivery ' + po.no); }); po.status = 'Received'; audit('Received delivery ' + po.no); saveDB(); toast('Delivery received. Stock updated.'); renderApp('purchasing', []); },
    popay: a => { const po = DB.pos.find(x => x.id === a.dataset.id); po.status = 'Paid'; DB.expenses.push({ id: uid('X'), date: T0(), cat: 'Supplies', desc: 'Payment ' + po.no, amount: sum(po.lines, l => l[1] * l[2]) }); audit('Paid supplier ' + po.no); saveDB(); toast('Payment recorded'); renderApp('purchasing', []); }
});
/* ===== Equipment ===== */
VIEWS.equipment = (el) => {
    const T = T0();
    el.innerHTML = pgHead('Equipment', 'Calibration and preventive maintenance for analyzers and imaging machines.', '') + '<div class="card">' + table([['Equipment'], ['Department'], ['Last calibration'], ['Next due'], ['Status'], ['', 'right']], DB.equipment.map(e => { const st = e.next < T ? 'Overdue' : e.next <= addDays(T, 14) ? 'Calibration due' : 'Operational'; return '<tr><td class="b">' + e.name + '</td><td>' + e.dept + '</td><td>' + fdate(e.last) + '</td><td>' + fdate(e.next) + '</td><td>' + statusBadge(st) + '</td><td class="right"><button class="btn sm" data-act="cal" data-id="' + e.id + '">Log calibration</button></td></tr>'; }), { cards: 1 }) + '</div>';
};
ACT.cal = a => { const e = DB.equipment.find(x => x.id === a.dataset.id); e.last = T0(); e.next = addDays(T0(), 180); e.status = 'Operational'; audit('Logged calibration for ' + e.name); saveDB(); toast('Calibration logged. Next due ' + fdate(e.next)); renderApp('equipment', []); };
/* ===== HR: Philippine leave types ===== */
const LEAVE_TYPES = [['SIL', 'Service incentive leave', 5, 'Labor Code Art. 95, after 1 year of service'], ['VL', 'Vacation leave (company)', 10, 'Company policy'], ['SL', 'Sick leave (company)', 10, 'Company policy'], ['ML', 'Maternity leave', 105, 'RA 11210 (+15 days for solo mothers)'], ['PL', 'Paternity leave', 7, 'RA 8187, married male employees'], ['SPL', 'Solo parent leave', 7, 'RA 8972 as amended by RA 11861'], ['VAWC', 'VAWC leave', 10, 'RA 9262'], ['SLW', 'Special leave for women', 60, 'RA 9710 (Magna Carta of Women)']];
const leaveName = k => (LEAVE_TYPES.find(l => l[0] === k) || [k, k])[1];
function svcYears(e) { return (new Date(T0()) - new Date(e.hired)) / (365.25 * 864e5); }
VIEWS.hrdash = (el) => {
    const T = T0(), E = DB.employees;
    const present = DB.dtr.filter(d => d.date === T && d.status === 'Present').length;
    const late = DB.dtr.filter(d => d.date === T && d.late > 0).length;
    const onLeave = DB.leaves.filter(l => l.status === 'Approved' && l.from <= T && l.to >= T).length;
    const cs = cutoffs(), cur = cs[1], rows = E.map(e => computePay(e, cur)), payroll = sum(rows, r => r.gross);
    const att = [];
    for (let i = -13; i <= 0; i++) {
        const dd = addDays(T, i);
        if (dowOf(dd) === 0)
            continue;
        const r = DB.dtr.filter(x => x.date === dd);
        att.push([fdateS(dd), Math.round(r.filter(x => x.status === 'Present').length / E.length * 100), sum(r, x => x.late || 0)]);
    }
    const lateBy = E.map(e => [e.name.split(' ')[0], sum(DB.dtr.filter(d => d.emp === e.id && d.date >= cur.from && d.date <= cur.to), d => d.late || 0)]).sort((a, b) => b[1] - a[1]);
    const depts = {};
    E.forEach(e => depts[e.dept] = (depts[e.dept] || 0) + 1);
    const payHist = cs.slice(1).reverse().map(c => [c.label.split(',')[0], Math.round(sum(E, e => computePay(e, c).gross))]);
    const upcoming = [];
    E.forEach(e => { if (e.license && e.license.exp < addDays(T, 180))
        upcoming.push([e.license.exp, 'r', e.name + ': ' + e.license.type + ' license expires']); const b = T.slice(0, 4) + e.birthday.slice(4); if (b >= T && b <= addDays(T, 30))
        upcoming.push([b, 'g', e.name + ' birthday']); if (e.status === 'Probationary')
        upcoming.push([addDays(e.hired, 182), 'bl', e.name + ': regularization review (6 months)']); if (!e.docs.nbi || !e.docs.bank)
        upcoming.push([T, 'a', e.name + ': incomplete 201 file']); });
    DB.onboarding.forEach(o => upcoming.push([o.start, 'v', o.name + ' starts as ' + o.position]));
    upcoming.sort((a, b) => a[0].localeCompare(b[0]));
    el.innerHTML = pgHead('HR Dashboard', 'People, attendance, payroll and compliance at a glance.', '<a class="btn" href="#/app/onboard">' + ic('user') + 'Onboarding</a><a class="btn pri" href="#/app/payroll">' + ic('cash') + 'Run payroll</a>') +
        '<div class="grid4 mb12 kgrid">' + [['Headcount', E.length, '', '#0B3D2E', E.filter(e => e.status === 'Probationary').length + ' probationary, ' + DB.onboarding.length + ' incoming'], ['Present today', present, '', '#16A34A', late + ' late, ' + onLeave + ' on leave'], ['Payroll this cut-off', payroll, 'peso', '#0d9488', cur.label], ['Pending approvals', DB.leaves.filter(l => l.status === 'Pending').length + DB.dtr.filter(d => d.ot > 0 && !d.otApproved && !d.otRejected && d.date >= addDays(T, -15)).length, '', '#d97706', 'Leave and overtime']].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" style="color:' + k[3] + '" data-count="' + k[1] + '"' + (k[2] ? ' data-fmt="peso"' : '') + '>0</div><div class="sub">' + k[4] + '</div></div>').join('') + '</div>' +
        '<div class="grid3 mb12"><div class="card" style="grid-column:span 2"><div class="card-h"><h3>Attendance rate</h3><span class="sub">Last 2 weeks</span></div>' + ecArea(att.map(a => a[0]), att.map(a => a[1]), { color: '#16A34A', name: 'Attendance %', h: 210, avg: 1, mark: false }) + '</div><div class="card"><div class="card-h"><h3>Headcount by department</h3></div>' + ecDonut(Object.entries(depts).map(([k, v], i) => ({ label: k, value: v, c: [SERIES_COLORS[i], SERIES_COLORS[i]] })), ['Employees', String(E.length)], { legend: 1, h: 210 }) + '</div></div>' +
        '<div class="grid3"><div class="card"><div class="card-h"><h3>Late minutes this cut-off</h3></div>' + ecHBar(lateBy.map(x => x[0]), lateBy.map(x => x[1]), { c: PAL.amber, lw: 70, h: 230, unit: ' min' }) + '</div><div class="card"><div class="card-h"><h3>Gross payroll per cut-off</h3></div>' + ecStackBar(payHist.map(x => x[0]), [{ name: 'Gross pay', c: PAL.teal, data: payHist.map(x => x[1]) }], { money: 1, h: 230, stack: false }) + '</div><div class="card"><div class="card-h"><h3>Coming up</h3></div><div class="list" style="max-height:240px">' + upcoming.slice(0, 10).map(u => '<div class="li"><span class="bd ' + u[1] + '" style="min-width:56px;justify-content:center">' + fdateS(u[0]) + '</span><div class="small grow">' + esc(u[2]) + '</div></div>').join('') + '</div></div></div>';
};
/* ===== HR: employees (201 files) ===== */
VIEWS.hr = (el) => {
    el.innerHTML = pgHead('Employees (201 files)', DB.employees.length + ' employees. Doctors are paid through doctor fees in Finance.', '<a class="btn" href="#/kiosk" target="_blank">' + ic('clock') + 'Time clock</a><button class="btn pri" data-act="empnew">' + ic('plus') + 'Add employee</button>') +
        '<div class="card">' + table([['Employee'], ['Position'], ['Status'], ['Monthly rate', 'num'], ['Service'], ['201 file'], ['License'], ['', 'right']], DB.employees.map(e => { const dk = Object.values(e.docs || {}), done = dk.filter(Boolean).length; return '<tr class="click" data-act="empv" data-id="' + e.id + '"><td><div class="flex"><div class="av" style="width:32px;height:32px;font-size:11px;background:' + (e.sex === 'F' ? '#0d9488' : '#15803d') + '">' + initials(e.name) + '</div><div><div class="b">' + e.name + '</div><div class="xs muted">' + e.no + ' &middot; ' + e.dept + '</div></div></div></td><td>' + e.position + '</td><td><span class="bd ' + (e.status === 'Regular' ? 'g' : 'a') + '">' + e.status + '</span></td><td class="num">' + peso(e.rate) + '</td><td class="small">' + svcYears(e).toFixed(1) + ' yrs</td><td style="min-width:100px"><div class="pbar"><i style="width:' + (done / dk.length * 100) + '%"></i></div><div class="xs muted">' + done + '/' + dk.length + ' documents</div></td><td class="small">' + (e.license ? e.license.type + '<div class="xs ' + (e.license.exp < addDays(T0(), 180) ? '" style="color:var(--red)' : 'muted') + '">exp. ' + fdate(e.license.exp) + '</div>' : '-') + '</td><td class="right">' + ic('arrow') + '</td></tr>'; }), { cards: 1 }) + '</div>';
};
const DOC_LIST = [['contract', 'Signed employment contract'], ['sss', 'SSS number (E-1 / E-4)'], ['phic', 'PhilHealth (PMRF)'], ['hdmf', 'Pag-IBIG (MDF)'], ['tin', 'BIR TIN (Form 1902 / 2316)'], ['nbi', 'NBI clearance'], ['medical', 'Pre-employment medical'], ['photo', '2x2 ID photos'], ['bank', 'Payroll bank account']];
let EMPTAB = 'info';
function empModal(id) {
    const e = emp(id);
    const ev = DB.evals.find(x => x.emp === id), tr = DB.training.filter(x => x.emp === id), dc = DB.discipline.filter(x => x.emp === id);
    const used = k => sum(DB.leaves.filter(l => l.emp === id && l.type === k && l.status === 'Approved'), l => l.days);
    const tabs = [['info', 'Profile'], ['docs', '201 documents'], ['leave', 'Leave credits'], ['pay', 'Pay and loans'], ['perf', 'Performance']];
    let b = '';
    if (EMPTAB === 'info')
        b = '<dl class="kv">' + [['Employee no.', e.no], ['Position', e.position], ['Department', e.dept], ['Status', e.status], ['Date hired', fdate(e.hired) + ' (' + svcYears(e).toFixed(1) + ' years)'], ['Birthday', fdate(e.birthday)], ['Schedule', e.sched], ['SSS', e.sss], ['PhilHealth', e.phic], ['Pag-IBIG', e.hdmf], ['TIN', e.tin], ['Biometric ID', e.bio], ['License', e.license ? e.license.type + ' ' + e.license.no + ', expires ' + fdate(e.license.exp) : 'Not required']].map(r => '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>').join('') + '</dl>';
    if (EMPTAB === 'docs')
        b = '<div class="check-grid">' + DOC_LIST.map(d => '<label class="chk li"><input type="checkbox" data-chg="empdoc" data-e="' + id + '" data-k="' + d[0] + '" ' + (e.docs[d[0]] ? 'checked' : '') + '><span class="grow">' + d[1] + '</span>' + (e.docs[d[0]] ? '<span class="bd g">On file</span>' : '<span class="bd a">Missing</span>') + '</label>').join('') + '</div>';
    if (EMPTAB === 'leave')
        b = table([['Leave type'], ['Basis'], ['Entitled', 'num'], ['Used', 'num'], ['Balance', 'num']], LEAVE_TYPES.filter(l => !(l[0] === 'ML' || l[0] === 'SLW') || e.sex === 'F').filter(l => l[0] !== 'PL' || e.sex === 'M').map(l => { const ent = l[0] === 'VL' ? e.leave.VL + used('VL') : l[0] === 'SL' ? e.leave.SL + used('SL') : (l[0] === 'SIL' && svcYears(e) < 1 ? 0 : l[2]); return '<tr><td class="b">' + l[1] + '</td><td class="xs muted">' + l[3] + '</td><td class="num">' + ent + '</td><td class="num">' + used(l[0]) + '</td><td class="num b">' + (ent - used(l[0])) + '</td></tr>'; }));
    if (EMPTAB === 'pay') {
        const r = computePay(e, cutoffs()[1]);
        b = '<div class="grid3 mb12">' + [['Monthly rate', peso(e.rate)], ['Daily rate', peso(e.rate * 12 / 313)], ['Last net pay', peso(r.net)]].map(x => '<div class="card"><div class="xs muted">' + x[0] + '</div><div class="b">' + x[1] + '</div></div>').join('') + '</div>' + table([['Loan / advance'], ['Amount', 'num'], ['Per cut-off', 'num'], ['Balance', 'num']], e.loans.map(l => '<tr><td>' + l.type + '</td><td class="num">' + peso(l.amount) + '</td><td class="num">' + peso(l.per) + '</td><td class="num b">' + peso(l.bal) + '</td></tr>'), { empty: 'No loans or cash advances.' });
    }
    if (EMPTAB === 'perf')
        b = '<div class="grid2"><div>' + (ev ? ecRadar(['Quality of work', 'Attendance', 'Teamwork', 'Patient care', 'Compliance'], [{ name: ev.period, value: ev.scores }], { h: 230 }) : '') + '</div><div><div class="b mb8">Training and CPE units</div>' + (tr.length ? tr.map(t => '<div class="li small"><span class="grow">' + esc(t.title) + '</span><span class="bd g">' + t.units + ' units</span></div>').join('') : '<div class="muted small">No training yet.</div>') + '<div class="b mb8 mt12">Disciplinary records</div>' + (dc.length ? dc.map(d => '<div class="li small"><span class="grow">' + esc(d.issue) + '</span><span class="bd a">' + DUE[d.stage - 1] + '</span></div>').join('') : '<div class="muted small">None.</div>') + '</div></div>';
    const m = modal(esc(e.name), '<div class="flex mb12"><div class="av" style="width:52px;height:52px;font-size:17px;background:var(--em)">' + initials(e.name) + '</div><div><div class="b">' + e.position + '</div><div class="small muted">' + e.no + ' &middot; ' + e.dept + ' &middot; ' + e.status + '</div></div></div><div class="tabs">' + tabs.map(t => '<button class="tab' + (EMPTAB === t[0] ? ' on' : '') + '" data-et="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + b, { size: 'lg', foot: '<button class="btn" data-act="offboard" data-id="' + id + '" onclick="closeModal();ACT.offboard(this)">' + ic('logout') + 'Offboarding and final pay</button><button class="btn pri" data-close>Close</button>', onOpen: m2 => { m2.addEventListener('click', ev2 => { const t = ev2.target.closest('[data-et]'); if (t) {
            EMPTAB = t.dataset.et;
            empModal(id);
        } }); m2.addEventListener('change', ev2 => { const c = ev2.target.closest('[data-chg="empdoc"]'); if (c) {
            emp(c.dataset.e).docs[c.dataset.k] = c.checked;
            audit('201 file updated for ' + e.name);
            saveDB();
            empModal(id);
        } }); } });
    requestAnimationFrame(mountCharts);
}
const DUE = ['Notice to explain issued', 'Explanation received', 'Hearing / conference', 'Decision issued'];
Object.assign(ACT, {
    empv: a => { EMPTAB = 'info'; empModal(a.dataset.id); },
    empnew: () => { const m = modal('Add employee', '<form id="enf" class="vcol"><div class="grid2"><div class="fld"><label>Full name</label><input class="inp" name="n" required></div><div class="fld"><label>Position</label><input class="inp" name="p" required></div></div><div class="grid3"><div class="fld"><label>Department</label><select class="inp" name="d"><option>Front Desk</option><option>Clinic</option><option>Laboratory</option><option>Diagnostics</option><option>Pharmacy</option><option>Admin</option></select></div><div class="fld"><label>Monthly rate</label><input class="inp" type="number" name="r" required></div><div class="fld"><label>Time clock PIN</label><input class="inp" name="pin" maxlength="4" required></div></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="enok">Save</button>' }); $('#enok', m).onclick = () => { const f = $('#enf', m); if (!f.reportValidity())
        return; addEmployee({ name: f.n.value, position: f.p.value, dept: f.d.value, rate: +f.r.value, pin: f.pin.value }); closeModal(); toast('Employee added'); renderApp(CUR.mod, CUR.args); }; },
    offboard: a => {
        const e = emp(a.dataset.id), daily = e.rate * 12 / 313, yr = new Date().getFullYear();
        const mo = Math.min(12, new Date().getMonth() + 1 - (e.hired > yr + '-01-01' ? new Date(e.hired).getMonth() : 0));
        const unpaid = daily * 6, th = e.rate * mo / 12, sil = svcYears(e) >= 1 ? daily * 5 : 0, loans = sum(e.loans, l => l.bal), total = unpaid + th + sil - loans;
        modal('Offboarding: ' + esc(e.name), '<div class="grid2"><div><div class="b mb8">Clearance checklist</div>' + ['Resignation letter / notice received (30 days)', 'Turned over patient files and keys', 'Returned ID, uniform and equipment', 'System account and time clock PIN removed', 'Cleared by department head', 'Cleared by accounting (loans, advances)', 'Exit interview done', 'Certificate of employment prepared', 'BIR 2316 prepared'].map(t => '<label class="chk li small"><input type="checkbox"> ' + t + '</label>').join('') + '</div><div><div class="b mb8">Final pay estimate</div>' + table([['Item'], ['Amount', 'num']], [['Unpaid salary (6 days)', unpaid], ['Pro-rated 13th month pay (' + mo + ' months)', th], ['Unused service incentive leave (5 days)', sil], ['Less: loans and cash advances', -loans]].map(r => '<tr><td>' + r[0] + '</td><td class="num">' + peso(r[1]) + '</td></tr>').concat(['<tr><td class="b">Final pay</td><td class="num bb">' + peso(total) + '</td></tr>'])) + '<p class="xs muted mt8">Final pay is released within 30 days of separation (DOLE Labor Advisory 06-20).</p></div></div>', { size: 'lg', foot: '<button class="btn pri" data-close>Close</button>' });
    }
});
function addEmployee(o) { const e = Object.assign({ id: uid('E'), no: 'VHS-E0' + (10 + DB.employees.length), hired: T0(), type: 'Monthly', status: 'Probationary', sched: '8:00 AM - 5:00 PM, Mon-Sat', sss: '-', phic: '-', hdmf: '-', tin: '-', leave: { VL: 0, SL: 0 }, loans: [], bio: String(101 + DB.employees.length), birthday: '1995-01-01', sex: 'F', license: null, docs: { contract: true, sss: true, phic: true, hdmf: true, tin: true, nbi: true, medical: true, photo: true, bank: false } }, o); DB.employees.push(e); DB.roster[e.id] = ['OFF', 'AM', 'AM', 'AM', 'AM', 'AM', 'AM']; audit('Added employee ' + e.name); saveDB(); return e; }
/* ===== HR: onboarding ===== */
const OB_STEPS = [['contract', 'Signed employment contract (6-month probation)'], ['sss', 'SSS number and E-4 update'], ['phic', 'PhilHealth PMRF'], ['hdmf', 'Pag-IBIG MDF'], ['tin', 'BIR TIN and Form 2316 from previous employer'], ['nbi', 'NBI clearance'], ['medical', 'Pre-employment medical exam (done here)'], ['prc', 'PRC license and ID (licensed staff)'], ['photo', '2x2 ID photos'], ['bank', 'Payroll bank account'], ['orient', 'Orientation and Data Privacy Act training'], ['uniform', 'ID and uniform issued'], ['account', 'System account created'], ['bio', 'Biometric and time clock PIN enrolled']];
VIEWS.onboard = (el) => {
    el.innerHTML = pgHead('Onboarding', 'New hires and their Philippine pre-employment requirements. Convert to an employee when complete.', '<button class="btn pri" data-act="obnew">' + ic('plus') + 'New hire</button>') +
        '<div class="grid2">' + DB.onboarding.map(o => { const steps = OB_STEPS.filter(s => s[0] !== 'prc' || o.licensed), done = steps.filter(s => o.done.includes(s[0])).length; return '<div class="card"><div class="flex between"><div class="flex"><div class="av" style="width:44px;height:44px;background:var(--teal,#0d9488)">' + initials(o.name) + '</div><div><div class="b">' + esc(o.name) + '</div><div class="xs muted">' + esc(o.position) + ' &middot; ' + o.dept + ' &middot; ' + peso0(o.rate) + '/mo</div></div></div><span class="bd ' + (o.start <= T0() ? 'g' : 'bl') + '">' + (o.start <= T0() ? 'Started ' : 'Starts ') + fdateS(o.start) + '</span></div><div class="flex between mt12 small"><span>' + done + ' of ' + steps.length + ' requirements</span><b>' + Math.round(done / steps.length * 100) + '%</b></div><div class="pbar mt8"><i style="width:' + (done / steps.length * 100) + '%"></i></div><div class="check-grid mt12">' + steps.map(s => '<label class="chk small"><input type="checkbox" data-chg="obstep" data-o="' + o.id + '" data-k="' + s[0] + '" ' + (o.done.includes(s[0]) ? 'checked' : '') + '> ' + s[1] + '</label>').join('') + '</div><button class="btn pri mt12" data-act="obconv" data-o="' + o.id + '"' + (done < steps.length ? ' disabled' : '') + '>' + ic('check') + 'Convert to employee</button></div>'; }).join('') + '</div>' +
        '<div class="card mt12"><div class="card-h"><h3>Probation and regularization</h3><span class="sub">Labor Code: probation up to 6 months</span></div>' + table([['Employee'], ['Hired'], ['Regularization date'], ['Status']], DB.employees.filter(e => svcYears(e) < 1.2).map(e => '<tr><td class="b">' + e.name + '</td><td>' + fdate(e.hired) + '</td><td>' + fdate(addDays(e.hired, 182)) + '</td><td><span class="bd ' + (e.status === 'Regular' ? 'g' : 'a') + '">' + e.status + '</span>' + (e.status !== 'Regular' ? ' <button class="btn sm" data-act="regz" data-id="' + e.id + '">Regularize</button>' : '') + '</td></tr>'), { empty: 'No recent hires.' }) + '</div>';
};
Object.assign(ACT, {
    obstep: a => { const o = DB.onboarding.find(x => x.id === a.dataset.o), k = a.dataset.k; if (a.checked)
        o.done.push(k);
    else
        o.done = o.done.filter(x => x !== k); saveDB(); renderApp('onboard', []); },
    obconv: a => { const o = DB.onboarding.find(x => x.id === a.dataset.o); addEmployee({ name: o.name, position: o.position, dept: o.dept, rate: o.rate, pin: String(Math.floor(1000 + Math.random() * 8999)), hired: o.start }); DB.onboarding = DB.onboarding.filter(x => x !== o); saveDB(); toast(o.name + ' is now an employee'); renderApp('onboard', []); },
    regz: a => { emp(a.dataset.id).status = 'Regular'; audit('Regularized ' + emp(a.dataset.id).name); saveDB(); toast('Regularized'); renderApp('onboard', []); },
    obnew: () => { const m = modal('New hire', '<form id="obf" class="vcol"><div class="grid2"><div class="fld"><label>Full name</label><input class="inp" name="n" required></div><div class="fld"><label>Position</label><input class="inp" name="p" required></div></div><div class="grid3"><div class="fld"><label>Department</label><select class="inp" name="d"><option>Clinic</option><option>Laboratory</option><option>Diagnostics</option><option>Pharmacy</option><option>Front Desk</option><option>Admin</option></select></div><div class="fld"><label>Monthly rate</label><input class="inp" type="number" name="r" required></div><div class="fld"><label>Start date</label><input class="inp" type="date" name="s" value="' + addDays(T0(), 7) + '"></div></div><label class="chk"><input type="checkbox" name="lic"> Licensed position (PRC)</label></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="obok">Add</button>' }); $('#obok', m).onclick = () => { const f = $('#obf', m); if (!f.reportValidity())
        return; DB.onboarding.push({ id: uid('OB'), name: f.n.value, position: f.p.value, dept: f.d.value, start: f.s.value, rate: +f.r.value, licensed: f.lic.checked, done: [] }); saveDB(); closeModal(); toast('New hire added'); renderApp('onboard', []); }; }
});
/* ===== HR: leave & overtime ===== */
VIEWS.leave = (el) => {
    const T = T0(), otReq = DB.dtr.filter(d => d.ot > 0 && !d.otApproved && !d.otRejected && d.date >= addDays(T, -15));
    el.innerHTML = pgHead('Leave & Overtime', 'All leave types under Philippine law plus company leave. Only approved overtime is paid.', '<button class="btn pri" data-act="lvnew">' + ic('plus') + 'File leave</button>') +
        '<div class="grid4 mb12 kgrid">' + LEAVE_TYPES.slice(0, 4).map(l => '<div class="card kpi"><div class="lbl">' + l[1] + '</div><div class="val">' + l[2] + ' <span class="small muted">days</span></div><div class="sub">' + l[3] + '</div></div>').join('') + '</div>' +
        '<div class="grid2"><div class="card"><div class="card-h"><h3>Leave requests</h3></div>' + table([['Employee'], ['Type'], ['Dates'], ['Days'], ['Status'], ['', 'right']], DB.leaves.slice().reverse().map(l => '<tr><td class="b">' + emp(l.emp).name + '<div class="xs muted">' + esc(l.reason) + '</div></td><td class="small">' + leaveName(l.type) + '</td><td class="nowrap small">' + fdateS(l.from) + (l.to !== l.from ? ' - ' + fdateS(l.to) : '') + '</td><td>' + l.days + '</td><td>' + statusBadge(l.status) + '</td><td class="right nowrap">' + (l.status === 'Pending' ? '<button class="btn sm pri" data-act="lv" data-id="' + l.id + '" data-s="Approved">Approve</button> <button class="btn sm danger" data-act="lv" data-id="' + l.id + '" data-s="Rejected">Reject</button>' : '') + '</td></tr>'), { cards: 1 }) + '</div>' +
        '<div class="card"><div class="card-h"><h3>Overtime for approval</h3><span class="bd a">' + otReq.length + '</span></div>' + table([['Employee'], ['Date'], ['Time out'], ['Hours'], ['Pay (125%)', 'num'], ['', 'right']], otReq.map(d => '<tr><td class="b">' + emp(d.emp).name + '</td><td class="small">' + fdate(d.date) + '</td><td class="small">' + ftime(d.out) + '</td><td>' + d.ot + '</td><td class="num">' + peso(d.ot * emp(d.emp).rate * 12 / 313 / 8 * 1.25) + '</td><td class="right nowrap"><button class="btn sm pri" data-act="otok" data-e="' + d.emp + '" data-d="' + d.date + '">Approve</button> <button class="btn sm danger" data-act="otno" data-e="' + d.emp + '" data-d="' + d.date + '">Reject</button></td></tr>'), { cards: 1, empty: 'No overtime waiting for approval.' }) + '<div class="b mt16 mb8">Philippine leave reference</div>' + table([['Leave'], ['Days', 'num'], ['Legal basis']], LEAVE_TYPES.map(l => '<tr><td>' + l[1] + '</td><td class="num">' + l[2] + '</td><td class="xs muted">' + l[3] + '</td></tr>')) + '</div></div>';
};
Object.assign(ACT, {
    lv: a => { const l = DB.leaves.find(x => x.id === a.dataset.id); l.status = a.dataset.s; if (l.status === 'Approved' && emp(l.emp).leave[l.type] != null)
        emp(l.emp).leave[l.type] -= l.days; audit('Leave ' + l.status.toLowerCase() + ' for ' + emp(l.emp).name); saveDB(); toast('Leave ' + l.status.toLowerCase()); renderApp(CUR.mod, CUR.args); },
    otok: a => { const d = DB.dtr.find(x => x.emp === a.dataset.e && x.date === a.dataset.d); d.otApproved = true; audit('Approved OT for ' + emp(d.emp).name); saveDB(); toast('Overtime approved'); renderApp(CUR.mod, CUR.args); },
    otno: a => { const d = DB.dtr.find(x => x.emp === a.dataset.e && x.date === a.dataset.d); d.otRejected = true; saveDB(); toast('Overtime rejected'); renderApp(CUR.mod, CUR.args); },
    lvnew: () => { const m = modal('File leave', '<form id="lvf" class="vcol"><div class="fld"><label>Employee</label><select class="inp" name="e">' + DB.employees.map(e => '<option value="' + e.id + '">' + e.name + '</option>').join('') + '</select></div><div class="grid3"><div class="fld"><label>Type</label><select class="inp" name="t">' + LEAVE_TYPES.map(l => '<option value="' + l[0] + '">' + l[1] + '</option>').join('') + '</select></div><div class="fld"><label>From</label><input class="inp" type="date" name="f" value="' + addDays(T0(), 1) + '"></div><div class="fld"><label>To</label><input class="inp" type="date" name="to" value="' + addDays(T0(), 1) + '"></div></div><div class="fld"><label>Reason</label><input class="inp" name="r"></div></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="lvok">Submit</button>' }); $('#lvok', m).onclick = () => { const f = $('#lvf', m); DB.leaves.push({ id: uid('LV'), emp: f.e.value, type: f.t.value, from: f.f.value, to: f.to.value, days: Math.max(1, (new Date(f.to.value) - new Date(f.f.value)) / 864e5 + 1), reason: f.r.value, status: 'Pending' }); notify('Leave request from ' + emp(f.e.value).name, ['owner', 'hr']); saveDB(); closeModal(); toast('Leave filed'); renderApp(CUR.mod, CUR.args); }; }
});
/* ===== HR: shift roster ===== */
const SHIFTS = { AM: '7:00 AM - 4:00 PM', MID: '8:00 AM - 5:00 PM', PM: '10:00 AM - 7:00 PM', OFF: 'Day off' };
VIEWS.roster = (el) => {
    const T = T0(), dw = dowOf(T), sun = addDays(T, -dw);
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDays(sun, i));
    let g = '<div class="h" style="text-align:left">Employee</div>' + days.map(d => '<div class="h' + (d === T ? ' today' : '') + '">' + DOW[dowOf(d)] + ' ' + fdateS(d).split(' ')[1] + '</div>').join('');
    DB.employees.forEach(e => { const r = DB.roster[e.id] || ['OFF', 'AM', 'AM', 'AM', 'AM', 'AM', 'AM']; g += '<div class="dname"><div class="av" style="width:28px;height:28px;font-size:10px">' + initials(e.name) + '</div><div><div class="b small">' + e.name + '</div><div class="xs muted">' + e.dept + '</div></div></div>' + r.map((s, i) => '<div class="cell sh-' + s + '" data-act="shift" data-e="' + e.id + '" data-i="' + i + '">' + s + '</div>').join(''); });
    const cov = days.map((d, i) => DB.employees.filter(e => (DB.roster[e.id] || [])[i] !== 'OFF').length);
    el.innerHTML = pgHead('Shift Roster', 'Tap a cell to change the shift. Staff see their schedule on the time clock.', '<button class="btn" onclick="toast(\'Roster sent to staff by text\')">' + ic('send') + 'Send to staff</button>') +
        '<div class="card mb12 rost"><div class="card-h"><h3>Week of ' + fdate(sun) + '</h3><div class="legend">' + Object.entries(SHIFTS).map(([k, v]) => '<span><span class="bd sh-' + k + '">' + k + '</span>' + v + '</span>').join('') + '</div></div><div class="wk-wrap"><div class="wk" style="grid-template-columns:190px repeat(7,1fr)">' + g + '</div></div></div><div class="card"><div class="card-h"><h3>Staff on duty per day</h3></div>' + ecStackBar(days.map(d => DOW[dowOf(d)]), [{ name: 'On duty', c: PAL.em, data: cov }], { h: 170, stack: false }) + '</div>';
};
ACT.shift = a => { const r = DB.roster[a.dataset.e] = DB.roster[a.dataset.e] || ['OFF', 'AM', 'AM', 'AM', 'AM', 'AM', 'AM']; const k = Object.keys(SHIFTS); r[+a.dataset.i] = k[(k.indexOf(r[+a.dataset.i]) + 1) % k.length]; saveDB(); renderApp('roster', []); };
/* ===== DTR ===== */
function cutoffs() {
    const T = T0(), out = [];
    let d = new Date(T + 'T00:00:00');
    let y = d.getFullYear(), m = d.getMonth(), half = d.getDate() <= 15 ? 1 : 2;
    for (let k = 0; k < 4; k++) {
        const last = new Date(y, m + 1, 0).getDate();
        const from = isoDate(new Date(y, m, half === 1 ? 1 : 16)), to = isoDate(new Date(y, m, half === 1 ? 15 : last));
        out.push({ from, to, label: MON[m] + ' ' + (half === 1 ? '1-15' : '16-' + last) + ', ' + y, current: k === 0 });
        if (half === 2)
            half = 1;
        else {
            half = 2;
            m--;
            if (m < 0) {
                m = 11;
                y--;
            }
        }
    }
    return out;
}
let DTRP = 1, DTRE = '';
const srcBadge = r => r.src === 'No location' ? '<span class="gps-badge" style="background:var(--redL);color:var(--red)">' + ic('alert') + 'No location</span>' : r.src === 'Mobile GPS' ? '<span class="gps-badge" style="background:' + (r.flag ? 'var(--redL);color:var(--red)' : 'var(--blueL);color:var(--blue)') + '">' + ic('pin') + 'GPS' + (r.dist != null ? ' ' + distTxt(r.dist) : '') + '</span>' : '<span class="gps-badge" style="background:var(--soft);color:var(--muted)">' + (r.src || 'Kiosk') + '</span>';
VIEWS.dtr = (el) => {
    const T = T0(), cs = cutoffs(), c = cs[DTRP];
    const today = DB.employees.map(e => ({ e, r: DB.dtr.find(d => d.emp === e.id && d.date === T) }));
    const recs = DB.dtr.filter(d => d.date >= c.from && d.date <= c.to && (!DTRE || d.emp === DTRE)).sort((a, b) => b.date.localeCompare(a.date) || a.emp.localeCompare(b.emp));
    const summ = DB.employees.map(e => { const r = DB.dtr.filter(d => d.emp === e.id && d.date >= c.from && d.date <= c.to); return { e, pres: r.filter(x => x.status === 'Present').length, abs: r.filter(x => x.status === 'Absent').length, late: sum(r, x => x.late || 0), ot: sum(r.filter(x => x.otApproved), x => x.ot), gps: r.filter(x => x.src === 'Mobile GPS').length }; });
    const docs = DB.docdtr.filter(x => x.date === T);
    el.innerHTML = pgHead('Time Records (DTR)', 'From the biometric device, the front desk time clock, or staff phones with GPS. Late, undertime and overtime are computed automatically.', '<button class="btn" data-act="bioimp">' + ic('dl') + 'Import biometric log</button><a class="btn pri" href="#/kiosk" target="_blank">' + ic('clock') + 'Open time clock</a>') +
        '<div class="card mb12"><div class="card-h"><h3>Today, ' + fdate(T) + '</h3><span class="small muted">' + today.filter(x => x.r && x.r.status === 'Present').length + ' of ' + DB.employees.length + ' in' + (docs.length ? ' &middot; ' + docs.length + ' doctor(s) timed in' : '') + '</span></div><div class="grid4">' + today.map(x => '<div class="flex" style="padding:9px;border:1px solid var(--line);border-radius:12px"><div class="av" style="width:32px;height:32px;font-size:11px;background:' + (x.r && x.r.status === 'Present' ? 'var(--em)' : '#9ca3af') + '">' + initials(x.e.name) + '</div><div class="grow"><div class="small b">' + x.e.name + '</div><div class="xs muted">' + (x.r && x.r.status === 'Present' ? 'In ' + ftime(x.r.in) + (x.r.out ? ', out ' + ftime(x.r.out) : '') : x.r ? 'Absent' : 'Not yet in') + '</div></div>' + (x.r && x.r.status === 'Present' ? srcBadge(x.r) : '') + (x.r && x.r.late ? '<span class="bd a">' + x.r.late + 'm</span>' : '') + '</div>').join('') + '</div></div>' +
        '<div class="card"><div class="card-h wrap"><h3>Cut-off summary</h3><div class="flex wrap"><select class="inp" data-chg="dtrp" style="width:auto">' + cs.map((x, i) => '<option value="' + i + '"' + (i === DTRP ? ' selected' : '') + '>' + x.label + (x.current ? ' (current)' : '') + '</option>').join('') + '</select><select class="inp" data-chg="dtre" style="width:auto"><option value="">All employees</option>' + DB.employees.map(e => '<option value="' + e.id + '"' + (DTRE === e.id ? ' selected' : '') + '>' + e.name + '</option>').join('') + '</select></div></div>' +
        table([['Employee'], ['Days present', 'num'], ['Absences', 'num'], ['Late (min)', 'num'], ['Approved OT (hrs)', 'num'], ['GPS punches', 'num']], summ.filter(s => !DTRE || s.e.id === DTRE).map(s => '<tr><td class="b">' + s.e.name + '</td><td class="num">' + s.pres + '</td><td class="num" style="' + (s.abs ? 'color:var(--red)' : '') + '">' + s.abs + '</td><td class="num">' + s.late + '</td><td class="num">' + s.ot + '</td><td class="num">' + s.gps + '</td></tr>')) +
        '<div class="card-h mt16"><h3>Daily logs</h3></div>' + table([['Date'], ['Employee'], ['Time in'], ['Time out'], ['Source'], ['Late'], ['OT'], ['Status']], recs.slice(0, 80).map(d => '<tr><td class="nowrap">' + fdateS(d.date) + ' ' + DOW[dowOf(d.date)] + (HOLIDAYS[d.date] ? ' <span class="bd v">' + (HOLIDAYS[d.date][0] === 'R' ? 'Holiday' : 'Special') + '</span>' : '') + '</td><td>' + emp(d.emp).name + '</td><td>' + ftime(d.in) + '</td><td>' + (d.out ? ftime(d.out) : '-') + '</td><td>' + (d.status === 'Present' ? srcBadge(d) + (d.gps ? ' <button class="btn sm ghost" data-act="dtrmap" data-e="' + d.emp + '" data-d="' + d.date + '">Map</button>' : '') : '') + '</td><td>' + (d.late ? d.late + 'm' : '-') + '</td><td>' + (d.ot ? d.ot + 'h ' + (d.otApproved ? '<span class="bd g">OK</span>' : '<span class="bd a">For approval</span>') : '-') + '</td><td>' + statusBadge(d.status) + '</td></tr>'), { cards: 1 }) + '</div>';
};
Object.assign(ACT, {
    dtrp: a => { DTRP = +a.value; renderApp(CUR.mod, []); }, dtre: a => { DTRE = a.value; renderApp(CUR.mod, []); },
    dtrmap: a => { const r = DB.dtr.find(x => x.emp === a.dataset.e && x.date === a.dataset.d); const g = r.gps, bb = (g.lng - 0.008) + ',' + (g.lat - 0.005) + ',' + (g.lng + 0.008) + ',' + (g.lat + 0.005); const dist = haversine(g.lat, g.lng, CLINIC.lat, CLINIC.lng); modal(emp(r.emp).name + ', ' + fdate(r.date), '<div class="flex mb12 wrap">' + srcBadge(Object.assign({}, r, { dist })) + '<span class="small muted">Time in ' + ftime(r.in) + ' &middot; ' + g.lat.toFixed(5) + ', ' + g.lng.toFixed(5) + ' &middot; ' + distTxt(dist) + ' from ' + CLINIC.address + '</span></div><iframe class="map-frame" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' + bb + '&layer=mapnik&marker=' + g.lat + ',' + g.lng + '"></iframe>', { size: 'lg', foot: '<button class="btn pri" data-close>Close</button>' }); },
    bioimp: () => {
        const sample = () => { const T = T0(), lines = ['BioID,DateTime,Type']; DB.employees.forEach((e, i) => { if (i % 4 === 3)
            return; lines.push(e.bio + ',' + T + ' 07:' + (40 + i * 2) + ':00,IN'); }); return lines.join('\n'); };
        const m = modal('Import biometric log', '<p class="small">Export the attendance log from your biometric device (USB or its software) as CSV or TXT, then upload it here. Employees are matched by their biometric ID.</p><div class="grid2"><div class="fld"><label>File (.csv, .txt, .dat)</label><input class="inp" type="file" id="bfile" accept=".csv,.txt,.dat"></div><div class="fld"><label>Or try a sample</label><button class="btn" id="bsam">' + ic('doc') + 'Load sample log</button></div></div><textarea class="inp mt12" id="btext" rows="7" placeholder="BioID,DateTime,Type"></textarea><div class="small muted mt8">Format: biometric ID, date and time, IN or OUT. Works with ZKTeco and most devices that export attendance logs.</div>', { size: 'lg', foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="bok">Import</button>' });
        $('#bsam', m).onclick = () => { $('#btext', m).value = sample(); };
        $('#bfile', m).onchange = e => { const f = e.target.files[0]; if (!f)
            return; const rd = new FileReader(); rd.onload = () => $('#btext', m).value = rd.result; rd.readAsText(f); };
        $('#bok', m).onclick = () => { let n = 0, skip = 0; $('#btext', m).value.split(/\r?\n/).forEach(l => { const p = l.split(/[,\t]/); if (p.length < 2 || !/\d{4}-\d\d-\d\d/.test(p[1]))
            return; const e = DB.employees.find(x => x.bio === p[0].trim()); if (!e) {
            skip++;
            return;
        } const [dte, tm] = p[1].trim().split(/[ T]/); const mins = +tm.split(':')[0] * 60 + +tm.split(':')[1]; let r = DB.dtr.find(x => x.emp === e.id && x.date === dte); const isOut = /OUT/i.test(p[2] || '') || (r && r.in != null && mins > r.in + 60); if (!r) {
            r = { emp: e.id, date: dte, in: null, out: null, late: 0, ot: 0, status: 'Present', src: 'Biometric' };
            DB.dtr.push(r);
        } if (isOut) {
            r.out = mins;
            r.ot = Math.max(0, Math.floor((mins - 1020) / 60));
        }
        else {
            r.in = mins;
            r.late = Math.max(0, mins - 480);
            r.status = 'Present';
            r.src = 'Biometric';
        } n++; }); audit('Imported biometric log (' + n + ' punches)'); saveDB(); closeModal(); toast(n + ' punches imported' + (skip ? ', ' + skip + ' unknown IDs skipped' : '')); renderApp('dtr', []); };
    }
});
/* ===== Payroll (PH 2026 rates) ===== */
function sssMSC(rate) { return Math.min(35000, Math.max(5000, Math.floor((rate + 250) / 500) * 500)); }
function wtaxSemi(x) {
    const B = [[10417, 0, 0], [16667, 0, .15], [33333, 937.5, .20], [83333, 4270.7, .25], [333333, 16770.7, .30], [Infinity, 91770.7, .35]];
    if (x <= 10417)
        return 0;
    const lo = [10417, 16667, 33333, 83333, 333333];
    for (let i = lo.length - 1; i >= 0; i--)
        if (x > lo[i])
            return +(B[i + 1][1] + (x - lo[i]) * B[i + 1][2]).toFixed(2);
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
    let hol = 0;
    r.filter(x => x.status === 'Present' && HOLIDAYS[x.date]).forEach(x => hol += HOLIDAYS[x.date][0] === 'R' ? daily : daily * 0.3);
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
    if (PAYTAB === 'run')
        body = '<div class="grid3 mb12"><div class="card" style="grid-column:span 2"><div class="card-h"><h3>Net pay by employee</h3></div>' + ecStackBar(rows.map(r => r.e.name.split(' ')[0]), [{ name: 'Net pay', c: PAL.em, data: rows.map(r => Math.round(r.net)) }, { name: 'Deductions', c: PAL.slate, data: rows.map(r => Math.round(r.ded)) }], { money: 1, legend: 1, h: 200 }) + '</div><div class="card"><div class="card-h"><h3>Where gross pay goes</h3></div>' + ecDonut([{ label: 'Net pay', value: tot('net'), c: PAL.em }, { label: 'Gov\'t contributions', value: tot('sss') + tot('phic') + tot('hdmf'), c: PAL.teal }, { label: 'Withholding tax', value: tot('tax'), c: PAL.lime }, { label: 'Loans', value: tot('loans'), c: PAL.deep }], ['Gross', '₱' + Math.round(tot('gross') / 1000) + 'k'], { money: 1, h: 200 }) + '</div></div>' + table([['Employee'], ['Basic', 'num'], ['Absences / late', 'num'], ['OT + holiday', 'num'], ['Gross', 'num'], ['SSS', 'num'], ['PhilHealth', 'num'], ['Pag-IBIG', 'num'], ['Tax', 'num'], ['Loans', 'num'], ['Net pay', 'num'], ['']], rows.map((r, i) => '<tr><td class="b nowrap">' + r.e.name + '<div class="xs muted">' + r.days + ' days</div></td><td class="num">' + peso(r.basic) + '</td><td class="num" style="color:var(--red)">' + (r.abs + r.late ? '- ' + peso(r.abs + r.late) : '-') + '</td><td class="num" style="color:var(--em)">' + (r.ot + r.hol ? '+ ' + peso(r.ot + r.hol) : '-') + '</td><td class="num b">' + peso(r.gross) + '</td><td class="num">' + peso(r.sss) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num">' + peso(r.tax) + '</td><td class="num">' + (r.loans ? peso(r.loans) : '-') + '</td><td class="num bb">' + peso(r.net) + '</td><td><button class="btn sm" data-act="slip" data-i="' + i + '">Payslip</button></td></tr>').concat(['<tr style="background:var(--soft)"><td class="bb">Total</td><td class="num b">' + peso(tot('basic')) + '</td><td class="num">' + peso(tot('abs') + tot('late')) + '</td><td class="num">' + peso(tot('ot') + tot('hol')) + '</td><td class="num bb">' + peso(tot('gross')) + '</td><td class="num">' + peso(tot('sss')) + '</td><td class="num">' + peso(tot('phic')) + '</td><td class="num">' + peso(tot('hdmf')) + '</td><td class="num">' + peso(tot('tax')) + '</td><td class="num">' + peso(tot('loans')) + '</td><td class="num bb">' + peso(tot('net')) + '</td><td></td></tr>'])) + '<p class="xs muted mt8">2026 rates: SSS 5% employee share of MSC (₱5,000 to ₱35,000), PhilHealth 2.5% (₱10,000 floor, ₱100,000 ceiling), Pag-IBIG 2% up to ₱200 a month, split across two cut-offs. Withholding tax per the BIR semi-monthly table. Daily rate = monthly x 12 / 313. OT 125%, regular holiday worked +100%, special day worked +30%, night differential +10% from 10 PM to 6 AM.</p>';
    if (PAYTAB === 'gov')
        body = table([['Employee'], ['SSS (EE)', 'num'], ['SSS (ER + EC)', 'num'], ['PhilHealth (EE)', 'num'], ['PhilHealth (ER)', 'num'], ['Pag-IBIG (EE)', 'num'], ['Pag-IBIG (ER)', 'num']], rows.map(r => '<tr><td class="b">' + r.e.name + '</td><td class="num">' + peso(r.sss) + '</td><td class="num">' + peso(r.er.sss) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num">' + peso(r.er.phic) + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num">' + peso(r.er.hdmf) + '</td></tr>')) + '<p class="small mt12">Employer share this cut-off: <b>' + peso(erTot) + '</b>. See Gov\'t Reports for monthly remittance summaries.</p>';
    if (PAYTAB === '13th') {
        const y = new Date().getFullYear();
        body = table([['Employee'], ['Months worked in ' + y, 'num'], ['Basic earned', 'num'], ['13th month pay', 'num']], DB.employees.map(e => { const st = e.hired > y + '-01-01' ? new Date(e.hired) : new Date(y, 0, 1); const mo = Math.min(12, (new Date().getMonth() - st.getMonth()) + (new Date().getFullYear() - st.getFullYear()) * 12 + 1); const earned = e.rate * mo; return '<tr><td class="b">' + e.name + '</td><td class="num">' + mo + '</td><td class="num">' + peso(earned) + '</td><td class="num bb">' + peso(earned / 12) + '</td></tr>'; })) + '<p class="xs muted mt8">13th month pay = total basic salary earned in the year / 12 (PD 851). Due on or before December 24. Tax-exempt up to ₱90,000.</p>';
    }
    el.innerHTML = pgHead('Payroll', 'Computed from time records, approved overtime, holidays, loans and 2026 government rates.', '<select class="inp" data-chg="payp" style="width:auto">' + cs.map((x, i) => '<option value="' + i + '"' + (i === PAYP ? ' selected' : '') + '>' + x.label + (x.current ? ' (in progress)' : '') + '</option>').join('') + '</select><button class="btn" data-act="paycsv">' + ic('dl') + 'Bank file / Excel</button>' + (posted ? '<span class="bd g" style="padding:8px 12px">Posted ' + fdate(posted.date) + '</span>' : '<button class="btn pri" data-act="paypost"' + (c.current ? ' disabled title="Cut-off not finished"' : '') + '>' + ic('check') + 'Approve and post</button>')) +
        '<div class="grid4 mb12 kgrid">' + [['Gross pay', tot('gross')], ['Deductions', tot('ded')], ['Net pay', tot('net')], ['Employer contributions', erTot]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + Math.round(k[1]) + '" data-fmt="peso">0</div></div>').join('') + '</div><div class="card fill">' + tabs + body + '</div>';
    ACT._payrows = rows;
    ACT._payc = c;
};
Object.assign(ACT, {
    payp: a => { PAYP = +a.value; renderApp('payroll', []); },
    paytab: a => { PAYTAB = a.dataset.t; renderApp('payroll', []); },
    paypost: () => { const c = ACT._payc; DB.payruns.push({ key: c.from + '_' + c.to, date: T0(), by: ME.name, net: sum(ACT._payrows, r => r.net) }); DB.employees.forEach(e => e.loans.forEach(l => l.bal = Math.max(0, l.bal - l.per))); audit('Posted payroll ' + c.label); saveDB(); toast('Payroll posted. Payslips are ready.'); renderApp('payroll', []); },
    paycsv: () => dlCsv([['Employee No', 'Name', 'Gross', 'SSS', 'PhilHealth', 'PagIBIG', 'Tax', 'Loans', 'Net']].concat(ACT._payrows.map(r => [r.e.no, '"' + r.e.name + '"', r.gross.toFixed(2), r.sss.toFixed(2), r.phic.toFixed(2), r.hdmf.toFixed(2), r.tax.toFixed(2), r.loans.toFixed(2), r.net.toFixed(2)])), 'Vitalis-payroll-' + ACT._payc.from + '.csv'),
    slip: a => {
        const r = ACT._payrows[+a.dataset.i], c = ACT._payc, e = r.e;
        const line = (l, v, neg) => '<tr><td>' + l + '</td><td style="text-align:right">' + (neg ? '- ' : '') + peso(v) + '</td></tr>';
        modal('Payslip', '<div id="psl" class="paper-wrap"><div class="doc-paper">' + clinicHead('Payslip &middot; ' + c.label) + '<table style="margin-bottom:10px"><tr><td>Employee: <b>' + e.name + '</b></td><td>No.: <b>' + e.no + '</b></td></tr><tr><td>Position: ' + e.position + '</td><td>Days worked: ' + r.days + '</td></tr></table><div style="display:grid;grid-template-columns:1fr 1fr;gap:18px"><div><b>Earnings</b><table>' + line('Basic pay (semi-monthly)', r.basic) + (r.ot ? line('Overtime (' + r.otH + ' hrs)', r.ot) : '') + (r.hol ? line('Holiday pay', r.hol) : '') + (r.abs ? line('Absences', r.abs, 1) : '') + (r.late ? line('Late / undertime', r.late, 1) : '') + '<tr><td><b>Gross pay</b></td><td style="text-align:right"><b>' + peso(r.gross) + '</b></td></tr></table></div><div><b>Deductions</b><table>' + line('SSS', r.sss) + line('PhilHealth', r.phic) + line('Pag-IBIG', r.hdmf) + line('Withholding tax', r.tax) + (r.loans ? line('Loans / cash advance', r.loans) : '') + '<tr><td><b>Total deductions</b></td><td style="text-align:right"><b>' + peso(r.ded) + '</b></td></tr></table></div></div><div style="margin-top:14px;background:#f0fdf4;border-radius:8px;padding:12px;display:flex;justify-content:space-between;font-size:16px"><b>Net pay</b><b>' + peso(r.net) + '</b></div><div class="ft"><div class="sigl">Prepared by</div><div class="sigl">Received by</div></div></div></div>', { size: 'xl', foot: '<button class="btn" data-close>Close</button><button class="btn" onclick="toast(\'Payslip emailed to employee\')">' + ic('send') + 'Email</button><button class="btn pri" onclick="printEl(\'#psl .doc-paper\')">' + ic('print') + 'Print / PDF</button>' });
    }
});
/* ===== HR: government reports ===== */
let GOVTAB = 'sss';
VIEWS.govreports = (el) => {
    const cs = cutoffs(), mrows = DB.employees.map(e => { const a = computePay(e, cs[1]), b = computePay(e, cs[2]); return { e, sss: a.sss + b.sss, sssER: a.er.sss + b.er.sss, phic: a.phic + b.phic, hdmf: a.hdmf + b.hdmf, tax: a.tax + b.tax, gross: a.gross + b.gross }; });
    const mo = cs[1].label.split(' ')[0] + ' ' + cs[1].label.split(', ')[1];
    const tabs = '<div class="tabs">' + [['sss', 'SSS (R-3)'], ['phic', 'PhilHealth (RF-1)'], ['hdmf', 'Pag-IBIG (MCRF)'], ['bir', 'BIR 1601-C'], ['2316', 'BIR 2316 (annual)']].map(t => '<button class="tab' + (GOVTAB === t[0] ? ' on' : '') + '" data-act="govtab" data-t="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    let b = '';
    if (GOVTAB === 'sss')
        b = table([['Employee'], ['SSS no.'], ['MSC', 'num'], ['EE share', 'num'], ['ER share + EC', 'num'], ['Total', 'num']], mrows.map(r => '<tr><td class="b">' + r.e.name + '</td><td>' + r.e.sss + '</td><td class="num">' + peso0(sssMSC(r.e.rate)) + '</td><td class="num">' + peso(r.sss) + '</td><td class="num">' + peso(r.sssER) + '</td><td class="num b">' + peso(r.sss + r.sssER) + '</td></tr>'));
    if (GOVTAB === 'phic')
        b = table([['Employee'], ['PhilHealth no.'], ['Basic salary', 'num'], ['EE share', 'num'], ['ER share', 'num'], ['Total', 'num']], mrows.map(r => '<tr><td class="b">' + r.e.name + '</td><td>' + r.e.phic + '</td><td class="num">' + peso(r.e.rate) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num">' + peso(r.phic) + '</td><td class="num b">' + peso(r.phic * 2) + '</td></tr>'));
    if (GOVTAB === 'hdmf')
        b = table([['Employee'], ['Pag-IBIG MID'], ['EE share', 'num'], ['ER share', 'num'], ['Total', 'num']], mrows.map(r => '<tr><td class="b">' + r.e.name + '</td><td>' + r.e.hdmf + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num">' + peso(r.hdmf) + '</td><td class="num b">' + peso(r.hdmf * 2) + '</td></tr>'));
    if (GOVTAB === 'bir')
        b = table([['Employee'], ['TIN'], ['Gross compensation', 'num'], ['Taxable', 'num'], ['Tax withheld', 'num']], mrows.map(r => '<tr><td class="b">' + r.e.name + '</td><td>' + r.e.tin + '</td><td class="num">' + peso(r.gross) + '</td><td class="num">' + peso(r.gross - r.sss - r.phic - r.hdmf) + '</td><td class="num b">' + peso(r.tax) + '</td></tr>')) + '<p class="small mt12">Total tax withheld for ' + mo + ': <b>' + peso(sum(mrows, r => r.tax)) + '</b>. File and pay BIR Form 1601-C on or before the 10th of the following month.</p>';
    if (GOVTAB === '2316')
        b = table([['Employee'], ['Gross (YTD est.)', 'num'], ['Non-taxable 13th month', 'num'], ['Contributions', 'num'], ['Tax withheld (est.)', 'num']], mrows.map(r => '<tr><td class="b">' + r.e.name + '</td><td class="num">' + peso(r.e.rate * 12) + '</td><td class="num">' + peso(Math.min(90000, r.e.rate)) + '</td><td class="num">' + peso((r.sss + r.phic + r.hdmf) * 12) + '</td><td class="num b">' + peso(r.tax * 12) + '</td></tr>')) + '<p class="small mt12">BIR Form 2316 is given to each employee on or before January 31.</p>';
    el.innerHTML = pgHead('Government Reports', 'Monthly remittance summaries ready for SSS, PhilHealth, Pag-IBIG and BIR. Period: ' + mo + '.', '<button class="btn" data-act="govcsv">' + ic('dl') + 'Export to Excel</button>') +
        '<div class="grid4 mb12 kgrid">' + [['SSS remittance', sum(mrows, r => r.sss + r.sssER)], ['PhilHealth remittance', sum(mrows, r => r.phic * 2)], ['Pag-IBIG remittance', sum(mrows, r => r.hdmf * 2)], ['BIR tax withheld', sum(mrows, r => r.tax)]].map(k => '<div class="card kpi"><div class="lbl">' + k[0] + '</div><div class="val" data-count="' + Math.round(k[1]) + '" data-fmt="peso">0</div></div>').join('') + '</div><div class="card fill">' + tabs + b + '</div>';
    ACT._gov = mrows;
};
Object.assign(ACT, { govtab: a => { GOVTAB = a.dataset.t; renderApp('govreports', []); }, govcsv: () => dlCsv([['Employee', 'SSS EE', 'SSS ER', 'PhilHealth EE', 'PhilHealth ER', 'PagIBIG EE', 'PagIBIG ER', 'Tax']].concat(ACT._gov.map(r => ['"' + r.e.name + '"', r.sss.toFixed(2), r.sssER.toFixed(2), r.phic.toFixed(2), r.phic.toFixed(2), r.hdmf.toFixed(2), r.hdmf.toFixed(2), r.tax.toFixed(2)])), 'Vitalis-gov-remittance.csv') });
/* ===== HR: discipline & evaluation ===== */
VIEWS.relations = (el) => {
    const avg = e => { const x = DB.evals.find(v => v.emp === e.id); return x ? sum(x.scores) / x.scores.length : 0; };
    el.innerHTML = pgHead('Discipline & Evaluation', 'Due process records (two-notice rule), performance reviews and training.', '<button class="btn" data-act="dcnew">' + ic('plus') + 'New incident</button>') +
        '<div class="grid2 mb12"><div class="card"><div class="card-h"><h3>Performance scores</h3><span class="sub">' + (DB.evals[0] || {}).period + ', out of 5</span></div>' + ecHBar(DB.employees.map(e => e.name), DB.employees.map(e => +avg(e).toFixed(1)), { c: PAL.em, lw: 130, h: 250, max: 5 }) + '</div><div class="card"><div class="card-h"><h3>Team average by area</h3></div>' + ecRadar(['Quality of work', 'Attendance', 'Teamwork', 'Patient care', 'Compliance'], [{ name: 'Team', value: [0, 1, 2, 3, 4].map(i => +(sum(DB.evals, v => v.scores[i]) / DB.evals.length).toFixed(2)) }], { h: 250 }) + '</div></div>' +
        '<div class="grid2"><div class="card"><div class="card-h"><h3>Disciplinary cases</h3></div>' + table([['Employee'], ['Issue'], ['Stage'], ['', 'right']], DB.discipline.map(d => '<tr><td class="b">' + emp(d.emp).name + '<div class="xs muted">' + fdate(d.date) + '</div></td><td class="small">' + esc(d.issue) + '</td><td><div class="step-dots">' + [1, 2, 3, 4].map(i => '<i class="' + (i <= d.stage ? 'f' : '') + '"></i>').join('') + '</div><div class="xs muted">' + DUE[d.stage - 1] + '</div></td><td class="right">' + (d.stage < 4 ? '<button class="btn sm" data-act="dcnext" data-id="' + d.id + '">Next step</button>' : '<span class="bd g">Closed</span>') + '</td></tr>'), { cards: 1 }) + '</div><div class="card"><div class="card-h"><h3>Training and CPE</h3></div>' + table([['Employee'], ['Training'], ['Units', 'num'], ['Date']], DB.training.map(t => '<tr><td class="b">' + emp(t.emp).name + '</td><td class="small">' + esc(t.title) + '</td><td class="num">' + t.units + '</td><td class="small">' + fdate(t.date) + '</td></tr>')) + '</div></div>';
};
Object.assign(ACT, {
    dcnext: a => { const d = DB.discipline.find(x => x.id === a.dataset.id); d.stage++; audit('Discipline case moved to: ' + DUE[d.stage - 1]); saveDB(); toast(DUE[d.stage - 1]); renderApp('relations', []); },
    dcnew: () => { const m = modal('New incident report', '<form id="dcf" class="vcol"><div class="fld"><label>Employee</label><select class="inp" name="e">' + DB.employees.map(e => '<option value="' + e.id + '">' + e.name + '</option>').join('') + '</select></div><div class="fld"><label>Incident</label><textarea class="inp" name="i" rows="3" required></textarea></div><p class="xs muted">A notice to explain is issued, giving the employee at least 5 calendar days to respond.</p></form>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="dcok">Issue notice to explain</button>' }); $('#dcok', m).onclick = () => { const f = $('#dcf', m); if (!f.reportValidity())
        return; DB.discipline.unshift({ id: uid('DC'), emp: f.e.value, date: T0(), issue: f.i.value, stage: 1 }); audit('Issued notice to explain to ' + emp(f.e.value).name); saveDB(); closeModal(); toast('Notice to explain issued'); renderApp('relations', []); }; }
});
/* ===== Audit log ===== */
VIEWS.audit = (el) => {
    el.innerHTML = pgHead('Audit Log', 'Every sign-in, change, payment and release is recorded with who and when.', '') + '<div class="card"><input class="inp mb12" placeholder="Filter by user or action" data-inp="audq"><div id="audl"></div></div>';
    const draw = q => $('#audl').innerHTML = table([['When'], ['User'], ['Action']], DB.audit.filter(a => (a.user + ' ' + a.act).toLowerCase().includes(q.toLowerCase())).slice(0, 150).map(a => '<tr><td class="nowrap small">' + new Date(a.t).toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + '</td><td class="b">' + esc(a.user) + '</td><td>' + esc(a.act) + '</td></tr>'), { cards: 1 });
    ACT.audq = a => draw(a.value);
    draw('');
};
/* ===== Settings ===== */
VIEWS.settings = (el) => {
    const owner = ME.role === 'owner';
    const perm = Object.keys(ROLE_MODS).map(r => '<tr><td class="b">' + ({ owner: 'Owner', frontdesk: 'Front desk / cashier', doctor: 'Doctor', medtech: 'Medical technologist', radtech: 'Radiologic technologist', pharmacist: 'Pharmacist', hr: 'HR and payroll' }[r]) + '</td><td class="small">' + ROLE_MODS[r].filter(m => m !== 'settings').map(m => modMeta(m)[1]).join(', ') + '</td></tr>').join('');
    el.innerHTML = pgHead('Settings', '', '') + '<div class="grid2">' +
        '<div class="card"><div class="card-h"><h3>Appearance</h3></div><div class="flex between"><span>Dark mode</span><button class="btn" data-act="dark">' + ic(DB.dark ? 'sun' : 'moon') + (DB.dark ? 'Switch to light' : 'Switch to dark') + '</button></div><div class="flex between mt12"><span>Sidebar</span><span class="small muted">Drag the sidebar edge to resize. Narrow it for icons only.</span></div></div>' +
        '<div class="card" style="grid-column:1/-1"><div class="card-h"><h3>Charts</h3><span class="sub">Applies to every chart in the system</span></div><div class="grid3"><div class="fld"><label>Chart style (trends)</label><select class="inp" data-chg="chartset" data-k="style">' + CHART_STYLES.map(x => '<option value="' + x[0] + '"' + (chartPrefs().style === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></div><div class="fld"><label>Mix charts (shares)</label><select class="inp" data-chg="chartset" data-k="mix">' + MIX_STYLES.map(x => '<option value="' + x[0] + '"' + (chartPrefs().mix === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></div><div class="fld"><label>Color palette</label><select class="inp" data-chg="chartset" data-k="pal">' + Object.entries(PALETTES).map(([k, p]) => '<option value="' + k + '"' + (chartPrefs().pal === k ? ' selected' : '') + '>' + p.name + '</option>').join('') + '</select></div></div><div class="flex wrap mt12" style="gap:14px">' + [['clinic', 'Clinic'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics'], ['pharmacy', 'Pharmacy']].map(([k, n]) => '<span class="flex small"><i class="dot" style="width:12px;height:12px;background:' + PAL[k][0] + '"></i>' + n + '</span>').join('') + '</div><div class="grid2 mt12"><div class="card" style="box-shadow:none"><div class="card-h"><h3>Preview: trend</h3></div>' + ecStackBar(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], [['clinic', 'Clinic'], ['lab', 'Laboratory'], ['imaging', 'Diagnostics'], ['pharmacy', 'Pharmacy']].map(([k, n], i) => ({ name: n, c: PAL[k], data: [18, 21, 17, 24, 22, 28].map(v => v * 1000 - i * 3500 + (i * 977) % 2500) })), { money: 1, h: 200 }) + '</div><div class="card" style="box-shadow:none"><div class="card-h"><h3>Preview: mix</h3></div>' + ecDonut([['clinic', 'Clinic', 28], ['lab', 'Laboratory', 23], ['imaging', 'Diagnostics', 32], ['pharmacy', 'Pharmacy', 17]].map(x => ({ label: x[1], value: x[2] * 1000, c: PAL[x[0]] })), ['Total', '₱100k'], { money: 1, legend: 1, h: 200 }) + '</div></div></div>' +
        '<div class="card"><div class="card-h"><h3>Install on your phone</h3></div><div class="small"><b>iPhone (Safari):</b> tap Share, then Add to Home Screen.<br><b>Android (Chrome):</b> tap the menu, then Install app.<br><span class="muted">Vitalis then opens like an app, full screen. Doctors and staff using their own phone time in with GPS.</span></div></div>' +
        (owner ? '<div class="card"><div class="card-h"><h3>Clinic profile</h3></div><dl class="kv">' + [['Name', CLINIC.name], ['Address', CLINIC.address], ['GPS location', CLINIC.lat + ', ' + CLINIC.lng + ' (time-in radius ' + CLINIC.fence + ' m)'], ['Phone', CLINIC.phone], ['Email', CLINIC.email], ['Hours', CLINIC.hours], ['Branches', 'Main Branch']].map(r => '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>').join('') + '</dl></div>' +
            '<div class="card"><div class="card-h"><h3>Queue TV video</h3></div><div class="fld"><label>YouTube link</label><div class="flex"><input class="inp" id="ytl" value="https://www.youtube.com/watch?v=' + CLINIC.youtube + '"><button class="btn" data-act="ytsave">Save</button></div></div><p class="xs muted mt8">Plays on the left 70% of the TV. Paste any YouTube video link.</p></div>' +
            '<div class="card"><div class="card-h"><h3>Roles and access</h3></div>' + table([['Role'], ['Can open']], [perm]) + '</div>' +
            '<div class="card"><div class="card-h"><h3>Services and prices</h3><span class="sub">Applies to new bills and the website</span></div>' + table([['Code'], ['Service'], ['Price', 'num']], DB.services.map(s => '<tr><td class="b">' + s.code + '</td><td class="small">' + s.name + '</td><td class="num"><input class="inp" type="number" value="' + s.price + '" style="width:100px;text-align:right;padding:5px 8px" data-chg="price" data-id="' + s.id + '"></td></tr>'), { maxh: '320px' }) + '</div>' : '') +
        '<div class="card"><div class="card-h"><h3>Demo data</h3></div><p class="small muted">Puts all sample data back to the start of the demo.</p><button class="btn danger" data-act="reset">' + ic('refresh') + 'Reset demo data</button></div>' +
        '<div class="card"><div class="card-h"><h3>About</h3></div><p class="small">Vitalis Health Station system, version V1.1.4 (demo).<br>Built by <a href="https://ledgerays.pages.dev/" target="_blank" rel="noopener">LedgeRays Systems</a>.</p></div></div>';
};
Object.assign(ACT, {
    chartset: a => { DB.chart = Object.assign({ style: 'line', mix: 'donut', pal: 'clear' }, DB.chart || {}); DB.chart[a.dataset.k] = a.value; applyPalette(); saveDB(); toast('Chart setting saved'); renderApp(CUR.mod, CUR.args); },
    price: a => { const s = svc(a.dataset.id); s.price = +a.value; audit('Changed price of ' + s.name + ' to ' + peso(s.price)); saveDB(); toast('Price updated'); },
    ytsave: () => { const v = $('#ytl').value, m = v.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/); if (!m)
        return toast('Paste a valid YouTube link'); CLINIC.youtube = m[1]; DB.youtube = m[1]; saveDB(); toast('TV video updated'); },
    reset: () => { const m = modal('Reset demo data?', '<p>All changes made during the demo will be cleared and the sample data restored.</p>', { foot: '<button class="btn" data-close>Cancel</button><button class="btn pri" id="rsok">Reset</button>' }); $('#rsok', m).onclick = () => { resetDB(); closeModal(); toast('Demo data reset'); renderApp(CUR.mod, CUR.args); }; }
});

"use strict";
/* ===== Role dashboards (front desk, lab, diagnostics, pharmacy) ===== */
function kpiS(lbl, val, sub, icn, col, link, fmt) { return '<a class="card kpi" href="#/app/' + link + '" style="color:inherit"><div class="ic" style="background:' + col + '1f;color:' + col + '">' + ic(icn) + '</div><div class="lbl">' + lbl + '</div><div class="val" data-count="' + val + '"' + (fmt ? ' data-fmt="peso"' : '') + '>0</div><div class="sub">' + sub + '</div></a>'; }
function greet() { const h = new Date().getHours(); return 'Good ' + (h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening') + ', ' + ME.name.split(' ')[0]; }
function last7() { const o = []; for (let i = -6; i <= 0; i++) {
    const d = addDays(T0(), i);
    if (dowOf(d) !== 0)
        o.push(d);
} return o; }
VIEWS.home = (el) => {
    const T = T0(), tv = todayVisits(), R = rngFactory(T.length + ME.u.length);
    if (ME.role === 'frontdesk') {
        const st = s => tv.filter(v => v.status === s).length;
        const paid = DB.bills.filter(b => b.date === T), coll = sum(paid, b => sum(b.payers, p => p.amount));
        const hrs = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
        const byHr = hrs.map(h => tv.filter(v => { const r = parseRange(v.time + ' - ' + v.time); return r && Math.floor(r[0] / 60) === h; }).length + DB.appts.filter(a => a.date === T && a.status === 'Booked' && (parseRange(a.time + ' - ' + a.time) || [0])[0] / 60 >= h && (parseRange(a.time + ' - ' + a.time) || [0])[0] / 60 < h + 1).length);
        const payer = {};
        tv.forEach(v => payer[v.payer] = (payer[v.payer] || 0) + 1);
        const ap = DB.appts.filter(a => a.date === T && a.status === 'Booked');
        const docs = DB.doctors.filter(d => d.dept === 'clinic' && d.sched[dowOf(T)]);
        el.innerHTML = pgHead(greet(), 'Front desk overview for ' + DOW[new Date().getDay()] + ', ' + fdate(T) + '.', '<a class="btn" href="#/tvdisplay" target="_blank">' + ic('tv') + 'TV display</a><a class="btn pri" href="#/app/frontdesk">' + ic('plus') + 'Open queue</a>') +
            '<div class="grid4 mb12 kgrid">' + kpiS('Waiting', st('Waiting'), 'In the clinic queue', 'users', '#d97706', 'frontdesk') + kpiS('Booked, not arrived', ap.length, 'Check in when they arrive', 'cal', PAL.lab[0], 'appointments') + kpiS('Waiting for payment', st('For billing'), 'Open Billing', 'receipt', PAL.pharmacy[0], 'billing') + kpiS('Collected today', coll, paid.length + ' bills paid', 'cash', PAL.clinic[0], 'billing', 1) + '</div>' +
            '<div class="grid3 mb12"><div class="card" style="grid-column:span 2"><div class="card-h"><h3>Patients by hour</h3><span class="sub">Arrived and booked today</span></div>' + ecStackBar(hrs.map(h => ftime(h * 60).replace(':00', '')), [{ name: 'Patients', c: PAL.lab, data: byHr }], { h: 220, style: 'grouped' }) + '</div><div class="card"><div class="card-h"><h3>How patients pay</h3></div>' + ecDonut(Object.entries(payer).map(([k, v], i) => ({ label: k, value: v, c: [SERIES_COLORS[i], SERIES_COLORS[i]] })), ['Today', tv.length + ' pts'], { legend: 1, h: 220 }) + '</div></div>' +
            '<div class="grid2"><div class="card"><div class="card-h"><h3>Next appointments</h3><a class="small" href="#/app/appointments">All</a></div><div class="agenda">' + (ap.length ? ap.map(a => '<div class="slot-row"><span class="tm">' + a.time + '</span><div><div class="b small">' + esc(a.name) + '</div><div class="xs muted">' + (a.doc ? doc(a.doc).name : 'Lab / diagnostics') + '</div></div><button class="btn sm pri" data-act="checkin" data-id="' + a.id + '">Check in</button></div>').join('') : '<div class="muted small">No more bookings today.</div>') + '</div></div>' +
            '<div class="card"><div class="card-h"><h3>Doctors today</h3><a class="small" href="#/app/schedule">Schedule</a></div><div class="list">' + docs.map(d => { const q = tv.filter(v => v.doc === d.id && v.status === 'Waiting').length; return '<div class="li"><div class="av" style="width:30px;height:30px;font-size:11px;background:' + d.color + '">' + initials(d.name) + '</div><div class="grow"><div class="b small">' + d.name + '</div><div class="xs muted">' + d.short + ' &middot; ' + d.sched[dowOf(T)] + '</div></div>' + (d.blocked.includes(T) ? '<span class="bd r">Out</span>' : '<span class="bd ' + (q ? 'a' : 'g') + '">' + q + ' waiting</span>') + '</div>'; }).join('') + '</div></div></div>';
        return;
    }
    if (ME.role === 'medtech' || ME.role === 'radtech') {
        const dept = ME.role === 'medtech' ? 'lab' : 'imaging', items = dept === 'lab' ? labItems() : imgItems();
        const work = items.filter(x => ['Ordered', 'In progress'].includes(x.it.status)), sign = items.filter(x => x.it.status === 'For sign-off'), rel = items.filter(x => x.it.status === 'Released' && x.v.date === T);
        const days = last7(), vol = days.map(d => items.filter(x => x.v.date === d).length + (d === T ? 0 : Math.round(14 + R() * 12)));
        const tat = days.map(() => Math.round(dept === 'lab' ? 55 + R() * 40 : 35 + R() * 30));
        const byTest = {};
        items.forEach(x => byTest[x.it.svc] = (byTest[x.it.svc] || 0) + 1);
        const tests = Object.entries(byTest).sort((a, b) => b[1] - a[1]).slice(0, 6);
        const cons = DB.items.filter(i => i.kind === 'cons' && i.dept === (dept === 'lab' ? 'Laboratory' : 'Diagnostics'));
        const eq = DB.equipment.filter(e => e.dept === (dept === 'lab' ? 'Laboratory' : 'Diagnostics'));
        el.innerHTML = pgHead(greet(), (dept === 'lab' ? 'Laboratory' : 'Diagnostics') + ' overview for today.', '<a class="btn pri" href="#/app/' + dept + '">' + ic(dept === 'lab' ? 'flask' : 'scan') + 'Open worklist</a>') +
            '<div class="grid4 mb12 kgrid">' + kpiS('Worklist', work.length, 'Ordered and in progress', 'list', '#d97706', dept) + kpiS('For sign-off', sign.length, dept === 'lab' ? 'Waiting for pathologist' : 'Waiting for radiologist', 'checkc', PAL.lab[0], 'results') + kpiS('Released today', rel.length, 'Visible to patients online', 'doc', PAL.clinic[0], 'results') + kpiS('Avg turnaround', tat[tat.length - 1], 'minutes, request to result', 'clock', PAL.pharmacy[0], dept) + '</div>' +
            '<div class="grid2 mb12"><div class="card"><div class="card-h"><h3>Tests per day</h3><span class="sub">Last 7 days</span></div>' + ecArea(days.map(fdateS), vol, { color: PAL.lab[0], name: 'Tests', h: 210, avg: 1 }) + '</div><div class="card"><div class="card-h"><h3>Turnaround time (minutes)</h3><span class="sub">Target ' + (dept === 'lab' ? 120 : 60) + ' min</span></div>' + ecArea(days.map(fdateS), tat, { color: PAL.clinic[0], name: 'Minutes', h: 210 }) + '</div></div>' +
            '<div class="grid3"><div class="card"><div class="card-h"><h3>Most requested</h3></div>' + ecHBar(tests.map(t => svc(t[0]).name), tests.map(t => t[1]), { c: PAL.lab, lw: 140, h: 220 }) + '</div><div class="card"><div class="card-h"><h3>Consumables</h3><a class="small" href="#/app/inventory">Inventory</a></div><div class="list">' + cons.map(c => { const s = stockOf(c); return '<div class="li"><div class="grow small b">' + c.name + '<div class="pbar mt8"><i style="width:' + Math.min(100, s / (c.reorder * 3) * 100) + '%;background:' + (s <= c.reorder ? 'var(--red)' : 'var(--em)') + '"></i></div></div><span class="' + (s <= c.reorder ? 'bd r' : 'small muted') + '">' + s + ' ' + c.unit + '</span></div>'; }).join('') + '</div></div><div class="card"><div class="card-h"><h3>Equipment</h3><a class="small" href="#/app/equipment">All</a></div><div class="list">' + eq.map(e => { const st = e.next < T ? 'Overdue' : e.next <= addDays(T, 14) ? 'Calibration due' : 'Operational'; return '<div class="li"><div class="grow small"><b>' + e.name + '</b><div class="xs muted">Next calibration ' + fdate(e.next) + '</div></div>' + statusBadge(st) + '</div>'; }).join('') + '</div></div></div>';
        return;
    }
    if (ME.role === 'pharmacist') {
        const days = last7(), sales = days.map(d => d === T ? sum(DB.sales.filter(s => s.date === d), s => s.total) : Math.round(6500 + R() * 5500));
        const rxq = DB.visits.filter(v => v.rx.length && v.rx.some(r => !r.disp) && v.date >= addDays(T, -1));
        const sold = {};
        DB.moves.length || seedMoves();
        DB.moves.filter(m => m.qty < 0 && item(m.item).kind === 'med').forEach(m => sold[m.item] = (sold[m.item] || 0) - m.qty);
        const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 6);
        const exp = nearExpiry(90).filter(x => x.i.kind === 'med');
        const low = lowStock().filter(i => i.kind === 'med');
        el.innerHTML = pgHead(greet(), 'Pharmacy overview for today.', '<a class="btn" href="#/app/inventory">' + ic('box') + 'Inventory</a><a class="btn pri" href="#/app/pharmacy">' + ic('pill') + 'Open pharmacy</a>') +
            '<div class="grid4 mb12 kgrid">' + kpiS('Sales today', sales[sales.length - 1], DB.sales.filter(s => s.date === T).length + ' transactions', 'cash', PAL.clinic[0], 'pharmacy', 1) + kpiS('Prescriptions to fill', rxq.length, 'From the clinic', 'pill', '#d97706', 'pharmacy') + kpiS('Low stock', low.length, 'At or below reorder level', 'box', '#dc2626', 'inventory') + kpiS('Expiring in 90 days', exp.length, 'Batches to sell first', 'alert', PAL.pharmacy[0], 'inventory') + '</div>' +
            '<div class="grid3 mb12"><div class="card" style="grid-column:span 2"><div class="card-h"><h3>Sales per day</h3><span class="sub">Last 7 days</span></div>' + ecArea(days.map(fdateS), sales, { color: PAL.clinic[0], name: 'Sales', money: 1, h: 220, avg: 1 }) + '</div><div class="card"><div class="card-h"><h3>Top medicines (30 days)</h3></div>' + ecHBar(top.map(t => item(t[0]).name), top.map(t => t[1]), { c: PAL.pharmacy, lw: 140, h: 220 }) + '</div></div>' +
            '<div class="grid2"><div class="card"><div class="card-h"><h3>Low stock</h3><a class="small" href="#/app/purchasing">Order</a></div>' + table([['Medicine'], ['Stock', 'num'], ['Reorder at', 'num']], low.map(i => '<tr><td class="b">' + i.name + '</td><td class="num"><span class="bd r">' + stockOf(i) + '</span></td><td class="num">' + i.reorder + '</td></tr>'), { empty: 'All stocked.' }) + '</div><div class="card"><div class="card-h"><h3>Expiring soon</h3></div>' + table([['Medicine'], ['Lot'], ['Expiry'], ['Qty', 'num']], exp.map(x => '<tr><td class="b">' + x.i.name + '</td><td>' + x.b.lot + '</td><td>' + fdate(x.b.exp) + '</td><td class="num">' + x.b.qty + '</td></tr>'), { empty: 'Nothing expiring soon.' }) + '</div></div>';
        return;
    }
    go('#/app/' + ROLE_MODS[ME.role][1]);
};

"use strict";
/* ===== Boot ===== */
document.addEventListener('submit', e => e.preventDefault(), true);
loadDB();
applyPalette();
window.addEventListener('hashchange', route);
let _rzT, _wasMob = isMobile();
window.addEventListener('resize', () => { clearTimeout(_rzT); _rzT = setTimeout(() => { if (isMobile() !== _wasMob) {
    _wasMob = isMobile();
    if ($('.app'))
        renderApp(CUR.mod, CUR.args);
} }, 200); });
route();
if ('serviceWorker' in navigator && location.protocol === 'https:')
    navigator.serviceWorker.register('sw.js').catch(() => { });

