---
trigger: always_on
---

# Project Rules: Labour Contractor Website

## Context
Registered labour contractor supplying manpower to factories in India. Read
`PROJECT_BRIEF.md` before planning or coding. It is the source of truth for scope.

## Tech stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Supabase: Postgres, Auth (admin only), Storage
- Deployment: Vercel
- Keep dependencies minimal. Ask before adding any large library.

## Design
- Mobile-first, clean, professional, trust-focused. Large readable text.
- Limited palette (one primary color, neutral greys). No flashy animations.
- Accessible: good contrast, labels on all inputs, keyboard friendly.
- English and Hindi via translation files. No hardcoded user-facing strings.

## Content
- Business details, credentials, clients, gallery, services and openings come from
  the database or a single config file, never scattered through components.
- Use clearly marked `[REPLACE]` placeholders for unknown business facts.
- Never invent registration numbers, client names, testimonials, or statistics.

## Security and privacy (non-negotiable)
- Validate all form input on the server. Add spam protection (honeypot or CAPTCHA) and rate limiting.
- Admin routes require authentication and authorization checks on the server.
- Enable row-level security on every Supabase table. Public users may only INSERT
  into request/application tables, never read them.
- Worker ID documents go in a PRIVATE storage bucket, with signed URLs for admin only.
- Restrict upload types (PDF, JPG, PNG) and size (max 5 MB).
- Forms need a consent checkbox linked to a privacy policy page.
- Secrets live in environment variables. Never commit `.env` files.
- Never log or print personal data or ID numbers.

## Working style
- Work in small steps and explain each major file you create.
- Stop at the end of each phase and wait for approval.
- After building something, tell me how to run and test it.
- If a requirement is ambiguous, ask instead of guessing.
