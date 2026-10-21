---
description: Build the labour contractor website phase by phase, with approval after each phase
---

# /build-site

Read `PROJECT_BRIEF.md` and the project rules first. Work ONE phase at a time.
At the end of each phase: summarize what you built, list how to run and test it,
and wait for my approval before continuing. If I specify a phase, do only that phase.

## Phase 1: Plan (no code)
- Propose folder structure, page list, and component list.
- Design the Supabase schema: `manpower_requests`, `worker_applications`,
  `job_openings`, `services`, `clients`, `testimonials`, `gallery_items`,
  `certificates`, `site_settings`. Include status fields and timestamps.
- List the row-level security policies for each table.
- Ask me any open questions (worker section in v1? hosting? domain?).

## Phase 2: Setup and layout
- Scaffold Next.js + Tailwind, configure Supabase client and env example file.
- Build shared layout: navbar, footer, WhatsApp floating button, language switcher (EN/HI).
- Set up translation files and a site config for business details.

## Phase 3: Public pages
- Home, About, Services, Credentials, Clients and Projects, Gallery, Contact.
- Pull content from the database with sensible placeholders.
- Add SEO metadata per page and a sitemap.

## Phase 4: Manpower request flow
- Request Manpower form with client and server validation, honeypot/CAPTCHA,
  rate limiting, consent checkbox, and a success page.
- Save to `manpower_requests`. Send email notification to the admin.

## Phase 5: Admin panel
- Secure admin login (Supabase Auth, single admin role).
- Requests table: search, filter by status, change status, view details, export CSV.
- Simple editors for services, clients, testimonials, gallery, certificates.

## Phase 6: Worker module (only if I confirm it is in scope)
- Job openings page and admin management.
- Worker registration form with private document upload.
- Admin view of applications with signed-URL document access.
- Run the `/security-review` workflow when finished.

## Phase 7: Polish and launch
- Performance (image optimization, lazy loading), accessibility pass, mobile testing.
- Privacy policy and terms pages.
- Deployment steps for Vercel and Supabase, environment variable checklist, backup advice.
- Final checklist of everything still marked `[REPLACE]`.
