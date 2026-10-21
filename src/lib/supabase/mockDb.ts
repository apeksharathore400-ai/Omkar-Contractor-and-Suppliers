import {
  ManpowerRequest,
  WorkerApplication,
  JobOpening,
  ServiceItem,
  ClientItem,
  CertificateItem,
  GalleryItem,
} from '@/types/database';

export const initialServices: ServiceItem[] = [
  {
    id: 'srv-1',
    category: 'skilled',
    title_en: 'Skilled Machine & CNC Operators',
    title_hi: 'कुशल मशीन एवं सीएनसी ऑपरेटर',
    description_en:
      'Certified CNC/VMC operators, precision lathe machinists, certified welders (MIG/TIG/Arc), and tool-room technicians with technical trade certifications.',
    description_hi:
      'प्रमाणित सीएनसी/वीएमसी ऑपरेटर, सटीक लेथ टर्नर, प्रमाणित वेल्डर (एमआईजी/टीआईजी/आर्क) और टूल-रूम तकनीशियन।',
    badge_label: 'ITI / Certified',
    icon_name: 'Wrench',
    sort_order: 1,
    is_active: true,
    compliance_tags: ['CLRA Licensed', 'ESIC Covered', 'Trade Certified'],
  },
  {
    id: 'srv-2',
    category: 'semi_skilled',
    title_en: 'Assembly Line & Machine Feeders',
    title_hi: 'असेंबली लाइन एवं मशीन फीडर',
    description_en:
      'Disciplined technicians for high-speed automobile assembly lines, injection moulding attendants, stamping press feeders, and in-process visual inspectors.',
    description_hi:
      'हाई-स्पीड ऑटोमोबाइल असेंबली लाइन, मोल्डिंग मशीन अटेंडेंट, प्रेस शॉप सहायक और लाइन गुणवत्ता जांचकर्ता।',
    badge_label: 'Line Trained',
    icon_name: 'Factory',
    sort_order: 2,
    is_active: true,
    compliance_tags: ['Line 5S Trained', 'Safety PPE Checked'],
  },
  {
    id: 'srv-3',
    category: 'unskilled',
    title_en: 'General Factory Floor Helpers',
    title_hi: 'सामान्य कारखाना सहायक',
    description_en:
      'Vigorous and punctual workers for shop floor raw material conveyance, manual sorting, packing, carton taping, and conveyor feeding.',
    description_hi:
      'सामग्री आवाजाही, मैनुअल छंटाई, पैकेजिंग, बॉक्स टेपिंग और उत्पादन लाइन सहायता के लिए विश्वसनीय श्रमिक।',
    badge_label: 'Immediate Standby',
    icon_name: 'Users',
    sort_order: 3,
    is_active: true,
    compliance_tags: ['Police Verified', 'Aadhaar Authenticated'],
  },
  {
    id: 'srv-4',
    category: 'loading_unloading',
    title_en: 'Heavy Loading, Unloading & Logistics',
    title_hi: 'लोडिंग, अनलोडिंग एवं गोदाम प्रबंधन',
    description_en:
      'Experienced teams for fast turnaround of 20ft/40ft shipping containers, pallet truck operations, raw steel offloading, and dispatch staging.',
    description_hi:
      'कंटेनर अनलोडिंग, पैलेट मूवमेंट, भारी कच्चा माल हैंडलिंग और तैयार माल प्रेषण (डिस्पैच) सहायता टीम।',
    badge_label: 'High Endurance',
    icon_name: 'Truck',
    sort_order: 4,
    is_active: true,
    compliance_tags: ['Ergonomics Trained', 'Safety Shoes Mandatory'],
  },
  {
    id: 'srv-5',
    category: 'housekeeping',
    title_en: 'Industrial Shop Floor Housekeeping & 5S',
    title_hi: 'औद्योगिक हाउसकीपिंग एवं 5एस सफाई',
    description_en:
      'Specialized industrial cleaning teams trained in coolant sump cleaning, machine grease degreasing, safe chip/swarf removal, and scrap segregation.',
    description_hi:
      'शॉप फ्लोर 5एस सफाई, मशीन ग्रीस निष्कासन, कूलेंट टैंक सफाई और औद्योगिक स्क्रैप छंटाई में प्रशिक्षित टीम।',
    badge_label: '5S Certified',
    icon_name: 'Sparkles',
    sort_order: 5,
    is_active: true,
    compliance_tags: ['Chemical Safety Trained', 'Weekly Audits'],
  },
  {
    id: 'srv-6',
    category: 'security',
    title_en: 'Factory Security & Gate Surveillance',
    title_hi: 'कारखाना सुरक्षा एवं गेट नियंत्रण',
    description_en:
      'Vigilant uniform guards for gate pass verification, truck weighing record checks, visitor frisking, night patrolling, and perimeter vigilance.',
    description_hi:
      'गेट पास जांच, ट्रक वजन पर्ची मिलान, आगंतुक जांच और चौबीसों घंटे कारखाने की परिधि सुरक्षा।',
    badge_label: '24/7 Vigilance',
    icon_name: 'ShieldCheck',
    sort_order: 6,
    is_active: true,
    compliance_tags: ['Background Cleared', 'Fire Safety Trained'],
  },
];

export const initialCertificates: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Contract Labour (Regulation & Abolition) Act Licence',
    issuing_authority: 'Office of the Labour Commissioner, Govt. of Maharashtra',
    licence_number: 'CLRA/MH/PUN/2021/8942',
    valid_until: '2027-12-31',
    document_preview_type: 'pdf',
    is_verified: true,
    sort_order: 1,
  },
  {
    id: 'cert-2',
    title: 'Goods and Services Tax (GST) Certificate',
    issuing_authority: 'Department of Revenue, Govt. of India',
    licence_number: '27AABCA1234F1Z8',
    document_preview_type: 'pdf',
    is_verified: true,
    sort_order: 2,
  },
  {
    id: 'cert-3',
    title: 'Employees Provident Fund Organization (EPFO) Code',
    issuing_authority: 'Ministry of Labour & Employment, Govt. of India',
    licence_number: 'MH/PUN/0084512/000',
    document_preview_type: 'badge',
    is_verified: true,
    sort_order: 3,
  },
  {
    id: 'cert-4',
    title: 'Employees State Insurance Corporation (ESIC) Sub-Code',
    issuing_authority: 'ESIC Regional Office, Pune',
    licence_number: '31000452180000999',
    document_preview_type: 'badge',
    is_verified: true,
    sort_order: 4,
  },
  {
    id: 'cert-5',
    title: 'MSME / Udyam Registration',
    issuing_authority: 'Ministry of Micro, Small and Medium Enterprises',
    licence_number: 'UDYAM-MH-26-0048123',
    document_preview_type: 'badge',
    is_verified: true,
    sort_order: 5,
  },
];

export const initialClients: ClientItem[] = [
  {
    id: 'client-1',
    name: 'Precision Auto Pressings Pvt Ltd',
    industry: 'Automotive Stamping & Tier-1 OEM',
    location: 'Chakan MIDC Phase 2, Pune',
    testimonial_quote:
      'Apex Manpower has maintained 100% headcount fulfillment for our stamping lines for over 4 years. Their monthly PF and ESIC compliance dossiers arrive before invoice generation, making our audits completely stress-free.',
    testimonial_author: 'S. N. Kulkarni',
    testimonial_designation: 'General Manager - HR & Admin',
    permission_verified: true,
    sort_order: 1,
  },
  {
    id: 'client-2',
    name: 'Mahalaxmi Heavy Engineering Works',
    industry: 'Fabrication & Heavy Equipment',
    location: 'Bhosari Industrial Area, Pune',
    testimonial_quote:
      'Supplied 40 certified MIG welders and fitters within 48 hours when we ramped up production for an export contract. Worker discipline and attendance have been exemplary.',
    testimonial_author: 'Vikramjit Rathore',
    testimonial_designation: 'Operations Head',
    permission_verified: true,
    sort_order: 2,
  },
  {
    id: 'client-3',
    name: 'GreenField Fast Moving Consumer Goods Logistics',
    industry: 'Warehousing & Cold Chain',
    location: 'Talegaon Logistics Park',
    testimonial_quote:
      'Our container turnaround times dropped by 35% after engaging Apex loading teams. Their supervisors are on the floor ensuring zero safety compromises.',
    testimonial_author: 'Anita Deshmukh',
    testimonial_designation: 'Supply Chain Director',
    permission_verified: true,
    sort_order: 3,
  },
];

export const initialJobOpenings: JobOpening[] = [
  {
    id: 'job-1',
    title: 'CNC & VMC Machine Operators',
    category: 'skilled',
    location: 'Chakan MIDC Phase 1, Pune',
    vacancies: 15,
    salary_range: '₹18,500 - ₹24,000 / month + PF + ESIC + Overtime',
    description:
      'Require experienced operators with ITI Machinist / Turner certification. Candidates must have basic Fanuc / Siemens controller operating knowledge and micrometre measurement skills.',
    requirements: [
      'ITI Machinist / Turner or 1+ year experience in machine shop',
      'Age: 20 - 38 years',
      'Shift: 8 hours (Rotating A / B / C)',
      'Subsidized canteen & safety kit provided',
    ],
    is_active: true,
    created_at: '2026-10-15T10:00:00Z',
  },
  {
    id: 'job-2',
    title: 'Assembly Line Helpers & Quality Checkers',
    category: 'semi_skilled',
    location: 'Bhosari Industrial Estate, Pune',
    vacancies: 28,
    salary_range: '₹14,500 - ₹17,500 / month + PF + ESIC',
    description:
      'Assembly of two-wheeler wire harnesses and auto electrical components. Training provided for first 3 days. Clean air-conditioned shop floor.',
    requirements: [
      '10th / 12th Pass minimum',
      'Male and female candidates welcome',
      'Good eyesight and attention to component detail',
      'Timely attendance bonus: ₹1,500/month',
    ],
    is_active: true,
    created_at: '2026-10-18T10:00:00Z',
  },
  {
    id: 'job-3',
    title: 'Warehouse Loading & Material Handlers',
    category: 'loading_unloading',
    location: 'Talegaon Industrial Corridor',
    vacancies: 20,
    salary_range: '₹15,000 - ₹19,000 / month + PF + ESIC + Attendance Bonus',
    description:
      'Unloading incoming trucks, shifting pallets with manual stackers, sorting parcels, and dispatch loading.',
    requirements: [
      'Physically fit for physical warehouse material movement',
      'Aadhaar card mandatory',
      'Free uniform and safety boots after onboarding',
    ],
    is_active: true,
    created_at: '2026-10-19T10:00:00Z',
  },
];

export const initialGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Assembly Line Team on Shift Briefing',
    category: 'shop_floor',
    image_url:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    caption: 'Daily safety and target briefing before shift commencement.',
    sort_order: 1,
  },
  {
    id: 'gal-2',
    title: 'Precision Machining & Quality Inspection',
    category: 'assembly',
    image_url:
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    caption: 'Skilled operators checking tolerance with digital vernier callipers.',
    sort_order: 2,
  },
  {
    id: 'gal-3',
    title: 'Personal Protective Equipment (PPE) Compliance',
    category: 'safety_training',
    image_url:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    caption: '100% mandatory safety helmets, cut-resistant gloves, and safety boots.',
    sort_order: 3,
  },
  {
    id: 'gal-4',
    title: 'Logistics Staging & Pallet Truck Operations',
    category: 'loading',
    image_url:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    caption: 'Safe palletizing and warehouse floor inventory movement.',
    sort_order: 4,
  },
];

export const initialRequests: ManpowerRequest[] = [
  {
    id: 'REQ-1001',
    company_name: 'Kalyani Forge Components Ltd.',
    contact_person: 'Anil Deshpande (Plant Head)',
    phone: '+91 98231 44552',
    email: 'anil.deshpande@kalyaniforge.co.in',
    worker_category: 'skilled',
    worker_count: 30,
    factory_location: 'Chakan MIDC Phase 2',
    duration_type: 'Annual Contract / Long-term Deployment',
    tentative_start_date: '2026-11-01',
    notes: 'Require 20 CNC operators and 10 quality helpers for newly added line.',
    consent_given: true,
    status: 'in_progress',
    admin_notes: 'Initial quotation sent. Meeting scheduled for Friday at factory site.',
    created_at: '2026-10-18T14:30:00Z',
    updated_at: '2026-10-19T09:15:00Z',
  },
  {
    id: 'REQ-1002',
    company_name: 'Varroc Engineering Unit 4',
    contact_person: 'Pooja Rathi (HR Executive)',
    phone: '+91 98902 33411',
    email: 'pooja.rathi@varrocgroup.com',
    worker_category: 'semi_skilled',
    worker_count: 50,
    factory_location: 'Bhosari Industrial Area, Sector 10',
    duration_type: 'Medium-term (3 - 12 Months)',
    tentative_start_date: '2026-11-05',
    notes: 'Assembly line support for 2-wheeler headlight manufacturing.',
    consent_given: true,
    status: 'new',
    admin_notes: 'New inquiry from website form. Needs rate card discussion.',
    created_at: '2026-10-20T11:10:00Z',
    updated_at: '2026-10-20T11:10:00Z',
  },
  {
    id: 'REQ-1003',
    company_name: 'Supreme Packaging Industries',
    contact_person: 'Girish Mehta',
    phone: '+91 97654 11223',
    email: 'girish@supremepack.in',
    worker_category: 'unskilled',
    worker_count: 15,
    factory_location: 'Talegaon MIDC',
    duration_type: 'Short-term / Seasonal (1 - 3 Months)',
    tentative_start_date: '2026-10-25',
    notes: 'Urgent festival rush carton packing helpers.',
    consent_given: true,
    status: 'fulfilled',
    admin_notes: 'Contract signed. 15 helpers deployed on 24th October.',
    created_at: '2026-10-12T08:00:00Z',
    updated_at: '2026-10-16T17:00:00Z',
  },
];

export const initialWorkerApplications: WorkerApplication[] = [
  {
    id: 'WRK-2001',
    full_name: 'Sunil Ramesh Gaikwad',
    phone: '+91 98501 23456',
    skills: ['CNC Turning', 'VMC Operating', 'Vernier Calliper'],
    experience_years: 4,
    preferred_location: 'Chakan / Bhosari',
    id_proof_filename: 'aadhaar_redacted_sunil.pdf',
    consent_given: true,
    status: 'screened',
    created_at: '2026-10-17T15:20:00Z',
    updated_at: '2026-10-18T11:00:00Z',
  },
  {
    id: 'WRK-2002',
    full_name: 'Prakash Baburao Patil',
    phone: '+91 99220 87654',
    skills: ['Heavy Material Loading', 'Pallet Stacking', 'Packaging'],
    experience_years: 2,
    preferred_location: 'Talegaon',
    id_proof_filename: 'voter_id_prakash.jpg',
    consent_given: true,
    status: 'new',
    created_at: '2026-10-19T09:45:00Z',
    updated_at: '2026-10-19T09:45:00Z',
  },
];
