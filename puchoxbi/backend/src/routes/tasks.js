import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requireModule } from '../middleware/rbac.js';
import { getTaskDashboard, createTask, updateTask, getUnifiedTasks } from '../services/taskService.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard', async (req, res) => {
  try {
    const data = await getTaskDashboard({ companyId: req.user.companyId, userId: req.user.id, role: req.user.role });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const filters = {
      type: req.query.type,
      status: req.query.status,
      assignedTo: req.query.assignedTo || req.user.id,
      priority: req.query.priority,
      customerId: req.query.customerId,
    };
    const data = await getUnifiedTasks({ companyId: req.user.companyId, filters, role: req.user.role });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireModule('tasks', 'create'), async (req, res) => {
  try {
    const task = await createTask({
      companyId: req.user.companyId,
      branchId: req.user.branchId,
      createdBy: req.user.id,
      ...req.body,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.patch('/:id', requireModule('tasks', 'edit'), async (req, res) => {
  try {
    const task = await updateTask(req.params.id, req.user, req.body);
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
