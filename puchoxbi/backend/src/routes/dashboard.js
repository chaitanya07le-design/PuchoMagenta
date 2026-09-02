import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { query } from '../config/db.js';
import { fetchMissionControlData } from '../services/sheetService.js';

const router = Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const companyId = req.user.companyId;

    // Today's Sales — fall back to total sales if nothing today
    const salesResult = await query(
      `SELECT COALESCE(SUM(total_amount), 0) AS today_sales
       FROM sales_invoices
       WHERE company_id = $1 AND invoice_date = CURRENT_DATE`,
      [companyId]
    );
    let todaySales = parseFloat(salesResult.rows[0].today_sales) || 0;
    let isTotalSales = false;
    if (todaySales === 0) {
      const totalResult = await query(
        `SELECT COALESCE(SUM(total_amount), 0) AS total_sales
         FROM sales_invoices
         WHERE company_id = $1`,
        [companyId]
      );
      todaySales = parseFloat(totalResult.rows[0].total_sales) || 0;
      isTotalSales = true;
    }

    // Collection Target — all active targets (not just 'collection' type)
    const targetResult = await query(
      `SELECT COALESCE(SUM(target_amount), 0) AS collection_target
       FROM targets
       WHERE company_id = $1
         AND period_start <= CURRENT_DATE
         AND period_end >= CURRENT_DATE`,
      [companyId]
    );

    // Collected Today (paid_amount from receivables updated today)
    const collectedResult = await query(
      `SELECT COALESCE(SUM(paid_amount), 0) AS collected_today
       FROM receivables
       WHERE company_id = $1
         AND paid_amount > 0
         AND updated_at::date = CURRENT_DATE`,
      [companyId]
    );
    let collectedToday = parseFloat(collectedResult.rows[0].collected_today) || 0;
    let isTotalCollected = false;
    if (collectedToday === 0) {
      const totalCollectedRes = await query(
        `SELECT COALESCE(SUM(paid_amount), 0) AS total_collected
         FROM receivables
         WHERE company_id = $1
           AND paid_amount > 0`,
        [companyId]
      );
      collectedToday = parseFloat(totalCollectedRes.rows[0].total_collected) || 0;
      isTotalCollected = true;
    }

    // Pending Follow-ups (outstanding > 0 and overdue)
    const followupResult = await query(
      `SELECT COUNT(*)::int AS pending_followups
       FROM receivables
       WHERE company_id = $1
         AND outstanding_amount > 0
         AND overdue_days > 0`,
      [companyId]
    );

    // Dispatch Due — open invoices (not filtered by is_sales_order)
    const dispatchResult = await query(
      `SELECT COUNT(*)::int AS dispatch_due
       FROM sales_invoices
       WHERE company_id = $1
         AND status = 'open'`,
      [companyId]
    );

    // Open Tasks
    const tasksResult = await query(
      `SELECT COUNT(*)::int AS open_tasks
       FROM tasks
       WHERE company_id = $1
         AND status = 'open'`,
      [companyId]
    );

    // Expected Collections (receivables with outstanding)
    const expectedResult = await query(
      `SELECT c.display_name AS customer, r.outstanding_amount AS amount, r.overdue_days,
              c.health_status AS health
       FROM receivables r
       JOIN customers c ON r.customer_id = c.id
       WHERE r.company_id = $1
         AND r.outstanding_amount > 0
       ORDER BY r.outstanding_amount DESC
       LIMIT 5`,
      [companyId]
    );

    // Latest Sync Status
    const syncResult = await query(
      `SELECT workflow_name, status, completed_at, records_processed, records_failed
       FROM workflow_sync_logs
       WHERE company_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [companyId]
    );

    const expectedCollections = expectedResult.rows.map(r => ({
      customer: r.customer,
      amount: r.amount,
      overdueDays: r.overdue_days || 0,
      health: r.health || 'active',
    }));

    res.json({
      syncStatus: syncResult.rows.length > 0 ? syncResult.rows[0] : null,
      kpis: {
        todaySales,
        isTotalSales,
        isTotalCollected,
        collectionTarget: parseFloat(targetResult.rows[0].collection_target) || 0,
        collectedToday,
        pendingFollowups: followupResult.rows[0].pending_followups || 0,
        dispatchDue: dispatchResult.rows[0].dispatch_due || 0,
        openTasks: tasksResult.rows[0].open_tasks || 0,
      },
      expectedCollections,
    });
  } catch (err) {
    console.error('[Dashboard] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Live Tally endpoint — tries live Tally first, falls back to DB
router.get('/live', async (req, res) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  try {
    const companyId = req.user.companyId;
    console.log('[Dashboard] Attempting live Tally dashboard...');

    const liveData = await fetchMissionControlData();

    // Enrich with DB-only KPIs (collectionTarget, openTasks)
    if (liveData && liveData.kpis) {
      try {
        const targetRes = await query(
          `SELECT COALESCE(SUM(target_amount), 0) AS ct FROM targets WHERE company_id = $1 AND period_start <= CURRENT_DATE AND period_end >= CURRENT_DATE`,
          [companyId]
        );
        liveData.kpis.collectionTarget = parseFloat(targetRes.rows[0].ct) || 0;
      } catch {}
      try {
        const taskRes = await query(
          `SELECT COUNT(*)::int AS ot FROM tasks WHERE company_id = $1 AND status = 'open'`,
          [companyId]
        );
        liveData.kpis.openTasks = taskRes.rows[0].ot || 0;
      } catch {}
    }

    // Get sync status
    let syncStatus = null;
    try {
      const syncRes = await query(
        `SELECT workflow_name, status, completed_at, records_processed, records_failed
         FROM workflow_sync_logs WHERE company_id = $1 ORDER BY created_at DESC LIMIT 1`,
        [companyId]
      );
      if (syncRes.rows.length > 0) syncStatus = syncRes.rows[0];
    } catch {}

    res.json({ ...liveData, syncStatus });
  } catch (err) {
    console.error('[Dashboard] Live Tally failed, falling back to database:', err.message);
    // Fall back to database queries
    try {
      const companyId = req.user.companyId;

      const salesResult = await query(
        `SELECT COALESCE(SUM(total_amount), 0) AS today_sales FROM sales_invoices WHERE company_id = $1 AND invoice_date = CURRENT_DATE`,
        [companyId]
      );
      let todaySales = parseFloat(salesResult.rows[0].today_sales) || 0;
      let isTotalSales = false;
      if (todaySales === 0) {
        const totalResult = await query(
          `SELECT COALESCE(SUM(total_amount), 0) AS total_sales FROM sales_invoices WHERE company_id = $1`,
          [companyId]
        );
        todaySales = parseFloat(totalResult.rows[0].total_sales) || 0;
        isTotalSales = true;
      }

      const targetResult = await query(
        `SELECT COALESCE(SUM(target_amount), 0) AS collection_target FROM targets WHERE company_id = $1 AND period_start <= CURRENT_DATE AND period_end >= CURRENT_DATE`,
        [companyId]
      );

      const collectedResult = await query(
        `SELECT COALESCE(SUM(paid_amount), 0) AS collected_today FROM receivables WHERE company_id = $1 AND paid_amount > 0 AND updated_at::date = CURRENT_DATE`,
        [companyId]
      );
      let collectedToday = parseFloat(collectedResult.rows[0].collected_today) || 0;
      let isTotalCollected = false;
      if (collectedToday === 0) {
        const totalCollectedRes = await query(
          `SELECT COALESCE(SUM(paid_amount), 0) AS total_collected FROM receivables WHERE company_id = $1 AND paid_amount > 0`,
          [companyId]
        );
        collectedToday = parseFloat(totalCollectedRes.rows[0].total_collected) || 0;
        isTotalCollected = true;
      }

      const followupResult = await query(
        `SELECT COUNT(*)::int AS pending_followups FROM receivables WHERE company_id = $1 AND outstanding_amount > 0 AND overdue_days > 0`,
        [companyId]
      );

      const dispatchResult = await query(
        `SELECT COUNT(*)::int AS dispatch_due FROM sales_invoices WHERE company_id = $1 AND status = 'open'`,
        [companyId]
      );

      const tasksResult = await query(
        `SELECT COUNT(*)::int AS open_tasks FROM tasks WHERE company_id = $1 AND status = 'open'`,
        [companyId]
      );

      const expectedResult = await query(
        `SELECT c.display_name AS customer, r.outstanding_amount AS amount, r.overdue_days, c.health_status AS health
         FROM receivables r JOIN customers c ON r.customer_id = c.id
         WHERE r.company_id = $1 AND r.outstanding_amount > 0 ORDER BY r.outstanding_amount DESC LIMIT 5`,
        [companyId]
      );

      const expectedCollections = expectedResult.rows.map(r => ({
        customer: r.customer,
        amount: r.amount,
        overdueDays: r.overdue_days || 0,
        health: r.health || 'active',
      }));

      // Build funnel from DB data
      let totalOutstanding = 0;
      try {
        const outRes = await query(
          `SELECT COALESCE(SUM(outstanding_amount), 0) AS total_outstanding FROM receivables WHERE company_id = $1 AND outstanding_amount > 0`,
          [companyId]
        );
        totalOutstanding = parseFloat(outRes.rows[0].total_outstanding) || 0;
      } catch {}
      const funnel = [
        { name: 'Due Today', value: totalOutstanding, fill: '#c74b63' },
        { name: 'Contacted', value: 0, fill: '#e07a8e' },
        { name: 'Promised', value: 0, fill: '#edabb5' },
        { name: 'Collected', value: collectedToday, fill: '#0d7d4a' },
      ];

      let syncStatus = null;
      try {
        const syncRes = await query(
          `SELECT workflow_name, status, completed_at, records_processed, records_failed FROM workflow_sync_logs WHERE company_id = $1 ORDER BY created_at DESC LIMIT 1`,
          [companyId]
        );
        if (syncRes.rows.length > 0) syncStatus = syncRes.rows[0];
      } catch {}

      res.json({
        source: 'database',
        syncStatus,
        kpis: {
          todaySales,
          isTotalSales,
          isTotalCollected,
          collectionTarget: parseFloat(targetResult.rows[0].collection_target) || 0,
          collectedToday,
          pendingFollowups: followupResult.rows[0].pending_followups || 0,
          dispatchDue: dispatchResult.rows[0].dispatch_due || 0,
          openTasks: tasksResult.rows[0].open_tasks || 0,
        },
        expectedCollections,
        funnel,
      });
    } catch (dbErr) {
      console.error('[Dashboard] DB fallback also failed:', dbErr.message);
      res.status(500).json({ error: 'Dashboard unavailable', source: 'error' });
    }
  }
});

export default router;