// src/lib/supabase/storage.ts

import { createClient } from "@supabase/supabase-js";
import { WORKER_ID_PROOFS_BUCKET } from "@/config/supabaseBucket";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Upload a file (ID proof) to the private worker‑id‑proofs bucket.
 * Returns the generated path inside the bucket if successful.
 */
export async function uploadWorkerIdProof(
  file: File,
  fileName: string
): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from(WORKER_ID_PROOFS_BUCKET)
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });
  if (error) {
    console.error("Supabase upload error:", error);
    return null;
  }
  return data.path;
}

/**
 * Generate a signed URL (valid for 10 minutes) for an admin to view the ID proof.
 */
export async function getWorkerIdProofUrl(
  path: string,
  expiresInSeconds = 600
): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from(WORKER_ID_PROOFS_BUCKET)
    .createSignedUrl(path, expiresInSeconds);
  if (error) {
    console.error("Supabase signed URL error:", error);
    return null;
  }
  return data?.signedUrl ?? null;
}
