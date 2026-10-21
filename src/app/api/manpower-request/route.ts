import { NextRequest, NextResponse } from 'next/server';
import { manpowerRequestSchema } from '@/lib/validation';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { initialRequests } from '@/lib/supabase/mockDb';

// Simple in-memory rate limiter per IP (max 5 requests per hour)
const ipRateMap = new Map<string, { count: number; resetTime: number }>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
    const now = Date.now();

    // Check rate limit
    const record = ipRateMap.get(ip);
    if (record) {
      if (now < record.resetTime) {
        if (record.count >= 5) {
          return NextResponse.json(
            { error: 'Too many requests. Please wait an hour or call our operations hotline directly.' },
            { status: 429 }
          );
        }
        record.count += 1;
      } else {
        ipRateMap.set(ip, { count: 1, resetTime: now + 3600000 });
      }
    } else {
      ipRateMap.set(ip, { count: 1, resetTime: now + 3600000 });
    }

    const body = await req.json();

    // 1. Check honeypot spam protection
    if (body._hp_company_website && body._hp_company_website.length > 0) {
      // Return fake success for automated bots
      return NextResponse.json({
        success: true,
        referenceId: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
        message: 'Your request has been received.',
      });
    }

    // 2. Validate input on the server
    const parsed = manpowerRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid form submission', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { _hp_company_website, ...cleanData } = parsed.data;
    const referenceId = `REQ-${Date.now().toString().slice(-4)}`;

    const newRecord = {
      id: referenceId,
      ...cleanData,
      status: 'new' as const,
      admin_notes: 'Submitted via web form. Awaiting operations review.',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 3. Persist to Supabase if configured, otherwise store in memory mock
    const clientToUse = supabaseAdmin || supabase;
    if (clientToUse) {
      const { error: dbError } = await clientToUse
        .from('manpower_requests')
        .insert([
          {
            ...cleanData,
            status: 'new',
            admin_notes: `Website Requisition Reference: ${referenceId}`,
          },
        ]);

      if (dbError) {
        console.error('Supabase insert error:', dbError.message);
        initialRequests.unshift(newRecord);
      } else {
        console.log('Successfully saved to live Supabase project!');
      }
    } else {
      initialRequests.unshift(newRecord);
    }

    // Return reference ID to the client
    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Manpower requisition received successfully.',
    });
  } catch (err: any) {
    console.error('API Error in manpower-request:', err);
    return NextResponse.json(
      { error: 'Internal server error. Please call our hotline directly.' },
      { status: 500 }
    );
  }
}
