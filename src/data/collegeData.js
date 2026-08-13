export const collegeInfo = {
  name: "Iswar Saran Degree College",
  shortName: "ISDC",
  hindiName: "ईश्वर शरण डिग्री कॉलेज",
  tagline: "More than five decades of academic excellence, research, discipline, and student development.",
  established: 1970,
  type: "Public / Constituent Postgraduate College",
  affiliation: "University of Allahabad (A Central University)",
  recognition: "UGC Recognized under Section 2(f) and 12(B)",
  accreditation: "NAAC Accredited (B+ Grade)",
  address: "Salori–Govindpur Link Road, Prayagraj (Allahabad), Uttar Pradesh, PIN - 211004, India",
  phone: "+91 (0532) 2544520, +91 (0532) 2544522",
  email: "principal@isdc.ac.in",
  admissionsEmail: "admissions@isdc.ac.in",
  registrarEmail: "registrar@isdc.ac.in",
  website: "https://www.isdc.ac.in",
  principalName: "Prof. (Dr.) Anand Kumar Srivastava",
  principalDesignation: "Principal & Professor of Modern History",
};

export const quickNotices = [
  {
    id: 1,
    title: "CUET-UG 2026: ISDC Cut-Off & Counselling Schedule for B.A., B.Sc., B.Com. & B.A. LL.B.",
    date: "August 12, 2026",
    isNew: true,
    category: "Admissions",
    link: "/admissions"
  },
  {
    id: 2,
    title: "CRET 2026: Combined Research Entrance Test Notification for Ph.D. Admissions in 8 Disciplines",
    date: "August 10, 2026",
    isNew: true,
    category: "Research",
    link: "/research"
  },
  {
    id: 3,
    title: "UP Post-Matric Scholarship & Fee Reimbursement 2026-27 Application Verification Guidelines",
    date: "August 08, 2026",
    isNew: true,
    category: "Scholarship",
    link: "/students"
  },
  {
    id: 4,
    title: "National Seminar on 'Indian Knowledge Systems (IKS) & Modern Pedagogy' on Sept 18-19, 2026",
    date: "August 05, 2026",
    isNew: false,
    category: "Academic",
    link: "/research"
  },
  {
    id: 5,
    title: "Annual Inter-Collegiate Athletics & Cricket Championship Trials at ISDC Sports Pavilion",
    date: "August 02, 2026",
    isNew: false,
    category: "Sports",
    link: "/campus"
  }
];

export const statistics = [
  { label: "Years of Heritage & Excellence", value: "54+", suffix: "Years", desc: "Serving higher education since 1970" },
  { label: "Academic Departments", value: "22+", suffix: "Depts", desc: "Across Arts, Science, Commerce & Law" },
  { label: "Enrolled Learners", value: "9,200+", suffix: "Students", desc: "Undergraduate, PG and Doctoral Scholars" },
  { label: "Faculty & Research Guides", value: "115+", suffix: "Faculty", desc: "Distinguished scholars & UGC guides" },
  { label: "Research Scholars (Ph.D.)", value: "180+", suffix: "Scholars", desc: "Pursuing active doctoral dissertations" },
  { label: "Central & Digital Library Books", value: "78,000+", suffix: "Volumes", desc: "E-Journals, Shodhganga & DELNET" }
];

export const timelineEvents = [
  {
    year: "1970",
    title: "Foundation of ISDC",
    desc: "Established under the aegis of the Iswar Saran Ashram to bring quality higher education to the youth of Eastern Uttar Pradesh and Prayagraj."
  },
  {
    year: "1980",
    title: "Affiliation Strengthened",
    desc: "Gained full recognition under University of Allahabad and UGC Sections 2(f) and 12(B) with expanding undergraduate courses."
  },
  {
    year: "2005",
    title: "Constituent College of Central University",
    desc: "Elevated to the prestigious status of Constituent Postgraduate College when University of Allahabad was declared a Central University."
  },
  {
    year: "2014",
    title: "Introduction of B.A. LL.B. & B.Voc.",
    desc: "Launched professional 5-Year Integrated Law (B.A. LL.B.) and UGC-approved Bachelor of Vocation programs."
  },
  {
    year: "2018",
    title: "NAAC B+ Accreditation & Ph.D. Research Centers",
    desc: "Recognized as leading doctoral research centers in Commerce, Ancient History, Hindi, English, Economics, and Sociology."
  },
  {
    year: "2026",
    title: "Digital Campus & Advanced Research",
    desc: "Smart hybrid classrooms, synthetic sports infrastructure, digital ERP student services, and IKS Center."
  }
];

export const visionMission = {
  vision: "To emerge as a premier center of transformative higher education rooted in profound ethical values, cutting-edge research, critical inquiry, digital innovation, and selfless national service in the historic land of Prayagraj.",
  mission: [
    "Provide inclusive, affordable, and high-quality education across diverse humanities, sciences, commerce, and legal disciplines.",
    "Promote an active culture of interdisciplinary research, patent development, and publication in reputed global journals.",
    "Instill democratic values, social empathy, environmental consciousness, and constitutional ethics among learners.",
    "Bridge the academia-industry gap through vocational skills, incubation, and holistic career mentorship.",
    "Preserve the rich cultural and intellectual heritage of Prayagraj while preparing students for 21st-century global challenges."
  ]
};

export const faculties = [
  {
    id: "arts",
    name: "Faculty of Arts & Humanities",
    code: "FAH",
    description: "The intellectual backbone of ISDC, offering deep scholarship in classical literature, social sciences, languages, and philosophical traditions.",
    dean: "Prof. R. P. Mishra",
    departments: [
      { name: "Hindi", icon: "BookOpen", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 8, head: "Prof. S. N. Singh", desc: "Rich literary studies, Munshi Premchand & Chhayavad research." },
      { name: "English", icon: "Feather", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 7, head: "Dr. Ananya Roy", desc: "British, Postcolonial, Indian English writings and Linguistics." },
      { name: "Sanskrit", icon: "Sparkles", courses: ["B.A.", "M.A."], facultyCount: 4, head: "Dr. Achyut Shukla", desc: "Vedic literature, grammar, epics and Sanskrit poetics." },
      { name: "Urdu", icon: "PenTool", courses: ["B.A."], facultyCount: 2, head: "Dr. M. Farooq", desc: "Ghazal tradition, Nazm, Urdu prose and cultural harmony." },
      { name: "Philosophy", icon: "Compass", courses: ["B.A.", "M.A."], facultyCount: 4, head: "Dr. K. L. Sharma", desc: "Indian epistemology, Western philosophy, ethics and logic." },
      { name: "Ancient History, Culture & Archaeology", icon: "Landmark", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 9, head: "Prof. V. C. Pandey", desc: "Excavation analysis, Numismatics, Epigraphy and Gangetic plains heritage." },
      { name: "Medieval & Modern History", icon: "Clock", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 7, head: "Prof. A. K. Srivastava", desc: "Mughal era, Freedom struggle, Modern South Asian geopolitics." },
      { name: "Political Science", icon: "Shield", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 6, head: "Dr. S. K. Pathak", desc: "Indian Constitution, International Relations, Public Administration." },
      { name: "Sociology", icon: "Users", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 6, head: "Prof. Pratibha Rai", desc: "Rural sociology, Indian social structure, gender and development." },
      { name: "Psychology", icon: "Brain", courses: ["B.A.", "M.A."], facultyCount: 5, head: "Dr. Meenakshi Joshi", desc: "Cognitive psychology, clinical counseling, psychometric testing lab." },
      { name: "Education", icon: "GraduationCap", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 6, head: "Prof. Rekha Rani", desc: "Pedagogical innovations, NEP 2020 frameworks, educational psychology." },
      { name: "Geography", icon: "Globe", courses: ["B.A.", "M.A."], facultyCount: 5, head: "Dr. Arvind Verma", desc: "GIS & Remote Sensing laboratory, Geomorphology, Cartography." },
      { name: "Economics", icon: "TrendingUp", courses: ["B.A.", "M.A.", "Ph.D."], facultyCount: 7, head: "Prof. D. K. Gupta", desc: "Macroeconomics, Public Finance, Indian Agricultural Economics." }
    ]
  },
  {
    id: "science",
    name: "Faculty of Science",
    code: "FSC",
    description: "Cutting-edge scientific inquiry fostering analytical acumen, numerical modeling, statistical simulations, and strategic national defense studies.",
    dean: "Prof. Narendra Pratap Singh",
    departments: [
      { name: "Mathematics", icon: "Binary", courses: ["B.Sc."], facultyCount: 5, head: "Dr. Alok Tiwari", desc: "Advanced Calculus, Linear Algebra, Real Analysis and Differential Equations." },
      { name: "Statistics", icon: "BarChart3", courses: ["B.Sc."], facultyCount: 4, head: "Dr. Sunita Rani", desc: "Probability theory, Statistical Inference, Design of Experiments and R-Studio." },
      { name: "Defence & Strategic Studies", icon: "ShieldAlert", courses: ["B.A.", "B.Sc."], facultyCount: 4, head: "Dr. Vikramaditya Singh", desc: "National security dynamics, geopolitics, warfare history and military science." }
    ]
  },
  {
    id: "commerce",
    name: "Faculty of Commerce",
    code: "FCM",
    description: "One of the most reputed commerce departments in Allahabad, producing top Chartered Accountants, corporate managers, bankers, and academic scholars.",
    dean: "Prof. H. K. Mukherjee",
    departments: [
      { name: "Commerce & Business Administration", icon: "Briefcase", courses: ["B.Com.", "M.Com.", "Ph.D."], facultyCount: 12, head: "Prof. H. K. Mukherjee", desc: "Financial Accounting, Corporate Law, Taxation, FinTech, Banking & Business Analytics." }
    ]
  },
  {
    id: "law",
    name: "Faculty of Law",
    code: "FLW",
    description: "Approved by the Bar Council of India (BCI), delivering rigorous legal scholarship, moot court mastery, constitutional research, and legal aid advocacy.",
    dean: "Prof. Rajeshwar Dayal",
    departments: [
      { name: "Integrated Legal Studies", icon: "Scale", courses: ["B.A. LL.B. (5-Year)"], facultyCount: 9, head: "Prof. Rajeshwar Dayal", desc: "Constitutional Law, Criminal Jurisprudence, Cyber Law, Corporate Law & Human Rights." }
    ]
  },
  {
    id: "vocational",
    name: "Vocational & Skill Studies (DDU KAUSHAL Kendra)",
    code: "FVC",
    description: "UGC-sponsored modern skill development center empowering youth with industry-aligned practical trades and entrepreneurial readiness.",
    dean: "Dr. Vivek Kumar",
    departments: [
      { name: "B.Voc. in Software Development & IT", icon: "Code", courses: ["B.Voc."], facultyCount: 4, head: "Er. Sandeep Patel", desc: "Full Stack Web, Python, Cloud Computing, Database Administration." },
      { name: "B.Voc. in Media, Journalism & Mass Communication", icon: "Tv", courses: ["B.Voc."], facultyCount: 3, head: "Dr. P. K. Srivastava", desc: "Broadcast Journalism, Audio-Visual Production, Digital Content & PR." },
      { name: "B.Voc. in Food Processing & Quality Management", icon: "Apple", courses: ["B.Voc."], facultyCount: 3, head: "Dr. Rashmi Tiwari", desc: "Food Chemistry, Quality Control, Supply Chain, HACCP Certification." }
    ]
  }
];

export const programs = [
  {
    level: "Undergraduate (UG)",
    duration: "3 to 5 Years (NEP 2020 Compliant)",
    admissionMode: "CUET-UG (Conducted by NTA) / LFAT for Law",
    items: [
      { code: "B.A.", name: "Bachelor of Arts", seats: 1400, eligibility: "10+2 with minimum 45% (General/OBC) or 40% (SC/ST)", brochure: "ISDC_BA_Brochure.pdf" },
      { code: "B.Sc.", name: "Bachelor of Science (Maths & Statistics Group)", seats: 350, eligibility: "10+2 with Science stream (Physics/Maths/Stats) with min 50%", brochure: "ISDC_BSc_Brochure.pdf" },
      { code: "B.Com.", name: "Bachelor of Commerce", seats: 450, eligibility: "10+2 in Commerce or Science/Arts with Mathematics/Economics", brochure: "ISDC_BCom_Brochure.pdf" },
      { code: "B.A. LL.B.", name: "B.A. LL.B. (Hons.) 5-Year Integrated", seats: 120, eligibility: "10+2 in any discipline with min 45% via LFAT / University Process", brochure: "ISDC_BALLB_Brochure.pdf" },
      { code: "B.Voc.", name: "Bachelor of Vocation (3 Specializations)", seats: 150, eligibility: "10+2 from recognized board in relevant stream", brochure: "ISDC_BVoc_Brochure.pdf" }
    ]
  },
  {
    level: "Postgraduate (PG)",
    duration: "2 Years (4 Semesters)",
    admissionMode: "PGAT (Post Graduate Admission Test, University of Allahabad)",
    items: [
      { code: "M.A. Hindi", name: "Master of Arts in Hindi Literature", seats: 60, eligibility: "Graduation with Hindi as a subject with min 45%", brochure: "ISDC_MA_Hindi.pdf" },
      { code: "M.A. Ancient History", name: "M.A. in Ancient History, Culture & Archaeology", seats: 60, eligibility: "Graduation with Ancient History / Allied with min 45%", brochure: "ISDC_MA_Hist.pdf" },
      { code: "M.A. Political Science", name: "Master of Arts in Political Science", seats: 60, eligibility: "Graduation in relevant discipline with min 45%", brochure: "ISDC_MA_Pol.pdf" },
      { code: "M.A. Sociology", name: "Master of Arts in Sociology", seats: 60, eligibility: "Graduation in any discipline with min 45%", brochure: "ISDC_MA_Soc.pdf" },
      { code: "M.A. Economics", name: "Master of Arts in Economics", seats: 60, eligibility: "Graduation with Economics/Maths with min 45%", brochure: "ISDC_MA_Eco.pdf" },
      { code: "M.A. English", name: "Master of Arts in English Literature", seats: 60, eligibility: "Graduation with English literature with min 45%", brochure: "ISDC_MA_Eng.pdf" },
      { code: "M.Com.", name: "Master of Commerce", seats: 60, eligibility: "B.Com. degree with minimum 50% marks", brochure: "ISDC_MCom.pdf" }
    ]
  },
  {
    level: "Doctoral Programs (Ph.D.)",
    duration: "3 to 6 Years",
    admissionMode: "CRET (Combined Research Entrance Test) / UGC-NET JRF Exemption",
    items: [
      { code: "Ph.D. Commerce", name: "Doctor of Philosophy in Commerce & FinTech", seats: 18, eligibility: "M.Com. with min 55% + CRET / UGC NET JRF", brochure: "ISDC_PhD_Commerce.pdf" },
      { code: "Ph.D. Ancient History", name: "Doctor of Philosophy in Archaeology & Ancient History", seats: 16, eligibility: "M.A. in Ancient History with min 55% + CRET", brochure: "ISDC_PhD_History.pdf" },
      { code: "Ph.D. Political Science", name: "Doctor of Philosophy in Political Science", seats: 14, eligibility: "M.A. in Political Science with min 55% + CRET", brochure: "ISDC_PhD_PolSci.pdf" },
      { code: "Ph.D. Sociology", name: "Doctor of Philosophy in Sociology", seats: 12, eligibility: "M.A. in Sociology with min 55% + CRET", brochure: "ISDC_PhD_Sociology.pdf" },
      { code: "Ph.D. Economics", name: "Doctor of Philosophy in Economics", seats: 10, eligibility: "M.A. in Economics with min 55% + CRET", brochure: "ISDC_PhD_Economics.pdf" },
      { code: "Ph.D. Hindi & English", name: "Doctor of Philosophy in Hindi / English", seats: 15, eligibility: "Postgraduation in concerned language with min 55%", brochure: "ISDC_PhD_Languages.pdf" }
    ]
  }
];

export const admissionSteps = [
  {
    step: "01",
    title: "Appear in Entrance Test",
    desc: "For UG: CUET-UG; For Law: LFAT; For PG: PGAT; For Ph.D.: CRET conducted by University of Allahabad / NTA.",
    icon: "ClipboardCheck"
  },
  {
    step: "02",
    title: "Check ISDC Cut-Off Notices",
    desc: "Regular merit cut-off lists and category scorecards are published on this portal and university counseling board.",
    icon: "BarChart2"
  },
  {
    step: "03",
    title: "Online Document Verification",
    desc: "Upload High School, Intermediate, Score Card, TC/Migration, Caste/EWS and Aadhar certificate on the ISDC Admissions Gateway.",
    icon: "FileCheck"
  },
  {
    step: "04",
    title: "Fee Payment & Seat Confirmation",
    desc: "Pay college semester tuition and laboratory fees online via secure payment gateway to generate the official enrollment receipt.",
    icon: "CreditCard"
  },
  {
    step: "05",
    title: "Orientation & Identity Card",
    desc: "Attend departmental induction, collect RFID library card, and join official mentor-mentee academic groups.",
    icon: "Smile"
  }
];

export const researchHighlights = [
  {
    title: "Doctoral Research Centers",
    count: "8 Major Disciplines",
    desc: "Recognized Ph.D. research centers offering advanced doctoral mentorship under approved University of Allahabad supervisors."
  },
  {
    title: "Peer-Reviewed Academic Journals",
    count: "3 In-House Publications",
    desc: "ISDC publishes respected bilingual research journals: 'Sharanika' (Multidisciplinary), 'ISDC Law Journal', and 'Journal of Humanities & Social Dynamics'."
  },
  {
    title: "Funded Research Projects",
    count: "14 Active Grants",
    desc: "Major and minor research projects funded by UGC, ICSSR, ICHR, UP Higher Education Council, and DST."
  },
  {
    title: "National & International Seminars",
    count: "45+ Conferences",
    desc: "Regular symposiums hosting national laureates, Vice-Chancellors, Supreme Court judges, and eminent scholars."
  }
];

export const recentPublications = [
  {
    title: "Socio-Economic Dynamics of River Ganga Basin Craftsmen in Prayagraj",
    authors: "Prof. D. K. Gupta & Dr. S. K. Verma",
    journal: "Indian Journal of Economics & Development (Scopus Indexed)",
    year: "2026",
    doi: "10.1080/isdc.2026.0411",
    tag: "Economics & Society"
  },
  {
    title: "Epigraphical and Archaeological Researches in Central Gangetic Plains: Kaushambi to Prayag",
    authors: "Prof. V. C. Pandey",
    journal: "Journal of Ancient Indian History & Culture",
    year: "2025",
    doi: "10.1177/arch.isdc.2025",
    tag: "Archaeology"
  },
  {
    title: "Digital Financial Inclusion and UPI Adoption among Micro-Entrepreneurs in Eastern UP",
    authors: "Prof. H. K. Mukherjee & Research Team",
    journal: "International Review of Commerce & Business Studies",
    year: "2026",
    doi: "10.2139/ssrn.491203",
    tag: "Commerce"
  },
  {
    title: "Constitutional Morality and Access to Justice for Marginalized Communities: An Empirical Legal Review",
    authors: "Prof. Rajeshwar Dayal & Dr. P. Mishra",
    journal: "Allahabad University Law Review",
    year: "2025",
    doi: "10.2139/aulr.2025.09",
    tag: "Jurisprudence"
  }
];

export const campusFacilities = [
  {
    id: "library",
    title: "Central & Digital Library",
    category: "Academic",
    subtitle: "Over 78,000 volumes, e-journals, reading halls, and DELNET digital access",
    description: "The ISDC Central Library is an automated knowledge sanctuary featuring modern Koha OPAC cataloging, national Shodhganga access, reading capacity for 300+ scholars, dedicated dissertation cubicles, and 24x7 high-speed digital e-resource access.",
    highlights: ["78,000+ Printed Textbooks & Reference Volumes", "Subscription to JSTOR, DELNET, N-LIST & Sage Journals", "Air-conditioned Digital Resource Lab with 40 PCs", "Rare manuscripts & archives on Prayagraj heritage"],
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "labs",
    title: "Advanced Laboratories & Computing Center",
    category: "Infrastructure",
    subtitle: "State-of-the-art Science, Statistics, GIS & Computing Labs",
    description: "High-spec modern computing nodes, optical microscopy setups, statistics simulation terminals with R and SPSS software, GIS cartography systems, and psychometric assessment cubicles.",
    highlights: ["Central Computing Center with 120+ Core-i7 Terminals", "Dedicated GIS & Remote Sensing Cartography Lab", "Psychology & Behavioral Testing Research Lab", "Gigabit Fiber Optical LAN Network"],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "seminar",
    title: "Auditorium & Smart Seminar Halls",
    category: "Events",
    subtitle: "Centrally air-conditioned 500-seat auditorium and smart conference halls",
    description: "Equipped with Dolby acoustic reinforcement, interactive digital podiums, 4K projection screens, and video-conferencing setups for hybrid international conferences and cultural fests.",
    highlights: ["Munshi Iswar Saran Memorial Hall (500 Seater)", "2 Mini Conference & Moot Court Halls", "Live webcasting infrastructure for national webinars", "Full acoustic paneling and smart lighting"],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "sports",
    title: "Sports Complex & Athletic Grounds",
    category: "Sports",
    subtitle: "Championship-grade basketball, tennis, football, cricket turf & athletic tracks",
    description: "ISDC boasts one of the finest athletic ecosystems among constituent colleges of Allahabad University, nurturing state and inter-university medalists.",
    highlights: ["Turf Cricket Pitch with Pavilion & Commentary Box", "Synthetic Basketball & Lawn Tennis Courts with Floodlights", "Standard 400m Athletics Track & Football Arena", "Volleyball & Badminton Enclosures + Gymnasium"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "digital",
    title: "Smart Classrooms & Wi-Fi Campus",
    category: "Digital",
    subtitle: "Interactive smart boards, hybrid lecture recording, and campus-wide Wi-Fi 6",
    description: "Every faculty block is equipped with smart interactive flat panels, automated lecture capture systems for repository access, and seamless high-bandwidth Wi-Fi for all students and faculty.",
    highlights: ["25+ Interactive Smart Flat Panels", "Seamless Campus Wi-Fi with Enterprise Firewall", "Digital ERP for Attendance, Fees & Grade Cards", "Solar-powered Eco-Friendly Clean Energy Infrastructure"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80"
  }
];

export const sportsFacilities = [
  { name: "Cricket Turf Wicket & Pavilion", spec: "BCCI standard turf wicket with modern pavilion, dressing rooms, and practice nets.", icon: "Trophy" },
  { name: "Synthetic Basketball Court", spec: "All-weather acrylic synthetic court with LED floodlight arrays for night tournaments.", icon: "CircleDot" },
  { name: "Lawn Tennis Court", spec: "Regulation size hard-surface tennis court with synthetic cushioning and umpire chairs.", icon: "Activity" },
  { name: "Football & Athletics Track", spec: "Full-size lush green football ground encircled by a 400-meter 6-lane athletic cinder track.", icon: "Footprints" },
  { name: "Volleyball Arena", spec: "Twin clay and synthetic volleyball courts with championship standard posts and nets.", icon: "Zap" },
  { name: "Indoor Gymnasium & Yoga Hall", spec: "Modern multi-gym equipment, cardiovascular trainers, and traditional Yoga meditation hall.", icon: "HeartPulse" }
];

export const governanceStructure = {
  governingBody: [
    { name: "Justice (Retd.) Arun Tandon", role: "Chairperson, Governing Body", designation: "Former Judge, High Court of Judicature at Allahabad" },
    { name: "Prof. Sangeeta Srivastava", role: "Patron & University Nominee", designation: "Hon'ble Vice-Chancellor, University of Allahabad" },
    { name: "Sri Alok Saran", role: "Secretary, Iswar Saran Ashram Trust", designation: "Distinguished Public Servant & Philanthropist" },
    { name: "Prof. (Dr.) Anand Kumar Srivastava", role: "Ex-Officio Member Secretary", designation: "Principal, Iswar Saran Degree College" },
    { name: "Sri R. K. Agrawal", role: "Treasurer", designation: "Chartered Accountant & Financial Advisor" }
  ],
  collegeAdmin: [
    { name: "Prof. (Dr.) Anand Kumar Srivastava", role: "Principal", email: "principal@isdc.ac.in", phone: "+91 532 2544520" },
    { name: "Prof. H. K. Mukherjee", role: "Vice Principal & Dean Academics", email: "viceprincipal@isdc.ac.in" },
    { name: "Dr. Manoj Kumar", role: "Coordinator, IQAC", email: "iqac@isdc.ac.in" },
    { name: "Prof. Rajeshwar Dayal", role: "Chief Proctor & Head of Law", email: "proctor@isdc.ac.in" },
    { name: "Dr. Arvind Verma", role: "Controller of Examinations", email: "exam@isdc.ac.in" },
    { name: "Sri Ashwani Srivastava", role: "Administrative Officer / Registrar", email: "registrar@isdc.ac.in" },
    { name: "Dr. Pratibha Rai", role: "Dean, Student Welfare (DSW)", email: "dsw@isdc.ac.in" }
  ],
  administrativeCells: [
    { name: "Admissions & Counseling Cell", lead: "Dr. Alok Tiwari", desc: "Oversees CUET/PGAT counseling, verification, and admission portals." },
    { name: "Scholarship & Financial Aid Cell", lead: "Dr. Achyut Shukla", desc: "Assists students with UP State Post-Matric and National Scholarship Schemes." },
    { name: "Internal Quality Assurance Cell (IQAC)", lead: "Dr. Manoj Kumar", desc: "Drives academic audits, NAAC benchmarks, feedback, and quality standards." },
    { name: "Career Guidance & Placement Cell", lead: "Dr. Sandeep Patel", desc: "Connects students with corporate recruiters, banks, law firms, and civil services coaching." },
    { name: "Research & Development (R&D) Cell", lead: "Prof. V. C. Pandey", desc: "Coordinates doctoral fellowships, research grants, patents, and ethics." },
    { name: "National Service Scheme (NSS) & NCC", lead: "Dr. Vikramaditya Singh", desc: "4 active NSS units and NCC Army/Naval Wings for community building." },
    { name: "Internal Complaints Committee (ICC) & Equal Opportunity Cell", lead: "Prof. Rekha Rani", desc: "Ensures zero tolerance towards discrimination and safe campus gender equity." },
    { name: "Proctorial Board & Anti-Ragging Cell", lead: "Prof. Rajeshwar Dayal", desc: "24x7 discipline monitoring, anti-ragging squad, and campus security." }
  ]
};

export const studentServices = [
  { id: "exams", title: "Examination Notices & Hall Tickets", icon: "FileText", link: "/students#exams", desc: "Semester schedule, university exam guidelines, admit card download and back-paper forms." },
  { id: "results", title: "Semester Results & Marksheets", icon: "Award", link: "/students#results", desc: "Direct portal links to University of Allahabad semester result server and grade transcripts." },
  { id: "scholarships", title: "Scholarship & Fee Concession", icon: "Coins", link: "/students#scholarships", desc: "UP Dashmottar Scholarship, Merit-cum-Means awards, and Ashrama Trust assistance." },
  { id: "attendance", title: "Smart Attendance Portal", icon: "CalendarCheck", link: "/students#attendance", desc: "Biometric and ERP synchronized monthly student attendance dashboard." },
  { id: "calendar", title: "Academic Calendar 2026-27", icon: "Calendar", link: "/students#calendar", desc: "Term commencement dates, mid-semester assessments, fests, and examination timelines." },
  { id: "library-opac", title: "Library Web OPAC Search", icon: "BookMarked", link: "/students#library", desc: "Search over 78,000 books, reserve journals, and access Shodhganga Ph.D. repository." },
  { id: "clubs", title: "Student Clubs & Societies", icon: "UsersRound", link: "/students#clubs", desc: "Literary Sabha, Kalakriti Fine Arts, Legal Aid Clinic, CodeByte, and Eco-Warriors." },
  { id: "placements", title: "Training & Placement Cell", icon: "Briefcase", link: "/students#placements", desc: "Campus recruitment drives, internship fairs, soft-skills training, and alumni mentoring." },
  { id: "grievance", title: "Online Grievance Redressal", icon: "LifeBuoy", link: "/students#grievance", desc: "Transparent, time-bound student grievance lodging and status tracking system." }
];

export const distinguishedAlumni = [
  {
    name: "Sri Ravindra Nath Tripathi",
    batch: "B.A. 1982",
    position: "Senior Advocate, High Court of Allahabad",
    achievement: "Eminent constitutional jurist and former President of the Bar Association.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Dr. Sudhanshu Shekhar",
    batch: "B.Sc. 1994",
    position: "Director, DRDO Research Laboratory",
    achievement: "Lead defense scientist specializing in missile propulsion systems and avionics.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Smt. Vandana Mishra, IAS",
    batch: "B.A. Political Science 2004",
    position: "Special Secretary, Government of Uttar Pradesh",
    achievement: "Secured All India Rank in UPSC Civil Services, spearheading digital governance reforms.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Prof. K. P. Singh",
    batch: "M.Com. 1988",
    position: "Professor & Head, Faculty of Commerce, BHU",
    achievement: "Renowned author of 10+ standard textbooks on Corporate Accounting and FinTech.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
  }
];

export const faqs = [
  {
    q: "How can I apply for undergraduate (B.A., B.Sc., B.Com., B.Voc.) programs at ISDC?",
    a: "Undergraduate admissions are conducted strictly based on the Common University Entrance Test (CUET-UG) conducted by NTA for the University of Allahabad. After results, candidates register on the ISDC Admissions counseling portal according to merit cut-off lists."
  },
  {
    q: "What is the admission procedure for the 5-Year Integrated B.A. LL.B. program?",
    a: "Admission to the B.A. LL.B. (Hons.) 5-Year Integrated degree is through the Law Faculty Admission Test (LFAT) / CUET as prescribed by the University of Allahabad and Bar Council of India regulations."
  },
  {
    q: "Does ISDC offer Ph.D. programs?",
    a: "Yes. ISDC is an approved doctoral research center of the University of Allahabad in 8 major disciplines including Commerce, Ancient History, Medieval & Modern History, Political Science, Sociology, Economics, Hindi, and English. Admissions are through CRET (Combined Research Entrance Test) or UGC-NET JRF."
  },
  {
    q: "What scholarships are available for students at ISDC?",
    a: "Students are eligible for the Uttar Pradesh Post-Matric Scholarship & Fee Reimbursement scheme, National Scholarship Portal (NSP) central sector schemes, SC/ST/OBC fee waivers, and merit bursaries through the Iswar Saran Ashram Trust."
  },
  {
    q: "What sports and extracurricular facilities does ISDC offer?",
    a: "ISDC features a turf cricket wicket with spectator pavilion, synthetic floodlit basketball and lawn tennis courts, standard 400m athletics track, football arena, indoor gymnasium, 4 NSS units, and NCC Army & Naval wings."
  }
];
