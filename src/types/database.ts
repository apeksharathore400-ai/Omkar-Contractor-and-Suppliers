export type RequestStatus = 'new' | 'in_progress' | 'fulfilled' | 'rejected';
export type WorkerStatus = 'new' | 'screened' | 'hired' | 'rejected';
export type WorkerCategory =
  | 'loading'
  | 'production'
  | 'unloading'
  | 'packing'
  | 'shifting'
  | 'all_type_labour'
  | 'skilled'
  | 'semi_skilled'
  | 'unskilled'
  | 'loading_unloading'
  | 'housekeeping'
  | 'security'
  | 'other';

export interface ManpowerRequest {
  id: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  worker_category: WorkerCategory;
  worker_count: number;
  factory_location: string;
  duration_type: string;
  tentative_start_date: string;
  notes?: string;
  consent_given: boolean;
  status: RequestStatus;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface WorkerApplication {
  id: string;
  full_name: string;
  phone: string;
  skills: string[]; // ['Loading', 'Production', 'Unloading', 'Packing', 'Shifting', 'All Type Labour']
  experience_years: number;
  preferred_location: string;
  age?: string | number;
  gender?: 'male' | 'female' | 'all';
  shift_preference?: string;
  has_aadhaar?: boolean;
  has_bank_account?: boolean;
  fitness_ready?: boolean;
  previous_work?: string;
  id_proof_filename?: string;
  id_proof_path?: string;
  consent_given: boolean;
  status: WorkerStatus;
  created_at: string;
  updated_at: string;
}

export interface JobOpening {
  id: string;
  title: string;
  category: WorkerCategory;
  gender_preference?: 'all' | 'male' | 'female';
  location: string;
  vacancies: number;
  salary_range: string;
  description: string;
  requirements: string[];
  is_active: boolean;
  created_at: string;
}

export interface ServiceItem {
  id: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  category: WorkerCategory;
  badge_label?: string;
  icon_name: string;
  sort_order: number;
  is_active: boolean;
  compliance_tags: string[];
}

export interface ClientItem {
  id: string;
  name: string;
  industry: string;
  location: string;
  logo_text?: string;
  logo_url?: string;
  testimonial_quote?: string;
  testimonial_author?: string;
  testimonial_designation?: string;
  permission_verified: boolean;
  sort_order: number;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuing_authority: string;
  licence_number: string;
  valid_until?: string;
  document_url?: string;
  document_preview_type: 'pdf' | 'image' | 'badge';
  is_verified: boolean;
  sort_order: number;
}

export interface AdminDocument {
  id: string;
  title: string;
  category: 'compliance' | 'labour_licence' | 'gst' | 'esic_pf' | 'wage_sheet' | 'contract' | 'other';
  file_name: string;
  file_size?: string;
  file_url: string; // Base64 data URI or Supabase URL
  uploaded_at: string;
  notes?: string;
}

export interface ContactQuery {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
  created_at: string;
  status: 'new' | 'contacted' | 'resolved';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'shop_floor' | 'assembly' | 'safety_training' | 'loading' | 'facility';
  image_url: string;
  caption: string;
  sort_order: number;
}
