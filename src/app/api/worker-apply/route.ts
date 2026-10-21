import { NextRequest, NextResponse } from 'next/server';
import { initialWorkerApplications } from '@/lib/supabase/mockDb';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const full_name = formData.get('full_name') as string;
    const phone = formData.get('phone') as string;
    const preferred_location = formData.get('preferred_location') as string;
    const experience_years = parseInt((formData.get('experience_years') as string) || '0', 10);
    const skillsJson = formData.get('skills') as string;
    const consent_given = formData.get('consent_given') === 'true';
    const honeypot = formData.get('_hp_extra_field') as string;

    // 1. Honeypot check
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({ success: true, message: 'Application recorded' });
    }

    // 2. Basic validation
    if (!full_name || !phone || !consent_given) {
      return NextResponse.json(
        { error: 'Name, mobile number, and consent are mandatory.' },
        { status: 400 }
      );
    }

    let skills: string[] = [];
    try {
      skills = JSON.parse(skillsJson || '[]');
    } catch {
      skills = [skillsJson || 'General Helper'];
    }

    // 3. Document upload validation (Max 5MB, PDF, JPG, PNG)
    const file = formData.get('id_proof') as File | null;
    let savedFilename = '';

    if (file && file.size > 0) {
      // 5 MB limit check
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: 'Document file size must be less than 5 MB.' },
          { status: 400 }
        );
      }

      // Allowed mime types
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        return NextResponse.json(
          { error: 'Invalid file format. Only PDF, JPG, and PNG documents are allowed.' },
          { status: 400 }
        );
      }

      savedFilename = `doc_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '')}`;
      const idProofPath = `applicants/${savedFilename}`;

      // Upload file directly to the private 'worker-documents' bucket
      if (supabaseAdmin) {
        try {
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const { error: uploadError } = await supabaseAdmin.storage
            .from('worker-documents')
            .upload(idProofPath, buffer, {
              contentType: file.type,
              upsert: true,
            });

          if (uploadError) {
            console.error('Storage upload error in worker-documents:', uploadError.message);
          } else {
            console.log('Successfully saved to worker-documents bucket:', idProofPath);
          }
        } catch (uploadErr: any) {
          console.error('Storage upload exception:', uploadErr.message);
        }
      }
    }

    const newApplication = {
      id: `WRK-${Date.now().toString().slice(-4)}`,
      full_name,
      phone,
      skills: skills.length > 0 ? skills : ['General Helper'],
      experience_years,
      preferred_location: preferred_location || 'Indore / Pithampur',
      id_proof_filename: savedFilename || 'document_on_file',
      consent_given: true,
      status: 'new' as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const clientToUse = supabaseAdmin || supabase;
    if (clientToUse) {
      const { error: dbErr } = await clientToUse
        .from('worker_applications')
        .insert([
          {
            full_name,
            phone,
            skills: skills.length > 0 ? skills : ['General Helper'],
            experience_years,
            preferred_location: preferred_location || 'Indore / Pithampur',
            id_proof_filename: savedFilename || 'document_on_file',
            id_proof_path: savedFilename ? `applicants/${savedFilename}` : null,
            consent_given: true,
            status: 'new',
          },
        ]);

      if (dbErr) {
        console.error('Supabase error inserting worker application:', dbErr.message);
        initialWorkerApplications.unshift(newApplication);
      } else {
        console.log('Worker application successfully saved to live Supabase!');
      }
    } else {
      initialWorkerApplications.unshift(newApplication);
    }

    return NextResponse.json({
      success: true,
      referenceId: newApplication.id,
      message: 'Worker application submitted successfully.',
    });
  } catch (err: any) {
    console.error('API Error in worker-apply:', err);
    return NextResponse.json(
      { error: 'Failed to process worker registration.' },
      { status: 500 }
    );
  }
}
