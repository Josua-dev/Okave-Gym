import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isEnquiryBackendConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isEnquiryBackendConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export interface EnquiryPayload {
  type: 'general' | 'membership' | 'personal_training';
  full_name: string;
  phone: string;
  email?: string;
  membership?: string;
  preferred_contact?: string;
  subject?: string;
  message?: string;
}

export interface EnquiryResult {
  ok: boolean;
  error?: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (!supabase) {
    return {
      ok: false,
      error:
        'The enquiry inbox is not connected yet. Please reach us directly on WhatsApp — your message will reach us instantly.',
    };
  }
  const { error } = await supabase.from('enquiries').insert(payload);
  if (error) {
    return { ok: false, error: 'We could not send your enquiry right now. Please try again or reach us on WhatsApp.' };
  }
  return { ok: true };
}
