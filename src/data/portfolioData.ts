export interface ExperienceItem {
  id: string;
  institution: string;
  position: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  subject: string;
  institution: string;
  year: string;
  result: string;
  level: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'library' | 'research' | 'digital' | 'expertise';
  skills: {
    name: string;
    focusLevel: 4 | 5;
    context: string;
  }[];
}

export interface TrainingItem {
  id: string;
  title: string;
  year: string;
  sortYear: number;
  category: 'Reference & Research' | 'Library Systems' | 'Digital & Knowledge';
  detail: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  highlight?: string;
  description: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  year?: string;
  category: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  tier: 'Full Working Proficiency' | 'Elementary Proficiency';
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  tools: string[];
  imageUrl: string;
  externalUrl: string;
  statusNote: string;
  isVerified: boolean;
}

export interface ProfileConfig {
  name: string;
  initials: string;
  titleLine: string;
  intro: string;
  email: string;
  mobile: string;
  location: string;
  linkedinUrl: string; // Editable placeholder: paste your LinkedIn profile URL here
  portraitImage: string;
}

export const PROFILE_CONFIG: ProfileConfig = {
  name: 'Farzana Jumi',
  initials: 'FJ',
  titleLine: 'Library Professional · Information Science Professional · Digital Library Specialist',
  intro:
    'Dedicated Library and Information Science professional with extensive experience in academic library management, digital resource services, information literacy, research support, and knowledge management.',
  email: 'farzana.jumi@ulab.edu.bd',
  mobile: '+8801918245676',
  location: 'Dhaka, Bangladesh',
  linkedinUrl: 'https://www.linkedin.com/in/farzana-jumi-5520577b/',
  portraitImage: '/assets/aistudio/file_0000000095dc8211a77dfb38cc81cdef_085a68af.jpg',
};

export const ABOUT_CONTENT = {
  lead: 'Bridging classical librarianship with modern digital knowledge infrastructure in Bangladesh.',
  paragraphs: [
    'With an academic foundation in Information Science and Library Management from the University of Dhaka, I have dedicated my career to strengthening academic libraries as vibrant, accessible hubs for scholarship and inquiry.',
    'Since October 2011, I have served at the University of Liberal Arts Bangladesh (ULAB) Library as Junior Assistant Librarian. Over more than a decade of continuous service, my work has spanned integrated library systems, electronic resource management, digital repository curation, reference services, and structured information literacy instruction for students and faculty.',
    'I believe libraries thrive through continuous adaptation. Through ongoing training in KOHA, MARC21, DSpace, Zotero, Mendeley, Research4Life, and emerging digital platforms, I remain committed to lifelong learning, digital transformation, and collaborative knowledge sharing.',
  ],
  corePillars: [
    {
      label: 'Current Appointment',
      value: 'University of Liberal Arts Bangladesh (ULAB)',
      meta: 'Junior Assistant Librarian · Since Oct 2011',
    },
    {
      label: 'Academic Pedigree',
      value: 'University of Dhaka',
      meta: 'MA (2012) & BA Hons (2010) in ISLM',
    },
    {
      label: 'Professional Membership',
      value: 'Library Association of Bangladesh (LAB)',
      meta: 'Life Member · Membership ID LM2607',
    },
    {
      label: 'Core Specialization',
      value: 'Digital Libraries & Research Support',
      meta: 'KOHA · MARC21 · DSpace · Information Literacy',
    },
  ],
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'ulab-library',
    institution: 'University of Liberal Arts Bangladesh (ULAB)',
    position: 'Junior Assistant Librarian',
    period: 'October 2011 – Present',
    location: 'Dhaka, Bangladesh',
    isCurrent: true,
    summary:
      'Leading daily academic library operations, digital resource discovery, faculty and student research consultations, and user education programs.',
    responsibilities: [
      'Academic Library Management',
      'Digital Library Services',
      'Information Literacy Training',
      'Research and Reference Support',
      'Library User Services',
      'Electronic Resource Management',
      'Library Orientation and Training',
      'Institutional Repository and Knowledge Management',
      'Library Promotion and Communication',
    ],
  },
  {
    id: 'northern-university',
    institution: 'Northern University Bangladesh',
    position: 'Library Intern',
    period: 'April 2011 – August 2011',
    location: 'Dhaka, Bangladesh',
    isCurrent: false,
    summary:
      'Completed foundational professional internship in cataloging, circulation desk operations, patron assistance, and academic library workflows.',
    responsibilities: [
      'Cataloging & Classification Support',
      'Circulation & Patron Services',
      'Collection Organization & Shelving',
      'Reference Desk Assistance',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'ma-du',
    degree: 'Master of Arts (MA)',
    subject: 'Information Science & Library Management',
    institution: 'University of Dhaka',
    year: '2012',
    result: 'Second Class, 54.8%',
    level: 'Postgraduate',
  },
  {
    id: 'ba-du',
    degree: 'Bachelor of Arts (Honours)',
    subject: 'Information Science & Library Management',
    institution: 'University of Dhaka',
    year: '2010',
    result: 'Second Class, 58.1%',
    level: 'Undergraduate',
  },
  {
    id: 'hsc-kapasia',
    degree: 'Higher Secondary Certificate (HSC)',
    subject: 'Humanities',
    institution: 'Kapasia Degree College',
    year: '2004',
    result: 'GPA: 4.70',
    level: 'Higher Secondary',
  },
  {
    id: 'ssc-kapasia',
    degree: 'Secondary School Certificate (SSC)',
    subject: 'Humanities',
    institution: 'Kapasia Pilot High School',
    year: '2002',
    result: 'GPA: 3.75',
    level: 'Secondary',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'library-management',
    title: 'Library Management',
    subtitle: 'Cataloging standards, ILS administration, and institutional repositories',
    iconName: 'library',
    skills: [
      { name: 'KOHA', focusLevel: 5, context: 'Integrated library system workflows & administration' },
      { name: 'MARC21', focusLevel: 5, context: 'Bibliographic metadata & cataloging standards' },
      { name: 'DSpace', focusLevel: 4, context: 'Institutional repository curation & archiving' },
      { name: 'Integrated Library Systems', focusLevel: 5, context: 'Circulation, acquisitions & OPAC services' },
      { name: 'Digital Library Management', focusLevel: 5, context: 'E-resource access & digital collections' },
    ],
  },
  {
    id: 'research-tools',
    title: 'Research & Academic Tools',
    subtitle: 'Citation workflows, academic integrity, and scholarly discovery',
    iconName: 'research',
    skills: [
      { name: 'Zotero', focusLevel: 5, context: 'Reference management & user training workshops' },
      { name: 'Mendeley', focusLevel: 5, context: 'Citation organization & Elsevier workshop expertise' },
      { name: 'Turnitin', focusLevel: 4, context: 'Academic integrity & similarity assessment support' },
      { name: 'Research Support', focusLevel: 5, context: 'Literature search & Research4Life navigation' },
      { name: 'Citation & Reference Management', focusLevel: 5, context: 'APA, MLA & Chicago scholarly formatting' },
    ],
  },
  {
    id: 'digital-tech',
    title: 'Digital & Technology Skills',
    subtitle: 'Productivity suites, virtual instruction, and web communication tools',
    iconName: 'digital',
    skills: [
      { name: 'Microsoft Word, Excel, PowerPoint', focusLevel: 5, context: 'Documentation, reporting & training decks' },
      { name: 'Google Workspace', focusLevel: 5, context: 'Collaborative sheets, docs & academic forms' },
      { name: 'Canva', focusLevel: 4, context: 'Library outreach graphics & event visuals' },
      { name: 'Zoom and Google Meet', focusLevel: 5, context: 'Online webinars & remote literacy sessions' },
      { name: 'Internet Research', focusLevel: 5, context: 'Boolean search & scholarly database querying' },
      { name: 'Software Installation & Troubleshooting', focusLevel: 4, context: 'Workstation setup & patron tech support' },
    ],
  },
  {
    id: 'professional-expertise',
    title: 'Professional Expertise',
    subtitle: 'Academic service leadership, pedagogy, and knowledge stewardship',
    iconName: 'expertise',
    skills: [
      { name: 'Information Literacy', focusLevel: 5, context: 'Curriculum-aligned student training' },
      { name: 'User Education', focusLevel: 5, context: 'Library orientations & faculty workshops' },
      { name: 'Academic Library Services', focusLevel: 5, context: 'Reference desk & patron engagement' },
      { name: 'Knowledge Management', focusLevel: 5, context: 'Institutional memory & structured curation' },
      { name: 'Digital Transformation', focusLevel: 4, context: 'Modernizing electronic resource discovery' },
      { name: 'Communication & Teamwork', focusLevel: 5, context: 'Cross-department & student collaboration' },
    ],
  },
];

export const TRAINING_LIST: TrainingItem[] = [
  {
    id: 'elsevier-mendeley',
    title: 'Workshop with Elsevier on Mendeley: A Reference Manager',
    year: '2020 & 2022',
    sortYear: 2022,
    category: 'Reference & Research',
    detail:
      'Completed specialized training sessions with Elsevier focused on academic reference management, citation workflows, and research library integration using Mendeley.',
  },
  {
    id: 'r4l-master-trainer',
    title: 'Research4Life Master Trainer Course – Bangladesh',
    year: '2022',
    sortYear: 2022,
    category: 'Reference & Research',
    detail:
      'Master trainer certification empowering librarians and academic trainers in Bangladesh to guide researchers on accessing peer-reviewed Research4Life databases.',
  },
  {
    id: 'research-ethics-webinar',
    title: 'National Webinar on Understanding Research Ethics and Plagiarism',
    year: '2022',
    sortYear: 2022,
    category: 'Reference & Research',
    detail:
      'Focused on scholarly publication ethics, plagiarism prevention strategies, and supporting academic integrity across higher education institutions.',
  },
  {
    id: 'commonwealth-digital-divide',
    title: 'Commonwealth-certified course on Digital Infrastructure and Digital Divide',
    year: '2022',
    sortYear: 2022,
    category: 'Digital & Knowledge',
    detail:
      'Examined equitable digital access, ICT infrastructure policy, and the library’s role in bridging information disparities.',
  },
  {
    id: 'r4l-mooc-update',
    title: 'Research4Life MOOC Update Course',
    year: '2022',
    sortYear: 2022,
    category: 'Reference & Research',
    detail:
      'Updated curriculum covering Research4Life portal enhancements, discovery strategies, and academic outreach practices.',
  },
  {
    id: 'citizen-journalism',
    title: 'Workshop on Sharing Information through Citizen Journalism',
    year: '2021',
    sortYear: 2021,
    category: 'Digital & Knowledge',
    detail:
      'Explored responsible digital communication, media literacy, and community information sharing standards.',
  },
  {
    id: 'intl-virtual-conf-lis',
    title: 'International Virtual Conference on Library and Information Services',
    year: '2021',
    sortYear: 2021,
    category: 'Digital & Knowledge',
    detail:
      'Engaged with international library leaders on evolving digital service delivery, virtual reference, and post-pandemic academic library trends.',
  },
  {
    id: 'google-suite-2020',
    title: 'Google Suite Application Training',
    year: '2020',
    sortYear: 2020,
    category: 'Digital & Knowledge',
    detail:
      'Practical proficiency in Google Workspace cloud collaboration, digital forms, and online instructional workflows.',
  },
  {
    id: 'knowledge-management-2020',
    title: 'Knowledge Management for Information Professionals',
    year: '2020',
    sortYear: 2020,
    category: 'Digital & Knowledge',
    detail:
      'Focused on institutional knowledge capture, taxonomy organization, and continuous knowledge sharing practices.',
  },
  {
    id: 'koha-2018',
    title: 'KOHA Library Management Software Training',
    year: '2018',
    sortYear: 2018,
    category: 'Library Systems',
    detail:
      'Hands-on training in KOHA open-source ILS modules including cataloging, circulation rules, patron management, and reporting.',
  },
  {
    id: 'zotero-2015',
    title: 'Zotero Reference Management Software Training',
    year: '2015',
    sortYear: 2015,
    category: 'Reference & Research',
    detail:
      'Technical training in Zotero library building, browser metadata capture, and automated academic bibliography generation.',
  },
  {
    id: 'ils-koha-marc21-2011',
    title: 'Integrated Library System Training on KOHA and MARC21',
    year: '2011',
    sortYear: 2011,
    category: 'Library Systems',
    detail:
      'Comprehensive training on machine-readable cataloging standards (MARC21) integrated within KOHA library environments.',
  },
  {
    id: 'joomla-cms-2011',
    title: 'Content Management System by Joomla',
    year: '2011',
    sortYear: 2011,
    category: 'Library Systems',
    detail:
      'Web content publishing and portal structuring using the Joomla CMS platform for library web communication.',
  },
];

export const LEADERSHIP_LIST: LeadershipItem[] = [
  {
    id: 'lab-life-member',
    role: 'Life Member',
    organization: 'Library Association of Bangladesh (LAB)',
    highlight: 'Membership LM2607',
    description:
      'Active lifetime member contributing to the national professional network of librarians and information science specialists in Bangladesh.',
  },
  {
    id: 'bncc-naval',
    role: 'Cadet Under Officer',
    organization: 'BNCC Naval Wing, University of Dhaka Contingent',
    period: '2006–2011',
    description:
      'Held senior cadet leadership rank in the Bangladesh National Cadet Corps Naval Wing during undergraduate and postgraduate studies.',
  },
  {
    id: 'swak-secretary',
    role: 'Secretary',
    organization: 'Student Welfare Association of Kapasia (SWAK), Dhaka',
    period: '2009–2012',
    description:
      'Coordinated student welfare initiatives, peer mentoring, and community educational outreach programs in Dhaka.',
  },
  {
    id: 'sag-2010',
    role: 'Volunteer Team Leader',
    organization: 'South Asian Games 2010',
    period: '2010',
    description:
      'Led volunteer coordination and participant support operations during the international multi-sport event hosted in Dhaka.',
  },
  {
    id: 'badhan-volunteer',
    role: 'Volunteer',
    organization: "Badhan – Voluntary Blood Donors' Organization",
    description:
      'Supported university-wide voluntary blood donation drives and humanitarian student service initiatives.',
  },
  {
    id: 'ulab-programs',
    role: 'Program Organizer & Moderator',
    organization: 'University of Liberal Arts Bangladesh (ULAB) Library',
    period: '2011–Present',
    description:
      'Organized and moderated workshops, training sessions, information literacy programs, library orientations, and book fairs at ULAB.',
  },
  {
    id: 'conferences',
    role: 'Active Conference Participant',
    organization: 'National & International LIS Forums',
    description:
      'Regularly participated in professional development seminars, webinars, and library and information science conferences.',
  },
];

export const SCHOLARSHIPS_LIST: ScholarshipItem[] = [
  {
    id: 'senior-military-2008',
    title: 'Senior Military Science Certificate Examination',
    year: '2008',
    category: 'Cadet Leadership & Defence Studies',
  },
  {
    id: 'ssc-board',
    title: 'Board Scholarship for SSC Result (General)',
    year: '2002',
    category: 'Academic Merit',
  },
  {
    id: 'junior-scholarship',
    title: 'Junior Scholarship in General',
    category: 'Academic Merit',
  },
  {
    id: 'primary-scholarship',
    title: 'Primary Scholarship in General',
    category: 'Academic Merit',
  },
];

export const LANGUAGES_LIST: LanguageItem[] = [
  {
    name: 'Bengali',
    proficiency: 'Speaking, Listening, Reading and Writing',
    tier: 'Full Working Proficiency',
  },
  {
    name: 'English',
    proficiency: 'Speaking, Listening, Reading and Writing',
    tier: 'Full Working Proficiency',
  },
  {
    name: 'Japanese',
    proficiency: 'Beginner Level',
    tier: 'Elementary Proficiency',
  },
];

export const INTERESTS_LIST: string[] = [
  'Library and Information Technology',
  'Reading Books and Novels',
  'Photography',
  'Travelling',
  'Digital Innovation',
  'Continuous Professional Learning',
];

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    id: 'digital-library-services',
    title: 'Digital Library Services',
    category: 'Digital Infrastructure',
    summary:
      'Editable showcase space for e-resource discovery portals, remote database access guides, and institutional repository workflows.',
    tools: ['DSpace', 'KOHA', 'Electronic Resource Management'],
    imageUrl: '/src/assets/images/work_digital_library_1797008148164.jpg',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
  {
    id: 'information-literacy-programs',
    title: 'Library Information Literacy Programs',
    category: 'User Education',
    summary:
      'Editable outline for curriculum-aligned student orientations, academic search strategy workshops, and faculty research briefings.',
    tools: ['Information Literacy', 'User Education', 'Google Workspace'],
    imageUrl: '/src/assets/images/work_literacy_workshop_1797008146501.jpg',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
  {
    id: 'zotero-mendeley-training',
    title: 'Zotero and Mendeley Training',
    category: 'Research Support',
    summary:
      'Editable portfolio entry for hands-on citation management clinics, bibliographic database workflows, and research ethics sessions.',
    tools: ['Zotero', 'Mendeley', 'Turnitin'],
    imageUrl: '/src/assets/images/work_research_repository_1797008148109.jpg',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
  {
    id: 'library-ai-assistant',
    title: 'Library AI Assistant',
    category: 'Emerging Library Tech',
    summary:
      'Editable concept space for exploring ethical, librarian-guided AI discovery tools and intelligent FAQ support for academic patrons.',
    tools: ['Digital Innovation', 'Knowledge Management', 'User Support'],
    imageUrl: '',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
  {
    id: 'library-promotion-communication',
    title: 'Library Service Promotion & Digital Communication',
    category: 'Outreach & Engagement',
    summary:
      'Editable showcase for library newsletters, book fair highlights, visual guides, and digital service campaigns designed for campus engagement.',
    tools: ['Canva', 'Digital Communication', 'Event Moderation'],
    imageUrl: '',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
  {
    id: 'research-support-initiatives',
    title: 'Research Support Initiatives',
    category: 'Scholarly Services',
    summary:
      'Editable space to document Research4Life training guides, thesis formatting support, and literature review consultation frameworks.',
    tools: ['Research4Life', 'Citation Support', 'Academic Databases'],
    imageUrl: '',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  },
];
