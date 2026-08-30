import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import { fetchCustomerHealthData } from '../services/sheetService.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard', requireModule('customers'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const health = await query(
      `SELECT health_status, COUNT(*) as count, COALESCE(SUM(total_outstanding), 0) as total_outstanding, COALESCE(SUM(total_revenue), 0) as total_revenue
       FROM customers WHERE company_id = $1 GROUP BY health_status`,
      [req.user.companyId]
    );
    res.json(health.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', requireModule('customers'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const { health, search, page = 1, limit = 20 } = req.query;
    let whereClause = 'WHERE company_id = $1';
    const params = [req.user.companyId];
    let paramIdx = 2;

    if (health) { whereClause += ` AND health_status = $${paramIdx++}`; params.push(health); }
    if (search) { whereClause += ` AND (display_name ILIKE $${paramIdx} OR phone ILIKE $${paramIdx})`; params.push(`%${search}%`); paramIdx++; }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const result = await query(
      `SELECT * FROM customers ${whereClause} ORDER BY total_revenue DESC LIMIT $${paramIdx++} OFFSET $${paramIdx++}`,
      [...params, parseInt(limit), offset]
    );
    const count = await query(`SELECT COUNT(*) FROM customers ${whereClause}`, params);

    res.json({ data: result.rows, total: parseInt(count.rows[0].count), page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id/360', requireModule('customers'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const customer = await query('SELECT * FROM customers WHERE id = $1', [req.params.id]);
    if (customer.rows.length === 0) return res.status(404).json({ error: 'Customer not found' });

    const invoices = await query(
      'SELECT * FROM sales_invoices WHERE customer_id = $1 ORDER BY invoice_date DESC LIMIT 20',
      [req.params.id]
    );
    const receivables = await query(
      'SELECT * FROM receivables WHERE customer_id = $1 AND outstanding_amount > 0 ORDER BY due_date',
      [req.params.id]
    );
    const products = await query(
      `SELECT ili.brand, ili.category, ili.sub_category, ili.item_name, COUNT(*) as purchase_count, COALESCE(SUM(ili.quantity), 0) as total_qty, COALESCE(SUM(ili.total_amount), 0) as total_spent
       FROM invoice_line_items ili JOIN sales_invoices si ON ili.invoice_id = si.id
       WHERE si.customer_id = $1 GROUP BY ili.brand, ili.category, ili.sub_category, ili.item_name ORDER BY total_spent DESC LIMIT 20`,
      [req.params.id]
    );
    const tasks = await query(
      'SELECT * FROM tasks WHERE linked_customer_id = $1 ORDER BY created_at DESC LIMIT 20',
      [req.params.id]
    );

    res.json({ customer: customer.rows[0], invoices: invoices.rows, receivables: receivables.rows, products: products.rows, tasks: tasks.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/health-live', requireModule('customers'), async (req, res) => {
  try {
    const data = await fetchCustomerHealthData();
    if (!data) return res.status(503).json({ error: 'Tally data unavailable' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
