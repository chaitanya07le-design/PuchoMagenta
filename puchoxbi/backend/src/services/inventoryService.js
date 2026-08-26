import { query } from '../config/db.js';

export async function getInventoryDashboard({ companyId }) {
  const [stockSummary, movementSummary, stockAging, interestCalc] = await Promise.all([
    query(
      `SELECT
         COALESCE(SUM(current_stock), 0) as total_qty,
         COALESCE(SUM(stock_value), 0) as total_value,
         COUNT(*) as total_items,
         COUNT(*) FILTER (WHERE stock_status = 'fast') as fast_moving,
         COUNT(*) FILTER (WHERE stock_status = 'normal') as normal_moving,
         COUNT(*) FILTER (WHERE stock_status = 'slow') as slow_moving,
         COUNT(*) FILTER (WHERE stock_status = 'dead') as dead_stock
       FROM products WHERE company_id = $1 AND is_active = true`,
      [companyId]
    ),
    query(
      `SELECT warehouse, COUNT(*) as item_count, COALESCE(SUM(current_stock), 0) as total_qty, COALESCE(SUM(stock_value), 0) as total_value
       FROM products WHERE company_id = $1 AND is_active = true
       GROUP BY warehouse ORDER BY total_value DESC`,
      [companyId]
    ),
    query(
      `SELECT tally_item_name, brand, category, days_on_hand, current_stock, stock_value, stock_status, stuck_days, stuck_value, interest_cost_stuck
       FROM products WHERE company_id = $1 AND is_active = true
       ORDER BY stuck_value DESC LIMIT 20`,
      [companyId]
    ),
    query(
      `SELECT COALESCE(SUM(interest_cost_stuck), 0) as total_interest_cost,
              COALESCE(SUM(stuck_value), 0) as total_stuck_value,
              COUNT(*) FILTER (WHERE stock_status IN ('dead', 'slow')) as problem_items
       FROM products WHERE company_id = $1`,
      [companyId]
    ),
  ]);

  return {
    stockSummary: stockSummary.rows[0],
    warehouseSummary: movementSummary.rows,
    stockAging: stockAging.rows,
    interestOnStuckStock: interestCalc.rows[0],
  };
}

export async function getStockMovement({ companyId }) {
  const result = await query(
    `SELECT tally_item_name, brand, category, warehouse, current_stock, avg_daily_movement, days_on_hand, stock_status
     FROM products WHERE company_id = $1 AND is_active = true
     ORDER BY avg_daily_movement DESC LIMIT 50`,
    [companyId]
  );
  return result.rows;
}

export async function getProduct360({ companyId, brand, category }) {
  let whereClause = 'WHERE p.company_id = $1 AND p.is_active = true';
  const params = [companyId];
  let idx = 2;
  if (brand) { whereClause += ` AND p.brand = $${idx++}`; params.push(brand); }
  if (category) { whereClause += ` AND p.category = $${idx++}`; params.push(category); }

  const result = await query(
    `SELECT p.*, 
       COALESCE((
         SELECT SUM(ili.total_amount) FROM invoice_line_items ili JOIN sales_invoices si ON ili.invoice_id = si.id
         WHERE ili.product_id = p.id AND si.invoice_date >= NOW() - INTERVAL '12 months'
       ), 0) as annual_revenue,
       COALESCE((
         SELECT COUNT(DISTINCT si.customer_id) FROM invoice_line_items ili JOIN sales_invoices si ON ili.invoice_id = si.id
         WHERE ili.product_id = p.id
       ), 0) as unique_customers
     FROM products p ${whereClause} ORDER BY annual_revenue DESC`,
    params
  );
  return result.rows;
}
