import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import { getAccountsDashboard, getReceivablesAging, getCollectionForecast, getPayablesDashboard } from '../services/accountsService.js';
import { fetchAccountsCockpitData, fetchReceivablesLive, syncReceivablesToDB, fetchCustomerReceipts } from '../services/sheetService.js';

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

router.get('/cockpit-live', async (req, res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  try {
    const data = await fetchAccountsCockpitData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/receivables/live', async (req, res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  try {
    const data = await fetchReceivablesLive();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/receivables/sync-tally', async (req, res) => {
  try {
    const companyId = req.user?.companyId;
    if (!companyId) return res.status(400).json({ error: 'Company ID required' });
    const result = await syncReceivablesToDB(companyId);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/customer/:name/receipts', async (req, res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  try {
    const data = await fetchCustomerReceipts(req.params.name);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;