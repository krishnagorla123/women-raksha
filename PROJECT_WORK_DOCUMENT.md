# PROJECT WORK DOCUMENT

## **RAKSHA**
### **AI-Powered Women's Safety, Evidence Preservation and Legal Guidance Web Application**

---

# ABSTRACT

Women's safety remains a critical concern due to underreporting, lack of legal awareness, difficulty in accessing support services, and the loss or manipulation of important digital evidence. Victims may hesitate to report incidents because of fear, social pressure, complicated legal procedures, or lack of knowledge about their rights.

**Raksha** is a secure, AI-powered web application designed to provide women with a centralized platform for incident reporting, digital evidence preservation, emergency assistance, and rights-based legal guidance. The system enables users to securely document incidents, upload supporting evidence, understand their legal rights in simple language, and access appropriate support resources.

The application uses artificial intelligence to provide conversational guidance and help users understand available options based on the information they provide. Evidence uploaded by users can be organized with relevant metadata such as timestamps and incident descriptions to help maintain an organized record.

Raksha is designed with privacy and security as major priorities. User authentication, secure data storage, access control, and protection of sensitive information are incorporated into the system. The application aims to reduce barriers to reporting, improve legal awareness, and provide users with a reliable digital support platform.

---

# CHAPTER 1 – INTRODUCTION

## 1.1 Introduction
Women's safety is an important social and technological concern. Although laws and support mechanisms exist, many women do not report incidents because they may not know where to report, what legal rights they have, or how to preserve evidence.

Traditional methods of seeking help often require visiting police stations, legal offices, hospitals, or support organizations. This can be difficult for someone experiencing fear, harassment, abuse, or an emergency.

The proposed **Raksha web application** attempts to address these challenges by bringing several important services together in a single secure platform.

The application provides:
* Secure incident reporting
* Digital evidence organization
* AI-powered guidance
* Legal rights information
* Emergency assistance
* Support-resource information
* User privacy and security

## 1.2 Problem Statement
Women face several barriers when dealing with harassment, abuse, threats, stalking, or other safety-related incidents. These include fear of reporting, lack of awareness about legal rights, complicated procedures, difficulty finding appropriate support, and loss of important digital evidence.

Existing systems are often fragmented. Information about legal procedures, emergency contacts, reporting mechanisms, and support organizations may be distributed across different platforms.

Therefore, there is a need for a secure and accessible digital platform that helps women document incidents, preserve evidence, understand their rights, and identify appropriate support options.

**Raksha** addresses this problem by providing a centralized AI-powered web application for incident reporting, evidence preservation, legal guidance, and safety support.

## 1.3 Motivation
The main motivation behind Raksha is to use technology to reduce the barriers faced by women when seeking help.

The project is motivated by the following issues:
1. Fear of reporting incidents.
2. Lack of awareness about legal rights.
3. Difficulty understanding legal procedures.
4. Loss of screenshots, messages, images, or other evidence.
5. Difficulty identifying appropriate support resources.
6. Lack of a centralized platform.
7. Need for privacy and secure handling of sensitive information.

## 1.4 Objectives
The main objectives of Raksha are:
* To provide a secure platform for incident documentation.
* To help users preserve digital evidence in an organized manner.
* To provide AI-based informational guidance.
* To explain legal rights in simple language.
* To provide emergency support information.
* To help users identify suitable reporting or support channels.
* To protect sensitive user information.
* To provide an easy-to-use interface accessible through a web browser.

## 1.5 Scope of the Project
The scope of Raksha includes:

### User Management
Users can register and securely log into the application.

### Incident Reporting
Users can record details about an incident.

### Evidence Management
Users can upload and organize relevant files such as:
* Images
* Screenshots
* Documents
* Audio/video files
* Messages or other digital records

### AI Assistant
The AI assistant can help users understand:
* What steps they can consider
* General legal information
* Available support options
* How to organize an incident record

### Legal Guidance
The application provides general rights-based information in understandable language.

### Emergency Support
Users can quickly access emergency contact and support information.

> Raksha should present legal information as **general informational guidance**, not as a replacement for a lawyer or official authority.

---

# CHAPTER 2 – EXISTING SYSTEM

## 2.1 Existing System
Currently, women may depend on multiple systems to report incidents and obtain assistance.

Examples include:
* Police stations
* Emergency helplines
* Legal aid services
* Government websites
* NGOs
* Social support networks
* Individual legal consultations

These services can be useful but are often distributed across different channels.

## 2.2 Problems in Existing System
1. **Fragmented Information**: Users may have to search multiple websites and services.
2. **Lack of Legal Awareness**: Many users may not understand their basic rights or available procedures.
3. **Evidence Loss**: Digital evidence can be accidentally deleted, lost, or scattered across different devices.
4. **Reporting Barriers**: Fear and uncertainty may prevent victims from reporting incidents.
5. **Lack of Centralized Support**: Emergency assistance, evidence management, and legal information are usually not available through one platform.
6. **Complexity**: Legal procedures can be difficult for users without legal knowledge.

---

# CHAPTER 3 – PROPOSED SYSTEM

## 3.1 Proposed System
The proposed system is **Raksha**, a secure web application designed to provide safety-related support through a centralized platform.

The application contains multiple interconnected modules:
1. User Authentication
2. User Dashboard
3. Incident Reporting
4. Evidence Vault
5. AI Safety Assistant
6. Legal Rights Guide
7. Emergency Assistance
8. Support Resources
9. Incident History
10. Admin Management

## 3.2 System Workflow
```text
User -> Login -> Dashboard -> [ Report Incident | Evidence Vault | AI Assistant | Legal Guide | Emergency Help ]
```

## 3.3 Advantages of Proposed System
* Centralized safety platform
* Easy incident documentation
* Organized evidence storage
* AI-powered informational assistance
* Simple legal guidance
* Quick access to emergency resources
* Privacy-focused design
* User-friendly interface

---

# CHAPTER 4 – SYSTEM REQUIREMENTS

## 4.1 Hardware Requirements
* **Processor**: Intel i3 / i5 or equivalent
* **RAM**: 4 GB min / 8 GB recommended
* **Storage**: 10 GB SSD available
* **Internet & Display**: Broadband connection, Standard web display

## 4.2 Software Requirements
* **Frontend**: HTML5, CSS3, JavaScript / React.js
* **Backend**: Node.js, Express.js
* **Database**: MongoDB
* **AI Integration**: AI/LLM API for conversational legal/safety guidance

---

# CHAPTER 5 – SYSTEM DESIGN

## 5.1 System Architecture
```text
                +----------------------+
                |       USER           |
                +----------+-----------+
                           |
                           v
                +----------------------+
                |   RAKSHA WEB APP     |
                +----------+-----------+
                           |
             +-------------+-------------+
             |             |             |
             v             v             v
       Authentication   Dashboard    AI Assistant
             |             |             |
             v             v             v
          User DB     Incident DB    AI Service
```

---

# CHAPTER 6 – MODULE DESCRIPTION

1. **User Authentication & Role-Based Control Module**: Secure Registration, Separate User & Admin Logins, Hashed Session control, and Role-Based UI customization (hiding user-only features like "Raise Complaint", "AI Legal Assistant", and Location Sharing / Emergency SOS triggers when logged in as Police Admin).
2. **User Safety Dashboard**: Quick navigation tiles, emergency helpline phone links (`7337086348`), WhatsApp live location sharing button, and active SOS status cards.
3. **Incident Reporting Module**: Categorized reporting with date, time, GPS location, detailed narrative, and evidence file attachment.
4. **Evidence Vault**: Secure multi-media uploader with explicit **Evidence Description** fields (*What is this evidence? What does it show?*) and cryptographic SHA-256 hash signatures.
5. **Emergency SOS & Live Location Sharing Module**: Continuous real-time GPS tracking stream (`navigator.geolocation.watchPosition`), interactive Leaflet OpenStreetMap view with pulsing location markers, speed/accuracy meters, and panic siren audio synthesizer.
6. **WhatsApp Emergency Location Dispatcher**: Direct one-tap WhatsApp integration (`https://wa.me/917337086348`) broadcasting structured live GPS Google Maps links, accuracy, timestamp, and user contact info to Police Admin (`7337086348`).
7. **Police Admin Command Center & Real-Time Radar**: Live Police Radar Map displaying active distress locations, live tracking streams, interactive **Emergency Voice Call Lift System** (`LIFT CALL` button connecting live voice call overlay, call duration timer, GPS coords, and instant squad dispatch), turn-by-turn Google Maps navigation, direct phone calling, and police squad dispatch actions.
8. **Police Case Progress Tracking & Officer Logs**: End-to-end complaint dispatching system allowing Police Admins to assign officers, update case status (`SUBMITTED`, `UNDER REVIEW`, `ACTION INITIATED`, `RESOLVED`, `CLOSED`), log official progress remarks, and provide users with a visual 4-step progress stepper and chronological case history timeline.
9. **AI Safety & Legal Assistant Module**: Interactive conversational AI guiding users through safety protocols, evidence preservation tips, and accurate legal provisions under Indian Law (BNS 2023, BNSS 2023, BSA 2023, Police Act 1861, Constitution Articles, IT Act, POSH Act, PWDVA 2005, and POCSO Act 2012). Features built-in offline legal search engine (`generateOfflineAIResponse`), Google Gemini API key support, OpenAI API key support, and 9 interactive quick-preset chips for Zero FIR (BNSS 173), Arrest Safeguards (BNSS 35-48 / Art 22), Preventive Arrest (BNSS 168-170), Victim Medical Exam (BNSS 184), Bail Framework (BNSS 478-482), Police Duties (Police Act 1861 Sec 22/23), Special Protection Laws (POCSO, PWDVA, ITPA, Dowry Act, SC/ST Act, JJ Act), Free Legal Aid (Art 39A / BNSS 341), and the 3-Law Criminal Framework (BNS vs BNSS vs BSA vs Constitution).
10. **Legal Rights Guide**: Knowledge base of 18 verified legal provisions covering BNSS 2023 FIR & arrest procedures, Police Act 1861 duties, Constitution Articles 14, 15, 21, 22, 32, 39A & 226, IT Act Sec 66E/67A, POSH Act 2013, PWDVA 2005, Dowry Prohibition Act 1961, ITPA 1956, SC/ST Act 1989, Juvenile Justice Act 2015, and POCSO Act 2012 with category filtering and keyword search.

---

# CHAPTER 7 – DATABASE DESIGN

* **Users**: `user_id`, `name`, `email`, `password_hash`, `phone`, `role`, `emergency_contact`, `created_at`
* **Incidents / Complaints**: `complaint_id`, `user_id`, `user_name`, `type`, `incident_date`, `incident_time`, `location`, `description`, `status`, `priority`, `admin_response`, `case_history`, `created_at`, `updated_at`
* **Emergency Alerts & Live Locations**: `alert_id`, `user_id`, `user_name`, `phone`, `latitude`, `longitude`, `accuracy`, `speed`, `heading`, `status`, `is_live_tracking`, `created_at`, `updated_at`
* **Evidence**: `evidence_id`, `complaint_id`, `user_id`, `file_name`, `file_type`, `file_path`, `file_size`, `evidenceDescription`, `hash_signature`, `uploaded_at`
* **LegalResources**: `resource_id`, `category`, `title`, `description`, `law_reference`, `explanation`, `source` (Includes 18 cards: Zero FIR, Stalking, Cyber Crime, Voyeurism, Harassment, Domestic Violence, POSH Act, POCSO Act 2012, Arrest Safeguards, Advocate Rights, Women Arrest Rules, 24-Hr Production, Forensic Investigation, Free Legal Aid, Victim Compensation, Free Medical Treatment under BNSS 397, Bail Framework, Police Duties under Police Act 1861, Dowry Prohibition Act, ITPA 1956, SC/ST Act 1989, and JJ Act 2015)
* **SupportResources**: `resource_id`, `name`, `category`, `description`, `phone`, `website`, `availability` (1091 Women Helpline, 112 Emergency Dispatch, 1930 Cyber Crime, 7827170170 NCW Helpline, and 1098 Childline Helpline)

---

# CHAPTER 8 – ALGORITHMS / METHODOLOGY

* **Authentication Algorithm**: Role-based access control (RBAC), bcrypt password hash checking & JWT token session state.
* **Live GPS Tracking Algorithm**: Continuous HTML5 Geolocation `watchPosition` stream with high-accuracy GPS sampling, speed/heading calculations, and socket/polling map updates.
* **Evidence Preservation Algorithm**: Metadata tagging, explicit evidence description mapping, and cryptographic SHA-256 hash generation for legal chain-of-custody verification.
* **Case Progress Stepper Algorithm**: State machine transitions for complaint statuses (`SUBMITTED` ➔ `UNDER REVIEW` ➔ `ACTION INITIATED` ➔ `RESOLVED`), storing chronological officer logs with timestamps.
* **AI Legal Guidance Algorithm**: Multi-word & section-number keyword matching engine for BNS 2023, BNSS 2023, BSA 2023, Police Act 1861, Constitution Articles 14-226, POSH Act, PWDVA 2005, and POCSO Act 2012, returning formatted legal section cards, punishment details, Zero FIR rights, emergency action plans, and support helpline guidance.

---

# CHAPTER 9 – USER INTERFACE DESIGN

Responsive mobile-first layout with dark/light themes, glassmorphism card components, Leaflet interactive map containers, 9 interactive quick preset chips for AI legal queries (Zero FIR, Arrest Safeguards, Preventive Arrest, Rape Victim Exam, Bail Rules, Police Duties, Special Protection Laws, Free Legal Aid, 3-Law Comparison), panic siren button, direct WhatsApp emergency sharing buttons, and modal view report printing.

---

# CHAPTER 10 – SECURITY AND PRIVACY

1. Authenticated session control with Role-Based Access Control (RBAC).
2. Hashed user credentials and protected API routes.
3. Input validation & HTML escaping to prevent XSS.
4. Secure evidence file uploads with cryptographic hash signatures.

---

# CHAPTER 11 – TESTING & TEST CASES

| Test ID | Test Case | Expected Result |
| :--- | :--- | :--- |
| T01 | Submit Incident Report | Complaint transmitted to Police Command Center & assigned ID |
| T02 | Start Live Location Sharing | Continuous GPS stream updates user map & Police Admin radar |
| T03 | WhatsApp Location Share | Opens WhatsApp to 7337086348 with live Google Maps link & coordinates |
| T04 | Police Case Progress Update | Officer logs remarks & status; User progress stepper updates in real-time |
| T05 | Admin Role UI Control | "Raise Complaint" form hidden when logged in as Police Admin |
| T06 | Upload Evidence File | File stored with explicit Evidence Description and SHA-256 hash |
| T07 | Trigger Emergency SOS | Loud panic siren plays, GPS pinned, and alert sent to Police Command |
| T08 | Ask AI Assistant (BNSS & Police Laws) | Returns accurate BNSS Sec 35-58, 168-176, 184, 193, 396-397, 478-482, Police Act 1861 Sec 22/23, and Constitution Art 14-226 guidance |
| T09 | Ask AI Assistant (Special Protection Laws) | Returns detailed POCSO, PWDVA, POSH, Dowry Act, ITPA, SC/ST Act, and JJ Act legal provisions and helplines |
| T10 | Police Admin Lift Voice Call | Opens Emergency Dispatch Voice Call Overlay with active timer, live GPS coordinates, sound chime, and patrol squad dispatch options |
| T11 | Admin Role UI Customization | "My Complaints" tab and page heading dynamically updated to "User Complaints" for Police Admin logins |

---

# CHAPTER 12 – CONCLUSION & FUTURE SCOPE

**Raksha** provides an accessible, unified digital safety platform empowering women through evidence organization, comprehensive legal awareness (BNS 2023, BNSS 2023, BSA 2023, Police Act 1861, Constitution Articles, Special Laws), live GPS tracking, direct WhatsApp dispatch, and transparent police case progress tracking. Future scope includes native mobile app deployment (iOS/Android), multilingual support (Hindi, Telugu, Tamil, Kannada), and offline mesh safety mode.


