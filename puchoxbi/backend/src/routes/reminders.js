import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import {
  getReceivables,
  getReceivablesSummary,
  getCommunicationHistory,
  sendInvoice,
  sendReminders,
  getReminderHistory,
} from '../services/reminderService.js';

const router = Router();
router.use(authenticate);

// GET /api/reminders — full receivables list with status + AI recommendation
router.get('/', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getReceivables({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch receivables', message: err.message });
  }
});

// GET /api/reminders/summary — real-data summary cards
router.get('/summary', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getReceivablesSummary({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch summary', message: err.message });
  }
});

// GET /api/reminders/overdue — backwards-compatible: overdue receivables
router.get('/overdue', requireModule('accounts'), async (req, res) => {
  try {
    const all = await getReceivables({ companyId: req.user.companyId });
    res.json(all.filter((r) => r.overdue_days > 0));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch overdue receivables', message: err.message });
  }
});

// GET /api/reminders/history — global reminder history (MUST come before /:id/history)
router.get('/history', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getReminderHistory({ companyId: req.user.companyId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reminder history', message: err.message });
  }
});

// GET /api/reminders/:id/history — communication history for one receivable
router.get('/:id/history', requireModule('accounts'), async (req, res) => {
  try {
    const data = await getCommunicationHistory({ companyId: req.user.companyId, receivableId: req.params.id });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch communication history', message: err.message });
  }
});

// POST /api/reminders/send-invoice — mark/send invoice to customer
router.post('/send-invoice', requireModule('accounts'), async (req, res) => {
  try {
    const { receivableIds } = req.body;
    if (!receivableIds || !Array.isArray(receivableIds) || receivableIds.length === 0) {
      return res.status(400).json({ error: 'At least one receivable ID is required' });
    }
    const results = await sendInvoice({ companyId: req.user.companyId, userId: req.user.id, receivableIds });
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send invoice', message: err.message });
  }
});

// POST /api/reminders/send — send payment reminders (email/whatsapp/both)
router.post('/send', requireModule('accounts'), async (req, res) => {
  try {
    const { receivableIds, channel, force } = req.body;
    if (!receivableIds || !Array.isArray(receivableIds) || receivableIds.length === 0) {
      return res.status(400).json({ error: 'At least one receivable ID is required' });
    }
    const results = await sendReminders({
      companyId: req.user.companyId,
      userId: req.user.id,
      receivableIds,
      channel: channel || 'email',
      force: !!force,
    });
    res.json({ success: true, ...results });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send reminders', message: err.message });
  }
});

export default router;