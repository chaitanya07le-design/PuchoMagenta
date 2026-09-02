import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorize, requireModule } from '../middleware/rbac.js';
import { getSalesDashboard, getInvoiceDrilldown, getTargetComparison, createTarget, updateTarget } from '../services/salesService.js';
import { fetchSalesIntelligenceData, calculateTargetAchievements, fetchGeoCustomersData, fetchCrossSellLive, fetchTrendLabLive } from '../services/sheetService.js';

const router = Router();
router.use(authenticate);

router.get('/intelligence', requireModule('sales'), async (req, res) => {
  try {
    const data = await fetchSalesIntelligenceData();
    if (!data) return res.status(503).json({ error: 'Tally data unavailable' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/dashboard', requireModule('sales'), async (req, res) => {
  try {
    const filters = {
      dateFrom: req.query.dateFrom,
      dateTo: req.query.dateTo,
      state: req.query.state,
      city: req.query.city,
      pincode: req.query.pincode,
      salesperson: req.query.salesperson,
      brand: req.query.brand,
      category: req.query.category,
      subCategory: req.query.subCategory,
      customer: req.query.customer,
      branch: req.query.branch || req.user.branchId,
    };
    const data = await getSalesDashboard({ companyId: req.user.companyId, filters });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/invoices/:id', requireModule('sales'), async (req, res) => {
  try {
    const data = await getInvoiceDrilldown(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

router.get('/targets', requireModule('sales'), async (req, res) => {
  try {
    const dbData = await getTargetComparison({
      companyId: req.user.companyId,
      targetType: req.query.type,
      period: req.query.period,
    });
    
    // Calculate live achievements from Tally templates
    const liveData = await calculateTargetAchievements(dbData);
    res.json(liveData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/targets', requireModule('sales'), async (req, res) => {
  try {
    const { targetType, periodType, periodStart, periodEnd, targetAmount, entityName } = req.body;
    if (!targetType || !periodType || !periodStart || !periodEnd || !targetAmount) {
      return res.status(400).json({ error: 'targetType, periodType, periodStart, periodEnd, and targetAmount are required' });
    }
    const data = await createTarget({
      companyId: req.user.companyId,
      branchId: req.user.branchId,
      targetType,
      periodType,
      periodStart,
      periodEnd,
      targetAmount: parseFloat(targetAmount),
      entityName,
    });
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/targets/:id', requireModule('sales'), async (req, res) => {
  try {
    const { targetAmount, periodStart, periodEnd, periodType } = req.body;
    const data = await updateTarget({
      id: req.params.id,
      companyId: req.user.companyId,
      targetAmount: targetAmount ? parseFloat(targetAmount) : undefined,
      periodStart,
      periodEnd,
      periodType,
    });
    res.json(data);
  } catch (err) {
    if (err.message === 'Target not found') return res.status(404).json({ error: err.message });
    res.status(500).json({ error: err.message });
  }
});

router.get('/geo/states', requireModule('sales'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const result = await query(
      `SELECT state, COALESCE(SUM(total_amount), 0) as revenue, COUNT(DISTINCT id) as invoice_count, COUNT(DISTINCT customer_id) as customer_count
       FROM sales_invoices WHERE company_id = $1 GROUP BY state ORDER BY revenue DESC`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/geo/pincodes', requireModule('sales'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const result = await query(
      `SELECT pincode, COALESCE(SUM(total_amount), 0) as revenue, COUNT(DISTINCT id) as invoice_count,
              COALESCE(SUM(outstanding_amount), 0) as outstanding
       FROM sales_invoices WHERE company_id = $1 AND pincode IS NOT NULL
       GROUP BY pincode ORDER BY revenue DESC LIMIT 100`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/customers-geo', requireModule('sales'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const result = await query(
      `SELECT id, display_name, state, city, billing_pincode as pincode, health_status, total_outstanding, total_revenue, days_since_last_bill
       FROM customers WHERE company_id = $1 AND is_active = true`,
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/geo/customers-live', requireModule('sales'), async (req, res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  try {
    const data = await fetchGeoCustomersData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/cross-sell/live', requireModule('sales'), async (req, res) => {
  try {
    const data = await fetchCrossSellLive();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/trend-lab/live', requireModule('sales'), async (req, res) => {
  try {
    const data = await fetchTrendLabLive();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
