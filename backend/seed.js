const bcrypt = require('bcryptjs');

const demoData = {
  users: [
    {
      userId: 'usr_admin_001',
      name: 'System Admin (Police Command)',
      email: 'admin@raksha.com',
      passwordHash: bcrypt.hashSync('Admin@123', 10),
      phone: '7337086348',
      role: 'admin',
      emergencyContact: { name: 'Police Command Dispatch', phone: '7337086348' },
      createdAt: new Date()
    },
    {
      userId: 'usr_demo_101',
      name: 'Ananya Sharma',
      email: 'user@raksha.com',
      passwordHash: bcrypt.hashSync('User@123', 10),
      phone: '+91 9812345678',
      role: 'user',
      emergencyContact: { name: 'Parent / Family Member', phone: '+91 9812300000' },
      createdAt: new Date()
    },
    {
      userId: 'usr_demo_102',
      name: 'Priya Verma',
      email: 'priya@raksha.com',
      passwordHash: bcrypt.hashSync('Priya@123', 10),
      phone: '+91 9899887766',
      role: 'user',
      emergencyContact: { name: 'Brother', phone: '+91 9899800000' },
      createdAt: new Date()
    }
  ],

  complaints: [
    {
      complaintId: 'RAK-2026-00125',
      userId: 'usr_demo_101',
      userName: 'Ananya Sharma',
      type: 'Cyber Crime',
      incidentDate: '2026-09-05',
      incidentTime: '21:15',
      location: 'WhatsApp & Instagram Direct Messages',
      description: 'Received repeated extortion and threatening messages demanding money. Perpetrator used anonymous Instagram profiles.',
      witnessInfo: 'Colleague at work saw the messages.',
      status: 'UNDER REVIEW',
      priority: 'HIGH',
      adminResponse: 'Complaint reviewed by Admin. Evidence files verified and forwarded to Cybercell division.',
      caseHistory: [
        {
          status: 'SUBMITTED',
          note: 'Complaint registered by user Ananya Sharma.',
          officer: 'Police System Dispatch',
          timestamp: new Date('2026-09-05T21:30:00Z')
        },
        {
          status: 'UNDER REVIEW',
          note: 'Complaint reviewed by Admin. Evidence files verified and forwarded to Cybercell division.',
          officer: 'Inspector R. K. Verma (Cybercell)',
          timestamp: new Date('2026-09-06T10:00:00Z')
        }
      ],
      createdAt: new Date('2026-09-05T21:30:00Z'),
      updatedAt: new Date('2026-09-06T10:00:00Z')
    },
    {
      complaintId: 'RAK-2026-00126',
      userId: 'usr_demo_101',
      userName: 'Ananya Sharma',
      type: 'Stalking',
      incidentDate: '2026-09-07',
      incidentTime: '19:45',
      location: 'Sector 62 Metro Station Entrance, Noida',
      description: 'Followed by a silver sedan vehicle while walking home from workplace. Vehicle driver slowed down and gestured menacingly.',
      witnessInfo: 'Metro security guard on duty.',
      status: 'ACTION INITIATED',
      priority: 'CRITICAL',
      adminResponse: 'Patrol dispatched to Sector 62 metro perimeter.',
      caseHistory: [
        {
          status: 'SUBMITTED',
          note: 'Complaint logged in Raksha System.',
          officer: 'Police Dispatch',
          timestamp: new Date('2026-09-07T20:00:00Z')
        },
        {
          status: 'UNDER REVIEW',
          note: 'Location CCTV requested from Metro Security.',
          officer: 'Sub-Inspector M. Sharma',
          timestamp: new Date('2026-09-08T08:00:00Z')
        },
        {
          status: 'ACTION INITIATED',
          note: 'Patrol dispatched to Sector 62 metro perimeter.',
          officer: 'PCR Vehicle Dispatch Unit 4',
          timestamp: new Date('2026-09-08T09:15:00Z')
        }
      ],
      createdAt: new Date('2026-09-07T20:00:00Z'),
      updatedAt: new Date('2026-09-08T09:15:00Z')
    },
    {
      complaintId: 'RAK-2026-00127',
      userId: 'usr_demo_102',
      userName: 'Priya Verma',
      type: 'Workplace Harassment',
      incidentDate: '2026-09-08',
      incidentTime: '16:30',
      location: 'Corporate Tech Park, Floor 4',
      description: 'Senior manager engaged in hostile behavior, inappropriate comments, and threatened job termination upon refusal of off-hours meetings.',
      witnessInfo: 'Team leads aware of emails.',
      status: 'SUBMITTED',
      priority: 'MEDIUM',
      adminResponse: 'Complaint received by Police Command Center. Awaiting initial officer review.',
      caseHistory: [
        {
          status: 'SUBMITTED',
          note: 'Complaint submitted by Priya Verma.',
          officer: 'Police System Dispatch',
          timestamp: new Date('2026-09-08T17:00:00Z')
        }
      ],
      createdAt: new Date('2026-09-08T17:00:00Z'),
      updatedAt: new Date('2026-09-08T17:00:00Z')
    }

  ],

  evidence: [
    {
      evidenceId: 'ev_seed_101',
      complaintId: 'RAK-2026-00125',
      userId: 'usr_demo_101',
      fileName: 'whatsapp_threat_messages.png',
      fileType: 'image/png',
      category: 'screenshot',
      filePath: '/uploads/demo_whatsapp_threat.png',
      fileSize: '1.2 MB',
      evidenceDescription: 'Screenshot of threatening WhatsApp messages received on 5 September 2026.',
      hashSignature: 'SHA256:7B8F9A12CD34EF567890AB12CD34EF56',
      uploadedAt: new Date('2026-09-05T21:32:00Z')
    },
    {
      evidenceId: 'ev_seed_102',
      complaintId: 'RAK-2026-00125',
      userId: 'usr_demo_101',
      fileName: 'damaged_phone_screen.jpg',
      fileType: 'image/jpeg',
      category: 'photo',
      filePath: '/uploads/demo_phone_damage.jpg',
      fileSize: '2.4 MB',
      evidenceDescription: 'Photo showing the damaged property after the incident.',
      hashSignature: 'SHA256:8899AABBCCDDEEFF0011223344556677',
      uploadedAt: new Date('2026-09-05T21:35:00Z')
    },
    {
      evidenceId: 'ev_seed_103',
      complaintId: 'RAK-2026-00126',
      userId: 'usr_demo_101',
      fileName: 'suspect_vehicle_plate.jpg',
      fileType: 'image/jpeg',
      category: 'photo',
      filePath: '/uploads/demo_vehicle.jpg',
      fileSize: '1.8 MB',
      evidenceDescription: 'Photo showing suspect vehicle and partial license plate captured near Metro gate.',
      hashSignature: 'SHA256:9900112233445566778899AABBCCDDEE',
      uploadedAt: new Date('2026-09-07T20:05:00Z')
    }
  ],

  emergencyAlerts: [
    {
      alertId: 'SOS-2026-00125',
      userId: 'usr_demo_101',
      userName: 'Ananya Sharma',
      phone: '+91 9812345678',
      latitude: 28.6273,
      longitude: 77.3725,
      accuracy: 12,
      emergencyType: 'Immediate Stalking SOS Alert',
      description: 'Active emergency SOS triggered near Sector 62 Noida.',
      status: 'ACTIVE',
      createdAt: new Date('2026-09-09T21:30:00Z'),
      updatedAt: new Date('2026-09-09T21:30:00Z')
    }
  ],

  legalResources: [
    {
      resourceId: 'leg_101',
      title: 'Right to File Zero FIR Anywhere',
      category: 'Reporting & Police Procedures',
      description: 'A Zero FIR can be filed in any police station regardless of place of occurrence or jurisdiction.',
      lawReference: 'BNSS Section 173 / CrPC Section 154 (Refusal Punishable under BNS Sec 199 / IPC 166A)',
      explanation: 'Police officers cannot refuse to record a complaint on grounds of jurisdiction. Refusal to file FIR is a punishable offense for officers.',
      source: 'Ministry of Home Affairs / India Code Portal'
    },
    {
      resourceId: 'leg_102',
      title: 'Law Against Stalking & Electronic Monitoring',
      category: 'Stalking & Intimidation',
      description: 'Protections against following a woman, contacting her despite clear disinterest, or monitoring her electronic/mobile usage.',
      lawReference: 'Bharatiya Nyaya Sanhita (BNS) Section 78 / IPC Section 354D',
      explanation: 'Covers physical and digital stalking. Punishment: Up to 3 years imprisonment for 1st offense, up to 5 years for repeat offense.',
      source: 'National Legal Services Authority (NALSA)'
    },
    {
      resourceId: 'leg_103',
      title: 'Law Against Cyber Crime, Threat Messages & Leaked Images',
      category: 'Cyber Crime',
      description: 'Protections against unauthorized capturing/publishing of private images, obscene messages, and virtual extortion.',
      lawReference: 'IT Act Section 66E, 67 & 67A | BNS Section 351 (Criminal Intimidation)',
      explanation: 'Covers capturing, publishing or transmitting private body photos or extortion messages without consent. Non-bailable offense.',
      source: 'National Cyber Crime Reporting Portal (1930)'
    },
    {
      resourceId: 'leg_104',
      title: 'Voyeurism & Unauthorized Photography',
      category: 'Privacy Violation',
      description: 'Capturing, viewing, or transmitting images of a woman engaging in private acts without her consent.',
      lawReference: 'BNS Section 77 / IPC Section 354C',
      explanation: 'Capturing or publishing images of a woman in circumstances where she reasonably expects privacy is a criminal offense.',
      source: 'Indian Penal Code / BNS Provisions'
    },
    {
      resourceId: 'leg_105',
      title: 'Sexual Harassment & Insulting Female Modesty',
      category: 'Harassment',
      description: 'Unwelcome physical contact, demanding sexual favors, catcalling, or verbal/gestural abuse.',
      lawReference: 'BNS Section 74, 75 & 79 / IPC Section 354, 354A & 509',
      explanation: 'Protects against assault to modesty (Sec 74), sexual harassment (Sec 75), and verbal or gestural insult to modesty (Sec 79).',
      source: 'Ministry of Women and Child Development'
    },
    {
      resourceId: 'leg_106',
      title: 'Cruelty & Domestic Violence Laws',
      category: 'Domestic Violence',
      description: 'Remedies against physical, mental, emotional, or economic cruelty by spouse or relatives.',
      lawReference: 'BNS Section 85 & 86 / IPC Section 498A | Protection of Women from Domestic Violence Act (PWDVA) 2005',
      explanation: 'Provides criminal penalties for cruelty (BNS 85/86) and civil protection/residence orders via Protection Officers under PWDVA 2005.',
      source: 'National Commission for Women (NCW)'
    },
    {
      resourceId: 'leg_107',
      title: 'Workplace Sexual Harassment (POSH Act)',
      category: 'Workplace Safety',
      description: 'Mandatory prevention, prohibition, and redressal mechanisms for sexual harassment at workplace.',
      lawReference: 'Sexual Harassment of Women at Workplace (POSH) Act 2013 Section 4 & 9',
      explanation: 'Every organization with 10+ employees must constitute an Internal Complaints Committee (ICC) to investigate complaints within 90 days.',
      source: 'Ministry of Women and Child Development'
    },
    {
      resourceId: 'leg_108',
      title: 'Public Eve Teasing & Obscene Conduct',
      category: 'Public Safety',
      description: 'Protection against public harassment, obscene gestures, songs, or acts causing annoyance.',
      lawReference: 'BNS Section 296 / IPC Section 294',
      explanation: 'Police can arrest individuals engaging in obscene acts or songs in public places causing public annoyance.',
      source: 'State Police Command Guidelines'
    },
    {
      resourceId: 'leg_109',
      title: 'POCSO Act 2012 (Protection of Children from Sexual Offences)',
      category: 'Child Safety & Minor Protection',
      description: 'Strict legal protection for minors below 18 years against sexual assault, harassment, and abuse.',
      lawReference: 'POCSO Act 2012 Sections 3, 4, 7, 8, 11, 12, 19 & 21',
      explanation: 'Protects children under 18 from sexual assault and harassment. Mandates 20 yrs to life/death penalty for aggravated assault (Sec 4) and criminal liability for failure to report (Sec 19 & 21). Call 1098 for Childline.',
      source: 'Ministry of Women & Child Development / POCSO Act 2012'
    },
    {
      resourceId: 'leg_110',
      title: 'Arrest Without Warrant & Mandatory Police Duties',
      category: 'BNSS 2023 Procedures',
      description: 'Guidelines and statutory duties of police officers during arrest without warrant.',
      lawReference: 'BNSS Section 35 & 36',
      explanation: 'Police officers must bear accurate, visible identification, prepare a mandatory arrest memo signed by at least one witness (family member or respectable local citizen), and inform the arrested person of their rights.',
      source: 'Bharatiya Nagarik Suraksha Sanhita 2023 / Ministry of Home Affairs'
    },
    {
      resourceId: 'leg_111',
      title: 'Right to Consult Advocate of Choice',
      category: 'Arrestee Rights',
      description: 'Entitlement of arrested persons to meet an advocate during interrogation.',
      lawReference: 'BNSS Section 38 | Constitution Article 22(1)',
      explanation: 'An arrested person has the constitutional and statutory right to consult and be defended by a legal practitioner of choice during interrogation.',
      source: 'Constitution of India & BNSS 2023'
    },
    {
      resourceId: 'leg_112',
      title: 'Special Safeguards for Arrest of Women',
      category: 'Women Safeguards',
      description: 'Mandatory rules protecting female suspects during arrest and detention.',
      lawReference: 'BNSS Section 43',
      explanation: 'Female suspects can only be arrested by female police officers. Arrest between sunset and sunrise is strictly prohibited except under exceptional circumstances with prior written permission of a Judicial Magistrate.',
      source: 'BNSS Section 43 / Supreme Court Guidelines'
    },
    {
      resourceId: 'leg_113',
      title: '24-Hour Production Before Magistrate & Family Notice',
      category: 'Arrestee Rights',
      description: 'Right to be produced before Magistrate within 24 hours and mandatory family notification.',
      lawReference: 'BNSS Section 47, 48, 57 & 58 | Constitution Article 22(2)',
      explanation: 'Police must inform family/friends of arrest immediately and produce the suspect before a Magistrate within 24 hours. Detention past 24 hours without judicial order is illegal.',
      source: 'BNSS 2023 / Article 22 Constitution of India'
    },
    {
      resourceId: 'leg_114',
      title: 'Mandatory Forensic Crime Scene Investigation',
      category: 'BNSS 2023 Procedures',
      description: 'Mandatory visit of forensic experts for offences punishable with 7+ years imprisonment.',
      lawReference: 'BNSS Section 176',
      explanation: 'Forensic experts must inspect crime scenes for serious offences (7+ yrs sentence) and collect evidence with mandatory video recording.',
      source: 'BNSS Section 176 / Modernized Criminal Procedure'
    },
    {
      resourceId: 'leg_115',
      title: 'Free Legal Aid at State Expense',
      category: 'Constitutional Rights',
      description: 'Right to state-provided free legal representation for poor and vulnerable citizens.',
      lawReference: 'Constitution Article 39A | BNSS Section 341',
      explanation: 'Guarantees free legal aid through NALSA/SALSA/DALSA to ensure justice is not denied to any citizen due to economic or other disabilities.',
      source: 'Constitution of India Article 39A / NALSA'
    },
    {
      resourceId: 'leg_116',
      title: 'Victim Compensation & Mandatory Free Medical Treatment',
      category: 'Victim Safeguards',
      description: 'State victim compensation schemes and mandatory immediate free medical aid for victims.',
      lawReference: 'BNSS Section 396 & 397',
      explanation: 'Sec 396 provides monetary compensation for victim rehabilitation. Sec 397 mandates ALL public & private hospitals to provide immediate free first-aid/treatment to rape and acid attack victims. Hospital refusal is punishable under BNS 198.',
      source: 'BNSS 2023 / Ministry of Law and Justice'
    },
    {
      resourceId: 'leg_117',
      title: 'Complete Bail Framework & Undertrial Protection',
      category: 'Bail & Liberty',
      description: 'Statutory rules for bailable, non-bailable, undertrial detention limits, and anticipatory bail.',
      lawReference: 'BNSS Section 478, 479, 480 & 482',
      explanation: 'Sec 478 guarantees bail in bailable offences. Sec 479 mandates release of undertrials completing 1/3rd max sentence. Sec 480 provides special consideration for women/sick/minors. Sec 482 provides Anticipatory Bail.',
      source: 'BNSS 2023 Bail Provisions'
    },
    {
      resourceId: 'leg_118',
      title: 'Virtual Hearings & Electronic Proceedings',
      category: 'Digital Legal System',
      description: 'Modernized virtual court proceedings, digital summons, and electronic trial recording.',
      lawReference: 'BNSS Section 530 | Bharatiya Sakshya Adhiniyam (BSA 2023)',
      explanation: 'Permits issuance of summons via electronic communication, virtual court appearances, and digital recording of evidence under BSA 2023 standards.',
      source: 'BNSS 2023 & BSA 2023'
    },
    {
      resourceId: 'leg_119',
      title: 'Fundamental Constitutional Freedoms & Rights',
      category: 'Constitutional Rights',
      description: 'Core constitutional guarantees of equality, life, liberty, and writ remedies.',
      lawReference: 'Constitution Article 14, 15, 21, 32 & 226',
      explanation: 'Article 14 guarantees equality. Art 15(3) enables special provisions for women. Art 21 protects life, privacy, and personal liberty. Art 32 & 226 allow direct Writ petitions to Supreme Court & High Courts.',
      source: 'Constitution of India'
    }
  ],


  supportResources: [
    { resourceId: 'sup_1', name: 'National Women Helpline', category: 'Women Support Services', description: '24/7 Emergency helpline for women in distress', phone: '1091', website: 'https://ncw.nic.in', availability: '24/7 All India' },
    { resourceId: 'sup_2', name: 'Unified National Emergency Number', category: 'Emergency Services', description: 'Police, Fire, and Ambulance emergency dispatcher', phone: '112', website: 'https://112.gov.in', availability: '24/7 All India' },
    { resourceId: 'sup_3', name: 'National Cyber Crime Helpline', category: 'Cyber Crime Reporting', description: 'Immediate reporting for online threats & financial cyber frauds', phone: '1930', website: 'https://cybercrime.gov.in', availability: '24/7 Available' },
    { resourceId: 'sup_4', name: 'National Commission for Women Helpline', category: 'Legal Aid & Counseling', description: 'Direct helpline for domestic violence and rights violations', phone: '7827170170', website: 'https://ncw.nic.in', availability: '24/7 Available' },
    { resourceId: 'sup_5', name: 'Childline National Child Protection Helpline', category: 'Child Safety & Protection', description: '24/7 Free emergency helpline for children in distress & POCSO reporting', phone: '1098', website: 'https://wcd.nic.in', availability: '24/7 Free Call (1098)' }
  ]
};

module.exports = demoData;
