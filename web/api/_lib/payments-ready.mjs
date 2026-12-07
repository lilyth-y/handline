import { paidReadingEnabled, supabaseServiceKey, tossClientKey, tossSecretKey } from './env.mjs';

export function paidPaymentsReady() {
  if (!paidReadingEnabled()) return { ok: false, reason: 'disabled' };
  const missing = [];
  if (!tossClientKey()) missing.push('TOSS_CLIENT_KEY');
  if (!tossSecretKey()) missing.push('TOSS_SECRET_KEY');
  if (!supabaseServiceKey()) missing.push('SUPABASE_SERVICE_ROLE_KEY');
  if (missing.length) return { ok: false, reason: 'missing_config', missing };
  return { ok: true };
}