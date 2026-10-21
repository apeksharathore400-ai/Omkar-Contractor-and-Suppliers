// src/config/supabaseBucket.ts

/**
 * Name of the Supabase storage bucket used to store worker ID proof documents.
 * The bucket should be created in Supabase with `public = false` so that only
 * authenticated admin users can generate signed URLs for access.
 */
export const WORKER_ID_PROOFS_BUCKET = "worker-id-proofs";
