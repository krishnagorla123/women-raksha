const OpenAI = require('openai');
const LegalResource = require('../models/LegalResource');
const mongoose = require('mongoose');

const isDbConnected = () => mongoose.connection.readyState === 1;

const POLICE_SECTIONS_DATABASE = [
  // --- BNSS 2023 PROCEDURAL LAW SECTIONS ---
  {
    section: 'BNSS Section 173 (CrPC 154)',
    title: 'Information in Cognizable Cases & Zero FIR',
    keywords: ['fir', 'zero fir', '173', 'cognizable', 'register', 'police station', 'refuse', 'jurisdiction'],
    punishment: 'Police refusal to record FIR is punishable under BNS Sec 199 / IPC Sec 166A (Up to 1 yr imprisonment)',
    details: 'Right to register a Zero FIR at ANY police station regardless of where the incident occurred. Mandates electronic registration and free copy to informant.'
  },
  {
    section: 'BNSS Section 35 & 36',
    title: 'Arrest Without Warrant & Mandatory Police Duties',
    keywords: ['arrest', 'warrant', '35', '36', 'handcuff', 'procedure of arrest', 'police officer'],
    punishment: 'Unlawful arrest violates Art 21 & 22 of Constitution of India',
    details: 'Specifies when police may arrest without warrant. Sec 36 mandates clear identification tags, arrest memo witnessed by family/locality member.'
  },
  {
    section: 'BNSS Section 38',
    title: 'Right of Arrested Person to Meet Advocate',
    keywords: ['advocate', 'lawyer', '38', 'legal advice', 'meet lawyer', 'interrogation'],
    punishment: 'Guaranteed Fundamental Right under Article 22(1) of Constitution',
    details: 'Arrested person is entitled to meet an advocate of their choice during interrogation, though not throughout interrogation.'
  },
  {
    section: 'BNSS Section 43',
    title: 'Arrest How Made & Women Safeguards',
    keywords: ['43', 'arrest how made', 'woman arrest', 'sunset', 'night arrest', 'female officer'],
    punishment: 'Statutory protection for female suspects',
    details: 'Female suspects can only be arrested by a female police officer. No woman shall be arrested after sunset and before sunrise except under exceptional circumstances with prior Magistrate permission.'
  },
  {
    section: 'BNSS Section 47 & 48',
    title: 'Grounds of Arrest, Right to Bail & Information to Family',
    keywords: ['47', '48', 'grounds of arrest', 'inform family', 'relative', 'friend', 'right to bail'],
    punishment: 'Mandatory police duty under BNSS & DK Basu guidelines',
    details: 'Police must immediately inform the arrested person of grounds of arrest, bailable status, and notify a named relative or friend of the arrest and place of detention.'
  },
  {
    section: 'BNSS Section 57 & 58',
    title: '24-Hour Production Before Magistrate',
    keywords: ['57', '58', '24 hours', 'magistrate', 'detain', 'detention limit'],
    punishment: 'Detention beyond 24 hours without Magistrate authorization is illegal confinement under BNS 127',
    details: 'Arrested person must be produced before the nearest Magistrate within 24 hours of arrest (excluding journey time). Cannot be detained further without judicial order.'
  },
  {
    section: 'BNSS Section 176',
    title: 'Mandatory Forensic Investigation for Serious Offences',
    keywords: ['176', 'forensic', 'crime scene', 'investigation procedure', 'evidence collection'],
    punishment: 'Mandatory evidence protocol under BNSS 2023',
    details: 'Mandates visit of forensic experts to crime scenes for offences punishable with 7 years or more imprisonment, with video recording of evidence collection.'
  },
  {
    section: 'BNSS Section 183',
    title: 'Recording of Confessions and Statements by Magistrate',
    keywords: ['183', 'confession', 'statement', 'magistrate recording', 'audio video'],
    punishment: 'Judicial safeguard against coerced police confessions',
    details: 'Magistrate records victim and witness statements. Audio-video electronic recording is permitted for transparency.'
  },
  {
    section: 'BNSS Section 193',
    title: 'Police Report / Charge Sheet & Electronic Copies',
    keywords: ['193', 'charge sheet', 'police report', 'investigation complete', '90 days'],
    punishment: 'Mandatory time limit for trial commencement',
    details: 'Final police report upon investigation completion. Mandates providing electronic copies of charge sheet and documents to accused and victim within 14 days.'
  },
  {
    section: 'BNSS Section 341 & Article 39A',
    title: 'Free Legal Aid at State Expense',
    keywords: ['341', 'legal aid', 'free lawyer', 'state expense', '39a', 'unrepresented'],
    punishment: 'Constitutional entitlement under Article 39A',
    details: 'If an accused or victim does not have sufficient means to engage an advocate, the Court shall assign an advocate for defense at State expense.'
  },
  {
    section: 'BNSS Section 356',
    title: 'Trial in Absentia of Proclaimed Offenders',
    keywords: ['356', 'trial in absentia', 'proclaimed offender', 'absconding', 'fugitive'],
    punishment: 'Ex-parte criminal trial execution under BNSS 2023',
    details: 'If a proclaimed offender absconds to evade trial, the court can proceed with trial and pronounce judgment in their absence after 90 days.'
  },
  {
    section: 'BNSS Section 396 & 397',
    title: 'Victim Compensation & Free Medical Treatment',
    keywords: ['396', '397', 'victim compensation', 'medical treatment', 'free treatment', 'acid attack', 'rehabilitation'],
    punishment: 'Refusal by hospitals is punishable under BNS Sec 198 / IPC Sec 166B',
    details: 'Sec 396 provides Victim Compensation Scheme for injury/rehabilitation. Sec 397 mandates ALL hospitals (public & private) to provide immediate free first-aid/treatment to victims of rape and acid attacks.'
  },
  {
    section: 'BNSS Section 478, 479, 480 & 482',
    title: 'Bail Framework (Bailable, Non-Bailable & Anticipatory Bail)',
    keywords: ['bail', '478', '479', '480', '482', 'anticipatory bail', 'undertrial', 'bailable'],
    punishment: 'Statutory right under Sec 478; Judicial discretion under Sec 480/482',
    details: 'Sec 478: Bail in bailable offences is a right. Sec 479: Undertrials released on bail after serving 1/3rd (first-time) or 1/2 max sentence. Sec 480: Special bail consideration for women/sick/minors. Sec 482: Pre-arrest Anticipatory Bail.'
  },
  {
    section: 'BNSS Section 528',
    title: 'Inherent Powers of High Court',
    keywords: ['528', 'inherent powers', 'quash fir', 'high court', 'abuse of process', 'justice'],
    punishment: 'High Court jurisdiction to quash illegal proceedings',
    details: 'High Court retains inherent powers to make orders necessary to prevent abuse of court process or to secure the ends of justice.'
  },
  {
    section: 'BNSS Section 530 & BSA 2023',
    title: 'Electronic Proceedings & Digital Evidence Rules',
    keywords: ['530', 'electronic mode', 'virtual hearing', 'digital evidence', 'bsa', 'bsa 2023', 'video conferencing'],
    punishment: 'Modernized criminal procedure & evidence standards',
    details: 'Sec 530 permits electronic summons, virtual court hearings, and digital recording of trials. Governed alongside Bharatiya Sakshya Adhiniyam (BSA 2023) for digital evidence admissibility.'
  },

  // --- CONSTITUTION OF INDIA ARTICLES ---
  {
    section: 'Constitution Article 14 & 15',
    title: 'Equality Before Law & Special Provisions for Women',
    keywords: ['article 14', 'article 15', 'equality', 'discrimination', '15(3)', 'women rights', 'constitution'],
    punishment: 'Supreme Constitutional Protection',
    details: 'Art 14 guarantees equality before law. Art 15 prohibits discrimination. Art 15(3) specifically empowers the State to make special laws and protections for women and children.'
  },
  {
    section: 'Constitution Article 19',
    title: 'Fundamental Freedoms (Speech, Movement & Safety)',
    keywords: ['article 19', 'freedoms', 'speech', 'movement', 'liberty', 'constitution'],
    punishment: 'Protected against arbitrary State restrictions',
    details: 'Guarantees freedom of speech, expression, peaceful assembly, movement throughout India, and freedom to practice any profession securely.'
  },
  {
    section: 'Constitution Article 20',
    title: 'Protection in Respect of Conviction for Offences',
    keywords: ['article 20', 'double jeopardy', 'self incrimination', 'ex post facto', 'constitution'],
    punishment: 'Constitutional bar against retrospective conviction',
    details: 'Protects against retrospective criminal laws, double jeopardy (being tried twice for the same offense), and self-incrimination (forcing accused to testify against oneself).'
  },
  {
    section: 'Constitution Article 21',
    title: 'Protection of Life & Personal Liberty',
    keywords: ['article 21', 'life', 'personal liberty', 'privacy', 'dignity', 'speedy trial', 'right to life', 'constitution'],
    punishment: 'Core Fundamental Right enforced by Courts',
    details: 'Guarantees right to life and personal liberty. Encompasses right to privacy, right to live with human dignity, right to speedy trial, and right to free legal representation.'
  },
  {
    section: 'Constitution Article 22',
    title: 'Safeguards Against Arbitrary Arrest & Detention',
    keywords: ['article 22', 'arrest safeguards', 'consult lawyer', '24 hours', 'detention', 'constitution'],
    punishment: 'Constitutional writ remedy under Art 32 / 226',
    details: 'Right to be informed of grounds of arrest, right to consult and be defended by a legal practitioner of choice, and mandatory production before Magistrate within 24 hours.'
  },
  {
    section: 'Constitution Article 23',
    title: 'Prohibition of Human Trafficking & Forced Labour',
    keywords: ['article 23', 'trafficking', 'forced labour', 'begar', 'exploitation', 'constitution'],
    punishment: 'Punishable offense in accordance with BNS / Immoral Traffic Prevention Act',
    details: 'Prohibits trafficking in human beings, forced labor, and illegal exploitation. Violation is an offense punishable by law.'
  },
  {
    section: 'Constitution Article 32 & 226',
    title: 'Writ Jurisdiction of Supreme Court & High Courts',
    keywords: ['article 32', 'article 226', 'writ', 'habeas corpus', 'mandamus', 'supreme court', 'high court', 'constitution'],
    punishment: 'Direct judicial enforcement of Fundamental Rights',
    details: 'Art 32 (Supreme Court) & Art 226 (High Courts) empower citizens to file Writs (such as Habeas Corpus for illegal detention) for direct enforcement of rights.'
  },
  {
    section: 'Constitution Article 39A',
    title: 'Equal Justice & Free Legal Aid',
    keywords: ['article 39a', '39a', 'free legal aid', 'equal justice', 'nalsa', 'dalsa', 'constitution'],
    punishment: 'Directive Principle guiding State legal aid policy',
    details: 'Directs the State to promote justice on a basis of equal opportunity and provide free legal aid through NALSA/SALSA to ensure justice is not denied by reason of economic disability.'
  },
  {
    section: 'Constitution Article 51A(e)',
    title: 'Fundamental Duty to Respect Women\'s Dignity',
    keywords: ['article 51a', '51a(e)', 'fundamental duty', 'dignity of women', 'respect women', 'constitution'],
    punishment: 'Constitutional obligation on every citizen of India',
    details: 'It is the fundamental duty of every citizen of India to promote harmony and renounce practices derogatory to the dignity of women.'
  },

  // --- BNS / OFFENCES & PUNISHMENTS ---
  {
    section: 'BNS Section 78 / IPC Section 354D',
    title: 'Stalking & Electronic Cyber Stalking',
    keywords: ['stalk', 'stalking', 'follow', 'following', 'monitor', 'chase', 'shadow', 'bns'],
    punishment: 'Up to 3 years imprisonment for 1st offense / Up to 5 years for repeat offense',
    details: 'Criminalizes following a woman, contacting her despite clear refusal, or monitoring her mobile phone, social media, or internet activity.'
  },
  {
    section: 'BNS Section 74, 75 & 79 / IPC Section 354, 354A & 509',
    title: 'Sexual Harassment & Insulting Female Modesty',
    keywords: ['harass', 'harassment', 'touch', 'catcall', 'abuse', 'gestures', 'verbal', 'modesty', 'bns'],
    punishment: '1 to 5 years rigorous imprisonment + Fine',
    details: 'Covers physical contact, demanding sexual favors, showing pornography against will, catcalling, or words/gestures insulting female modesty.'
  },
  {
    section: 'BNS Section 85 & 86 / IPC Section 498A',
    title: 'Domestic Abuse & Cruelty by Spouse / In-Laws',
    keywords: ['domestic', 'husband', 'in-law', 'in-laws', 'family', 'beat', 'dowry', 'cruelty', 'marriage', 'bns'],
    punishment: 'Up to 3 years imprisonment + Fine',
    details: 'Subjecting a woman to physical, mental, emotional, or economic cruelty, or illegal dowry demands.'
  },
  {
    section: 'BNS Section 351 / IPC Section 503 & 506',
    title: 'Criminal Intimidation & Extortion Threats',
    keywords: ['threat', 'threatening', 'extort', 'blackmail', 'money', 'kill', 'call', 'bns'],
    punishment: 'Up to 2 to 7 years imprisonment depending on severity',
    details: 'Threatening harm to a woman\'s person, reputation, or property via phone calls, SMS, WhatsApp, or social media.'
  },
  {
    section: 'IT Act Section 66E, 67 & 67A',
    title: 'Cyber Privacy Violation & Obscene Photos/Videos',
    keywords: ['cyber', 'photo', 'picture', 'nude', 'video', 'leak', 'online', 'privacy', 'whatsapp', 'instagram', 'it act'],
    punishment: 'Up to 3-5 years imprisonment + ₹5 Lakh fine (Non-bailable offense)',
    details: 'Capturing, publishing, or transmitting private body photos, videos, or explicit content electronically without explicit consent.'
  },
  {
    section: 'POSH Act 2013 Section 4 & 9',
    title: 'Workplace Sexual Harassment Redressal',
    keywords: ['workplace', 'office', 'boss', 'manager', 'job', 'colleague', 'posh', 'company', 'posh act'],
    punishment: 'Mandatory 90-day ICC Inquiry + Employment Termination & Police prosecution',
    details: 'Mandates an Internal Complaints Committee (ICC) in every organization with 10+ employees.'
  },
  {
    section: 'POCSO Act 2012 Section 3 & 4',
    title: 'Protection of Children from Sexual Offences',
    keywords: ['pocso', 'minor', 'child', 'underage', 'pocso act'],
    punishment: 'Minimum 20 years up to Life Imprisonment or Death Penalty',
    details: 'Protection of Children from Sexual Offences Act. Mandatory fast-track court trial.'
  },

  // --- BNSS PREVENTIVE & POLICE INVESTIGATION POWERS ---
  {
    section: 'BNSS Section 168, 169 & 170',
    title: 'Police Duty to Prevent Cognizable Offences & Preventive Arrest',
    keywords: ['preventive arrest', '168', '169', '170', 'prevent offence', 'police duty', 'cognizable'],
    punishment: 'Statutory preventive authority under BNSS 2023',
    details: 'Sec 168 mandates police to prevent cognizable offences. Sec 170 empowers police to arrest without warrant persons designing to commit cognizable offences if crime cannot be otherwise prevented.'
  },
  {
    section: 'BNSS Section 171 & 172',
    title: 'Prevention of Injury to Public Property & Obedience to Police',
    keywords: ['171', '172', 'public property', 'lawful directions', 'obey police', 'traffic direction'],
    punishment: 'Disobedience punishable under BNS Sec 223 / IPC Sec 188',
    details: 'Sec 171 empowers police to prevent damage to public property. Sec 172 mandates that all persons are bound to obey lawful directions given by police officers.'
  },
  {
    section: 'BNSS Section 184',
    title: 'Mandatory Free Medical Examination of Rape Victim',
    keywords: ['184', 'medical exam', 'rape victim', '24 hours', 'medical practitioner', 'consent'],
    punishment: 'Mandatory statutory investigation protocol',
    details: 'Mandates medical examination of a rape victim by a registered medical practitioner within 24 hours of receiving information, with explicit consent, free of cost.'
  },
  {
    section: 'BNSS Section 185 & 192',
    title: 'Search by Police Officer & Mandatory Case Diary',
    keywords: ['185', '192', 'search', 'case diary', 'investigating officer', 'io notes'],
    punishment: 'Procedural transparency requirement for criminal trial',
    details: 'Sec 185 allows IO to conduct search with recorded grounds. Sec 192 mandates maintaining a daily Case Diary recording time of call, places visited, and statement summaries.'
  },
  {
    section: 'BNSS Section 194, 195 & 196',
    title: 'Police Inquest Inquiry into Unnatural Deaths & Suicides',
    keywords: ['194', '195', '196', 'inquest', 'unnatural death', 'suicide', 'dowry death', 'magistrate inquiry'],
    punishment: 'Mandatory magistrate inquest for dowry deaths or police custody deaths',
    details: 'Police must immediately report unnatural/suspicious deaths to Executive Magistrate and conduct local inquest with 2+ witnesses. Mandatory judicial inquiry for custody or dowry deaths.'
  },

  // --- POLICE ACT 1861 & ADMINISTRATIVE POWERS ---
  {
    section: 'Police Act 1861 Section 22 & 23',
    title: 'Police Always on Duty & Core Statutory Duties',
    keywords: ['police act', 'always on duty', 'section 22', 'section 23', 'police duties', 'detect crime'],
    punishment: 'Departmental action & statutory liability for dereliction of duty',
    details: 'Sec 22: Every police officer is considered always on duty 24/7 across the state. Sec 23: Mandatory duties include preventing offences, collecting intelligence, detecting crime, and apprehending offenders.'
  },
  {
    section: 'Police Act 1861 Section 30, 31 & 34',
    title: 'Public Assemblies, Processions & Road Nuisance Regulation',
    keywords: ['section 30', 'section 31', 'section 34', 'procession', 'traffic order', 'public road', 'nuisance'],
    punishment: 'Police orders enforceable under law; fines and detention for road nuisance',
    details: 'Sec 30/31 empowers police to license public assemblies/processions and keep order on public roads, ghats, and streets. Sec 34 penalizes slaughtering animals, reckless driving, or public harassment on roads.'
  },

  // --- SPECIAL LAWS ENFORCED BY POLICE ---
  {
    section: 'Dowry Prohibition Act 1961 Section 3 & 4',
    title: 'Offence of Giving, Taking or Demanding Dowry',
    keywords: ['dowry', 'dowry act', 'dowry prohibition', 'demanding dowry', 'marriage gift'],
    punishment: 'Minimum 5 years imprisonment + fine up to ₹15,000 or dowry value',
    details: 'Giving, taking, or abetting dowry is a cognizable and non-bailable offence. Demanding dowry carries up to 2 years imprisonment.'
  },
  {
    section: 'Protection of Women from Domestic Violence Act 2005 (PWDVA)',
    title: 'Civil Protection Orders & Protection Officers',
    keywords: ['pwdva', 'protection order', 'protection officer', 'shared household', 'residence order'],
    punishment: 'Breach of Protection Order is punishable with 1 yr imprisonment + ₹20,000 fine under Sec 31',
    details: 'Provides immediate emergency protection orders, residence rights, monetary relief, and custody orders through Protection Officers and Magistrates.'
  },
  {
    section: 'Immoral Traffic (Prevention) Act 1956 (ITPA)',
    title: 'Prevention of Commercial Sexual Exploitation & Brothel Raids',
    keywords: ['itpa', 'immoral traffic', 'brothel', 'trafficking', 'rescue', 'exploitation'],
    punishment: '7 years to Life Imprisonment for trafficking or exploiting women/minors',
    details: 'Empowers police officers of Special Officer rank to conduct rescue operations, raid brothels, and prosecute human traffickers.'
  },
  {
    section: 'SC/ST (Prevention of Atrocities) Act 1989',
    title: 'Protection Against Caste-Based Atrocities & Harassment',
    keywords: ['sc st act', 'atrocities', 'caste harassment', 'dsp investigation', 'non bailable'],
    punishment: 'Rigorous imprisonment from 6 months up to Life Imprisonment + Victim Compensation',
    details: 'Criminalizes caste-based abuse, insult, or violence against SC/ST individuals. Investigation conducted by DSP rank officer with non-bailable arrest provisions.'
  },
  {
    section: 'Juvenile Justice (JJ) Act 2015 & Special Police Units',
    title: 'Child in Conflict with Law & Special Juvenile Police Unit (SJPU)',
    keywords: ['juvenile justice', 'jj act', 'sjpu', 'child protection', 'child welfare officer'],
    punishment: 'Mandatory rehabilitation focus for minors',
    details: 'Mandates a Child Welfare Police Officer in every police station and a Special Juvenile Police Unit (SJPU) in every district to handle minor offenders and child victims.'
  }
];

const chatWithAI = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Message is required for AI legal consultation.' });
    }

    const raw = message.trim();
    const q = raw.toLowerCase();

    // 1. Immediate Danger Check
    const dangerKeywords = ['attack', 'attacking', 'hitting', 'knife', 'weapon', 'break into', 'danger right now', 'killing', 'chasing me', 'emergency right now', 'hurt me right now'];
    const isImmediateDanger = dangerKeywords.some(k => q.includes(k));

    if (isImmediateDanger) {
      return res.json({
        success: true,
        isImmediateDanger: true,
        response: `🚨 <strong>IMMEDIATE EMERGENCY SAFETY WARNING:</strong><br><br>
If you are in immediate danger, move to a safe, populated place if possible and contact emergency services now.<br><br>
<div style="display: flex; gap: 0.5rem; margin-top: 0.8rem; flex-wrap: wrap;">
  <a href="#sos" onclick="triggerSOSImmediate()" style="background: #ef4444; color: white; padding: 0.6rem 1rem; border-radius: 8px; font-weight: bold; text-decoration: none;">🚨 SEND SOS</a>
  <a href="tel:112" style="background: #10b981; color: white; padding: 0.6rem 1rem; border-radius: 8px; font-weight: bold; text-decoration: none;">📞 CALL EMERGENCY (112)</a>
</div>`,
        disclaimer: 'DISCLAIMER: In an active physical emergency, prioritize immediate physical safety and call 112.'
      });
    }

    // 2. Query verified legal resources from DB
    let dbResourcesText = '';
    if (isDbConnected()) {
      try {
        const resources = await LegalResource.find({ active: true }).limit(10);
        if (resources && resources.length > 0) {
          dbResourcesText = resources.map(r => `${r.title} (${r.lawReference} Sec ${r.section || ''}): ${r.description}`).join('\n');
        }
      } catch (e) {}
    }

    const systemPrompt = `You are the Raksha AI Legal Assistant, an expert in Indian laws regarding women's safety, BNS 2023 (Bharatiya Nyaya Sanhita), BNSS, POSH Act, IT Act 2000, and POCSO.
Your purpose:
1. Provide empathetic, clear, structured safety and legal guidance.
2. If the situation suggests any threat or harassment, outline step-by-step actions:
   - Priority on immediate personal safety.
   - Do not delete messages/call logs; take screenshots & preserve original media as evidence.
   - Reporting options (Zero FIR under BNSS Sec 173, Cyber Crime portal cybercrime.gov.in, Women Helpline 1091, Emergency 112).
   - Relevant Indian legal provisions (BNS, IT Act, POSH).
3. Do not state legal outcomes as guarantees. Always include a disclaimer that exact applicability depends on specific facts and should be confirmed with a qualified legal professional or authority.
4. Format output with HTML tags (e.g. <strong>, <br>, <ul>, <li>) for crisp, modern reading.

Verified Legal Knowledge Base Context:
${dbResourcesText || 'BNS Sec 78 (Stalking), BNS Sec 351 (Criminal Intimidation), IT Act Sec 66E/67 (Cyber Crimes), BNSS Sec 173 (Zero FIR), POSH Act 2013 (Workplace Harassment).'}`;

    // 3a. Gemini API Call if Gemini key exists
    const geminiKey = process.env.GEMINI_API_KEY || (process.env.AI_API_KEY && process.env.AI_API_KEY.startsWith('AIza') ? process.env.AI_API_KEY : null);
    if (geminiKey) {
      try {
        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nUser Question: ${raw}` }] }]
          })
        });
        const geminiData = await geminiRes.json();
        if (geminiData.candidates && geminiData.candidates[0] && geminiData.candidates[0].content) {
          const aiReply = geminiData.candidates[0].content.parts[0].text;
          return res.json({
            success: true,
            isImmediateDanger: false,
            response: aiReply,
            disclaimer: 'DISCLAIMER: The exact applicability of a legal provision depends on the facts and should be confirmed with a qualified legal professional or appropriate authority.'
          });
        }
      } catch (err) {
        console.error('[Raksha AI] Gemini API Call Error:', err.message);
      }
    }

    // 3b. OpenAI API Call if API key exists
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey !== 'mock_demo_ai_key' && !apiKey.includes('mock')) {
      const openai = new OpenAI({ apiKey });
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

      const completion = await openai.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: raw }
        ],
        temperature: 0.3,
        max_tokens: 600
      });

      const aiReply = completion.choices[0].message.content;

      return res.json({
        success: true,
        isImmediateDanger: false,
        response: aiReply,
        disclaimer: 'DISCLAIMER: The exact applicability of a legal provision depends on the facts and should be confirmed with a qualified legal professional or appropriate authority.'
      });
    }

    // 4. Fallback structured legal information generator (if OPENAI_API_KEY is not configured)
    const qWords = q.split(/[\s,./\-\(\)]+/).filter(w => w.length > 1);

    const matchedSections = POLICE_SECTIONS_DATABASE.filter(sec => {
      const secText = `${sec.section} ${sec.title} ${sec.details} ${sec.keywords.join(' ')}`.toLowerCase();
      
      // 1. Direct keyword match
      if (sec.keywords.some(k => q.includes(k.toLowerCase()))) return true;

      // 2. Section/Article number match (e.g., "35", "173", "482", "22", "39a", "21")
      const secNumbers = sec.section.match(/\b\d+[a-z]?\b/gi) || [];
      if (secNumbers.some(num => qWords.includes(num.toLowerCase()))) return true;

      // 3. Word match for queries like "BNS vs BNSS" or "arrest rights"
      if (secText.includes(q) || qWords.filter(w => w.length > 3).some(w => secText.includes(w))) return true;

      return false;
    });

    let sectionsHTML = '';
    if (matchedSections.length > 0) {
      sectionsHTML = matchedSections.map(s => `
        <div style="background: rgba(139, 92, 246, 0.08); border-left: 4px solid #8b5cf6; padding: 0.65rem 0.85rem; border-radius: 8px; margin: 0.4rem 0;">
          <strong style="color: #8b5cf6;">⚖️ ${s.section}</strong> - <em>${s.title}</em><br>
          <span style="font-size: 0.88rem; display: block; margin-top: 0.2rem;">${s.details}</span>
          <span style="font-size: 0.8rem; color: #ef4444; font-weight: 700; display: block; margin-top: 0.2rem;">Punishment: ${s.punishment}</span>
        </div>
      `).join('');
    }

    const fallbackResponse = `<strong>💡 Legal Information & Action Plan for your query:</strong><br><br>
1. <strong>Prioritize Safety:</strong> If you feel unsafe, move to a secure location or call National Emergency <a href="tel:112" style="color: #ef4444; font-weight: bold;">112</a>.<br>
2. <strong>Preserve Evidence:</strong> Save original unedited screenshots, text messages, phone numbers, and timestamps.<br>
3. <strong>Reporting Rights:</strong> Under BNSS Section 173, you have the right to register a <strong>Zero FIR</strong> at any police station regardless of jurisdiction.<br><br>
${sectionsHTML ? `<strong>Relevant Legal Provisions:</strong><br>${sectionsHTML}<br>` : ''}
<em>Note: To enable live GPT AI responses, please add <code>OPENAI_API_KEY</code> to your backend <code>.env</code> file.</em>`;

    return res.json({
      success: true,
      isImmediateDanger: false,
      response: fallbackResponse,
      disclaimer: 'DISCLAIMER: The exact applicability of a legal provision depends on the facts and should be confirmed with a qualified legal professional or appropriate authority.'
    });

  } catch (err) {
    next(err);
  }
};

module.exports = {
  chatWithAI
};
