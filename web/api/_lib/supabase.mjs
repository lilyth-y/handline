import { supabaseServiceKey, supabaseUrl } from './env.mjs';

export async function sbFetch(path, { method = 'GET', body, prefer } = {}) {
  const key = supabaseServiceKey();
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY not configured');
  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
  };
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(`${supabaseUrl()}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!r.ok) {
    const msg = typeof data === 'object' && data?.message ? data.message : text || r.statusText;
    const err = new Error(msg);
    err.status = r.status;
    err.data = data;
    throw err;
  }
  return data;
}

export async function insertOrder(row) {
  return sbFetch('/rest/v1/paid_readings', { method: 'POST', body: row, prefer: 'return=representation' });
}

export async function getOrderByOrderId(orderId) {
  const rows = await sbFetch(`/rest/v1/paid_readings?order_id=eq.${encodeURIComponent(orderId)}&limit=1`);
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}

export async function updateOrder(orderId, patch) {
  return sbFetch(`/rest/v1/paid_readings?order_id=eq.${encodeURIComponent(orderId)}`, {
    method: 'PATCH',
    body: patch,
    prefer: 'return=representation',
  });
}

/** Only updates rows whose status is in `statuses` (avoids clobbering paid/cancelled). */
export async function updateOrderIfStatusIn(orderId, patch, statuses) {
  const list = (statuses || []).map((s) => encodeURIComponent(String(s))).join(',');
  if (!list) throw new Error('updateOrderIfStatusIn: statuses required');
  return sbFetch(
    `/rest/v1/paid_readings?order_id=eq.${encodeURIComponent(orderId)}&status=in.(${list})`,
    {
      method: 'PATCH',
      body: patch,
      prefer: 'return=representation',
    },
  );
}