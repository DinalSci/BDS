export const DRIVE_FOLDERS = [
  {
    id: 'main',
    code: 'ROOT',
    name: 'BDS 1st Year - Textbooks (Main)',
    courses: ['DS1101', 'DS1102', 'DS1103', 'DS1104', 'DS1105', 'DS1106', 'DS1107'],
    url: 'https://drive.google.com/drive/folders/1HfApjCb2YTFE5QPHZB0Yzzk6kXk8yxSO'
  },
  {
    id: '01',
    code: '01',
    name: '01 - Gross Anatomy & Atlas',
    courses: ['DS1101', 'DS1102', 'DS1105'],
    url: 'https://drive.google.com/drive/folders/1T-smORSuvNIiy4K6Vbxoth9aJdLCg70K'
  },
  {
    id: '02',
    code: '02',
    name: '02 - Physiology',
    courses: ['DS1101', 'DS1102'],
    url: 'https://drive.google.com/drive/folders/1BL0I9fRCuGt9NqHHplbfsqSlN3j1hWd5'
  },
  {
    id: '03',
    code: '03',
    name: '03 - Biochemistry',
    courses: ['DS1103'],
    url: 'https://drive.google.com/drive/folders/1UftG72UVX_5w3uIQUf0K8-x4COW-fRKm'
  },
  {
    id: '04',
    code: '04',
    name: '04 - Histology',
    courses: ['DS1101', 'DS1104', 'DS1105'],
    url: 'https://drive.google.com/drive/folders/1MehVjS4nR9BGz690kIo3JOcInj7fvL5p'
  },
  {
    id: '05',
    code: '05',
    name: '05 - Embryology',
    courses: ['DS1101', 'DS1105'],
    url: 'https://drive.google.com/drive/folders/1ZwzabvyrGBKa0rWhW_mcHttX12lLDCsG'
  },
  {
    id: '06',
    code: '06',
    name: '06 - Genetics & Extra Reference',
    courses: ['DS1103', 'DS1104'],
    url: 'https://drive.google.com/drive/folders/1Xogdwww5tI0OfbVENK3b4Sx4t2I3QLfh'
  },
  {
    id: '07',
    code: '07',
    name: '07 - English & Academic Writing',
    courses: ['DS1107'],
    url: 'https://drive.google.com/drive/folders/1YQ1oyErQWVXKUdIQMWeiuJ1Wp7sERSWl'
  }
];

export const PRESCRIBED_BOOKS = [
  { id: 'lasts', title: "Last's Anatomy", course: 'DS1101 / DS1102', folder: '01' },
  { id: 'moore', title: "Moore's Clinically Oriented Anatomy", course: 'DS1101 / DS1102', folder: '01' },
  { id: 'mcminn', title: "McMinn's Atlas", course: 'DS1101 / DS1102', folder: '01' },
  { id: 'harper', title: "Harper's Biochemistry", course: 'DS1103', folder: '03' },
  { id: 'vasudevan', title: 'Vasudevan Dental Biochemistry', course: 'DS1103', folder: '03' },
  { id: 'genetics', title: 'Medical Genetics Lecture Notes', course: 'DS1103 / DS1104', folder: '06' },
  { id: 'murphy', title: 'Murphy Grammar', course: 'DS1107', folder: '07' },
  { id: 'wright', title: 'Wright Medical English', course: 'DS1107', folder: '07' },
  { id: 'bailey', title: 'Bailey Academic Writing', course: 'DS1107', folder: '07' },
  { id: 'oshima', title: 'Oshima Writing Academic English', course: 'DS1107', folder: '07' }
];

const DS1101_LECTURES = [
  'Plasma proteins & oncotic pressure', 'Erythropoiesis & iron kinetics', 'Hemoglobin structure, O2/CO2 transport',
  'Hemolytic & nutritional anemias', 'Blood grouping, Rh incompatibility & transfusion', 'Hemostasis & coagulation cascade',
  'Anticoagulants & fibrinolysis', 'WBCs, immunity & oral defense', 'Heart chambers, valves & surface anatomy',
  'Coronary circulation & angina', 'Pericardium & mediastinal relations', 'Cardiac cycle & pressure-volume loops',
  'Conducting system & ECG basics', 'Cardiac output & Frank-Starling law', 'Arterial blood pressure & baroreceptors',
  'Microcirculation & capillary exchange', 'Venous return & lymphatic drainage', 'Shock pathophysiology & compensation',
  'Aorta, arch branches & thoracic vessels', 'Carotid, subclavian & head/neck supply', 'Upper limb arterial & venous drainage',
  'Lower limb vessels & DVT risk', 'Development of heart tube & looping', 'Septation of atria, ventricles & outflow',
  'Fetal circulation & postnatal changes', 'Cardiovascular histology (elastic, muscular, capillaries)'
];

export const COURSES = [
  {
    code: 'DS1101',
    name: 'Blood and Circulation',
    gpa: true,
    hoursSummary: '44h lectures · 12h assignments · 20h practicals',
    assessmentAlert: '3 EMQs + 3 EMQs (In-Course)',
    weightage: { inCourse: 30, theory: 50, practical: 20 },
    folders: ['01', '02', '04', '05'],
    ilos: [
      'Explain hematopoiesis, hemostasis, and acid-base buffering roles of blood.',
      'Correlate cardiac mechanics, ECG, and arterial pressure regulation with clinical signs.',
      'Identify thoracic/head-neck vasculature, heart development, and vessel histology.'
    ],
    lectures: DS1101_LECTURES.map((title, i) => ({ id: `ds1101-l${i + 1}`, title: `L${i + 1}: ${title}` })),
    assignments: [
      'A1: Anemia & Blood Film Case', 'A2: Coagulation Pathway Map', 'A3: ECG Rhythm & Cycle Drill',
      'A4: Baroreceptor Reflex Audit', 'A5: Congenital Heart Defect Brief'
    ].map((title, i) => ({ id: `ds1101-a${i + 1}`, title })),
    practicals: [
      'P1: PCV, Hb & ESR Estimation', 'P2: Blood Grouping & Crossmatch', 'P3: Bleeding & Clotting Time',
      'P4: Radial Pulse & Auscultation', 'P5: BP Measurement & Posture Test', 'P6: Heart & Great Vessels Specimen',
      'P7: Vessel Histology Slide Spotter'
    ].map((title, i) => ({ id: `ds1101-p${i + 1}`, title }))
  },
  {
    code: 'DS1102',
    name: 'Musculoskeletal & Respiratory Systems',
    gpa: true,
    hoursSummary: '45h lectures · 20h practicals',
    assessmentAlert: '4 EMQs + 4 OSPEs',
    weightage: { inCourse: 30, theory: 50, practical: 20 },
    folders: ['01', '02'],
    ilos: ['Analyze bone/joint mechanics, respiratory volumes, and gas exchange.'],
    lectures: [
      'L1: Osteology & TMJ biomechanics', 'L2: Lung mechanics & compliance', 'L3: Oxyhemoglobin dissociation',
      'L4: Respiratory control & acid-base'
    ].map((title, i) => ({ id: `ds1102-l${i + 1}`, title })),
    assignments: [],
    practicals: ['P1: Spirometry', 'P2: Osteology & Joint Spotter'].map((title, i) => ({ id: `ds1102-p${i + 1}`, title }))
  },
  {
    code: 'DS1103',
    name: 'Foundations of Biochemistry',
    gpa: true,
    hoursSummary: '26h total',
    assessmentAlert: '3 + 3 EMQs',
    weightage: { inCourse: 30, theory: 70, practical: 0 },
    folders: ['03', '06'],
    ilos: ['Connect biomolecule structure, enzyme kinetics, and metabolic pathways.'],
    lectures: ['L1: Amino acids & buffers', 'L2: Enzyme inhibition', 'L3: Carbohydrate metabolism'].map((title, i) => ({ id: `ds1103-l${i + 1}`, title })),
    assignments: [],
    practicals: []
  },
  {
    code: 'DS1104',
    name: 'Cell Biology & Genetics',
    gpa: true,
    hoursSummary: '22h total',
    assessmentAlert: '3 EMQs',
    weightage: { inCourse: 30, theory: 70, practical: 0 },
    folders: ['04', '06'],
    ilos: ['Describe organelle trafficking, Mendelian inheritance, and craniofacial genetics.'],
    lectures: ['L1: Membrane transport', 'L2: Mitosis/Meiosis', 'L3: Pedigree & cytogenetics'].map((title, i) => ({ id: `ds1104-l${i + 1}`, title })),
    assignments: [],
    practicals: []
  },
  {
    code: 'DS1105',
    name: 'Oral & General Histology / Embryology',
    gpa: true,
    hoursSummary: '40h practicals',
    assessmentAlert: '4 EMQs',
    weightage: { inCourse: 30, theory: 40, practical: 30 },
    folders: ['01', '04', '05'],
    ilos: ['Recognize pharyngeal arch derivatives and mineralized tooth tissue histology.'],
    lectures: ['L1: Pharyngeal arches', 'L2: Odontogenesis stages'].map((title, i) => ({ id: `ds1105-l${i + 1}`, title })),
    assignments: [],
    practicals: ['P1: Epithelia Slide', 'P2: Enamel & Dentin Ground Section'].map((title, i) => ({ id: `ds1105-p${i + 1}`, title }))
  },
  {
    code: 'DS1106',
    name: 'Behavioural Sciences & Ethics (Non-GPA)',
    gpa: false,
    hoursSummary: 'Non-GPA · Pass / Fail',
    assessmentAlert: 'Portfolio & Continuous Pass/Fail',
    weightage: { inCourse: 100, theory: 0, practical: 0 },
    folders: ['main'],
    ilos: ['Demonstrate professional communication, consent, and ethical reasoning.'],
    lectures: ['L1: Doctor-patient rapport', 'L2: Informed consent basics'].map((title, i) => ({ id: `ds1106-l${i + 1}`, title })),
    assignments: [],
    practicals: []
  },
  {
    code: 'DS1107',
    name: 'English 1 (Non-GPA)',
    gpa: false,
    hoursSummary: 'Non-GPA · Pass / Fail',
    assessmentAlert: 'Two 1h structured papers',
    weightage: { inCourse: 40, theory: 60, practical: 0 },
    folders: ['07'],
    ilos: ['Write clear clinical summaries and academic paragraphs.'],
    lectures: ['L1: Academic paragraph structure', 'L2: Clinical case phrasing'].map((title, i) => ({ id: `ds1107-l${i + 1}`, title })),
    assignments: [],
    practicals: []
  }
];
