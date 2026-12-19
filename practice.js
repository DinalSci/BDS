export const MCQ_BANK = [
  {
    id: 'q1',
    course: 'DS1101',
    mode: 'MCQ',
    topic: 'Oncotic Pressure',
    stem: 'Which plasma protein contributes most to colloidal osmotic (oncotic) pressure across systemic capillaries?',
    options: ['Fibrinogen', 'Albumin', 'IgG', 'Haptoglobin'],
    answerIndex: 1,
    explanation: 'Albumin has the lowest molecular weight and highest molar concentration among plasma proteins, accounting for ~75–80% of oncotic pressure.'
  },
  {
    id: 'q2',
    course: 'DS1101',
    mode: 'EMQ',
    topic: 'Coagulation Cascade',
    stem: 'A dental patient taking warfarin presents for extraction. Which vitamin K-dependent factors require monitoring via INR?',
    options: ['Factors V and VIII', 'Factors II, VII, IX, and X', 'Factors XI and XII', 'Platelet GPIIb/IIIa'],
    answerIndex: 1,
    explanation: 'Warfarin inhibits VKORC1, impairing gamma-carboxylation of Factors II, VII, IX, and X (plus Proteins C and S).'
  },
  {
    id: 'q3',
    course: 'DS1102',
    mode: 'MCQ',
    topic: 'Oxygen Transport',
    stem: 'A rightward shift of the oxyhemoglobin dissociation curve indicates:',
    options: ['Increased O2 affinity', 'Decreased 2,3-BPG', 'Enhanced O2 unloading to active tissues', 'Alkalosis'],
    answerIndex: 2,
    explanation: 'Higher H+, CO2, temperature, or 2,3-BPG lowers Hb affinity so more O2 is delivered to metabolizing tissues.'
  },
  {
    id: 'q4',
    course: 'DS1103',
    mode: 'EMQ',
    topic: 'Enzyme Kinetics',
    stem: 'A competitive inhibitor affects Michaelis-Menten kinetics by:',
    options: ['Lowering Vmax, unchanged Km', 'Increasing apparent Km, unchanged Vmax', 'Lowering both Km and Vmax', 'No change to either'],
    answerIndex: 1,
    explanation: 'Competitive inhibitors bind the active site reversibly; high substrate overcomes inhibition, so Vmax is unchanged while Km rises.'
  }
];

export const SAQ_OUTLINES = [
  {
    id: 'saq1',
    course: 'DS1101',
    prompt: 'Outline the physiological compensation to acute hemorrhagic shock and its oral/dental relevance.',
    keyPoints: [
      'Baroreceptor unloading -> sympathetic surge -> tachycardia & vasoconstriction',
      'RAAS activation & ADH release -> fluid conservation',
      'Transcapillary refill & shift of O2 dissociation curve',
      'Dental implication: defer elective surgery, monitor syncope/hemostasis'
    ]
  },
  {
    id: 'saq2',
    course: 'DS1101',
    prompt: 'Compare intrinsic and extrinsic hemostasis pathways and note key lab tests.',
    keyPoints: [
      'Extrinsic: tissue factor (III) + VII -> PT / INR',
      'Intrinsic: XII, XI, IX, VIII -> aPTT',
      'Common convergence at Factor X -> prothrombinase -> fibrin mesh'
    ]
  }
];

export const OSPE_CARDS = [
  {
    id: 'ospe1',
    course: 'DS1101',
    title: 'Blood Film / Reticulocyte Count',
    cue: 'Elevated reticulocyte count (>2%) with normocytic smear in acute bleeding.',
    answer: 'Active bone marrow erythropoietic response; distinguishes marrow recovery from aplastic failure.'
  },
  {
    id: 'ospe2',
    course: 'DS1101',
    title: 'Elastic Artery Histology',
    cue: 'Thick tunica media dominated by fenestrated concentric elastic laminae.',
    answer: 'Aorta / carotid trunk — dampens systolic pressure spikes (Windkessel effect).'
  },
  {
    id: 'ospe3',
    course: 'DS1105',
    title: 'Ground Section of Tooth',
    cue: 'Incremental lines of Retzius & neonatal line at enamel-dentin junction.',
    answer: 'Neonatal line marks birth stress during enamel matrix secretion.'
  }
];
