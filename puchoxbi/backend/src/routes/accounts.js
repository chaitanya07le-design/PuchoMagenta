import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import { getAccountsDashboard, getReceivablesAging, getCollectionForecast, getPayablesDashboard } from '../services/accountsService.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getAccountsDashboard({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/receivables/aging', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getReceivablesAging({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/receivables/forecast', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getCollectionForecast({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/payables', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getPayablesDashboard({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/interest-summary', requireModule('accounts'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const result = await query(
      `SELECT COUNT(*) as overdue_count, COALESCE(SUM(outstanding_amount), 0) as total_outstanding, COALESCE(SUM(interest_accrued), 0) as total_interest
       FROM receivables WHERE company_id = $1 AND outstanding_amount > 0 AND overdue_days > 0`,
      [req.user.companyId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
