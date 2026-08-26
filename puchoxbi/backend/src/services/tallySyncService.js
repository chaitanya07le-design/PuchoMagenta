import { query } from '../config/db.js';

// --- Configuration ---
const TALLY_API_BASE = 'https://core-api.pucho.ai/fapi/v1/pucho_piece';
const TALLY_CONNECTION_ID = '6361698c-f12c-4760-9a68-b522b27b5096';

// In-memory access token cache
let cachedAccessToken = null;
let tokenExpiry = 0;

// Helper: get or refresh access token
async function getAccessToken() {
  // Read at runtime so dotenv has loaded
  const WEBHOOK_URL = process.env.PUCHO_WEBHOOK_TALLY_CONNECTION;
  const WEBHOOK_SECRET = process.env.PUCHO_WEBHOOK_SECRET;

  if (cachedAccessToken && Date.now() < tokenExpiry) {
    return cachedAccessToken;
  }

  if (!WEBHOOK_URL) {
    throw new Error('PUCHO_WEBHOOK_TALLY_CONNECTION not configured');
  }

  console.log('[TallySync] Fetching access token from magenta webhook...');
  console.log('[TallySync] URL:', WEBHOOK_URL);
  const url = new URL(WEBHOOK_URL);
  url.searchParams.set('key', WEBHOOK_SECRET || 'test');
  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: WEBHOOK_SECRET || 'test' }),
  });

  if (!response.ok) {
    throw new Error(`Webhook failed: HTTP ${response.status}`);
  }

  const text = await response.text();
  console.log('[TallySync] Raw response:', text.substring(0, 500));

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }

  // The get_tally_connection response may be nested in body or step_1
  const accessToken = data?.accessToken || data?.body?.accessToken || data?.step_1?.accessToken || data?.body?.step_1?.accessToken;

  if (!accessToken) {
    console.warn('[TallySync] No accessToken in response, keys:', Object.keys(data));
    throw new Error('No accessToken in webhook response');
  }

  cachedAccessToken = accessToken;
  tokenExpiry = Date.now() + 55 * 60 * 1000; // Cache for 55 minutes
  console.log('[TallySync] Access token obtained successfully');
  return accessToken;
}

// Helper: call a single Tally template
async function fetchTemplate(accessToken, templateNo, variables = {}) {
  console.log(`[TallySync] Fetching template #${templateNo}...`);
  const response = await fetch(`${TALLY_API_BASE}/tally_templates_v3`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      templateNo,
      variables,
      tallyconnection: TALLY_CONNECTION_ID,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Template #${templateNo} failed: HTTP ${response.status} — ${text.substring(0, 300)}`);
  }

  const data = await response.json();
  console.log(`[TallySync] Template #${templateNo} returned ${Array.isArray(data) ? data.length : 'non-array'} rows`);
  return data;
}

// Helper: get companyId for DB inserts
async function getCompanyId() {
  const c = await query('SELECT id FROM companies LIMIT 1');
  return c.rows.length > 0 ? c.rows[0].id : null;
}

// Helper: log sync result
async function logSync(companyId, templateName, templateNo, status, records, errorMsg, response) {
  try {
    await query(
      `INSERT INTO workflow_sync_logs (id, company_id, workflow_name, workflow_type, status, records_processed, records_failed, error_message, response, completed_at)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, NOW())`,
      [
        companyId,
        `${templateName} (Template #${templateNo})`,
        'tally_sync',
        status,
        records || 0,
        status === 'failed' ? (records || 0) : 0,
        errorMsg || null,
        response ? JSON.stringify(response).substring(0, 5000) : null,
      ]
    );
  } catch (dbErr) {
    console.warn(`[TallySync] Failed to log sync: ${dbErr.message}`);
  }
}

// --- Template Sync Functions ---

// Template #1: Receivables
async function syncReceivables(accessToken) {
  const templateNo = 1;
  try {
    const data = await fetchTemplate(accessToken, templateNo);
    const companyId = await getCompanyId();
    if (!companyId) return { count: 0, status: 'failed', error: 'No company found' };

    const rows = Array.isArray(data) ? data : (data?.data || data?.rows || []);
    if (rows.length === 0) {
      console.log('[TallySync] Template #1: No receivable data returned');
      await logSync(companyId, 'Receivables', templateNo, 'completed', 0, null, data);
      return { count: 0, status: 'completed' };
    }

    let inserted = 0;
    let skipped = 0;

    for (const row of rows) {
      try {
        // Find customer by tally ledger name
        const partyName = row.party_name || row.customer_name || row.customer || '';
        let customerId = null;
        if (partyName) {
          const cust = await query(
            'SELECT id FROM customers WHERE tally_ledger_name = $1 AND company_id = $2',
            [partyName, companyId]
          );
          if (cust.rows.length > 0) customerId = cust.rows[0].id;
        }

        const invoiceNo = row.invoice_no || row.voucher_no || row.bill_no || '';
        const invoiceDate = row.invoice_date || row.voucher_date || row.bill_date || null;
        const dueDate = row.due_date || null;
        const totalAmount = parseFloat(row.total_amount || row.amount || 0);
        const outstanding = parseFloat(row.outstanding_amount || row.outstanding || totalAmount || 0);
        const overdueDays = parseInt(row.overdue_days || row.overdue || 0);
        const agingBucket = row.aging_bucket || row.aging || (
          overdueDays <= 30 ? '0-30' : overdueDays <= 60 ? '31-60' : overdueDays <= 90 ? '61-90' : '90+'
        );
        const interestRate = parseFloat(row.annual_interest_rate || row.interest_rate || 18);
        const interest = parseFloat(row.interest_accrued || row.interest || 0);
        const paidAmount = parseFloat(row.paid_amount || row.paid || 0);

        // Check if already exists
        const existing = await query(
          'SELECT id FROM receivables WHERE invoice_no = $1 AND company_id = $2',
          [invoiceNo, companyId]
        );

        if (existing.rows.length > 0) {
          await query(
            `UPDATE receivables SET outstanding_amount=$1, overdue_days=$2, aging_bucket=$3, interest_accrued=$4, paid_amount=$5, updated_at=NOW()
             WHERE id=$6`,
            [outstanding, overdueDays, agingBucket, interest, paidAmount, existing.rows[0].id]
          );
          skipped++;
        } else {
          await query(
            `INSERT INTO receivables (id, company_id, customer_id, invoice_no, invoice_date, due_date, total_amount, outstanding_amount, overdue_days, aging_bucket, interest_accrued, annual_interest_rate, paid_amount)
             VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [companyId, customerId, invoiceNo, invoiceDate, dueDate, totalAmount, outstanding, overdueDays, agingBucket, interest, interestRate, paidAmount]
          );
          inserted++;
        }
      } catch (rowErr) {
        console.warn(`[TallySync] Template #1 row error: ${rowErr.message}`);
      }
    }

    console.log(`[TallySync] Template #1: ${inserted} inserted, ${skipped} updated`);
    await logSync(companyId, 'Receivables', templateNo, 'completed', inserted + skipped, null, null);
    return { count: inserted + skipped, status: 'completed' };
  } catch (err) {
    console.error(`[TallySync] Template #1 failed: ${err.message}`);
    const companyId = await getCompanyId().catch(() => null);
    await logSync(companyId, 'Receivables', templateNo, 'failed', 0, err.message, null);
    return { count: 0, status: 'failed', error: err.message };
  }
}

// Template #19: Customers
async function syncCustomers(accessToken) {
  const templateNo = 19;
  try {
    const data = await fetchTemplate(accessToken, templateNo);
    const companyId = await getCompanyId();
    if (!companyId) return { count: 0, status: 'failed', error: 'No company found' };

    const rows = Array.isArray(data) ? data : (data?.data || data?.rows || []);
    if (rows.length === 0) {
      console.log('[TallySync] Template #19: No customer data returned');
      await logSync(companyId, 'Customers', templateNo, 'completed', 0, null, data);
      return { count: 0, status: 'completed' };
    }

    let inserted = 0;
    let updated = 0;

    for (const row of rows) {
      try {
        const partyName = row.party_name || row.ledger_name || row.customer_name || row.name || '';
        const phone = row.phone || row.mobile || row.contact || null;
        const email = row.email || null;
        const gstin = row.gstin || row.gst || null;
        const state = row.state || null;
        const city = row.city || null;
        const pincode = row.pincode || row.pin || null;
        const creditLimit = parseFloat(row.credit_limit || row.credit || 0);
        const creditDays = parseInt(row.credit_days || row.credit_period || 30);
        const tallyLedgerId = row.ledger_id || row.tally_ledger_id || null;

        const existing = await query(
          'SELECT id FROM customers WHERE tally_ledger_name = $1 AND company_id = $2',
          [partyName, companyId]
        );

        if (existing.rows.length > 0) {
          await query(
            `UPDATE customers SET phone=$1, email=$2, gstin=$3, state=$4, city=$5, billing_pincode=$6, credit_limit=$7, credit_days=$8, tally_ledger_id=$9, updated_at=NOW()
             WHERE id=$10`,
            [phone, email, gstin, state, city, pincode, creditLimit, creditDays, tallyLedgerId, existing.rows[0].id]
          );
          updated++;
        } else {
          await query(
            `INSERT INTO customers (id, company_id, tally_ledger_name, tally_ledger_id, display_name, phone, email, gstin, state, city, billing_pincode, credit_limit, credit_days)
             VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [companyId, partyName, tallyLedgerId, partyName, phone, email, gstin, state, city, pincode, creditLimit, creditDays]
          );
          inserted++;
        }
      } catch (rowErr) {
        console.warn(`[TallySync] Template #19 row error: ${rowErr.message}`);
      }
    }

    console.log(`[TallySync] Template #19: ${inserted} inserted, ${updated} updated`);
    await logSync(companyId, 'Customers', templateNo, 'completed', inserted + updated, null, null);
    return { count: inserted + updated, status: 'completed' };
  } catch (err) {
    console.error(`[TallySync] Template #19 failed: ${err.message}`);
    const companyId = await getCompanyId().catch(() => null);
    await logSync(companyId, 'Customers', templateNo, 'failed', 0, err.message, null);
    return { count: 0, status: 'failed', error: err.message };
  }
}

// Template #23: Sales Invoices
async function syncSalesInvoices(accessToken) {
  const templateNo = 23;
  try {
    const data = await fetchTemplate(accessToken, templateNo);
    const companyId = await getCompanyId();
    if (!companyId) return { count: 0, status: 'failed', error: 'No company found' };

    const rows = Array.isArray(data) ? data : (data?.data || data?.rows || []);
    if (rows.length === 0) {
      console.log('[TallySync] Template #23: No sales invoice data returned');
      await logSync(companyId, 'Sales Invoices', templateNo, 'completed', 0, null, data);
      return { count: 0, status: 'completed' };
    }

    let inserted = 0;
    let skipped = 0;

    for (const row of rows) {
      try {
        const voucherNo = row.voucher_no || row.invoice_no || '';
        const invoiceDate = row.voucher_date || row.invoice_date || row.date || null;
        const partyName = row.party_name || row.customer_name || row.customer || '';
        const state = row.state || null;
        const city = row.city || null;
        const pincode = row.pincode || row.pin || null;
        const totalAmount = parseFloat(row.total_amount || row.amount || row.net_amount || 0);
        const grossAmount = parseFloat(row.gross_amount || row.subtotal || totalAmount || 0);
        const taxAmount = parseFloat(row.tax_amount || row.tax || 0);
        const dueDate = row.due_date || null;
        const status = row.status || (totalAmount > 0 ? 'open' : 'paid');
        const outstanding = parseFloat(row.outstanding_amount || row.outstanding || 0);

        // Find customer
        let customerId = null;
        if (partyName) {
          const cust = await query(
            'SELECT id FROM customers WHERE tally_ledger_name = $1 AND company_id = $2',
            [partyName, companyId]
          );
          if (cust.rows.length > 0) customerId = cust.rows[0].id;
        }

        const existing = await query(
          'SELECT id FROM sales_invoices WHERE tally_voucher_no = $1 AND company_id = $2',
          [voucherNo, companyId]
        );

        if (existing.rows.length > 0) {
          await query(
            `UPDATE sales_invoices SET total_amount=$1, outstanding_amount=$2, status=$3, due_date=$4, updated_at=NOW()
             WHERE id=$5`,
            [totalAmount, outstanding, status, dueDate, existing.rows[0].id]
          );
          skipped++;
        } else {
          await query(
            `INSERT INTO sales_invoices (id, company_id, tally_voucher_no, invoice_no, invoice_date, customer_id, state, city, pincode, gross_amount, tax_amount, total_amount, outstanding_amount, due_date, status)
             VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
            [companyId, voucherNo, voucherNo, invoiceDate, customerId, state, city, pincode, grossAmount, taxAmount, totalAmount, outstanding, dueDate, status]
          );
          inserted++;
        }
      } catch (rowErr) {
        console.warn(`[TallySync] Template #23 row error: ${rowErr.message}`);
      }
    }

    console.log(`[TallySync] Template #23: ${inserted} inserted, ${skipped} updated`);
    await logSync(companyId, 'Sales Invoices', templateNo, 'completed', inserted + skipped, null, null);
    return { count: inserted + skipped, status: 'completed' };
  } catch (err) {
    console.error(`[TallySync] Template #23 failed: ${err.message}`);
    const companyId = await getCompanyId().catch(() => null);
    await logSync(companyId, 'Sales Invoices', templateNo, 'failed', 0, err.message, null);
    return { count: 0, status: 'failed', error: err.message };
  }
}

// Template #5: Payables
async function syncPayables(accessToken) {
  const templateNo = 5;
  try {
    const data = await fetchTemplate(accessToken, templateNo);
    const companyId = await getCompanyId();
    if (!companyId) return { count: 0, status: 'failed', error: 'No company found' };

    const rows = Array.isArray(data) ? data : (data?.data || data?.rows || []);
    if (rows.length === 0) {
      console.log('[TallySync] Template #5: No payable data returned');
      await logSync(companyId, 'Payables', templateNo, 'completed', 0, null, data);
      return { count: 0, status: 'completed' };
    }

    let inserted = 0;
    let skipped = 0;

    for (const row of rows) {
      try {
        const vendorName = row.vendor_name || row.party_name || row.supplier_name || '';
        const invoiceNo = row.invoice_no || row.voucher_no || row.bill_no || '';
        const invoiceDate = row.invoice_date || row.voucher_date || row.bill_date || null;
        const dueDate = row.due_date || null;
        const totalAmount = parseFloat(row.total_amount || row.amount || 0);
        const outstanding = parseFloat(row.outstanding_amount || row.outstanding || totalAmount || 0);
        const overdueDays = parseInt(row.overdue_days || row.overdue || 0);
        const agingBucket = row.aging_bucket || row.aging || (
          overdueDays <= 30 ? '0-30' : overdueDays <= 60 ? '31-60' : overdueDays <= 90 ? '61-90' : '90+'
        );

        const existing = await query(
          'SELECT id FROM payables WHERE invoice_no = $1 AND company_id = $2',
          [invoiceNo, companyId]
        );

        if (existing.rows.length > 0) {
          await query(
            `UPDATE payables SET outstanding_amount=$1, overdue_days=$2, aging_bucket=$3, updated_at=NOW()
             WHERE id=$4`,
            [outstanding, overdueDays, agingBucket, existing.rows[0].id]
          );
          skipped++;
        } else {
          await query(
            `INSERT INTO payables (id, company_id, vendor_name, invoice_no, invoice_date, due_date, total_amount, outstanding_amount, overdue_days, aging_bucket)
             VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            [companyId, vendorName, invoiceNo, invoiceDate, dueDate, totalAmount, outstanding, overdueDays, agingBucket]
          );
          inserted++;
        }
      } catch (rowErr) {
        console.warn(`[TallySync] Template #5 row error: ${rowErr.message}`);
      }
    }

    console.log(`[TallySync] Template #5: ${inserted} inserted, ${skipped} updated`);
    await logSync(companyId, 'Payables', templateNo, 'completed', inserted + skipped, null, null);
    return { count: inserted + skipped, status: 'completed' };
  } catch (err) {
    console.error(`[TallySync] Template #5 failed: ${err.message}`);
    const companyId = await getCompanyId().catch(() => null);
    await logSync(companyId, 'Payables', templateNo, 'failed', 0, err.message, null);
    return { count: 0, status: 'failed', error: err.message };
  }
}

// Template #55: Inventory / Products
async function syncInventory(accessToken) {
  const templateNo = 55;
  try {
    const data = await fetchTemplate(accessToken, templateNo);
    const companyId = await getCompanyId();
    if (!companyId) return { count: 0, status: 'failed', error: 'No company found' };

    const rows = Array.isArray(data) ? data : (data?.data || data?.rows || []);
    if (rows.length === 0) {
      console.log('[TallySync] Template #55: No inventory data returned');
      await logSync(companyId, 'Inventory', templateNo, 'completed', 0, null, data);
      return { count: 0, status: 'completed' };
    }

    let inserted = 0;
    let updated = 0;

    for (const row of rows) {
      try {
        const itemName = row.item_name || row.name || row.stock_item || '';
        const brand = row.brand || null;
        const category = row.category || row.stock_group || row.group || null;
        const subCategory = row.sub_category || row.sub_group || null;
        const hsnCode = row.hsn_code || row.hsn || null;
        const currentStock = parseFloat(row.current_stock || row.stock_qty || row.quantity || row.qty || 0);
        const saleRate = parseFloat(row.sale_rate || row.selling_price || row.rate || 0);
        const purchaseRate = parseFloat(row.purchase_rate || row.cost_price || 0);
        const stockValue = parseFloat(row.stock_value || row.value || (currentStock * saleRate) || 0);
        const avgMovement = parseFloat(row.avg_daily_movement || row.daily_movement || row.velocity || 0);
        const daysOnHand = parseInt(row.days_on_hand || row.doh || 0);
        const stockStatus = row.stock_status || row.status || (daysOnHand > 90 ? 'dead' : daysOnHand > 60 ? 'slow' : daysOnHand > 30 ? 'normal' : 'fast');
        const warehouse = row.warehouse || row.location || row.godown || null;
        const unit = row.unit || row.uom || null;

        const existing = await query(
          'SELECT id FROM products WHERE tally_item_name = $1 AND company_id = $2',
          [itemName, companyId]
        );

        if (existing.rows.length > 0) {
          await query(
            `UPDATE products SET brand=$1, category=$2, sub_category=$3, hsn_code=$4, current_stock=$5, sale_rate=$6, purchase_rate=$7, stock_value=$8, avg_daily_movement=$9, days_on_hand=$10, stock_status=$11, warehouse=$12, unit=$13, updated_at=NOW()
             WHERE id=$14`,
            [brand, category, subCategory, hsnCode, currentStock, saleRate, purchaseRate, stockValue, avgMovement, daysOnHand, stockStatus, warehouse, unit, existing.rows[0].id]
          );
          updated++;
        } else {
          await query(
            `INSERT INTO products (id, company_id, tally_item_name, brand, category, sub_category, hsn_code, unit, sale_rate, purchase_rate, current_stock, stock_value, warehouse, avg_daily_movement, days_on_hand, stock_status)
             VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
            [companyId, itemName, brand, category, subCategory, hsnCode, unit, saleRate, purchaseRate, currentStock, stockValue, warehouse, avgMovement, daysOnHand, stockStatus]
          );
          inserted++;
        }
      } catch (rowErr) {
        console.warn(`[TallySync] Template #55 row error: ${rowErr.message}`);
      }
    }

    console.log(`[TallySync] Template #55: ${inserted} inserted, ${updated} updated`);
    await logSync(companyId, 'Inventory', templateNo, 'completed', inserted + updated, null, null);
    return { count: inserted + updated, status: 'completed' };
  } catch (err) {
    console.error(`[TallySync] Template #55 failed: ${err.message}`);
    const companyId = await getCompanyId().catch(() => null);
    await logSync(companyId, 'Inventory', templateNo, 'failed', 0, err.message, null);
    return { count: 0, status: 'failed', error: err.message };
  }
}

// --- Main Orchestrator ---
export async function triggerFullTallySync() {
  const results = {
    receivables: { count: 0, status: 'skipped' },
    customers: { count: 0, status: 'skipped' },
    salesInvoices: { count: 0, status: 'skipped' },
    payables: { count: 0, status: 'skipped' },
    inventory: { count: 0, status: 'skipped' },
  };

  try {
    console.log('[TallySync] ========================================');
    console.log('[TallySync] Starting full Tally sync...');
    console.log('[TallySync] ========================================');

    // Phase 1: Get access token
    const accessToken = await getAccessToken();

    // Phase 2: Sync master data first (customers, products)
    console.log('[TallySync] --- Phase 2: Master Data ---');
    results.customers = await syncCustomers(accessToken);
    results.inventory = await syncInventory(accessToken);

    // Phase 3: Sync transactional data
    console.log('[TallySync] --- Phase 3: Transactions ---');
    results.salesInvoices = await syncSalesInvoices(accessToken);
    results.receivables = await syncReceivables(accessToken);
    results.payables = await syncPayables(accessToken);

    console.log('[TallySync] ========================================');
    console.log('[TallySync] Full sync complete:', JSON.stringify(results));
    console.log('[TallySync] ========================================');
  } catch (err) {
    console.error(`[TallySync] Full sync failed: ${err.message}`);
    console.error(err.stack);
  }

  return results;
}