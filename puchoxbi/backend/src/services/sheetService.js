// ═════════════════════════════════════════════════════════════════════════
// sheetService.js — PuchoXBI → Tally Template mapping
// Uses the SAME webhook + executeTemplate pattern as the sheetService
// example you provided.  One accessToken call, then all templates run.
// ═════════════════════════════════════════════════════════════════════════
import { getAccessToken, fetchTemplate } from './tallyLiveService.js';

// Helpers
const cleanNum = (val) => parseFloat(String(val || '0').replace(/[^0-9.-]/g, '')) || 0;
const todayISO = () => new Date().toISOString().split('T')[0];
const toArray = (d) => (Array.isArray(d) ? d : d?.content || d?.data || d?.rows || []);

// Local executeTemplate that uses the shared accessToken + fetchTemplate
let _cachedToken = null;
async function executeTemplate(templateNo, { fresh = false } = {}) {
  if (!_cachedToken) _cachedToken = await getAccessToken();
  return fetchTemplate(_cachedToken, templateNo);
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

    // Collected Today (#53)
    let collectedToday = 0;
    if (results[5].status === 'fulfilled') {
      const receipts = toArray(results[5].value);
      const today = todayISO();
      collectedToday = receipts
        .filter((r) => String(r.voucher_date || r.date || '').substring(0, 10) === today)
        .reduce((sum, r) => sum + cleanNum(r.amount || r.total_amount), 0);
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

    return {
      source: 'live',
      kpis: {
        todaySales,
        isTotalSales,
        collectionTarget: 0,    // DB fills
        collectedToday,
        pendingFollowups,
        dispatchDue,
        openTasks: 0,           // DB fills
      },
      expectedCollections,
    };
  } catch (err) {
    console.error('[sheetService] MissionControl fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: SalesIntelligence  (template #23, #51, #59, #60, #61)
// ════════════════════════════════════════════════════════════════════════════
export const fetchSalesIntelligenceData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(23, { fresh: true }),  // all sales vouchers
      executeTemplate(51, { fresh: true }),  // line items
      executeTemplate(59, { fresh: true }),  // customer rollup
      executeTemplate(60, { fresh: true }),  // item/brand rollup
      executeTemplate(61, { fresh: true }),  // geo/state rollup
    ]);

    const invoices = results[0].status === 'fulfilled' ? toArray(results[0].value) : [];
    const lineItems = results[1].status === 'fulfilled' ? toArray(results[1].value) : [];
    const custRollup = results[2].status === 'fulfilled' ? toArray(results[2].value) : [];
    const brandRollup = results[3].status === 'fulfilled' ? toArray(results[3].value) : [];
    const geoRollup = results[4].status === 'fulfilled' ? toArray(results[4].value) : [];

    // Invoices mapped to page fields
    const invoicesMapped = invoices.map((r) => ({
      voucher_no: r.voucher_no || r.invoice_no,
      voucher_date: r.voucher_date || r.invoice_date || r.date,
      party_name: r.party_name || r.customer_name || r.customer,
      state: r.state,
      city: r.city,
      pincode: r.pincode,
      salesperson: r.salesperson || r.sales_person,
      gross_amount: cleanNum(r.gross_amount || r.subtotal),
      tax_amount: cleanNum(r.tax_amount || r.tax),
      total_amount: cleanNum(r.total_amount || r.amount || r.net_amount),
      status: r.status,
      due_date: r.due_date,
    }));

    const lineItemsMapped = lineItems.map((r) => ({
      voucher_no: r.voucher_no || r.invoice_no,
      item_name: r.item_name || r.name,
      brand: r.brand,
      category: r.category || r.stock_group,
      sub_category: r.sub_category,
      hsn_code: r.hsn_code || r.hsn,
      quantity: cleanNum(r.quantity || r.qty),
      rate: cleanNum(r.rate || r.sale_rate),
      gross_amount: cleanNum(r.gross_amount),
      tax_amount: cleanNum(r.tax_amount),
      total_amount: cleanNum(r.total_amount),
    }));

    return {
      invoices: invoicesMapped,
      lineItems: lineItemsMapped,
      customerRollup: custRollup,
      brandRollup,
      geoRollup,
    };
  } catch (err) {
    console.error('[sheetService] SalesIntelligence fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: AccountsCockpit  (template #1, #2, #3, #4, #5, #7, #32, #37, #56)
// ════════════════════════════════════════════════════════════════════════════
export const fetchAccountsCockpitData = async () => {
  try {
    const results = await Promise.allSettled([
      executeTemplate(1, { fresh: true }),   // outstanding
      executeTemplate(2, { fresh: true }),   // bills + due
      executeTemplate(3, { fresh: true }),   // aging analysis
      executeTemplate(4, { fresh: true }),   // risk-level
      executeTemplate(5, { fresh: true }),   // vendor payables
      executeTemplate(7, { fresh: true }),   // vendor invoice details
      executeTemplate(32, { fresh: true }),  // full aging per party
      executeTemplate(37, { fresh: true }),  // outstanding + overdue
      executeTemplate(56, { fresh: true }),  // combined aging
    ]);

    const pickArr = (i) => (results[i].status === 'fulfilled' ? toArray(results[i].value) : []);

    const totalReceivables = pickArr(0).reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);
    const totalPayables = pickArr(4).reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);
    const avgOverdue = (arr) => {
      const items = arr.filter((r) => cleanNum(r.overdue_days || r.overdue) > 0);
      return items.length > 0 ? Math.round(items.reduce((s, r) => s + cleanNum(r.overdue_days || r.overdue), 0) / items.length) : 0;
    };

    const atRisk = pickArr(2).filter((r) => {
      const a = r.aging_bucket || r.aging || '';
      return a.includes('61-90') || a.includes('90+');
    }).reduce((s, r) => s + cleanNum(r.outstanding_amount || r.outstanding || r.amount), 0);

    // Receivables table
    const receivablesTable = pickArr(1).map((r) => ({
      customer: r.party_name || r.customer_name,
      invoice: r.invoice_no || r.voucher_no || r.bill_no,
      dueDate: r.due_date,
      amount: cleanNum(r.total_amount || r.outstanding_amount || r.amount),
      outstanding: cleanNum(r.outstanding_amount || r.outstanding),
      overdueDays: cleanNum(r.overdue_days || r.overdue),
      aging: r.aging_bucket || r.aging,
      interest: cleanNum(r.interest_accrued || r.interest),
      interestRate: cleanNum(r.annual_interest_rate || r.interest_rate),
      status: r.status,
    }));

    // Payables table
    const payablesTable = pickArr(5).map((r) => ({
      vendor: r.vendor_name || r.party_name || r.supplier_name,
      billNo: r.invoice_no || r.voucher_no || r.bill_no,
      dueDate: r.due_date,
      amount: cleanNum(r.total_amount || r.amount),
      outstanding: cleanNum(r.outstanding_amount || r.outstanding),
      overdueDays: cleanNum(r.overdue_days || r.overdue),
      aging: r.aging_bucket || r.aging,
      status: cleanNum(r.overdue_days || r.overdue) > 0 ? 'Overdue' : 'Pending',
    }));

    return {
      totalReceivables,
      totalPayables,
      avgOverdue,
      atRiskAmount: atRisk,
      receivablesTable,
      payablesTable,
    };
  } catch (err) {
    console.error('[sheetService] AccountsCockpit fetch error:', err.message);
    return null;
  }
};

// ════════════════════════════════════════════════════════════════════════════
//  PAGE: Receivables  (template #1, #2, #4, #19, #32, #37, #49, #56)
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