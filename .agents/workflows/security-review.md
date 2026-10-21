---
description: Audit forms, admin auth, database policies, and file uploads before launch
---

# /security-review

Review the codebase and report findings as: **Critical / Important / Minor**,
with the file and a suggested fix for each. Do not change code until I approve.

Check:
1. **Admin access**: every `/admin` page and API route verifies the session on the server.
2. **Database**: row-level security is enabled on all tables; public users can only
   INSERT into request/application tables and cannot read them.
3. **Storage**: worker documents are in a private bucket; no public URLs; only signed URLs for admin.
4. **Uploads**: file type and size restrictions enforced on the server, not only in the browser.
5. **Forms**: server-side validation, spam protection, rate limiting, consent checkbox.
6. **Secrets**: no keys in code or git history; `.env` ignored; service-role key never sent to the browser.
7. **Data exposure**: no personal data in logs, URLs, or error messages.
8. **Privacy**: privacy policy page exists and is linked from every form.
9. **Dependencies**: list outdated or risky packages.

End with a short launch-readiness verdict and a prioritized fix list.
