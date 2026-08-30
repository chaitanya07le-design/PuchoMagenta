import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import { getInventoryDashboard, getStockMovement, getProduct360 } from '../services/inventoryService.js';
import { fetchInventoryLive } from '../services/sheetService.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard', requireModule('inventory'), async (req, res) => {
  try {
    const data = await getInventoryDashboard({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stock-movement', requireModule('inventory'), async (req, res) => {
  try {
    const data = await getStockMovement({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/product-360', requireModule('inventory'), async (req, res) => {
  try {
    const data = await getProduct360({
      companyId: req.user.companyId,
      brand: req.query.brand,
      category: req.query.category,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/brands', requireModule('inventory'), async (req, res) => {
  try {
    const { query } = await import('../config/db.js');
    const result = await query(
      'SELECT DISTINCT brand FROM products WHERE company_id = $1 AND brand IS NOT NULL ORDER BY brand',
      [req.user.companyId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/live', async (req, res) => {
  try {
    const data = await fetchInventoryLive();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
