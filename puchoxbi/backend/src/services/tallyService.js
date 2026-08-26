import { query } from '../config/db.js';

const TALLY_API_URL = process.env.TALLY_BASE_URL || 'http://localhost:9000';

export async function fetchTallyData(companyId, tallyCompanyName, endpoint) {
  if (!process.env.TALLY_BASE_URL) {
    console.warn('Tally URL not configured - using mock data');
    return getMockTallyData(endpoint);
  }

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`${TALLY_API_URL}/${endpoint}`, {
      headers: { 'Content-Type': 'application/json', 'X-Tally-Company': tallyCompanyName },
      timeout: 30000,
    });

    if (!response.ok) throw new Error(`Tally API error: ${response.status}`);
    const data = await response.json();

    await logSyncStatus(companyId, endpoint, 'completed', 1, 0, null, data);
    return data;
  } catch (err) {
    console.error('Tally fetch error:', err.message);
    await logSyncStatus(companyId, endpoint, 'failed', 0, 1, err.message, null);
    return getMockTallyData(endpoint);
  }
}

async function logSyncStatus(companyId, workflowType, status, processed, failed, errorMsg, response) {
  try {
    await query(
      `INSERT INTO workflow_sync_logs (id, company_id, workflow_name, workflow_type, status, records_processed, records_failed, error_message, response, completed_at)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, NOW())`,
      [companyId, workflowType, workflowType, status, processed, failed, errorMsg, response ? JSON.stringify(response) : null]
    );
  } catch (err) {
    console.error('Failed to log sync status:', err.message);
  }
}

function getMockTallyData(endpoint) {
  const mocks = {
    sales_register: {
      invoices: [
        { voucherNo: 'TV-1001', invoiceNo: 'INV-2026-0001', date: '2026-06-01', customer: 'Megha Compusoft', amount: 450000, state: 'Maharashtra', city: 'Pune', pincode: '411001' },
        { voucherNo: 'TV-1002', invoiceNo: 'INV-2026-0002', date: '2026-06-05', customer: 'Reliance Digital', amount: 780000, state: 'Maharashtra', city: 'Mumbai', pincode: '400001' },
        { voucherNo: 'TV-1003', invoiceNo: 'INV-2026-0003', date: '2026-06-10', customer: 'Tata Consulting', amount: 320000, state: 'Gujarat', city: 'Ahmedabad', pincode: '380001' },
      ],
      synced_at: new Date().toISOString(),
    },
    receivables: {
      receivables: [
        { customer: 'Megha Compusoft', amount: 220000, dueDays: 15, agingBucket: '0-30', interest: 1627 },
        { customer: 'Tata Consulting', amount: 180000, dueDays: 45, agingBucket: '31-60', interest: 3995 },
        { customer: 'Adani Green', amount: 550000, dueDays: 90, agingBucket: '61-90', interest: 24452 },
      ],
      synced_at: new Date().toISOString(),
    },
    inventory: {
      items: [
        { item: 'Laptop Pro X1', stock: 150, value: 12750000, warehouse: 'MUM-01' },
        { item: 'Smartphone Y2', stock: 300, value: 13500000, warehouse: 'MUM-01' },
        { item: 'Office Chair', stock: 500, value: 6000000, warehouse: 'MUM-WH2' },
      ],
      synced_at: new Date().toISOString(),
    },
  };

  return mocks[endpoint] || { message: 'No mock data for endpoint', endpoint };
}

export async function syncSalesRegister(companyId, tallyCompanyName) {
  return fetchTallyData(companyId, tallyCompanyName, 'sales_register');
}

export async function syncReceivables(companyId, tallyCompanyName) {
  return fetchTallyData(companyId, tallyCompanyName, 'receivables');
}

export async function syncInventory(companyId, tallyCompanyName) {
  return fetchTallyData(companyId, tallyCompanyName, 'inventory');
}

export function calculateInterest(overdueAmount, annualRate, overdueDays) {
  if (overdueAmount <= 0 || overdueDays <= 0) return 0;
  return Math.round((overdueAmount * annualRate * overdueDays) / 36500 * 100) / 100;
}
