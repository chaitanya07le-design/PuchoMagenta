import { query } from '../config/db.js';

export async function getSalesDashboard({ companyId, branchId, filters = {} }) {
  const { dateFrom, dateTo, state, city, pincode, salesperson, brand, category, subCategory, customer, branch } = filters;

  let whereClause = 'WHERE si.company_id = $1';
  const params = [companyId];
  let paramIdx = 2;

  if (branch) { whereClause += ` AND si.branch_id = $${paramIdx++}`; params.push(branch); }
  if (dateFrom) { whereClause += ` AND si.invoice_date >= $${paramIdx++}`; params.push(dateFrom); }
  if (dateTo) { whereClause += ` AND si.invoice_date <= $${paramIdx++}`; params.push(dateTo); }
  if (state) { whereClause += ` AND si.state = $${paramIdx++}`; params.push(state); }
  if (city) { whereClause += ` AND si.city = $${paramIdx++}`; params.push(city); }
  if (pincode) { whereClause += ` AND si.pincode = $${paramIdx++}`; params.push(pincode); }
  if (salesperson) { whereClause += ` AND si.salesperson_id = $${paramIdx++}`; params.push(salesperson); }
  if (customer) { whereClause += ` AND si.customer_id = $${paramIdx++}`; params.push(customer); }
  if (brand || category || subCategory) {
    whereClause += ` AND si.id IN (SELECT invoice_id FROM invoice_line_items WHERE 1=1`;
    if (brand) { whereClause += ` AND brand = $${paramIdx++}`; params.push(brand); }
    if (category) { whereClause += ` AND category = $${paramIdx++}`; params.push(category); }
    if (subCategory) { whereClause += ` AND sub_category = $${paramIdx++}`; params.push(subCategory); }
    whereClause += ')';
  }

  // Today's Sales
  const todayResult = await query(
    `SELECT COALESCE(SUM(total_amount), 0) as today_sales, COUNT(*) as invoice_count
     FROM sales_invoices si
     WHERE si.company_id = $1 AND si.invoice_date = CURRENT_DATE`,
    [companyId]
  );

  // Revenue by dimension
  const bySalesperson = await query(
    `SELECT u.full_name, u.id, COALESCE(SUM(si.total_amount), 0) as revenue, COUNT(DISTINCT si.id) as invoice_count, COUNT(DISTINCT si.customer_id) as customer_count
     FROM sales_invoices si JOIN users u ON si.salesperson_id = u.id ${whereClause}
     GROUP BY u.id, u.full_name ORDER BY revenue DESC`, params
  );

  const byState = await query(
    `SELECT si.state, COALESCE(SUM(si.total_amount), 0) as revenue, COUNT(DISTINCT si.id) as invoice_count
     FROM sales_invoices si ${whereClause}
     GROUP BY si.state ORDER BY revenue DESC`, params
  );

  const byBrand = await query(
    `SELECT ili.brand, COALESCE(SUM(ili.total_amount), 0) as revenue, COALESCE(SUM(ili.quantity), 0) as qty_sold
     FROM invoice_line_items ili JOIN sales_invoices si ON ili.invoice_id = si.id ${whereClause.replace('si.', 'si.')}
     GROUP BY ili.brand ORDER BY revenue DESC`, params
  );

  const byCategory = await query(
    `SELECT ili.category, COALESCE(SUM(ili.total_amount), 0) as revenue
     FROM invoice_line_items ili JOIN sales_invoices si ON ili.invoice_id = si.id ${whereClause.replace('si.', 'si.')}
     GROUP BY ili.category ORDER BY revenue DESC`, params
  );

  // Monthly trend
  const monthlyTrend = await query(
    `SELECT TO_CHAR(DATE_TRUNC('month', si.invoice_date), 'YYYY-MM') as month, COALESCE(SUM(si.total_amount), 0) as revenue
     FROM sales_invoices si
     WHERE si.company_id = $1 AND si.invoice_date >= NOW() - INTERVAL '12 months'
     GROUP BY DATE_TRUNC('month', si.invoice_date) ORDER BY month`,
    [companyId]
  );

  return {
    todaySales: todayResult.rows[0],
    bySalesperson: bySalesperson.rows,
    byState: byState.rows,
    byBrand: byBrand.rows,
    byCategory: byCategory.rows,
    monthlyTrend: monthlyTrend.rows,
  };
}

export async function getInvoiceDrilldown(invoiceId) {
  const invoice = await query(
    `SELECT si.*, c.display_name as customer_name, c.tally_ledger_id, u.full_name as salesperson_name
     FROM sales_invoices si LEFT JOIN customers c ON si.customer_id = c.id LEFT JOIN users u ON si.salesperson_id = u.id
     WHERE si.id = $1`, [invoiceId]
  );

  if (invoice.rows.length === 0) throw new Error('Invoice not found');

  const lineItems = await query(
    `SELECT ili.*, p.brand as product_brand, p.category as product_category
     FROM invoice_line_items ili LEFT JOIN products p ON ili.product_id = p.id
     WHERE ili.invoice_id = $1`, [invoiceId]
  );

  return { invoice: invoice.rows[0], lineItems: lineItems.rows };
}

export async function getTargetComparison({ companyId, targetType, period }) {
  let whereClause = 'WHERE t.company_id = $1';
  const params = [companyId];
  let paramIdx = 2;

  if (targetType) { whereClause += ` AND t.target_type = $${paramIdx++}`; params.push(targetType); }
  if (period) {
    whereClause += ` AND t.period_start <= NOW() AND t.period_end >= NOW()`;
  }

  const results = await query(
    `SELECT t.*, 
       CASE WHEN t.achievement_percent >= 90 THEN 'green'
            WHEN t.achievement_percent >= 50 THEN 'yellow'
            ELSE 'red' END as traffic_light
     FROM targets t ${whereClause}
     ORDER BY t.achievement_percent ASC`, params
  );

  return results.rows;
}

export async function createTarget({ companyId, branchId, targetType, periodType, periodStart, periodEnd, targetAmount, entityName }) {
  const { v4: uuidv4 } = await import('uuid');
  const id = uuidv4();

  const result = await query(
    `INSERT INTO targets (id, company_id, branch_id, target_type, period_type, period_start, period_end, target_amount, achieved_amount, achievement_percent, variance_amount, status, target_entity_type)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 0, 0, 0, 'red', $9) RETURNING *`,
    [id, companyId, branchId, targetType, periodType, periodStart, periodEnd, targetAmount, entityName]
  );

  return result.rows[0];
}

export async function updateTarget({ id, companyId, targetAmount, periodStart, periodEnd, periodType }) {
  const fields = [];
  const params = [];
  let paramIdx = 1;

  if (targetAmount !== undefined) { fields.push(`target_amount = $${paramIdx++}`); params.push(targetAmount); }
  if (periodStart !== undefined) { fields.push(`period_start = $${paramIdx++}`); params.push(periodStart); }
  if (periodEnd !== undefined) { fields.push(`period_end = $${paramIdx++}`); params.push(periodEnd); }
  if (periodType !== undefined) { fields.push(`period_type = $${paramIdx++}`); params.push(periodType); }

  if (fields.length === 0) throw new Error('No fields to update');

  fields.push(`updated_at = NOW()`);
  params.push(id, companyId);

  const result = await query(
    `UPDATE targets SET ${fields.join(', ')} WHERE id = $${paramIdx++} AND company_id = $${paramIdx++} RETURNING *`,
    params
  );

  if (result.rows.length === 0) throw new Error('Target not found');
  return result.rows[0];
}
