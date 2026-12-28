const mongoose = require('mongoose');
const LegalResource = require('../models/LegalResource');

const DEFAULT_VERIFIED_LEGAL = [
  {
    resourceId: 'leg_001',
    title: 'Zero FIR Rights & Immediate Police Registration',
    category: 'Police & FIR Rights',
    lawReference: 'BNSS 2023 Sec 173 / CrPC Sec 154',
    section: '173',
    description: 'You have the legal right to register a Zero FIR at ANY police station in India regardless of where the incident occurred. Police officer refusal is punishable under law.',
    explanation: 'A Zero FIR is registered without assigning a regular station FIR number. It is subsequently transferred to the competent police station having jurisdiction over the location of offense.',
    source: 'Ministry of Home Affairs / India Code',
    active: true
  },
  {
    resourceId: 'leg_002',
    title: 'Protection Against Stalking & Electronic Monitoring',
    category: 'Cyber & Online Rights',
    lawReference: 'BNS 2023 Sec 78 / IPC Sec 354D',
    section: '78',
    description: 'Following a woman, attempting uninvited contact despite clear refusal, or monitoring her internet/social media activity constitutes criminal stalking.',
    explanation: 'Punishable by up to 3 years imprisonment for first offense and up to 5 years for repeat offense with fine.',
    source: 'Bharatiya Nyaya Sanhita (BNS 2023)',
    active: true
  },
  {
    resourceId: 'leg_003',
    title: 'Cyber Privacy & Protection Against Non-Consensual Media',
    category: 'Cyber & Online Rights',
    lawReference: 'IT Act 2000 Sec 66E, 67, 67A',
    section: '66E',
    description: 'Capturing, publishing, or sharing private images or videos without consent is a non-bailable cyber offense punishable with up to 3-5 years imprisonment.',
    explanation: 'Victims can report directly to the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call 1930.',
    source: 'Information Technology Act 2000',
    active: true
  },
  {
    resourceId: 'leg_004',
    title: 'Workplace Sexual Harassment & POSH Act Rights',
    category: 'Workplace Safety',
    lawReference: 'POSH Act 2013 Sec 4 & 9',
    section: '4',
    description: 'Mandates an Internal Complaints Committee (ICC) in every organization with 10+ employees to investigate complaints within 90 days.',
    explanation: 'Protection against retaliation, mandatory interim relief (leave/transfer), and strict employer compliance obligations.',
    source: 'POSH Act 2013 Gazette Notification',
    active: true
  },
  {
    resourceId: 'leg_005',
    title: 'Domestic Abuse & Protection Order Rights',
    category: 'Domestic & Family Safety',
    lawReference: 'Protection of Women from Domestic Violence Act 2005 / BNS Sec 85, 86',
    section: '85',
    description: 'Comprehensive protection against physical, sexual, verbal, emotional, and economic abuse by spouse or in-laws in a shared household.',
    explanation: 'Provides emergency protection orders, residence orders, monetary relief, and custody orders through Protection Officers and Magistrates.',
    source: 'DV Act 2005 & BNS 2023',
    active: true
  },
  {
    resourceId: 'leg_006',
    title: 'Arrest Without Warrant & Police Duties',
    category: 'Police & FIR Rights',
    lawReference: 'BNSS 2023 Sec 35 & 36',
    section: '35',
    description: 'Specifies when police may arrest without warrant. Sec 36 mandates clear identification tags, arrest memo witnessed by family/locality member.',
    explanation: 'Unlawful arrest violates Article 21 & 22 of the Constitution of India.',
    source: 'Bharatiya Nagarik Suraksha Sanhita (BNSS 2023)',
    active: true
  },
  {
    resourceId: 'leg_007',
    title: 'Right to Consult Advocate & Meeting Rights',
    category: 'Arrestee Rights',
    lawReference: 'BNSS 2023 Sec 38 | Constitution Art 22(1)',
    section: '38',
    description: 'Arrested person is entitled to meet an advocate of their choice during interrogation.',
    explanation: 'Guaranteed Fundamental Right under Article 22(1) of the Constitution of India.',
    source: 'Constitution of India & BNSS 2023',
    active: true
  },
  {
    resourceId: 'leg_008',
    title: 'Special Protections for Arrest of Women',
    category: 'Women Safeguards',
    lawReference: 'BNSS 2023 Sec 43',
    section: '43',
    description: 'Female suspects can only be arrested by female officers. Arrest between sunset and sunrise is prohibited except under exceptional circumstances with Judicial Magistrate permission.',
    explanation: 'Statutory protection for female suspects under BNSS 2023.',
    source: 'BNSS 2023 Section 43',
    active: true
  },
  {
    resourceId: 'leg_009',
    title: '24-Hour Production Before Magistrate & Family Notice',
    category: 'Arrestee Rights',
    lawReference: 'BNSS 2023 Sec 47, 48, 57, 58 | Constitution Art 22(2)',
    section: '57',
    description: 'Police must immediately inform relative/friend of arrest and produce suspect before nearest Magistrate within 24 hours.',
    explanation: 'Detention beyond 24 hours without Magistrate authorization constitutes illegal confinement.',
    source: 'BNSS 2023 & Constitution of India',
    active: true
  },
  {
    resourceId: 'leg_010',
    title: 'Free Legal Aid at State Expense',
    category: 'Constitutional Rights',
    lawReference: 'Constitution Art 39A | BNSS Sec 341',
    section: '341',
    description: 'If an accused or victim lacks means to engage a lawyer, the Court assigns an advocate at State expense.',
    explanation: 'Constitutional entitlement under Article 39A administered through NALSA/SALSA.',
    source: 'Constitution of India Article 39A',
    active: true
  },
  {
    resourceId: 'leg_011',
    title: 'Victim Compensation & Free Hospital Medical Treatment',
    category: 'Victim Rights & Safeguards',
    lawReference: 'BNSS 2023 Sec 396 & 397',
    section: '397',
    description: 'Sec 396 provides Victim Compensation Scheme. Sec 397 mandates ALL public & private hospitals to provide immediate free first-aid/treatment to rape and acid attack victims.',
    explanation: 'Hospital refusal to treat is a punishable offense under BNS Sec 198 / IPC Sec 166B.',
    source: 'BNSS 2023 Sec 396/397',
    active: true
  },
  {
    resourceId: 'leg_012',
    title: 'Bail Rights & Anticipatory Pre-Arrest Bail',
    category: 'Bail & Liberty',
    lawReference: 'BNSS 2023 Sec 478, 479, 480 & 482',
    section: '482',
    description: 'Bail in bailable offences is a statutory right (Sec 478). Undertrials released after 1/3rd sentence (Sec 479). Sec 482 provides Anticipatory Bail.',
    explanation: 'Sec 480 provides special bail considerations for female, minor, or infirm suspects.',
    source: 'BNSS 2023 Bail Provisions',
    active: true
  },
  {
    resourceId: 'leg_013',
    title: 'Fundamental Constitutional Freedoms & Writs',
    category: 'Constitutional Rights',
    lawReference: 'Constitution Art 14, 15, 21, 32 & 226',
    section: '21',
    description: 'Guarantees equality (Art 14), special women provisions (Art 15(3)), right to life & privacy (Art 21), and Writ remedies (Art 32/226).',
    explanation: 'Direct Supreme Court & High Court Writ remedies against illegal detention or rights violations.',
    source: 'Constitution of India',
    active: true
  },
  {
    resourceId: 'leg_014',
    title: 'Police Preventive Powers & Preventive Arrest',
    category: 'Police Powers & Duties',
    lawReference: 'BNSS 2023 Sec 168, 169 & 170',
    section: '170',
    description: 'Police duty to prevent cognizable offences and authority to make preventive arrest without warrant if crime cannot be otherwise prevented.',
    explanation: 'Statutory preventive authority under BNSS 2023 to protect citizens and public safety.',
    source: 'Bharatiya Nagarik Suraksha Sanhita (BNSS 2023)',
    active: true
  },
  {
    resourceId: 'leg_015',
    title: 'Mandatory Medical Exam of Rape Victims & Inquest Inquiry',
    category: 'Investigation Protocols',
    lawReference: 'BNSS 2023 Sec 184, 194 & 195',
    section: '184',
    description: 'Mandates free medical examination of rape victims by registered medical practitioners within 24 hours with explicit consent. Mandatory Magistrate inquest for custodial/dowry deaths.',
    explanation: 'Strict statutory timeline and medical protocol for sexual offence investigations.',
    source: 'BNSS 2023 Sec 184/194',
    active: true
  },
  {
    resourceId: 'leg_016',
    title: 'Police Act 1861 & Statutory Police Duties',
    category: 'Police Administration',
    lawReference: 'Police Act 1861 Sec 22 & 23',
    section: '23',
    description: 'Police officers are considered always on duty 24/7 across the state with mandatory duties to prevent offences, collect intelligence, and protect the public.',
    explanation: 'Central framework governing police organization, public order, traffic regulations, and duties.',
    source: 'Police Act 1861',
    active: true
  },
  {
    resourceId: 'leg_017',
    title: 'Dowry Prohibition & Domestic Violence Protection',
    category: 'Special Women Laws',
    lawReference: 'Dowry Prohibition Act 1961 Sec 3 & 4 | PWDVA 2005',
    section: '3',
    description: 'Giving, taking, or demanding dowry is a cognizable and non-bailable offence. PWDVA 2005 provides emergency protection orders and residence rights.',
    explanation: 'Strict criminal penalties for dowry extortion and civil protection orders for domestic abuse.',
    source: 'Dowry Prohibition Act 1961 & PWDVA 2005',
    active: true
  },
  {
    resourceId: 'leg_018',
    title: 'Child Protection, Anti-Trafficking & Caste Protection',
    category: 'Special Protection Acts',
    lawReference: 'POCSO Act 2012 | ITPA 1956 | SC/ST Act 1989 | JJ Act 2015',
    section: 'POCSO',
    description: 'Special legal frameworks for child protection, anti-trafficking rescue operations, Special Juvenile Police Units (SJPU), and caste-based atrocity prevention.',
    explanation: 'Mandates specialized police units, fast-track courts, and DSP-level investigations.',
    source: 'Ministry of Home Affairs & Special Acts',
    active: true
  }
];

const DEFAULT_SUPPORT = [
  { resourceId: 'sup_1', title: 'National Emergency Helpline', number: '112', category: 'Emergency Response', availability: '24/7' },
  { resourceId: 'sup_2', title: 'Women Helpline', number: '1091', category: 'Women Support', availability: '24/7' },
  { resourceId: 'sup_3', title: 'National Commission for Women (NCW)', number: '7827170170', category: 'Legal Assistance', availability: '24/7' },
  { resourceId: 'sup_4', title: 'National Cyber Crime Helpline', number: '1930', category: 'Cyber Crime', availability: '24/7' },
  { resourceId: 'sup_5', title: 'Childline Emergency Support', number: '1098', category: 'POCSO & Child Support', availability: '24/7' }
];

const getLegalResources = async (req, res, next) => {
  try {
    const { category, query } = req.query;
    let resources = [];

    if (mongoose.connection.readyState === 1) {
      const filter = {};
      if (category) filter.category = new RegExp(category, 'i');
      if (query) {
        filter.$or = [
          { title: new RegExp(query, 'i') },
          { description: new RegExp(query, 'i') },
          { lawReference: new RegExp(query, 'i') }
        ];
      }
      resources = await LegalResource.find(filter);
    }

    if (!resources || resources.length === 0) {
      resources = DEFAULT_VERIFIED_LEGAL;
      if (category) {
        resources = resources.filter(r => r.category.toLowerCase().includes(category.toLowerCase()));
      }
      if (query) {
        const q = query.toLowerCase();
        resources = resources.filter(r => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.lawReference.toLowerCase().includes(q));
      }
    }

    return res.json({ success: true, count: resources.length, resources });
  } catch (err) {
    next(err);
  }
};

const getSupportResources = async (req, res, next) => {
  try {
    return res.json({ success: true, count: DEFAULT_SUPPORT.length, resources: DEFAULT_SUPPORT });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getLegalResources,
  getSupportResources,
  DEFAULT_VERIFIED_LEGAL
};
