# Project Brief: Labour Contractor Website

## Business
- Name: [REPLACE]
- City / service area: [REPLACE]
- Years of experience: [REPLACE]
- Workers supplied (approx.): [REPLACE]
- Factories served: [REPLACE]
- Contact: phone [REPLACE], email [REPLACE], WhatsApp [REPLACE], address [REPLACE]
- Registration details: labour licence [REPLACE], GST [REPLACE], PF [REPLACE], ESIC [REPLACE]

## Goals
1. Build trust with factory owners (credentials are the main selling point).
2. Generate manpower requests through a clear "Request Manpower" flow.
3. (Optional) Collect worker registrations.

## Public pages
1. **Home**: short pitch, key numbers, prominent "Request Manpower" button.
2. **About**: company background, owner profile, mission.
3. **Services**: skilled, semi-skilled, unskilled, loading/unloading, housekeeping, security (editable list).
4. **Credentials**: registration and licence details, GST, PF/ESIC, downloadable certificates.
5. **Clients & Projects**: logos, testimonials, past work (with permission).
6. **Request Manpower** (form): company name, contact person, phone, email, worker type,
   number of workers, location, duration, start date, notes, consent checkbox.
7. **Contact**: phone, email, address, map embed, WhatsApp click-to-chat button.
8. **Gallery**: work sites and teams.

## Worker section (optional; build only if requested)
9. **Job Openings**: list of current requirements.
10. **Worker Registration** (form): name, phone, skills, experience, location,
    ID/document upload (private storage), consent checkbox.

## Admin panel (`/admin`, login required)
- View, filter, search, and export (CSV) manpower requests and worker applications.
- Status per item: New / In progress / Fulfilled / Rejected.
- Manage services, clients, testimonials, gallery, certificates, job openings without code.
- Email notification when a new request arrives.

## Non-functional requirements
| Area | Requirement |
|---|---|
| Performance | Under 3s load on mobile; optimized images |
| Responsive | Mobile-first |
| Security | HTTPS, hashed auth, server-side validation, spam protection, role-based admin |
| Privacy | Worker documents in private storage; privacy policy; consent on forms; DPDP Act aware |
| Availability | ~99% uptime, regular backups |
| Usability | Simple, large text; admin usable by a non-technical person |
| Language | English + Hindi |
| SEO | Page titles, meta descriptions, local keywords, Google Business Profile link |
| Compatibility | Chrome, Edge, Safari, Firefox; common phone sizes |
| Maintainability | Clean, documented code; content managed from admin |

## Out of scope for version 1
Payroll, attendance tracking, invoicing, worker login/status tracking.
