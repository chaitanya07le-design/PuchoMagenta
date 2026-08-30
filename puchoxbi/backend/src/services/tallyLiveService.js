import { query } from '../config/db.js';

// --- Configuration ---
const TALLY_API_BASE = 'https://core-api.pucho.ai/fapi/v1/pucho_piece';
let currentAgentId = '6361698c-f12c-4760-9a68-b522b27b5096';

// In-memory access token cache
let cachedAccessToken = null;
let tokenExpiry = 0;
const tokenWaiters = new Set();

function getTokenExpiry(accessToken) {
  try {
    const payload = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64url').toString('utf8'));
    if (typeof payload.exp === 'number') return payload.exp * 1000;
  } catch {}

  // Pucho tokens are short-lived. Use a conservative fallback when no JWT expiry is available.
  return Date.now() + 25 * 60 * 1000;
}

export function storeAccessToken(accessToken, agentId) {
  if (typeof accessToken !== 'string' || !accessToken.trim()) {
    throw new Error('A valid accessToken is required');
  }

  cachedAccessToken = accessToken;
  tokenExpiry = getTokenExpiry(accessToken);
  if (agentId) currentAgentId = agentId;

  for (const resolve of tokenWaiters) resolve(cachedAccessToken);
  tokenWaiters.clear();
}

function waitForAccessToken(timeoutMs = 12000) {
  if (cachedAccessToken && Date.now() < tokenExpiry) {
    return Promise.resolve(cachedAccessToken);
  }

  return new Promise((resolve, reject) => {
    const waiter = (token) => {
      clearTimeout(timeout);
      resolve(token);
    };
    const timeout = setTimeout(() => {
      tokenWaiters.delete(waiter);
      reject(new Error('Timed out waiting for Tally token callback'));
    }, timeoutMs);
    tokenWaiters.add(waiter);
  });
}

// ============================================================
// ACCESS TOKEN
// ============================================================

export async function getAccessToken() {
  const WEBHOOK_URL = process.env.PUCHO_WEBHOOK_TALLY_CONNECTION;
  const WEBHOOK_SECRET = process.env.PUCHO_WEBHOOK_SECRET;

  if (cachedAccessToken && Date.now() < tokenExpiry) {
    return cachedAccessToken;
  }

  if (!WEBHOOK_URL) {
    throw new Error('PUCHO_WEBHOOK_TALLY_CONNECTION not configured');
  }

  const url = new URL(WEBHOOK_URL);
  url.searchParams.set('key', WEBHOOK_SECRET || 'test');

  // Create the waiter first because the workflow delivers the token through the callback.
  const callbackToken = waitForAccessToken();

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: WEBHOOK_SECRET || 'test' }),
  });

  if (!response.ok) {
    throw new Error(`Webhook failed: HTTP ${response.status}`);
  }

  const data = await response.json();
  const accessToken = data?.accessToken || data?.body?.accessToken || data?.step_1?.accessToken;
  const agentId = data?.agentId || data?.body?.agentId || data?.step_1?.agentId;

  if (accessToken) {
    storeAccessToken(accessToken, agentId);
    return cachedAccessToken;
  }

  // The Pucho webhook acknowledges immediately with {}, then calls our callback route.
  return callbackToken;
}

// ============================================================
// TEMPLATE FETCHER
// ============================================================

export async function fetchTemplate(accessToken, templateNo, variables = {}) {
  const response = await fetch(`${TALLY_API_BASE}/execute_tally_template_v3`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      templateNo,
      agentId: currentAgentId,
      type: 'OS_RUN',
      ...(variables && Object.keys(variables).length ? { variables } : {}),
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Template #${templateNo} failed: HTTP ${response.status} — ${text.substring(0, 200)}`);
  }

  return response.json();
}

// Helper: safely extract array from Tally response (handles nested wrappers)
function toArray(data) {
  if (Array.isArray(data)) return data;
  if (data?.data && Array.isArray(data.data)) return data.data;
  if (data?.rows && Array.isArray(data.rows)) return data.rows;
  if (data?.body && Array.isArray(data.body)) return data.body;
  return [];
}

// Helper: safe numeric parse
function num(val, fallback = 0) {
  const n = parseFloat(val);
  return isNaN(n) ? fallback : n;
}

// ============================================================
// MAIN: Fetch live MissionControl data
// ============================================================

export async function fetchMissionControlLive(companyId) {
  console.log('[TallyLive] Fetching live dashboard data...');

  // Step 1: Get access token
  const accessToken = await getAccessToken();
  console.log('[TallyLive] Access token obtained');

  // Step 2: Call all templates in parallel
  const [t1, t13, t20, t23, t32, t53] = await Promise.allSettled([
    fetchTemplate(accessToken, 1),
    fetchTemplate(accessToken, 13),
    fetchTemplate(accessToken, 20),
    fetchTemplate(accessToken, 23),
    fetchTemplate(accessToken, 32),
    fetchTemplate(accessToken, 53),
  ]);

  // --- Template #1: Receivables ---
  const receivables = t1.status === 'fulfilled' ? toArray(t1.value) : [];
  const pendingFollowups = receivables.filter(r => num(r.outstanding_amount || r.outstanding) > 0 && num(r.overdue_days || r.overdue) > 0).length;

  // Expected Collections (top 5 by outstanding)
  const expectedCollections = receivables
    .filter(r => num(r.outstanding_amount || r.outstanding) > 0)
    .sort((a, b) => num(b.outstanding_amount || b.outstanding) - num(a.outstanding_amount || a.outstanding))
    .slice(0, 5)
    .map(r => ({
      customer: r.party_name || r.customer_name || r.customer || 'Unknown',
      amount: num(r.outstanding_amount || r.outstanding),
      overdueDays: num(r.overdue_days || r.overdue),
      health: 'active',
    }));

  // --- Template #13: Today's Sales ---
  let todaySales = 0;
  let isTotalSales = false;
  if (t13.status === 'fulfilled') {
    const arr = toArray(t13.value);
    if (arr.length > 0) {
      todaySales = num(arr[0].today_sales || arr[0].total_sales || arr[0].total_amount || arr[0].amount);
    }
  }

  // --- Template #23: All Sales Vouchers (fallback if #13 is empty) ---
  if (todaySales === 0 && t23.status === 'fulfilled') {
    const sales = toArray(t23.value);
    const today = new Date().toISOString().split('T')[0];
    const todaySalesArr = sales.filter(s => {
      const d = (s.voucher_date || s.invoice_date || s.date || '').toString().substring(0, 10);
      return d === today;
    });
    if (todaySalesArr.length > 0) {
      todaySales = todaySalesArr.reduce((sum, s) => sum + num(s.total_amount || s.amount), 0);
    } else {
      // No sales today — show total sales
      todaySales = sales.reduce((sum, s) => sum + num(s.total_amount || s.amount), 0);
      isTotalSales = true;
    }
  }

  // --- Template #20: Pending Sales Orders ---
  let dispatchDue = 0;
  if (t20.status === 'fulfilled') {
    const orders = toArray(t20.value);
    dispatchDue = orders.filter(o => {
      const status = (o.status || '').toLowerCase();
      return status === 'pending' || status === 'open' || status === 'unfulfilled';
    }).length;
  }

  // --- Template #53: Receipt Vouchers (Collected Today) ---
  let collectedToday = 0;
  if (t53.status === 'fulfilled') {
    const receipts = toArray(t53.value);
    const today = new Date().toISOString().split('T')[0];
    collectedToday = receipts
      .filter(r => {
        const d = (r.voucher_date || r.date || '').toString().substring(0, 10);
        return d === today;
      })
      .reduce((sum, r) => sum + num(r.amount || r.total_amount), 0);
  }

  // --- Fallback KPIs from DB (always needed) ---
  let collectionTarget = 0;
  let openTasks = 0;
  try {
    const targetRes = await query(
      `SELECT COALESCE(SUM(target_amount), 0) AS ct FROM targets
       WHERE company_id = $1 AND period_start <= CURRENT_DATE AND period_end >= CURRENT_DATE`,
      [companyId]
    );
    collectionTarget = num(targetRes.rows[0].ct);
  } catch {}

  try {
    const taskRes = await query(
      `SELECT COUNT(*)::int AS ot FROM tasks WHERE company_id = $1 AND status = 'open'`,
      [companyId]
    );
    openTasks = taskRes.rows[0].ot;
  } catch {}

  console.log('[TallyLive] Dashboard data compiled:', {
    todaySales,
    isTotalSales,
    collectionTarget,
    collectedToday,
    pendingFollowups,
    dispatchDue,
    openTasks,
    expectedCollections: expectedCollections.length,
  });

  return {
    source: 'live',
    kpis: {
      todaySales,
      isTotalSales,
      collectionTarget,
      collectedToday,
      pendingFollowups,
      dispatchDue,
      openTasks,
    },
    expectedCollections,
  };
}
