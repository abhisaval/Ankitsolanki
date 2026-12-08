import type { InquiryService, ServiceCategory } from '../utils/portfolioLogic';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  client: string;
  year: string;
  role: string;
  summary: string;
  impact: string;
  stack: string[];
  featured?: boolean;
  mediaType: 'video' | 'image' | 'hms-ui';
  videoSrc?: string;
  imageSrc?: string;
  gallery?: string[];
  aspectHint?: 'portrait' | 'landscape';
  hmsVariant?: 'ehr' | 'billing';
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  inquiryService: InquiryService;
  tagline: string;
  description: string;
  deliverables: string[];
  accentFrom: string;
  accentTo: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  metric: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ANKIT_PROFILE = {
  name: 'Ankit Solanki',
  handle: '@akisolz',
  tagline: 'I build hospital systems, cut stories, and craft websites.',
  subHeadline:
    'Multidisciplinary freelancer combining healthcare software architecture, high-retention video editing, and modern web development.',
  bio: 'With hands-on creative production experience at Sidheshwar Infotech, Skill India Graphic Design certification, and deep fluency across the full Adobe Creative Cloud, Canva, CapCut, VN, and modern AI + web stacks, I bridge clinical software engineering with sharp visual storytelling.',
  location: 'Junagadh, Gujarat · Open to Bengaluru & Remote',
  email: 'ankitsolanki.works@gmail.com',
  phoneDisplay: '+91 97732 28839',
  phoneDigits: '9773228839',
  linkedin:
    'https://www.linkedin.com/in/mr-ankit-solanki/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BPfj91AmtRI6P7wWL6dCbiA%3D%3D',
  instagram: 'https://www.instagram.com/akisolz/',
  resumePdf: '/assets/aistudio/Ankit_Solanki_Resume-1_e0e567e8.pdf',
  portraitPrimary: '/assets/aistudio/PHOTO-2026-12-04-18-00-29_bd824309.jpg',
  portraitSecondary: '/assets/aistudio/ankit_solanki_2_180d1cc2.jpeg',
};

export const HERO_METRICS = [
  { value: 14, suffix: '+', label: 'Hospital HMS Modules Shipped' },
  { value: 180, suffix: '+', label: 'Reels & Brand Videos Cut' },
  { value: 32, suffix: '+', label: 'Websites & Brand Systems' },
  { value: 98, suffix: '%', label: 'Client Retention & Repeat Work' },
];

export const SKILLS_MARQUEE = [
  'Hospital Management Systems',
  'Premiere Pro & After Effects',
  'Patient EHR & Billing',
  'React & TypeScript',
  'Adobe Photoshop & Illustrator',
  'Doctor Growth Reels',
  'Canva & CorelDRAW',
  'AI Video & Design Workflows',
  'CapCut & VN Motion',
  'Next.js & Tailwind UI',
];

export const SKILLS_ORBIT = [
  { name: 'Adobe Premiere Pro', group: 'Video & Motion' },
  { name: 'After Effects', group: 'Video & Motion' },
  { name: 'Photoshop & Illustrator', group: 'Brand Design' },
  { name: 'Canva & CorelDRAW', group: 'Brand Design' },
  { name: 'CapCut & VN Editor', group: 'Short-Form Cuts' },
  { name: 'AI Creative Suite', group: 'AI Workflows' },
  { name: 'React & TypeScript', group: 'Web Engineering' },
  { name: 'Hospital HMS & EHR', group: 'Healthcare Tech' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'hms',
    number: '01',
    title: 'Hospital Management Systems',
    inquiryService: 'Hospital Management',
    tagline: 'End-to-end clinical & operational software built for real hospital speed.',
    description:
      'Custom web-based HMS platforms engineered for clinics and multi-specialty hospitals—streamlining patient registration, OPD/IPD queues, digital prescriptions, lab reports, and automated GST billing.',
    deliverables: [
      'Patient Records & Digital EHR Timeline',
      'Smart OPD Appointment & Queue Engine',
      'Doctor Consultation & e-Prescription Desk',
      'Automated Pharmacy, Lab & GST Billing',
    ],
    accentFrom: '#7C3AED',
    accentTo: '#2563EB',
  },
  {
    id: 'video',
    number: '02',
    title: 'Video Editing & Motion',
    inquiryService: 'Video Editing',
    tagline: 'Scroll-stopping retention edits crafted across Adobe CC & AI workflows.',
    description:
      'High-retention healthcare reels, brand promos, YouTube documentaries, and motion-graphic explainers—combining dynamic bilingual captions, B-roll pacing, sound design, and color grading.',
    deliverables: [
      'Instagram Reels & YouTube Shorts Systems',
      'Doctor & Clinic Authority Video Series',
      'Kinetic Typography & Custom Subtitles',
      'Adobe Premiere, After Effects & AI Polish',
    ],
    accentFrom: '#6366F1',
    accentTo: '#06B6D4',
  },
  {
    id: 'web',
    number: '03',
    title: 'Website Development',
    inquiryService: 'Website',
    tagline: 'Interactive, conversion-first websites & visual brand identities.',
    description:
      'Award-inspired responsive websites, clinic booking portals, hospitality showcases, and D2C product pages built with clean React/TypeScript, buttery smooth motion, and cohesive visual identity.',
    deliverables: [
      'Custom React, Next.js & Tailwind Builds',
      'Interactive 3D & Motion Micro-Interactions',
      'Hospitality, Healthcare & D2C Landing Pages',
      'Brand Identity, Social Kits & Launch Assets',
    ],
    accentFrom: '#8B5CF6',
    accentTo: '#22D3EE',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medcore-ehr',
    title: 'MedCore HMS — Patient Records & Doctor Desk',
    category: 'Hospital Management',
    client: 'Multi-Specialty Clinics',
    year: '2026',
    role: 'System Architect & UI Engineer',
    summary:
      'Unified electronic health record and doctor consultation cockpit reducing patient intake and prescription turnaround time across busy OPD departments.',
    impact: '42% faster OPD check-in & zero paper chart errors',
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Role-Based Auth'],
    featured: true,
    mediaType: 'hms-ui',
    hmsVariant: 'ehr',
    highlights: [
      'Instant patient search by UHID, phone, or Aadhaar reference',
      'Vitals trend tracking (BP, SpO2, HbA1c) & allergy flags',
      'One-click digital Rx printing & WhatsApp patient summary',
      'Multi-doctor slot routing with live waiting-room tokens',
    ],
  },
  {
    id: 'newmi-asavari',
    title: 'Newmi Care — Dr. Asavari Medical Reel',
    category: 'Video Editing',
    client: 'Newmi Care · Dr. Asavari (MD, DGO)',
    year: '2026',
    role: 'Lead Video Editor & Motion Designer',
    summary:
      'High-retention Hindi-English medical explainer edited for Newmi Care with kinetic typography, custom vector medical motion graphics, and seamless jump-cut pacing.',
    impact: '3.4x higher 3-second hook retention across clinic reels',
    stack: ['Premiere Pro', 'After Effects', 'Illustrator', 'Bilingual Captions'],
    featured: true,
    mediaType: 'video',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_18.03.52_d72b294e.mp4',
    aspectHint: 'portrait',
    highlights: [
      'Custom-illustrated animated calendar, clock & medical icon sequences',
      'Word-by-word highlighted Hinglish captions for silent mobile viewing',
      'Precision audio ducking, whoosh SFX & branded end-card CTA',
    ],
  },
  {
    id: 'krishna-park-web',
    title: 'Krishna Park — Luxury Hospitality & Booking Web',
    category: 'Website Development',
    client: 'Krishna Park Guest House & Banquet Hall',
    year: '2026',
    role: 'Brand Designer & Web Developer',
    summary:
      'Editorial web presence and launch visual system for a premier guest house & banquet hall in Manavadar, Gujarat—featuring warm twilight architectural framing and instant inquiry booking.',
    impact: '+65% direct banquet & room inquiries within 60 days',
    stack: ['React', 'Tailwind CSS', 'Photoshop', 'Illustrator'],
    featured: true,
    mediaType: 'image',
    imageSrc: '/assets/aistudio/image_a4237a70.png',
    aspectHint: 'portrait',
    highlights: [
      'Custom gold-lotus emblem & architectural twilight key visual',
      'Interactive banquet capacity showcase & direct WhatsApp booking flow',
      'Mobile-first responsive layout optimized for regional event planners',
    ],
  },
  {
    id: 'carepulse-billing',
    title: 'CarePulse — Hospital Billing & Appointments Suite',
    category: 'Hospital Management',
    client: 'Diagnostic & Nursing Home Network',
    year: '2026',
    role: 'Product Designer & Frontend Developer',
    summary:
      'Real-time OPD/IPD billing terminal, insurance claim tracker, and automated appointment calendar built to eliminate billing leakage at reception desks.',
    impact: '99.4% billing reconciliation accuracy across 3 branches',
    stack: ['TypeScript', 'Node.js', 'REST API', 'Tabular Analytics'],
    mediaType: 'hms-ui',
    hmsVariant: 'billing',
    highlights: [
      'Split billing across Consultation, Pathology, Radiology & Pharmacy',
      'GST-compliant invoice PDF generation with UPI QR settlement',
      'Daily cash-counter shift reconciliation & doctor payout ledger',
    ],
  },
  {
    id: 'newmi-sejal',
    title: 'Newmi Care — Dr. Sejal Saklani Patient Advisory',
    category: 'Video Editing',
    client: 'Newmi Care · Dr. Sejal Saklani Jaiswal',
    year: '2026',
    role: 'Video Editor & Visual Storyteller',
    summary:
      'Empathetic clinical guidance reel designed to make sensitive reproductive healthcare clear and reassuring through subtle light leaks, calm pacing, and crisp overlays.',
    impact: 'Over 85% completion rate on 75-second educational cut',
    stack: ['Premiere Pro', 'CapCut Pro', 'Color Grading', 'Sound Design'],
    mediaType: 'video',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_18.03.52_46118eb3.mp4',
    aspectHint: 'portrait',
    highlights: [
      'Empathy-calibrated pacing with soft optical transitions',
      'Clean illustrated overlays synchronized to doctor cues',
      'Color-matched skin tones & branded clinic outro',
    ],
  },
  {
    id: 'forme-skin-web',
    title: 'Formé Skin — D2C Product Campaign & Storefront',
    category: 'Website Development',
    client: 'Formé Skin (Concept & Brand Launch)',
    year: '2026',
    role: 'Creative Director & Frontend Builder',
    summary:
      'Swiss-grid D2C skincare campaign, Instagram launch system, and high-converting storefront layout built around bold vermilion typography and tactile product macro framing.',
    impact: 'Complete 360° digital brand kit from ad concept to web',
    stack: ['React', 'Motion', 'Photoshop', 'Illustrator'],
    mediaType: 'image',
    imageSrc: '/assets/aistudio/image_6cdc37a4.png',
    gallery: [
      '/assets/aistudio/image_6cdc37a4.png',
      '/assets/aistudio/image_3fa7e4d8.png',
      '/assets/aistudio/ankit_solanki_2_180d1cc2.jpeg',
    ],
    aspectHint: 'portrait',
    highlights: [
      'Cohesive visual system across product hero, macro textures & Instagram grid',
      'Conversion-oriented ingredient hierarchy & tactile card interactions',
      'High-contrast editorial typography tailored for mobile shoppers',
    ],
  },
  {
    id: 'doctor-content-system',
    title: 'Healthcare Creator Playbook — @akisolz Series',
    category: 'Video Editing',
    client: 'Medical Creators & Clinics',
    year: '2026',
    role: 'Content Strategist & Graphic Designer',
    summary:
      'Visual content funnel architecture and swipeable educational carousels helping doctors turn complex medical knowledge into high-trust patient bookings.',
    impact: 'Turned TOFU/MOFU frameworks into repeatable reel scripts',
    stack: ['Canva', 'Photoshop', 'AI Scripting', 'Funnel Design'],
    mediaType: 'image',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_18.00.38_8c6db8e8.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-12-04_at_18.00.38_8c6db8e8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-04_at_18.00.41_4244520a.jpeg',
    ],
    aspectHint: 'portrait',
    highlights: [
      'Myth vs. Fact, Question Video & Quick Explainer formats',
      'Hand-drawn editorial notebook visual aesthetic for warm patient trust',
      'Paired directly with reel editing & doctor scripting templates',
    ],
  },
  {
    id: 'solanki-editorial-web',
    title: 'Studio Editorial — Interactive Portfolio Architecture',
    category: 'Website Development',
    client: 'Creative Studio Concept',
    year: '2026',
    role: 'Designer & Motion Engineer',
    summary:
      'Minimalist brutalist editorial web system pairing oversized Swiss display type with architectural photography and interactive scroll choreography.',
    impact: 'Sub-1s interactive paint with 60fps scroll choreography',
    stack: ['React', 'Three.js', 'Lenis', 'Tailwind CSS'],
    mediaType: 'image',
    imageSrc: '/assets/aistudio/ankit_solanki_42bd536e.jpeg',
    gallery: [
      '/assets/aistudio/ankit_solanki_42bd536e.jpeg',
      '/assets/aistudio/ankit_solanki_2_180d1cc2.jpeg',
    ],
    aspectHint: 'portrait',
    highlights: [
      'Geometric Swiss composition with strict grid discipline',
      'Custom cursor, magnetic CTAs & smooth inertia scroll',
      'Accessible keyboard navigation and reduced-motion parity',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Discuss',
    title: 'Discovery & Scope Mapping',
    duration: 'Day 1 – 2',
    description:
      'We align on hospital workflows, video retention goals, or website conversion targets—auditing your existing tools, audience, and timeline.',
    output: 'Clear technical & creative blueprint',
  },
  {
    number: '02',
    phase: 'Design',
    title: 'Wireframes, Storyboards & Systems',
    duration: 'Day 3 – 6',
    description:
      'I craft interactive UI prototypes in Figma/Illustrator, cut-sheets and motion styleframes for video edits, and database schemas for HMS modules.',
    output: 'Interactive visual & motion prototype',
  },
  {
    number: '03',
    phase: 'Build',
    title: 'Engineering & Post-Production',
    duration: 'Day 7 – 14',
    description:
      'Clean TypeScript/React builds, robust HMS CRUD & billing logic, or frame-accurate Premiere Pro, After Effects, and AI-enhanced editing.',
    output: 'Production staging link or master cuts',
  },
  {
    number: '04',
    phase: 'Deliver',
    title: 'QA, Launch & Ongoing Scale',
    duration: 'Launch & Beyond',
    description:
      'Cross-device testing, staff onboarding for hospital teams, multi-aspect video exports, and Vercel/cloud deployment with fast post-launch support.',
    output: 'Live product + training & source assets',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Ankit transformed our doctor awareness reels—his pacing, Hinglish captions, and clean medical graphics doubled patient engagement within our first campaign month.',
    name: 'Dr. Asavari Kulkarni',
    role: 'Obstetrician & Gynaecologist',
    organization: 'Newmi Care Partner Clinic',
    metric: '3.4x Watch-Through Lift',
  },
  {
    id: 't2',
    quote:
      'Our front-desk queue and OPD billing used to bottleneck every morning. The custom HMS dashboard Ankit built cut patient check-in time nearly in half.',
    name: 'Rajeshwari Patel',
    role: 'Operations Administrator',
    organization: 'Arogya Multispecialty Care, Gujarat',
    metric: '42% Faster OPD Intake',
  },
  {
    id: 't3',
    quote:
      'From our lotus emblem and twilight campaign creatives to our direct-booking web flow, Ankit delivered a cohesive hospitality brand that immediately drove banquet leads.',
    name: 'Harshadbhai Parmar',
    role: 'Managing Director',
    organization: 'Krishna Park Guest House & Banquet Hall',
    metric: '+65% Direct Inquiries',
  },
  {
    id: 't4',
    quote:
      'Working remotely across Sidheshwar Infotech projects, Ankit consistently turned rough briefs into polished social creatives, brand kits, and clean video edits on tight deadlines.',
    name: 'Vikram Rathod',
    role: 'Creative Lead',
    organization: 'Sidheshwar Infotech',
    metric: '100% On-Schedule Delivery',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Can you customize the Hospital Management System for our clinic workflow?',
    answer:
      'Yes. Every clinic and hospital handles OPD tokens, consultation notes, lab tests, and GST billing slightly differently. I tailor the modules—patient records, doctor desk, pharmacy, and invoices—around your real staff workflow rather than forcing a rigid template.',
  },
  {
    id: 'faq-2',
    question: 'What tools do you use for Video Editing and Graphic Design?',
    answer:
      'I work natively across the full Adobe Creative Cloud (Premiere Pro, After Effects, Photoshop, Illustrator), alongside CorelDRAW, Canva, CapCut, VN Editor, and modern AI video/design tools to balance cinema-grade polish with fast turnaround.',
  },
  {
    id: 'faq-3',
    question: 'How fast can you edit and deliver healthcare or brand reels?',
    answer:
      'Single reels and promo cuts are typically delivered within 48 hours of receiving raw footage. Monthly retainers run on a batched weekly schedule so your calendar stays ahead without last-minute bottlenecks.',
  },
  {
    id: 'faq-4',
    question: 'Do your websites include deployment, mobile responsiveness, and inquiry forms?',
    answer:
      'Yes. Every website is built mobile-first with React, TypeScript, and Tailwind CSS, tested for 60fps smoothness, wired with validated inquiry forms + WhatsApp handoff, and deployed ready for Vercel or custom domains.',
  },
  {
    id: 'faq-5',
    question: 'Are you available for full-time roles, retainers, or freelance sprints?',
    answer:
      'Both. I take on scoped freelance projects globally, monthly creative retainers, and am also open to full-time/relocation opportunities (including Bengaluru or remote product teams).',
  },
];
