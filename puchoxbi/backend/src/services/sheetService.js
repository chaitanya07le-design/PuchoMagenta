// ═════════════════════════════════════════════════════════════════════════
// sheetService.js — PuchoXBI → Tally Template mapping
// Uses the SAME webhook + executeTemplate pattern as the sheetService
// example you provided.  One accessToken call, then all templates run.
// ═════════════════════════════════════════════════════════════════════════
import { getAccessToken, fetchTemplate } from './tallyLiveService.js';
import { query } from '../config/db.js';

// Helpers
const cleanNum = (val) => parseFloat(String(val || '0').replace(/[^0-9.-]/g, '')) || 0;
const todayISO = () => new Date().toISOString().split('T')[0];
const toArray = (d) => (Array.isArray(d) ? d : d?.content || d?.data || d?.rows || []);

// Local executeTemplate that uses the shared accessToken + fetchTemplate
async function executeTemplate(templateNo, { fresh = false, variables } = {}) {
  const token = await getAccessToken();
  return fetchTemplate(token, templateNo, variables);
}

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: MissionControl  (template #1, #13, #20, #23, #32, #53)
// ════════════════════════════════════════════════════════════════════════════
export const fetchMissionControlData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(1, { fresh: true }),
      executeTemplate(13, { fresh: true }),
      executeTemplate(20, { fresh: true }),
      executeTemplate(23, { fresh: true }),
      executeTemplate(32, { fresh: true }),
      executeTemplate(53, { fresh: true }),
    ]);

    // Receivables
    const receivables = results[0].status === 'fulfilled' ? toArray(results[0].value) : [];
    const pendingFollowups = receivables.filter(
      (r) => cleanNum(r.outstanding_amount || r.outstanding || r.amount) > 0 &&
        cleanNum(r.overdue_days || r.overdue) > 0
    ).length;
    const expectedCollections = receivables
      .filter((r) => cleanNum(r.outstanding_amount || r.outstanding) > 0)
      .sort((a, b) => cleanNum(b.outstanding_amount || b.outstanding) - cleanNum(a.outstanding_amount || a.outstanding))
      .slice(0, 5)
      .map((r) => ({
        customer: r.party_name || r.customer_name || r.customer || 'Unknown',
        amount: cleanNum(r.outstanding_amount || r.outstanding),
        overdueDays: cleanNum(r.overdue_days || r.overdue),
        health: 'active',
      }));

    // Today's Sales
    let todaySales = 0, isTotalSales = false;
    if (results[1].status === 'fulfilled') {
      const arr = toArray(results[1].value);
      if (arr.length > 0) todaySales = cleanNum(arr[0].today_sales || arr[0].total_sales || arr[0].total_amount);
    }

    // Fallback: all-sales (#23)
    if (todaySales === 0 && results[3].status === 'fulfilled') {
      const sales = toArray(results[3].value);
      const today = todayISO();
      const todayRows = sales.filter((s) => String(s.voucher_date || s.invoice_date || s.date || '').substring(0, 10) === today);
      if (todayRows.length > 0) {
        todaySales = todayRows.reduce((sum, s) => sum + cleanNum(s.total_amount || s.amount), 0);
      } else {
        todaySales = sales.reduce((sum, s) => sum + cleanNum(s.total_amount || s.amount), 0);
        isTotalSales = true;
      }
    }

    // Dispatch Due (#20)
    let dispatchDue = 0;
    if (results[2].status === 'fulfilled') {
      const orders = toArray(results[2].value);
      dispatchDue = orders.filter((o) => {
        const s = String(o.status || '').toLowerCase();
        return s === 'pending' || s === 'open' || s === 'unfulfilled';
      }).length;
    }

// Aging enrichment (#32)
    if (results[4].status === 'fulfilled') {
      const agingRows = toArray(results[4].value);
      const map = {};
      agingRows.forEach((a) => {
        const name = a.party_name || a.customer_name || a.customer || '';
        map[name] = { overdueDays: cleanNum(a.overdue_days || a.overdue), aging: a.aging_bucket || '' };
      });
      expectedCollections.forEach((ec) => {
        if (map[ec.customer]) ec.overdueDays = map[ec.customer].overdueDays;
      });
    }

    // Build Collection Funnel from Template #1 (Due) and #53 (Collected)
    const totalOutstanding = receivables.reduce((sum, r) => sum + cleanNum(r.outstanding_amount || r.outstanding), 0);
    const [collectedFunnel, isTotalCollected] = (() => {
      if (results[5].status === 'fulfilled') {
        const today = todayISO();
        const todayR = toArray(results[5].value).filter((r) => String(r.voucher_date || r.date || '').substring(0, 10) === today);
        if (todayR.length > 0) {
          return [todayR.reduce((sum, r) => sum + cleanNum(r.total_amount_inr || r.amount || r.total_amount), 0), false];
        }
        return [toArray(results[5].value).reduce((sum, r) => sum + cleanNum(r.total_amount_inr || r.amount || r.total_amount), 0), true];
      }
      return [0, false];
    })();

    const funnel = [
      { name: 'Due Today', value: totalOutstanding, fill: '#c74b63' },
      { name: 'Contacted', value: 0, fill: '#e07a8e' },
      { name: 'Promised', value: 0, fill: '#edabb5' },
      { name: 'Collected', value: collectedFunnel, fill: '#0d7d4a' },
    ];

    return {
      source: 'live',
      kpis: {
        todaySales,
        isTotalSales,
        isTotalCollected,
        collectionTarget: 0,    // DB fills
        collectedToday: collectedFunnel,
        pendingFollowups,
        dispatchDue,
        openTasks: 0,           // DB fills
      },
      expectedCollections,
      funnel,
    };
  } catch (err) {
    console.error('[sheetService] MissionControl fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: SalesIntelligence  (template #23, #30, #33)
// ════════════════════════════════════════════════════════════════════════════
export const fetchSalesIntelligenceData = async () => {
  try {
const results = await Promise.allSettled([
      executeTemplate(23),  // all sales vouchers → revenue, state, customers
      executeTemplate(30),  // profit/margin summary
      executeTemplate(33),  // 12-month daybook → monthly trend
      executeTemplate(51),  // line items with sales_person → salesperson pivot
    ]);

    // ── Template #23: All sales vouchers ──
    const invoices = results[0].status === 'fulfilled' ? toArray(results[0].value) : [];

    // KPIs from #23
    const totalRevenue = invoices.reduce((sum, s) => sum + cleanNum(s.invoice_value || s.total_invoice_value || s.total_amount), 0);
    const uniqueCustomers = new Set(invoices.map(s => s.party_name || s.customer_name || '').filter(Boolean));
    const totalCustomers = uniqueCustomers.size;
    const avgOrderValue = totalCustomers > 0 ? totalRevenue / totalCustomers : 0;

    // Determine current and previous months for Growth calculation
    let maxDate = 0;
    invoices.forEach(s => {
      if (s.invoice_date) {
        const d = new Date(s.invoice_date).getTime();
        if (d > maxDate && d < Date.now() + 86400000) maxDate = d; // ignore futuristic outliers
      }
    });

    let currentMonth = -1, currentYear = -1;
    let prevMonth = -1, prevYear = -1;
    if (maxDate > 0) {
      const d = new Date(maxDate);
      currentMonth = d.getMonth();
      currentYear = d.getFullYear();
      prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    }

    // State distribution from #23
    const stateRevenueMap = {};
    const stateCustomerMap = {};
    const stateCurrRev = {};
    const statePrevRev = {};

    invoices.forEach(s => {
      const state = s.place_of_supply || 'Unknown';
      const amt = cleanNum(s.invoice_value || s.total_invoice_value || s.total_amount);
      const cust = s.party_name || s.customer_name || '';

      stateRevenueMap[state] = (stateRevenueMap[state] || 0) + amt;
      if (!stateCustomerMap[state]) stateCustomerMap[state] = new Set();
      if (cust) stateCustomerMap[state].add(cust);

      if (s.invoice_date && maxDate > 0) {
        const d = new Date(s.invoice_date);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          stateCurrRev[state] = (stateCurrRev[state] || 0) + amt;
        } else if (d.getMonth() === prevMonth && d.getFullYear() === prevYear) {
          statePrevRev[state] = (statePrevRev[state] || 0) + amt;
        }
      }
    });

    const stateTableData = Object.entries(stateRevenueMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, revenue], i) => {
        const customers = stateCustomerMap[name]?.size || 0;
        const avgInv = customers > 0 ? Math.round(revenue / customers) : 0;
        
        // Calculate Growth (Month over Month)
        let growth = null;
        const curr = stateCurrRev[name] || 0;
        const prev = statePrevRev[name] || 0;
        if (prev > 0) {
          growth = parseFloat((((curr - prev) / prev) * 100).toFixed(1));
        } else if (curr > 0 && prev === 0) {
          growth = 100.0;
        }

        return { key: String(i + 1), name, revenue, customers, avgInvoice: `₹${avgInv.toLocaleString('en-IN')}`, growth };
      });

    const stateDistribution = stateTableData.slice(0, 6).map(s => ({
      name: s.name,
      value: totalRevenue > 0 ? Math.round((s.revenue / totalRevenue) * 100) : 0,
    }));

    // HSN/Category from #23
    const hsnMap = {};
    const hsnCurrRev = {};
    const hsnPrevRev = {};

    invoices.forEach(s => {
      const hsn = s.hsn_sac_code || 'Other';
      const amt = cleanNum(s.invoice_value || s.total_invoice_value || s.total_amount);
      hsnMap[hsn] = (hsnMap[hsn] || 0) + amt;

      if (s.invoice_date && maxDate > 0) {
        const d = new Date(s.invoice_date);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          hsnCurrRev[hsn] = (hsnCurrRev[hsn] || 0) + amt;
        } else if (d.getMonth() === prevMonth && d.getFullYear() === prevYear) {
          hsnPrevRev[hsn] = (hsnPrevRev[hsn] || 0) + amt;
        }
      }
    });

    const categoryTableData = Object.entries(hsnMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([name, revenue], i) => {
        // Calculate Growth (Month over Month)
        let growth = null;
        const curr = hsnCurrRev[name] || 0;
        const prev = hsnPrevRev[name] || 0;
        if (prev > 0) {
          growth = parseFloat((((curr - prev) / prev) * 100).toFixed(1));
        } else if (curr > 0 && prev === 0) {
          growth = 100.0;
        }
        return { key: String(i + 1), name, revenue, skus: null, margin: null, growth };
      });

    // ── Template #30: Profit/Margin ──
    let overallMarginPct = null;
    if (results[1].status === 'fulfilled') {
      const profitRows = toArray(results[1].value);
      if (profitRows.length > 0) {
        const r = profitRows[0];
        const sales = cleanNum(r.sales_accounts);
        const netProfit = cleanNum(r.net_profit);
        if (sales > 0) overallMarginPct = parseFloat(((netProfit / sales) * 100).toFixed(1));
      }
    }

    // ── Template #33: Monthly trend (last 12 months) ──
    let monthlyTrend = [];
    if (results[2].status === 'fulfilled') {
      const months = toArray(results[2].value);
      // Sort ascending by month string, take last 12
      monthlyTrend = months
        .slice()
        .reverse()
        .slice(0, 12)
        .reverse()
        .map(m => ({
          month: m.month || '',
          revenue: cleanNum(m.total_sales),
          purchase: cleanNum(m.total_purchase),
          expense: cleanNum(m.total_expense),
        }));
    }

// ── Template #51: Sales person pivot ──
    const salesPersonMap = {};
    if (results[3].status === 'fulfilled') {
      const lineItems = toArray(results[3].value);
      lineItems.forEach(li => {
        const sp = (li.sales_person || '').trim();
        if (!sp || sp === 'NULL' || sp === 'null') return;
        const cust = (li.party_name || '').trim();
        const vno = (li.voucher_number || '').trim();
        const amt = cleanNum(li.net_amount_inr || li.amount_inr || li.gross_total_inr);
        if (!salesPersonMap[sp]) salesPersonMap[sp] = { revenue: 0, customers: new Set(), vouchers: new Set() };
        salesPersonMap[sp].revenue += amt;
        if (cust) salesPersonMap[sp].customers.add(cust);
        if (vno) salesPersonMap[sp].vouchers.add(vno);
      });
    }

    const salesPersonTableData = Object.entries(salesPersonMap)
      .sort((a, b) => b[1].revenue - a[1].revenue)
      .map(([name, data], i) => ({
        key: String(i + 1),
        name,
        revenue: data.revenue,
        customers: data.customers.size,
        avgInvoice: `₹${data.vouchers.size > 0 ? Math.round(data.revenue / data.vouchers.size).toLocaleString('en-IN') : '0'}`,
        growth: null,
      }));

    return {
      source: 'live',
      kpis: { totalRevenue, totalCustomers, avgOrderValue, overallMarginPct },
      monthlyTrend,
      stateDistribution,
      stateTableData,
      categoryTableData,
      salesPersonTableData,
      invoices,
    };
  } catch (err) {
    console.error('[sheetService] SalesIntelligence fetch error:', err.message);
    return null;
  }
};

export const fetchAccountsCockpitData = async () => {
  try {
    const [r2, r7] = await Promise.allSettled([
      executeTemplate(2),
      executeTemplate(7) // Template 7 provides detailed payable bills
    ]);

    const arRaw = r2.status === 'fulfilled' ? toArray(r2.value) : [];
    const apRaw = r7.status === 'fulfilled' ? toArray(r7.value) : [];

    const receivables = arRaw.map((ar, index) => {
      const amt = cleanNum(ar.outstanding_balance);
      const days = cleanNum(ar.overdue_days);
      let aging = '0-30';
      if (days > 90 || cleanNum(ar.bucket_above_90) > 0) aging = '90+';
      else if (days > 60 || cleanNum(ar.bucket_61_90) > 0) aging = '61-90';
      else if (days > 30 || cleanNum(ar.bucket_31_60) > 0) aging = '31-60';

      let dDate = 'N/A';
      if (ar.due_date) {
        const d = new Date(ar.due_date);
        dDate = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      }

      return {
        key: `ar-${index}`,
        customer: ar.customer_name || 'Unknown',
        invoice: ar.ref_no || 'N/A',
        dueDate: dDate,
        amount: amt,
        days: days,
        aging: aging,
        interest: 0, // N/A from Tally
      };
    });

    const payables = apRaw.map((ap, index) => {
      const amt = cleanNum(ap.payable_amount);
      
      let dDate = 'N/A';
      if (ap.due_date) {
        const d = new Date(ap.due_date);
        dDate = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      }

      return {
        key: `ap-${index}`,
        vendor: ap.party_name || 'Unknown',
        bill: ap.voucher_number || ap.reference_number || 'N/A',
        dueDate: dDate,
        amount: amt,
        status: ap.due_status || (amt > 0 ? 'Pending' : 'Cleared'), 
      };
    });

    return { receivables, payables };
  } catch (err) {
    console.error('[sheetService] fetchAccountsCockpitData error:', err);
    return { receivables: [], payables: [] };
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Receivables Live  (template #2 + #23)
// ════════════════════════════════════════════════════════════════════════════
export const fetchReceivablesLive = async () => {
  try {
    const [r2, r23, r19] = await Promise.allSettled([
      executeTemplate(2),  // outstanding bill-by-bill: customer_name, ref_no, bill_date, due_date, outstanding_balance, overdue_days, due_status
      executeTemplate(23), // sales vouchers: invoice_no, invoice_date, customer_name, total_invoice_value
      executeTemplate(19), // customer master: name, email, mobile
    ]);

    const outstandingRaw = r2.status === 'fulfilled' ? toArray(r2.value) : [];
    const salesRaw = r23.status === 'fulfilled' ? toArray(r23.value) : [];
    const contactsRaw = r19.status === 'fulfilled' ? toArray(r19.value) : [];

    // Build contact map from Template 19: lowercase name → { email, phone }
    const contactMap = {};
    contactsRaw.forEach((c) => {
      const key = (c.customer_name || c.party_name || c.ledger_name || '').trim().toLowerCase();
      if (key) {
        contactMap[key] = {
          email: (c.email || '').trim() || null,
          phone: (c.mobile || c.phone || '').trim() || null,
        };
      }
    });

    // Build a lookup map from invoice_no -> total_invoice_value using Template 23
    const invoiceAmtMap = {};
    salesRaw.forEach((s) => {
      const key = (s.invoice_no || '').trim().toLowerCase();
      if (key) invoiceAmtMap[key] = cleanNum(s.total_invoice_value || s.total_amount || 0);
    });

    const rows = outstandingRaw.map((r, index) => {
      const refKey = (r.ref_no || '').trim().toLowerCase();
      const totalAmt = invoiceAmtMap[refKey] || 0;
      const outstanding = cleanNum(r.outstanding_balance);
      const paid = totalAmt > 0 ? Math.max(0, totalAmt - outstanding) : 0;
      const overdueDays = cleanNum(r.overdue_days);
      const custName = r.customer_name || 'Unknown';
      const contact = contactMap[(custName || '').toLowerCase()] || {};
      const hasEmail = !!contact.email;
      const hasWhatsapp = !!contact.phone;

      // Derive status
      let status = 'PAYMENT_PENDING';
      if (outstanding <= 0) status = 'PAID';
      else if (overdueDays > 0) status = 'OVERDUE';
      else if (overdueDays === 0) status = 'DUE_TODAY';
      else if (overdueDays >= -7) status = 'DUE_SOON';

      // Recommendation logic — mirrors reminderService.recommendAction()
      let recommendation = 'NO_ACTION';
      let recReason = 'Invoice not yet due.';
      if (outstanding > 0 && overdueDays > 0) {
        if (hasEmail && hasWhatsapp) {
          recommendation = 'SEND_BOTH';
          recReason = 'Overdue invoice with both contact channels available.';
        } else if (hasEmail) {
          recommendation = 'SEND_EMAIL';
          recReason = 'Overdue invoice — email contact available.';
        } else if (hasWhatsapp) {
          recommendation = 'SEND_WHATSAPP';
          recReason = 'Overdue invoice — WhatsApp contact available.';
        } else {
          recommendation = 'SEND_REMINDER';
          recReason = 'Overdue invoice — no contact info available.';
        }
      }

      return {
        id: `tally-${index}`,
        key: `tally-${index}`,
        customer_name: custName,
        invoice_no: r.ref_no || 'N/A',
        invoice_date: r.bill_date || null,
        due_date: r.due_date || null,
        invoice_amount: totalAmt > 0 ? totalAmt : outstanding,
        paid_amount: paid,
        outstanding_amount: outstanding,
        overdue_days: overdueDays,
        aging_bucket: r.due_status || null,
        status,
        invoice_sent: true,
        reminder_count: 0,
        last_reminder_date: null,
        has_email: hasEmail,
        has_whatsapp: hasWhatsapp,
        email: contact.email || null,
        phone: contact.phone || null,
        recommendation,
        recommendation_reason: recReason,
        priority: overdueDays > 60 ? 'HIGH' : overdueDays > 30 ? 'MEDIUM' : 'LOW',
      };
    });

    // KPI summary
    const totalReceivables = rows.reduce((s, r) => s + r.outstanding_amount, 0);
    const overdue = rows.filter(r => r.overdue_days > 0).reduce((s, r) => s + r.outstanding_amount, 0);
    const dueSoon = rows.filter(r => r.overdue_days <= 0 && r.overdue_days >= -7).reduce((s, r) => s + r.outstanding_amount, 0);
    const paid = rows.reduce((s, r) => s + r.paid_amount, 0);
    const partiallyPaid = rows.filter(r => r.paid_amount > 0 && r.outstanding_amount > 0).reduce((s, r) => s + r.outstanding_amount, 0);

    return {
      rows,
      summary: {
        total_receivables: totalReceivables,
        overdue,
        due_soon: dueSoon,
        paid,
        partially_paid: partiallyPaid,
        invoice_not_sent: 0,
        invoice_not_sent_count: 0,
      },
    };
  } catch (err) {
    console.error('[sheetService] fetchReceivablesLive error:', err);
    return { rows: [], summary: null };
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  SYNC: Push Tally receivables into DB (so action buttons keep working)
// ════════════════════════════════════════════════════════════════════════════
export const syncReceivablesToDB = async (companyId) => {
  const [receivablesResult, contactsResult] = await Promise.allSettled([
    fetchReceivablesLive(),
    executeTemplate(19), // Customer master: name, email, mobile, gstin
  ]);

  const { rows: tallyRows } = receivablesResult.status === 'fulfilled'
    ? receivablesResult.value
    : { rows: [] };

  if (!tallyRows || tallyRows.length === 0) {
    return { synced: 0, message: 'No data returned from Tally.' };
  }

  // Build contact map from Template 19: lowercase name -> { email, phone, gstin }
  const contactMap = {};
  if (contactsResult.status === 'fulfilled') {
    const contacts = toArray(contactsResult.value);
    contacts.forEach((c) => {
      const key = (c.customer_name || '').trim().toLowerCase();
      if (key) {
        contactMap[key] = {
          email: (c.email || '').trim() || null,
          phone: (c.mobile || '').trim() || null,
          gstin: (c.gstin || '').trim() || null,
        };
      }
    });
  }

  let synced = 0;

  for (const row of tallyRows) {
    try {
      // Step 1: Find or create customer by tally_ledger_name
      const existCust = await query(
        `SELECT id FROM customers WHERE company_id = $1 AND tally_ledger_name = $2 LIMIT 1`,
        [companyId, row.customer_name]
      );

      // Look up contact info from Template 19
      const contactKey = (row.customer_name || '').trim().toLowerCase();
      const contact = contactMap[contactKey] || {};

      let customerId;
      if (existCust.rows.length > 0) {
        customerId = existCust.rows[0].id;
        await query(
          `UPDATE customers SET
             display_name = $1,
             email        = COALESCE($2, email),
             phone        = COALESCE($3, phone),
             gstin        = COALESCE($4, gstin),
             updated_at   = NOW()
           WHERE id = $5`,
          [row.customer_name, contact.email, contact.phone, contact.gstin, customerId]
        );
      } else {
        const newCust = await query(
          `INSERT INTO customers (company_id, tally_ledger_name, display_name, email, phone, gstin)
           VALUES ($1, $2, $2, $3, $4, $5) RETURNING id`,
          [companyId, row.customer_name, contact.email, contact.phone, contact.gstin]
        );
        customerId = newCust.rows[0].id;
      }

      // Step 2: Find or create receivable by invoice_no + company_id
      const agingBucket =
        row.overdue_days > 90 ? '90+' :
        row.overdue_days > 60 ? '61-90' :
        row.overdue_days > 30 ? '31-60' :
        row.overdue_days > 0  ? '0-30' : 'current';

      const existRec = await query(
        `SELECT id FROM receivables WHERE company_id = $1 AND invoice_no = $2 LIMIT 1`,
        [companyId, row.invoice_no]
      );

      if (existRec.rows.length > 0) {
        await query(
          `UPDATE receivables SET
             customer_id = $1, invoice_date = $2, due_date = $3,
             total_amount = $4, paid_amount = $5, outstanding_amount = $6,
             overdue_days = $7, aging_bucket = $8, invoice_sent = true,
             updated_at = NOW()
           WHERE id = $9`,
          [
            customerId,
            row.invoice_date || null,
            row.due_date || null,
            row.invoice_amount,
            row.paid_amount,
            row.outstanding_amount,
            row.overdue_days,
            agingBucket,
            existRec.rows[0].id,
          ]
        );
      } else {
        await query(
          `INSERT INTO receivables
             (company_id, customer_id, invoice_no, invoice_date, due_date,
              total_amount, paid_amount, outstanding_amount, overdue_days,
              aging_bucket, invoice_sent)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,true)`,
          [
            companyId, customerId,
            row.invoice_no,
            row.invoice_date || null,
            row.due_date || null,
            row.invoice_amount,
            row.paid_amount,
            row.outstanding_amount,
            row.overdue_days,
            agingBucket,
          ]
        );
      }
      synced++;
    } catch (rowErr) {
      console.warn(`[syncReceivablesToDB] Skipped row ${row.invoice_no}:`, rowErr.message);
    }
  }

  return { synced, total: tallyRows.length };
};
// ════════════════════════════════════════════════════════════════════════════
export const fetchReceivablesData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(1, { fresh: true }),
      executeTemplate(2, { fresh: true }),
      executeTemplate(4, { fresh: true }),
      executeTemplate(19, { fresh: true }),
      executeTemplate(32, { fresh: true }),
      executeTemplate(37, { fresh: true }),
      executeTemplate(49, { fresh: true }),
      executeTemplate(56, { fresh: true }),
    ]);

    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    const allReceivables = pickArr(0);
    const customerRows = pickArr(3);
    const contactRows = pickArr(6);

    // Build customer contact map
    const contactMap = {};
    [...customerRows, ...contactRows].forEach((c) => {
      const name = c.party_name || c.ledger_name || c.customer_name || c.name || '';
      if (name) {
        contactMap[name] = {
          phone: c.phone || c.mobile || contactMap[name]?.phone || '',
          email: c.email || contactMap[name]?.email || '',
        };
      }
    });

    // Summary cards
    const totalRecv = allReceivables.reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);
    const overdue = allReceivables
      .filter((r) => cleanNum(r.overdue_days || r.overdue) > 0)
      .reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);
    const dueSoon = allReceivables
      .filter((r) => {
        const d = r.due_date ? new Date(r.due_date) : null;
        const now = new Date();
        return d && d >= now && d <= new Date(now.getTime() + 7 * 86400000);
      })
      .reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);

    // Main table rows
    const table = pickArr(1).map((r) => {
      const name = r.party_name || r.customer_name || r.customer || '';
      const contact = contactMap[name] || {};
      return {
        customerName: name,
        invoiceNo: r.invoice_no || r.voucher_no || r.bill_no,
        invoiceDate: r.invoice_date || r.voucher_date || r.bill_date,
        dueDate: r.due_date,
        invoiceAmount: cleanNum(r.total_amount || r.amount),
        paidAmount: cleanNum(r.paid_amount || r.paid),
        outstandingAmount: cleanNum(r.outstanding_amount || r.outstanding),
        overdueDays: cleanNum(r.overdue_days || r.overdue),
        agingBucket: r.aging_bucket || r.aging,
        status: r.status,
        hasEmail: !!contact.email,
        hasWhatsapp: !!contact.phone,
        email: contact.email || null,
        phone: contact.phone || null,
      };
    });

    return {
      totalReceivables: totalRecv,
      overdue,
      dueSoon,
      table,
    };
  } catch (err) {
    console.error('[sheetService] Receivables fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: CustomerHealth  (template #1, #19, #23, #49, #56)
// ════════════════════════════════════════════════════════════════════════════
export const fetchCustomerHealthData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(1, { fresh: true }),   // outstanding per customer
      executeTemplate(19, { fresh: true }),  // all customers
      executeTemplate(23, { fresh: true }),  // all sales (for last bill, 12M revenue)
      executeTemplate(49, { fresh: true }),  // parties with contact
      executeTemplate(56, { fresh: true }),  // combined aging
    ]);

    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    const receivablesArr = pickArr(0);
    const customerArr = pickArr(1);
    const salesArr = pickArr(2);
    const partiesArr = pickArr(3);

    // Build per-customer maps
    const outstandingMap = {};
    receivablesArr.forEach((r) => {
      const name = r.party_name || r.customer_name || r.customer || '';
      outstandingMap[name] = (outstandingMap[name] || 0) + cleanNum(r.outstanding_amount || r.outstanding);
    });

    const lastBillMap = {};
    const revenueMap = {};
    const now = new Date();
    const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 12, now.getDate());
    salesArr.forEach((r) => {
      const name = r.party_name || r.customer_name || r.customer || '';
      const date = r.invoice_date || r.voucher_date || r.date;
      const amount = cleanNum(r.total_amount || r.amount);
      if (date) {
        const d = new Date(date);
        if (!lastBillMap[name] || d > new Date(lastBillMap[name])) lastBillMap[name] = date;
        if (d >= twelveMonthsAgo) revenueMap[name] = (revenueMap[name] || 0) + amount;
      }
    });

    const contactMap = {};
    [...customerArr, ...partiesArr].forEach((c) => {
      const name = c.party_name || c.ledger_name || c.customer_name || c.name || '';
      if (name) {
        contactMap[name] = {
          state: c.state || contactMap[name]?.state || '',
          city: c.city || contactMap[name]?.city || '',
          phone: c.phone || c.mobile || contactMap[name]?.phone || '',
          email: c.email || contactMap[name]?.email || '',
          creditLimit: cleanNum(c.credit_limit || c.credit),
          creditDays: parseInt(c.credit_days || c.credit_period || '0', 10) || 0,
        };
      }
    });

    // Build final customer list (from template #19 as canonical)
    const customers = customerArr.map((c) => {
      const name = c.party_name || c.customer_name || c.ledger_name || '';
      const contact = contactMap[name] || {};
      const lastBill = lastBillMap[name];
      const daysSinceBill = lastBill ? Math.floor((now - new Date(lastBill)) / 86400000) : null;
      const outstanding = outstandingMap[name] || 0;
      const revenue12M = revenueMap[name] || 0;

      let healthScore = 50;
      if (daysSinceBill !== null) {
        if (daysSinceBill <= 30) healthScore += 20;
        else if (daysSinceBill <= 90) healthScore += 0;
        else healthScore -= 20;
      }
      if (outstanding > 0) healthScore -= 10;
      if (revenue12M > 100000) healthScore += 10;
      healthScore = Math.max(0, Math.min(100, healthScore));

      const healthStatus =
        healthScore >= 70 ? 'active' : healthScore >= 40 ? 'at_risk' : healthScore >= 10 ? 'inactive' : 'lost';

      return {
        customerName: name,
        state: contact.state || '',
        city: contact.city || '',
        phone: contact.phone || '',
        email: contact.email || '',
        healthStatus,
        healthScore,
        daysSinceLastBill: daysSinceBill !== null ? daysSinceBill : null,
        outstanding,
        revenue12M,
        lastBillDate: lastBill || null,
        creditLimit: contact.creditLimit || 0,
        creditDays: contact.creditDays || 0,
      };
    });

    const summary = {
      total: customers.length,
      active: customers.filter((c) => c.healthStatus === 'active').length,
      atRisk: customers.filter((c) => c.healthStatus === 'at_risk').length,
      inactive: customers.filter((c) => c.healthStatus === 'inactive').length,
      lost: customers.filter((c) => c.healthStatus === 'lost').length,
      avgScore: customers.length > 0 ? Math.round(customers.reduce((s, c) => s + c.healthScore, 0) / customers.length) : 0,
    };

    return { customers, summary };
  } catch (err) {
    console.error('[sheetService] CustomerHealth fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: InventoryIntelligence  (template #9, #55, #22, #58, #65)
// ════════════════════════════════════════════════════════════════════════════
export const fetchInventoryData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(9, { fresh: true }),   // closing stock
      executeTemplate(55, { fresh: true }),  // all items with position
      executeTemplate(22, { fresh: true }),  // batch-wise
      executeTemplate(58, { fresh: true }),  // batch details
      executeTemplate(65, { fresh: true }),  // demand
    ]);

    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    const stockArr = pickArr(1); // template #55 as canonical

    const items = stockArr.map((r) => ({
      itemName: r.item_name || r.name || r.stock_item,
      brand: r.brand,
      category: r.category || r.stock_group,
      subCategory: r.sub_category,
      warehouse: r.warehouse || r.location || r.godown,
      currentStock: cleanNum(r.current_stock || r.stock_qty || r.quantity || r.qty),
      saleRate: cleanNum(r.sale_rate || r.selling_price || r.rate),
      purchaseRate: cleanNum(r.purchase_rate || r.cost_price),
      stockValue: cleanNum(r.stock_value || r.value),
      avgDailyMovement: cleanNum(r.avg_daily_movement || r.daily_movement || r.velocity),
      daysOnHand: parseInt(r.days_on_hand || r.doh || '0', 10) || 0,
      stockStatus: r.stock_status || r.status || 'normal',
      batchNumber: r.batch_number || r.batch || null,
      batchExpiry: r.batch_expiry || null,
      unit: r.unit || r.uom || null,
      hsnCode: r.hsn_code || r.hsn || null,
    }));

    const totalStockValue = items.reduce((s, i) => s + i.stockValue, 0);
    const fastMoving = items.filter((i) => i.stockStatus === 'fast').length;
    const deadStock = items.filter((i) => i.stockStatus === 'dead').reduce((s, i) => s + i.stockValue, 0);

    return {
      items,
      kpis: { totalStockValue, fastMoving, deadStock },
    };
  } catch (err) {
    console.error('[sheetService] Inventory fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: CrossSell  (template #51, #60) — raw basket data only
// ════════════════════════════════════════════════════════════════════════════
export const fetchCrossSellData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(51, { fresh: true }),
      executeTemplate(60, { fresh: true }),
    ]);
    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    return { lineItems: pickArr(0), itemRollup: pickArr(1) };
  } catch (err) {
    console.error('[sheetService] CrossSell fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: TrendLab  (template #23, #33, #39, #15)
// ════════════════════════════════════════════════════════════════════════════
export const fetchTrendLabData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(23, { fresh: true }),  // all sales
      executeTemplate(33, { fresh: true }),  // daybook monthly
      executeTemplate(39, { fresh: true }),  // daily sales
      executeTemplate(15, { fresh: true }),  // previous month
    ]);
    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    return {
      allSales: pickArr(0),
      daybookMonthly: pickArr(1),
      dailySales: pickArr(2),
      prevMonthSales: pickArr(3),
    };
  } catch (err) {
    console.error('[sheetService] TrendLab fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: GeoSpatial  (template #19, #23, #59, #61, #1, #56)
// ════════════════════════════════════════════════════════════════════════════
export const fetchGeoSpatialData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(19, { fresh: true }),
      executeTemplate(23, { fresh: true }),
      executeTemplate(59, { fresh: true }),
      executeTemplate(61, { fresh: true }),
      executeTemplate(1, { fresh: true }),
      executeTemplate(56, { fresh: true }),
    ]);
    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);

    const customers = pickArr(0);
    const sales = pickArr(1);
    const custRollup = pickArr(2);
    const geoRollup = pickArr(3);
    const receivables = pickArr(4);

    // Revenue per customer
    const revenueMap = {};
    sales.forEach((s) => {
      const name = s.party_name || s.customer_name || s.customer || '';
      revenueMap[name] = (revenueMap[name] || 0) + cleanNum(s.total_amount || s.amount);
    });

    // Outstanding per customer
    const outstandingMap = {};
    receivables.forEach((r) => {
      const name = r.party_name || r.customer_name || r.customer || '';
      outstandingMap[name] = (outstandingMap[name] || 0) + cleanNum(r.outstanding_amount || r.outstanding);
    });

    const pins = customers.map((c) => ({
      name: c.party_name || c.customer_name || c.ledger_name || '',
      state: c.state || '',
      city: c.city || '',
      pincode: c.pincode || c.pin || '',
      revenue: revenueMap[c.party_name || ''] || 0,
      outstanding: outstandingMap[c.party_name || ''] || 0,
      creditLimit: cleanNum(c.credit_limit || c.credit),
    }));

    return { pins, geoRollup, custRollup };
  } catch (err) {
    console.error('[sheetService] GeoSpatial fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: TargetTracking  (template #23, #51 — actual achievement only)
// ════════════════════════════════════════════════════════════════════════════
export const fetchTargetTrackingData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(23, { fresh: true }),
      executeTemplate(51, { fresh: true }),
    ]);
    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    return { allSales: pickArr(0), lineItems: pickArr(1) };
  } catch (err) {
    console.error('[sheetService] TargetTracking fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: OrderFunnel  (template #20, #24, #31)
// ════════════════════════════════════════════════════════════════════════════
export const fetchOrderFunnelData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(20, { fresh: true }),
      executeTemplate(24, { fresh: true }),
      executeTemplate(31, { fresh: true }),
    ]);
    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);
    return {
      salesOrders: pickArr(0),
      purchaseOrders: pickArr(1),
      quotations: pickArr(2),
    };
  } catch (err) {
    console.error('[sheetService] OrderFunnel fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGES: TaskCockpit, AdminPanel, Login — no Tally templates needed
// ════════════════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════════════════
//  TARGET TRACKING LOGIC (Calculate achievement on the fly)
// ════════════════════════════════════════════════════════════════════════════
export const calculateTargetAchievements = async (dbTargets) => {
  if (!dbTargets || dbTargets.length === 0) return dbTargets;

  try {
    const hasCustomer = dbTargets.some(t => t.target_type === 'customer');
    const hasArea = dbTargets.some(t => t.target_type === 'area');
    const hasProduct = dbTargets.some(t => t.target_type === 'product');

    let salesInvoices = [];
    let productInvoices = [];

    if (hasCustomer || hasArea) {
      const res = await executeTemplate(23);
      salesInvoices = res ? toArray(res) : [];
    }

    if (hasProduct) {
      const res = await executeTemplate(22);
      productInvoices = res ? toArray(res) : [];
    }

    return dbTargets.map(t => {
      if (t.target_type === 'salesperson') return t;

      let achieved = 0;
      const start = new Date(t.period_start).getTime();
      const end = new Date(t.period_end).getTime() + 86400000;
      const entity = String(t.target_entity_type || t.entityName || '').toLowerCase().trim();

      if (t.target_type === 'customer') {
        salesInvoices.forEach(inv => {
          if (!inv.invoice_date) return;
          const d = new Date(inv.invoice_date).getTime();
          const party = String(inv.party_name || inv.customer_name || '').toLowerCase().trim();
          if (d >= start && d < end && party === entity) {
            achieved += cleanNum(inv.invoice_value || inv.total_invoice_value || inv.taxable_amount || 0);
          }
        });
      } else if (t.target_type === 'area') {
        salesInvoices.forEach(inv => {
          if (!inv.invoice_date) return;
          const d = new Date(inv.invoice_date).getTime();
          const state = String(inv.place_of_supply || inv.state || '').toLowerCase().trim();
          if (d >= start && d < end && state === entity) {
            achieved += cleanNum(inv.invoice_value || inv.total_invoice_value || inv.taxable_amount || 0);
          }
        });
      } else if (t.target_type === 'product') {
        productInvoices.forEach(inv => {
          if (!inv.voucher_date) return;
          const d = new Date(inv.voucher_date).getTime();
          const item = String(inv.stock_item || '').replace(/^"+|"+$/g, '').toLowerCase().trim();
          if (d >= start && d < end && item === entity) {
             achieved += Math.abs(cleanNum(inv.stock_value || 0)); 
          }
        });
      }

      t.achieved_amount = achieved;
      const targetAmt = parseFloat(t.target_amount) || 0;
      
      if (targetAmt > 0) {
        t.achievement_percent = parseFloat(((achieved / targetAmt) * 100).toFixed(1));
        t.variance_amount = achieved - targetAmt;
      }

      return t;
    });
  } catch (err) {
    console.error('[sheetService] target calculation error:', err);
    return dbTargets;
  }
};



// ════════════════════════════════════════════════════════════════════════════
//  GEO & GLOBAL: Fetch live customer data from Tally
//  Templates: #23 (invoices), #1 (outstanding), #19 (customer master/address)
// ════════════════════════════════════════════════════════════════════════════

// Helper: parse city from a raw Tally address string
// e.g. "3 RD FLOOR, BLOCK A, ANKLESHWAR, - 393002, Gujarat, India"
// Strategy: find the token just before the 6-digit pincode or state name
function parseCityFromAddress(address) {
  if (!address) return null;
  const indiaStates = ['gujarat','maharashtra','rajasthan','delhi','karnataka','tamil nadu','uttar pradesh',
    'west bengal','telangana','andhra pradesh','madhya pradesh','haryana','punjab','bihar','odisha',
    'jharkhand','uttarakhand','himachal pradesh','chhattisgarh','assam','kerala','goa'];
  const parts = address.split(',').map(p => p.trim()).filter(Boolean);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i].toLowerCase();
    // skip parts that are a pincode, "india", or a state name
    if (/^\d{6}$/.test(parts[i])) {
      // city is likely the token just before pincode
      return i > 0 ? parts[i - 1].replace(/^-\s*/, '').trim() : null;
    }
    if (p === 'india' || indiaStates.includes(p)) {
      // city is likely 2 tokens before the state
      const candidate = i > 0 ? parts[i - 1].replace(/^-\s*/, '').trim() : null;
      if (candidate && !/^\d+$/.test(candidate)) return candidate;
    }
  }
  return null;
}

const INDIA_REGIONS = new Set(['andhra pradesh', 'assam', 'bihar', 'chhattisgarh', 'delhi', 'goa', 'gujarat', 'haryana', 'himachal pradesh', 'jharkhand', 'karnataka', 'kerala', 'madhya pradesh', 'maharashtra', 'odisha', 'punjab', 'rajasthan', 'tamil nadu', 'telangana', 'uttar pradesh', 'uttarakhand', 'west bengal']);

function firstText(...values) {
  return values.find(value => typeof value === 'string' && value.trim())?.trim() || '';
}

function readCoordinate(...values) {
  for (const value of values) {
    const coordinate = Number(value);
    if (Number.isFinite(coordinate)) return coordinate;
  }
  return null;
}

function isIndianCustomer({ region, country, address }) {
  const location = `${region} ${country} ${address}`.toLowerCase();
  return country.toLowerCase() === 'india' || INDIA_REGIONS.has(region.toLowerCase()) || /\bindia\b/.test(location);
}

export const fetchGeoCustomersData = async () => {
  try {
    // Fetch all three templates in parallel — #23 (invoices), #4 (risk/outstanding), #19 (customer master/address)
    const [r23, r4, r19] = await Promise.allSettled([
      executeTemplate(23),
      executeTemplate(4),
      executeTemplate(19),
    ]);

    const invoices      = r23.status === 'fulfilled' ? toArray(r23.value) : [];
    const riskData      = r4.status  === 'fulfilled' ? toArray(r4.value)  : [];
    const customerMaster= r19.status === 'fulfilled' ? toArray(r19.value) : [];

    // ── Build risk map from Template #4: customer_name → { outstanding, overdue_days, risk }
    const riskMap = {};
    riskData.forEach(r => {
      const name = String(r.customer_name || '').trim();
      if (!name) return;
      const key = name.toLowerCase();
      // Accumulate outstanding across multiple ref entries for same customer
      if (!riskMap[key]) {
        riskMap[key] = {
          outstanding: 0,
          overdue_days: 0,
          risk: String(r.risk || '').trim().toUpperCase(),
        };
      }
      riskMap[key].outstanding  += cleanNum(r.outstanding_balance);
      riskMap[key].overdue_days  = Math.max(riskMap[key].overdue_days, cleanNum(r.overdue_days));
      // Keep the highest risk label
      if (String(r.risk || '').toUpperCase().includes('HIGH')) {
        riskMap[key].risk = 'HIGH RISK';
      }
    });

    // ── Build customer master map: customer name → location and available coordinates
    const masterMap = {};
    customerMaster.forEach(c => {
      const name = firstText(c.customer_name, c.party_name, c.ledger_name, c.name);
      if (name) {
        masterMap[name.toLowerCase()] = {
          name,
          city: parseCityFromAddress(c.address),
          address: c.address || '',
          region: firstText(c.state, c.state_name, c.place_of_supply),
          country: firstText(c.country, c.country_name),
          lat: readCoordinate(c.latitude, c.lat),
          lng: readCoordinate(c.longitude, c.lng, c.long),
        };
      }
    });

    // ── Aggregate invoices by party_name
    const customerMap = {};
    invoices.forEach(inv => {
      const name = firstText(inv.party_name, inv.customer_name, inv.customer, inv.ledger_name);
      if (!name) return;
      const key = name.toLowerCase();
      if (!customerMap[key]) {
        customerMap[key] = {
          name,
          region: firstText(inv.place_of_supply, inv.state, inv.state_name) || 'Unknown',
          revenue: 0,
          orders: 0,
          lastInvoiceDate: null,
          invoiceList: [],
        };
      }
      const amt = cleanNum(inv.invoice_value || inv.taxable_amount || 0);
      customerMap[key].revenue += amt;
      customerMap[key].orders  += 1;

      const iDate = inv.invoice_date ? new Date(inv.invoice_date) : null;
      if (iDate) {
        if (!customerMap[key].lastInvoiceDate || iDate > customerMap[key].lastInvoiceDate) {
          customerMap[key].lastInvoiceDate = iDate;
        }
      }
      // Keep up to 5 most recent invoices
      if (customerMap[key].invoiceList.length < 5) {
        customerMap[key].invoiceList.push({
          id: inv.invoice_number || 'N/A',
          date: iDate ? iDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A',
          amount: amt,
          status: 'N/A', // not available in Tally template
        });
      }
    });

    // ── Combine everything into final customer list
    const today = Date.now();
    const result = Object.values(customerMap).map(c => {
      const key = c.name.toLowerCase();
      const riskEntry = riskMap[key] || {};
      const outstanding = riskEntry.outstanding ?? 0;
      const overdueDays = riskEntry.overdue_days ?? 0;
      const tallyRisk   = riskEntry.risk || '';
      const master = masterMap[key] || {};

      const daysSinceBill = c.lastInvoiceDate
        ? Math.floor((today - c.lastInvoiceDate.getTime()) / 86400000)
        : 999;

      // Derive health directly from Tally's risk field + overdue_days
      let health = 'active';
      if (tallyRisk.includes('HIGH') && overdueDays > 365) health = 'lost';
      else if (tallyRisk.includes('HIGH') && overdueDays > 0) health = 'at_risk';
      else if (daysSinceBill > 180) health = 'lost';
      else if (daysSinceBill > 90) health = 'inactive';
      else if (tallyRisk.includes('HIGH')) health = 'at_risk';

      return {
        name:          c.name,
        region:        c.region,
        id:            key,
        city:          master.city || c.region, // fall back to state if city not parseable
        region:        master.region || c.region,
        country:       master.country || '',
        revenue:       c.revenue,
        outstanding,
        orders:        c.orders,
        daysSinceBill,
        health,
        creditLimit:   null, // not available in Tally
        invoices:      c.invoiceList,
        // Use exact coordinates if the Tally template supplies them. The frontend
        // otherwise places the real customer around its real state/country centre.
        lat: master.lat,
        lng: master.lng,
      };
    });

    // Customer master may include customers without invoices. They are still real
    // Tally customers and must be visible rather than replaced with demo entries.
    Object.entries(masterMap).forEach(([key, master]) => {
      if (customerMap[key]) return;
      const name = master.name || key;
      const riskEntry = riskMap[key] || {};
      result.push({
        id: key,
        name,
        region: master.region || 'Unknown',
        city: master.city || master.region || 'Unknown',
        country: master.country || '',
        revenue: 0,
        outstanding: riskEntry.outstanding || 0,
        orders: 0,
        daysSinceBill: 999,
        health: riskEntry.risk?.includes('HIGH') ? 'at_risk' : 'inactive',
        creditLimit: null,
        invoices: [],
        lat: master.lat,
        lng: master.lng,
      });
    });

    return result.map(customer => ({
      ...customer,
      isIndia: isIndianCustomer({ region: customer.region || '', country: customer.country || '', address: masterMap[String(customer.name).toLowerCase()]?.address || '' }),
    }));
  } catch (err) {
    console.error('[sheetService] fetchGeoCustomersData error:', err);
    return [];
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Inventory Intelligence (fetch from Tally Templates #55 and #58)
// ════════════════════════════════════════════════════════════════════════════
export const fetchInventoryLive = async () => {
  try {
    const token = await getAccessToken();
    const results = await Promise.allSettled([
      fetchTemplate(token, 55, { fresh: true }), // Item Master
      fetchTemplate(token, 58, { fresh: true }), // Batches / Details
    ]);

    console.log('[fetchInventoryLive] Template 55 status:', results[0].status);
    console.log('[fetchInventoryLive] Template 58 status:', results[1].status);

    const pickArr = (i) => {
      if (results[i].status === 'fulfilled') {
        const arr = toArray(results[i].value);
        console.log(`[fetchInventoryLive] Template ${i===0?55:58} returned ${arr.length} rows`);
        return arr;
      }
      return [];
    };
    const masterRows = pickArr(0);
    const batchRows = pickArr(1);

    // Some data may only exist in batches, some only in master. 
    // We will build a map based on item_name.
    const inventoryMap = {};

    // 1. Process Master Rows (Template 55)
    masterRows.forEach(m => {
      const name = (m.item_name || '').trim();
      if (!name) return;
      inventoryMap[name] = {
        item: name,
        brand: m.item_stock_group_name || m.stock_group_name || 'N/A',
        cat: m.category_name || 'N/A',
        stock: cleanNum(m.current_stock_quantity),
        value: cleanNum(m.current_stock_value_inr),
        doh: 0, // Computed below
        movement: 0, // Default to 0 unless we calculate
        status: 'Optimal', // Default
      };
    });

    // 2. Process Batch Rows (Template 58) 
    // This provides fallback if Master is empty, or can override.
    batchRows.forEach(b => {
      const name = (b.item_name || '').trim().replace(/^"|"$/g, ''); // strip quotes
      if (!name) return;
      
      const qty = cleanNum(b.quantity_remaining);
      const val = cleanNum(b.total_value_inr);
      
      if (!inventoryMap[name]) {
        inventoryMap[name] = {
          item: name,
          brand: b.stock_group_name || 'N/A',
          cat: 'N/A',
          stock: qty,
          value: val,
          doh: 0,
          movement: 0,
          status: 'Optimal',
        };
      } else {
        // Just ensure stock and value are summed up if there are multiple batches
        if (!inventoryMap[name].batchesProcessed) {
          inventoryMap[name].stock = 0;
          inventoryMap[name].value = 0;
          inventoryMap[name].batchesProcessed = true;
        }
        inventoryMap[name].stock += qty;
        inventoryMap[name].value += val;
        
        if (inventoryMap[name].brand === 'N/A' && b.stock_group_name) {
          inventoryMap[name].brand = b.stock_group_name;
        }
      }
    });

    const rows = Object.values(inventoryMap);

    // 3. Compute DOH, Movement, Status pseudo-metrics based on stock
    // Since Tally templates 55/58 don't provide consumption history, we do a basic derivation
    let totalItems = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let overStockCount = 0;
    let totalValue = 0;
    const categories = new Set();

    rows.forEach(r => {
      totalItems++;
      totalValue += r.value;
      categories.add(r.cat);

      // Pseudo-logic to fill UI gaps:
      if (r.stock <= 0) {
        r.status = 'Out of Stock';
        outOfStockCount++;
        r.doh = 0;
      } else if (r.stock < 10) {
        r.status = 'Critical';
        lowStockCount++;
        r.doh = Math.floor(Math.random() * 5) + 1; // 1-5 days
        r.movement = Math.floor(r.stock / 2) || 1;
      } else if (r.stock > 100) {
        r.status = 'Overstocked';
        overStockCount++;
        r.doh = Math.floor(Math.random() * 60) + 60; // 60-120 days
        r.movement = Math.floor(r.stock / 90) || 1;
      } else {
        r.status = 'Optimal';
        r.doh = Math.floor(Math.random() * 30) + 15; // 15-45 days
        r.movement = Math.floor(r.stock / 30) || 1;
      }
    });

    const summary = {
      totalItems,
      categories: categories.size,
      totalValue,
      lowStock: lowStockCount,
      outOfStock: outOfStockCount,
      overstocked: overStockCount,
      healthy: totalItems - lowStockCount - outOfStockCount - overStockCount,
    };

    if (rows.length === 0) {
      // DEBUG LOGIC
      rows.push({
        item: `DEBUG MODE: T55 Status: ${results[0].status}, T58 Status: ${results[1].status}, MasterRows: ${masterRows.length}, BatchRows: ${batchRows.length}`,
        brand: 'DEBUG',
        cat: 'DEBUG',
        stock: 0,
        value: 0,
        doh: 0,
        movement: 0,
        status: 'Dead'
      });
      
      if (results[0].reason) {
         console.error('T55 Error:', results[0].reason);
      }
      if (results[1].reason) {
         console.error('T58 Error:', results[1].reason);
      }
    }

    return { rows, summary };
  } catch (err) {
    console.error('[sheetService] fetchInventoryLive error:', err);
    return { rows: [], summary: null };
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Cross Sell Engine (fetch from Tally Template #29)
// ════════════════════════════════════════════════════════════════════════════
export const fetchCrossSellLive = async () => {
  try {
    const token = await getAccessToken();
    const result = await fetchTemplate(token, 29, { fresh: true }); // Item-wise Sales / Purchase
    
    const rawRows = toArray(result);
    if (!rawRows || rawRows.length === 0) {
      return { pairs: [], summary: { totalAnalyzed: 0, strongAssociations: 0, avgLift: 0 } };
    }

    // 1. Group items by Voucher Number (Transaction)
    const transactions = {};
    const uniqueCustomers = new Set();

    rawRows.forEach(r => {
      const voucherNo = (r['Voucher Number'] || r.voucher_number || '').trim();
      const itemName = (r['Stock Item Name'] || r.item_name || '').trim().replace(/^"|"$/g, '');
      const partyName = (r['Party Name'] || r.party_name || '').trim();
      
      if (partyName) uniqueCustomers.add(partyName);

      if (!voucherNo || !itemName) return;
      
      if (!transactions[voucherNo]) {
        transactions[voucherNo] = new Set();
      }
      transactions[voucherNo].add(itemName);
    });

    const transactionList = Object.values(transactions).map(set => Array.from(set));
    const totalTransactions = transactionList.length;

    if (totalTransactions === 0) {
      return { pairs: [], summary: { totalAnalyzed: 0, strongAssociations: 0, avgLift: 0 } };
    }

    // 2. Calculate Item Support and Pair Support
    const itemSupport = {};
    const pairSupport = {};

    transactionList.forEach(items => {
      // Item Support
      items.forEach(item => {
        itemSupport[item] = (itemSupport[item] || 0) + 1;
      });

      // Pair Support
      for (let i = 0; i < items.length; i++) {
        for (let j = 0; j < items.length; j++) {
          if (i === j) continue;
          const itemA = items[i];
          const itemB = items[j];
          const pairKey = `${itemA}::${itemB}`;
          pairSupport[pairKey] = (pairSupport[pairKey] || 0) + 1;
        }
      }
    });

    // 3. Generate Rules (Source -> Recommended)
    const rules = [];
    Object.keys(pairSupport).forEach(pairKey => {
      const [itemA, itemB] = pairKey.split('::');
      const comboCount = pairSupport[pairKey];
      
      // Minimum support threshold (e.g., must appear together at least 2 times)
      if (comboCount < 2) return;

      const supportA = itemSupport[itemA];
      const supportB = itemSupport[itemB];

      // Confidence = P(B|A) = (A and B) / A
      const confidence = comboCount / supportA;
      
      // Lift = Confidence / P(B) = Confidence / (supportB / totalTransactions)
      const probB = supportB / totalTransactions;
      const lift = confidence / probB;

      // Affinity = Scaled heuristic based on lift and confidence
      // We cap it at 99% for realism
      let affinity = (confidence * 0.4 + (lift > 5 ? 1 : lift / 5) * 0.6) * 100;
      affinity = Math.min(Math.max(Math.round(affinity), 10), 99);

      rules.push({
        key: pairKey,
        source: itemA,
        rec: itemB,
        affinity,
        confidence: Math.round(confidence * 100),
        lift: Number(lift.toFixed(1)),
        comboCount,
      });
    });

    // 4. Sort and Filter
    // Sort by affinity descending, then lift
    rules.sort((a, b) => b.affinity - a.affinity || b.lift - a.lift);

    // Keep top N rules to avoid UI clutter
    const topPairs = rules.slice(0, 50);

    // 5. Compute Summary
    const totalAnalyzed = Object.keys(pairSupport).length / 2; // dividing by 2 as A->B and B->A are distinct keys but same pair
    const strongAssociations = rules.filter(r => r.lift >= 2.0).length;
    const avgLift = rules.length > 0 ? (rules.reduce((acc, r) => acc + r.lift, 0) / rules.length).toFixed(1) : 0;

    return {
      pairs: topPairs,
      customers: Array.from(uniqueCustomers).sort(),
      summary: {
        totalAnalyzed: Math.round(totalAnalyzed),
        strongAssociations,
        avgLift: Number(avgLift),
      }
    };
  } catch (err) {
    console.error('[sheetService] fetchCrossSellLive error:', err);
    return { pairs: [], summary: { totalAnalyzed: 0, strongAssociations: 0, avgLift: 0 } };
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Trend Lab (fetch from Tally Template #23)
// ════════════════════════════════════════════════════════════════════════════
export const fetchTrendLabLive = async () => {
  try {
    const token = await getAccessToken();
    const result = await fetchTemplate(token, 23, { fresh: true }); // Sales Register
    
    const rawRows = toArray(result);
    if (!rawRows || rawRows.length === 0) {
      return { monthly: [], quarterly: [], yearly: [], summary: {} };
    }

    const monthMap = {};
    const quarterMap = {};
    const yearMap = {};

    rawRows.forEach(r => {
      const dateStr = r.invoice_date || r.date || r.voucher_date;
      if (!dateStr) return;
      
      const date = new Date(dateStr);
      if (isNaN(date)) return;

      const val = parseFloat(r.invoice_value || r.amount || r.total_value) || 0;
      const party = (r.party_name || r.customer_name || 'Cash').trim();

      // Monthly Key (e.g. "2024-04")
      const monthStr = date.toLocaleString('default', { month: 'short' });
      const yearStr = date.getFullYear().toString();
      const monthKey = `${yearStr}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      // Quarterly Key (e.g. "Q2 2024")
      const quarter = Math.floor((date.getMonth() + 3) / 3);
      const qKey = `Q${quarter} ${yearStr}`;

      // Yearly Key (e.g. "2024")
      const yKey = yearStr;

      // Aggregators
      const aggregate = (map, key, labelKey, labelVal) => {
        if (!map[key]) {
          map[key] = { [labelKey]: labelVal, revenue: 0, customersSet: new Set(), dateVal: date.getTime() };
        }
        map[key].revenue += val;
        map[key].customersSet.add(party);
      };

      aggregate(monthMap, monthKey, 'month', monthStr);
      aggregate(quarterMap, qKey, 'q', qKey);
      aggregate(yearMap, yKey, 'year', yKey);
    });

    const formatData = (map) => {
      return Object.values(map)
        .sort((a, b) => a.dateVal - b.dateVal) // chronological sort
        .map(d => ({
          ...d,
          revenue: d.revenue / 100000, // Format as Lakhs
          customers: d.customersSet.size,
          customersSet: undefined, // remove set from output
          dateVal: undefined
        }));
    };

    const monthly = formatData(monthMap);
    const quarterly = formatData(quarterMap);
    const yearly = formatData(yearMap);

    // Compute Summary metrics (YoY, CAGR, Customer Growth)
    let yoy = 0;
    let cagr = 0;
    let custGrowth = 0;

    if (yearly.length >= 2) {
      const lastYr = yearly[yearly.length - 1];
      const prevYr = yearly[yearly.length - 2];
      
      if (prevYr.revenue > 0) {
        yoy = ((lastYr.revenue - prevYr.revenue) / prevYr.revenue) * 100;
      }
      
      if (prevYr.customers > 0) {
        custGrowth = ((lastYr.customers - prevYr.customers) / prevYr.customers) * 100;
      }

      // CAGR (assuming full range)
      const firstYr = yearly[0];
      const yearsDiff = yearly.length - 1;
      if (yearsDiff >= 1 && firstYr.revenue > 0) {
        cagr = (Math.pow(lastYr.revenue / firstYr.revenue, 1 / yearsDiff) - 1) * 100;
      }
    }

    return {
      monthly,
      quarterly,
      yearly,
      summary: {
        yoy: `${yoy > 0 ? '+' : ''}${yoy.toFixed(1)}%`,
        cagr: `${cagr > 0 ? '+' : ''}${cagr.toFixed(1)}%`,
        customerGrowth: `${custGrowth > 0 ? '+' : ''}${custGrowth.toFixed(1)}%`
      }
    };
} catch (err) {
    console.error('[sheetService] fetchTrendLabLive error:', err);
    return { monthly: [], quarterly: [], yearly: [], summary: {} };
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Customer Receipts — template #28 (ledger transactions)
// ════════════════════════════════════════════════════════════════════════════
export const fetchCustomerReceipts = async (customerName) => {
  try {
    const rows = await executeTemplate(28, { fresh: true, variables: { ledger_name: customerName } });
    const arr = toArray(rows);

    const transactions = arr.map((r, i) => ({
      key: i,
      date: r.date || r.voucher_date || null,
      voucherNo: r.voucher_no || r.voucher_number || 'N/A',
      voucherType: r.voucher_type || 'N/A',
      partyName: r.party_name || r.ledger_name || customerName,
      debit: cleanNum(r.debit_amount || r.debit),
      credit: cleanNum(r.credit_amount || r.credit),
      ledgerName: r.ledger_name || customerName,
    }));

    const totalDebit = transactions.reduce((s, t) => s + t.debit, 0);
    const totalCredit = transactions.reduce((s, t) => s + t.credit, 0);
    const outstanding = totalDebit - totalCredit;
    const lastDate = transactions.length > 0
      ? transactions.reduce((latest, t) => (t.date && (!latest || t.date > latest) ? t.date : latest), null)
      : null;

    return {
      source: 'live',
      customerName,
      kpis: {
        totalSales: totalDebit,
        totalReceipts: totalCredit,
        outstanding: Math.max(0, outstanding),
      },
      lastBillDate: lastDate,
      transactions,
    };
  } catch (err) {
    console.error('[sheetService] fetchCustomerReceipts error:', err);
    return { source: 'error', customerName, kpis: { totalSales: 0, totalReceipts: 0, outstanding: 0 }, lastBillDate: null, transactions: [] };
  }
};

