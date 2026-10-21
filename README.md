# Labour Contractor Website: Antigravity Kit

A ready-to-use kit for building a website for a registered labour contractor
(supplies workers to factories) using Google Antigravity.

## What's inside

```
labour-contractor-kit/
├── README.md                      <- you are here
├── PROJECT_BRIEF.md               <- pages, features, requirements (the "what")
└── .agents/
    ├── rules/
    │   └── project-context.md     <- stack, constraints, coding rules (always applied)
    └── workflows/
        ├── build-site.md          <- /build-site : phased build, approval at each phase
        ├── add-feature.md         <- /add-feature : add or change one feature safely
        └── security-review.md     <- /security-review : audit forms, auth, uploads
```

## Setup (5 minutes)

1. Create an empty project folder and copy the contents of this kit into it
   (keep the hidden `.agents` folder; do NOT add it to `.gitignore`).
2. Optional: install the general Antigravity Kit on top for extra agents and skills:
   `npx @vudovn/ag-kit init`
   (If it creates a `.agent` folder, that is fine. Keep both folders.)
3. Open the folder in Google Antigravity.
4. Fill in the `[REPLACE]` items in `PROJECT_BRIEF.md` (business name, city, numbers).
5. In the agent chat, type:

   `/build-site Start with Phase 1 only. Read PROJECT_BRIEF.md and the project rules first, then ask me questions before coding.`

6. Review each phase, then reply "Approved, do Phase 2", and so on.

## Before you start: gather these

- Business name, logo, city, phone, email, address, WhatsApp number
- Registration/licence details, GST number, PF/ESIC details, certificates (PDF/images)
- A few photos of teams and work sites
- Client logos and testimonials (only with the client's written permission)
- Decision: include the worker registration section in version 1? (Recommended: no.
  Launch the client-facing site first; it carries far less privacy risk.)

## Tech stack (default)

Next.js (App Router) + Tailwind CSS + Supabase (database, admin login, file storage),
deployed on Vercel. To use another stack (e.g. React + Node + MongoDB),
edit `.agents/rules/project-context.md` before running `/build-site`.

## Tips for working with the agent

- Always run one phase at a time and test it in the browser before approving.
- Keep placeholder content marked `[REPLACE]` until real details are ready.
- Run `/security-review` before the site goes public, and again before enabling
  worker document uploads.
- Never paste real Aadhaar or other ID numbers into the chat or into test data.

## Important notes

- Display only registration and licence details that are accurate and current.
- The admin panel and file uploads handle real people's data. Review that code
  yourself and test access rules before launch (India's DPDP Act applies).
- This kit is a starting point. AI-generated code needs your review and testing.
