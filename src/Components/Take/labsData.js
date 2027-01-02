/* TAKE Labs page (/take-labs): all the wording lives here.
   Anything in [square brackets] is still to be confirmed by the business: replace it here and the page updates. */

export const TICKER = ['LDL', 'Vitamin D', 'Haemoglobin', 'HbA1c', 'Platelets', 'hs-CRP', 'Vitamin B12', 'TSH', 'Glucose', 'Folate', 'Ferritin', 'Creatinine'];

// lights up word by word while scrolling
export const STATEMENT = 'Turn complex biomarkers into meaningful health insights you can understand and act on, so you know what changed, what matters, and what to do next.';

// three rows of pills behind the laptop
export const PILLS = [
  ['Free T4', 'Magnesium', 'Haemoglobin', 'Vitamin D', 'LDL', 'HbA1c', 'Triglycerides', 'Creatinine', 'Platelets', 'ALT'],
  ['Magnesium', 'TSH', 'Ferritin', 'ApoB', 'Creatinine', 'Glucose', 'Platelets', 'Free T4', 'Haemoglobin', 'Vitamin D'],
  ['Haemoglobin', 'Vitamin D', 'LDL', 'HbA1c', 'Triglycerides', 'Creatinine', 'Platelets', 'ALT', 'Magnesium', 'ApoB'],
];

// the same rows on phones, above the phone picture
export const PILLS_PHONE = [
  ['Haemoglobin', 'GGT', 'MCV', 'Total protein', 'Vitamin D', 'LDL', 'HbA1c', 'Creatinine'],
  ['Total bilirubin', 'MCH', 'Albumin', 'WBC', 'TSH', 'Ferritin', 'ApoB', 'Glucose'],
  ['PCV', 'Direct bilirubin', 'MCHC', 'Globulin', 'Platelets', 'ALT', 'Free T4', 'Magnesium'],
];

// sample report: [area, markers in range, markers tested, status]
export const AREAS = [
  ['Heart', 4, 6, 'watch'], ['Blood', 15, 15, 'ok'], ['Sugar', 1, 3, 'watch'], ['Liver', 9, 9, 'ok'],
  ['Kidney', 7, 7, 'ok'], ['Thyroid', 3, 3, 'ok'], ['Vitamins', 3, 5, 'low'],
];
export const CLOSER = [
  ['Vitamin D', 'Healthy is 30 or more', '18', 'ng/mL', 'low'],
  ['LDL', 'Healthy is under 100', '138', 'mg/dL', 'watch'],
  ['Glucose', 'Healthy is under 100', '104', 'mg/dL', 'watch'],
];

export const FEATURES = [
  { title: ['Results in', 'plain words'], text: 'Each marker gets one sentence: where you are, where healthy starts, and why it matters.', img: 'panel-words',
    alt: 'Sample result. Vitamin D, 18 ng/mL. Your vitamin D is low. Healthy is 30 or more.' },
  { title: ['A score for', 'every area'], text: 'Heart, blood, sugar, liver, kidney, thyroid and vitamins, each counted on its own. The weakest one is easy to spot.', img: 'panel-score',
    alt: 'Sample score: 42 markers in range. Heart 4 of 6, Blood 15 of 15, Sugar 1 of 3, Liver 9 of 9, Kidney 7 of 7, Thyroid 3 of 3, Vitamins 3 of 5.' },
  { title: ['See it on', 'your body'], text: 'Open a body area to see the markers linked to it, and which ones need attention.', img: 'panel-body',
    alt: 'Sample body view. LDL 138 mg/dL, Glucose 104 mg/dL, Vitamin D 18 ng/mL.' },
  { title: ['A plan,', 'in order'], text: 'Your report ends with a short list. The most useful step comes first.', img: 'panel-plan',
    alt: 'Sample plan. First: ask your doctor about a vitamin D supplement. Daily: get some daylight. Weekly: eat more vitamin D. In 12 weeks: check again.' },
];

// [row, TAKE, Lab PDF] true = tick, false = dash, text = shown as written
export const COMPARE = [
  ['Your numbers and healthy ranges', true, true],
  ['Results in plain words', true, false],
  ['A score for each health area', true, false],
  ['What to do next, in order', true, false],
  ['Past results on one chart', true, false],
  ['Home visit', true, 'Some labs'],
];

export const TESTS = [
  { name: 'Baseline', count: '48 markers', price: '[Price]', text: 'The essentials from one blood draw, from heart to vitamins.', img: 'baseline' },
  { name: 'Longevity', count: '73 markers', price: '[Price]', text: 'All of Baseline, plus hormones and recovery. 74 markers for women.', img: 'longevity', main: true },
  { name: 'DNA', count: '27 genes', price: '[Price]', text: 'From saliva, with two risk scores and a genetic counsellor.', img: 'dna' },
];

export const GENES = [
  { name: 'Heart and diabetes', genes: ['APOE', 'LPA', 'TCF7L2', 'FTO'], text: 'Plus risk scores for coronary artery disease and type 2 diabetes.' },
  { name: 'Nutrition', genes: ['MTHFR', 'MTRR', 'VDR', 'GC', 'FUT2', 'FADS1', 'FADS2', 'HFE'], text: 'How you use folate, B12, vitamin D, omega-3 and iron.' },
  { name: 'Food and caffeine', genes: ['CYP1A2', 'MCM6/LCT'], text: 'How you handle caffeine and the lactose in milk.' },
  { name: 'Fitness', genes: ['ACTN3', 'ACE', 'COL1A1', 'COL5A1', 'PPARGC1A'], text: 'Traits linked to power, endurance and soft tissue.' },
  { name: 'Sleep', genes: ['CLOCK', 'PER3', 'ADORA2A'], text: 'Traits linked to your body clock, and to caffeine and sleep.' },
  { name: 'Medicines', genes: ['CYP2C19', 'CYP2D6', 'CYP2C9', 'SLCO1B1', 'VKORC1'], text: 'How your body may process some common medicines.' },
];

/* title, text, picture (shown on mouse-over; always visible on touch screens) */
export const STEPS = [
  ['Pick a morning', 'Choose a test, a time and your address. Longevity needs a morning visit, for cortisol.', 'step-morning'],
  ['Stop eating the night before', '10 hours without food. Water is fine. We tell you the exact time.', 'step-fasting'],
  ['Give one sample at home', 'A trained collector visits for about 10 minutes. DNA uses saliva, not blood.', 'step-sample'],
  ['Read your report', 'It arrives in the TAKE app within 48 hours.', 'step-report'],
  ['Check again in 12 weeks', 'See on one chart whether your plan worked.', 'step-again'],
];

export const HANDLERS = [
  { label: 'Collected by', name: '[Collection partner]', text: '[Training standard]', img: 'who-collected' },
  { label: 'Tested at', name: '[Redcliffe Labs, to confirm]', text: '[City, NABL certificate number]', img: 'who-tested' },
  { label: 'Checked by', name: '[Doctor name]', text: '[Photo, speciality, registration number]', img: 'who-checked' },
  { label: 'Stored in', name: 'TAKE Health Vault', text: 'Only you can see your reports.', img: 'who-stored' },
];

// answers that are not decided yet have tbc: true (shown in grey)
export const QUESTIONS = [
  { q: 'Do I need to fast?', big: '10 hours', text: 'Do not eat for 10 hours before a blood test. Water is fine. We tell you the exact time.' },
  { q: 'Which test should I start with?', big: 'Baseline', text: 'Start with Baseline. Choose Longevity to go deeper. Add DNA once, because it never changes.' },
  { q: 'Is Longevity different for men and women?', big: '73 or 74', text: 'Men get 73 markers and women get 74.' },
  { q: 'Can I change or cancel my booking?', big: '[To confirm]', text: '[How late people can change or cancel, and any fee]', tbc: true },
  { q: 'Can I book for a parent or partner?', big: '[To confirm]', text: '[Who people can book for, and who sees the report]', tbc: true },
  { q: 'What if a result is out of range?', big: '[To confirm]', text: '[Who contacts them, how soon, and what happens next]', tbc: true },
  { q: 'Can I add a report from another lab?', big: 'Yes', text: 'Upload a PDF or take a photo in the TAKE app.' },
];

export const PRICE_NOTE = 'From ₹499. Pay at the visit.';

// links starting with # jump to a section of this page
export const FOOTER = [
  ['Tests', [['Baseline', '#tests'], ['Longevity', '#tests'], ['DNA', '#dna']]],
  ['Your report', [['See a sample', '#report'], ['Add a report', '#help'], ['Get the TAKE app', 'https://www.take.health/']]],
  ['Help', [['Contact us', '/contact'], ['Change a booking', '#help'], ['Refunds', '/terms-of-use'], ['Privacy', '/privacy-policy']]],
];
