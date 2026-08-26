import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/rbac.js';
import { query } from '../config/db.js';

const router = Router();
router.use(authenticate);
router.use(authorize('super_admin', 'admin'));

router.get('/users', async (req, res) => {
  try {
    const result = await query(
      `SELECT id, email, full_name, role, branch_id, is_active, last_login_at, created_at FROM users WHERE company_id = $1 ORDER BY created_at DESC`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/audit-logs', async (req, res) => {
  try {
    const { limit = 100, offset = 0, entity, action } = req.query;
    let sql = 'SELECT al.*, u.email FROM audit_logs al LEFT JOIN users u ON al.user_id = u.id WHERE al.company_id = $1';
    const params = [req.user.companyId];
    let idx = 2;
    if (entity) { sql += ` AND al.entity_type = $${idx++}`; params.push(entity); }
    if (action) { sql += ` AND al.action = $${idx++}`; params.push(action); }
    sql += ` ORDER BY al.created_at DESC LIMIT $${idx++} OFFSET $${idx++}`;
    params.push(parseInt(limit), parseInt(offset));
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/sync-logs', async (req, res) => {
  try {
    const result = await query(
      `SELECT * FROM workflow_sync_logs WHERE company_id = $1 ORDER BY created_at DESC LIMIT 50`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/settings', async (req, res) => {
  try {
    const result = await query('SELECT settings FROM companies WHERE id = $1', [req.user.companyId]);
    res.json(result.rows[0]?.settings || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/settings', async (req, res) => {
  try {
    const result = await query(
      `UPDATE companies SET settings = settings || $1::jsonb, updated_at = NOW() WHERE id = $2 RETURNING settings`,
      [JSON.stringify(req.body), req.user.companyId]
    );
    res.json(result.rows[0].settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/branches', async (req, res) => {
  try {
    const result = await query('SELECT * FROM branches WHERE company_id = $1 ORDER BY name', [req.user.companyId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/cross-sell', async (req, res) => {
  try {
    const result = await query(
      `SELECT csp.*, sp.tally_item_name as source_name, rp.tally_item_name as recommended_name,
              sp.brand as source_brand, rp.brand as recommended_brand
       FROM cross_sell_pairs csp
       JOIN products sp ON csp.source_product_id = sp.id
       JOIN products rp ON csp.recommended_product_id = rp.id
       WHERE csp.company_id = $1 ORDER BY csp.affinity_score DESC LIMIT 30`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
