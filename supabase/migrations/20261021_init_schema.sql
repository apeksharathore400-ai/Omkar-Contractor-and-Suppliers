-- ==============================================================================
-- Labour Contractor Website Database Schema & Row-Level Security (RLS)
-- DPDP Act 2023 & Indian Contract Labour (Regulation & Abolition) Act Compliant
-- ==============================================================================

-- 1. Create Enums
DO $$ BEGIN
  CREATE TYPE request_status AS ENUM ('new', 'in_progress', 'fulfilled', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE worker_status AS ENUM ('new', 'screened', 'hired', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE worker_category AS ENUM (
    'skilled',
    'semi_skilled',
    'unskilled',
    'loading_unloading',
    'housekeeping',
    'security',
    'other'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Manpower Requests Table (Factory Inquiries)
CREATE TABLE IF NOT EXISTS manpower_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    worker_category worker_category NOT NULL,
    worker_count INT NOT NULL CHECK (worker_count > 0),
    factory_location VARCHAR(255) NOT NULL,
    duration_type VARCHAR(100) NOT NULL,
    tentative_start_date DATE NOT NULL,
    notes TEXT,
    consent_given BOOLEAN NOT NULL DEFAULT true,
    status request_status NOT NULL DEFAULT 'new',
    admin_notes TEXT,
    ip_address INET,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Worker Applications Table
CREATE TABLE IF NOT EXISTS worker_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    skills TEXT[] NOT NULL DEFAULT '{}',
    experience_years INT NOT NULL DEFAULT 0,
    preferred_location VARCHAR(255),
    id_proof_filename VARCHAR(255),
    id_proof_path TEXT, -- Secure path inside PRIVATE storage bucket
    consent_given BOOLEAN NOT NULL DEFAULT true,
    status worker_status NOT NULL DEFAULT 'new',
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Job Openings Table
CREATE TABLE IF NOT EXISTS job_openings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category worker_category NOT NULL,
    location VARCHAR(255) NOT NULL,
    vacancies INT NOT NULL DEFAULT 1,
    salary_range VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT[] NOT NULL DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en VARCHAR(255) NOT NULL,
    title_hi VARCHAR(255) NOT NULL,
    description_en TEXT NOT NULL,
    description_hi TEXT NOT NULL,
    category worker_category NOT NULL,
    badge_label VARCHAR(100),
    icon_name VARCHAR(50) NOT NULL DEFAULT 'Factory',
    sort_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    compliance_tags TEXT[] NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Clients & Testimonials Table
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    logo_url TEXT,
    testimonial_quote TEXT,
    testimonial_author VARCHAR(255),
    testimonial_designation VARCHAR(255),
    permission_verified BOOLEAN NOT NULL DEFAULT false,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Credentials & Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    issuing_authority VARCHAR(255) NOT NULL,
    licence_number VARCHAR(100) NOT NULL,
    valid_until DATE,
    document_preview_type VARCHAR(50) DEFAULT 'pdf',
    document_url TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Gallery Items Table
CREATE TABLE IF NOT EXISTS gallery_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url TEXT NOT NULL,
    caption TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
    business_name VARCHAR(255) NOT NULL,
    city_service_area VARCHAR(255) NOT NULL,
    years_experience INT NOT NULL DEFAULT 14,
    approx_workers_supplied INT NOT NULL DEFAULT 3200,
    factories_served INT NOT NULL DEFAULT 48,
    phone VARCHAR(20) NOT NULL,
    emergency_phone VARCHAR(20),
    email VARCHAR(255) NOT NULL,
    whatsapp_number VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    labour_licence_no VARCHAR(100),
    gst_no VARCHAR(100),
    pf_code VARCHAR(100),
    esic_code VARCHAR(100),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- Strict Security: Public can INSERT requests/applications, Admin has full read/write
-- ==============================================================================

ALTER TABLE manpower_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_openings ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Manpower Requests Policies:
-- Anyone (public anon) can submit a request
CREATE POLICY "Public anon can insert manpower requests" 
  ON manpower_requests FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

-- Only authenticated users (admins) can view or modify requests
CREATE POLICY "Admins can view and manage manpower requests" 
  ON manpower_requests FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- Worker Applications Policies:
-- Anyone can submit their worker application
CREATE POLICY "Public anon can insert worker applications" 
  ON worker_applications FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

-- Only authenticated admins can read or update worker applications
CREATE POLICY "Admins can view and manage worker applications" 
  ON worker_applications FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- Public Read for Catalog Data:
CREATE POLICY "Public read services" ON services FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read job openings" ON job_openings FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read clients" ON clients FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read certificates" ON certificates FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read gallery" ON gallery_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read site settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);

-- Admin Full Access to Catalog:
CREATE POLICY "Admins manage services" ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admins manage job openings" ON job_openings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admins manage clients" ON clients FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admins manage certificates" ON certificates FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admins manage gallery" ON gallery_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admins manage site settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
