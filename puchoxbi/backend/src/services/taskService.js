import { query } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';
import { logAudit } from '../middleware/audit.js';

export async function getTaskDashboard({ companyId, userId, role }) {
  const isManager = ['super_admin', 'admin', 'sales_manager', 'accounts_manager', 'dispatch_manager'].includes(role);

  const [summary, overdueTasks, todayTasks, openTasks] = await Promise.all([
    query(
      `SELECT
         COUNT(*) FILTER (WHERE status = 'open') as open_count,
         COUNT(*) FILTER (WHERE status = 'in_progress') as in_progress_count,
         COUNT(*) FILTER (WHERE status = 'overdue') as overdue_count,
         COUNT(*) FILTER (WHERE status = 'completed' AND completed_at::date = CURRENT_DATE) as completed_today,
         COUNT(*) FILTER (WHERE status = 'carried_forward') as carried_forward
       FROM tasks WHERE company_id = $1 ${isManager ? '' : 'AND assigned_to = $2'}`,
      isManager ? [companyId] : [companyId, userId]
    ),
    query(
      `SELECT t.*, c.display_name as customer_name, u.full_name as assignee_name
       FROM tasks t LEFT JOIN customers c ON t.linked_customer_id = c.id LEFT JOIN users u ON t.assigned_to = u.id
       WHERE t.company_id = $1 AND t.status = 'overdue' ${isManager ? '' : 'AND t.assigned_to = $2'}
       ORDER BY t.priority DESC, t.due_date LIMIT 20`,
      isManager ? [companyId] : [companyId, userId]
    ),
    query(
      `SELECT t.*, c.display_name as customer_name, u.full_name as assignee_name
       FROM tasks t LEFT JOIN customers c ON t.linked_customer_id = c.id LEFT JOIN users u ON t.assigned_to = u.id
       WHERE t.company_id = $1 AND t.due_date = CURRENT_DATE ${isManager ? '' : 'AND t.assigned_to = $2'}
       ORDER BY t.priority DESC`,
      isManager ? [companyId] : [companyId, userId]
    ),
    query(
      `SELECT t.*, c.display_name as customer_name, u.full_name as assignee_name
       FROM tasks t LEFT JOIN customers c ON t.linked_customer_id = c.id LEFT JOIN users u ON t.assigned_to = u.id
       WHERE t.company_id = $1 AND t.status = 'open' ${isManager ? '' : 'AND t.assigned_to = $2'}
       ORDER BY t.priority DESC, t.due_date LIMIT 30`,
      isManager ? [companyId] : [companyId, userId]
    ),
  ]);

  return {
    summary: summary.rows[0],
    overdueTasks: overdueTasks.rows,
    todayTasks: todayTasks.rows,
    openTasks: openTasks.rows,
  };
}

export async function getUnifiedTasks({ companyId, filters, role }) {
  const params = [companyId];
  let idx = 2;
  let whereClause = 'WHERE t.company_id = $1';

  if (filters.type) { whereClause += ` AND t.task_type = $${idx++}`; params.push(filters.type); }
  if (filters.status) { whereClause += ` AND t.status = $${idx++}`; params.push(filters.status); }
  if (filters.assignedTo && !['super_admin', 'admin'].includes(role)) {
    whereClause += ` AND t.assigned_to = $${idx++}`; params.push(filters.assignedTo);
  }
  if (filters.priority) { whereClause += ` AND t.priority = $${idx++}`; params.push(filters.priority); }
  if (filters.customerId) { whereClause += ` AND t.linked_customer_id = $${idx++}`; params.push(filters.customerId); }

  const result = await query(
    `SELECT t.*, c.display_name as customer_name, u.full_name as assignee_name
     FROM tasks t LEFT JOIN customers c ON t.linked_customer_id = c.id LEFT JOIN users u ON t.assigned_to = u.id
     ${whereClause} ORDER BY t.priority DESC, t.due_date LIMIT 100`,
    params
  );
  return result.rows;
}

export async function createTask({ companyId, branchId, createdBy, taskType, title, description, priority, dueDate, assignedTo, linkedCustomerId, linkedInvoiceId, linkedProductId, sourceModule }) {
  const id = uuidv4();
  const result = await query(
    `INSERT INTO tasks (id, company_id, branch_id, task_type, title, description, priority, status, due_date, assigned_to, assigned_by, linked_customer_id, linked_invoice_id, linked_product_id, source_module)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'open', $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
    [id, companyId, branchId, taskType, title, description || '', priority || 3, dueDate, assignedTo, createdBy, linkedCustomerId, linkedInvoiceId, linkedProductId, sourceModule]
  );
  return result.rows[0];
}

export async function updateTask(taskId, user, updates) {
  const allowedUpdates = ['status', 'priority', 'due_date', 'assigned_to', 'description', 'comments'];
  const setClauses = [];
  const params = [taskId, user.companyId];
  let idx = 3;

  if (updates.status) {
    setClauses.push(`status = $${idx++}`); params.push(updates.status);
    if (updates.status === 'completed') {
      setClauses.push(`completed_at = NOW()`);
    }
  }
  if (updates.priority) { setClauses.push(`priority = $${idx++}`); params.push(updates.priority); }
  if (updates.due_date) { setClauses.push(`due_date = $${idx++}`); params.push(updates.due_date); }
  if (updates.assigned_to) { setClauses.push(`assigned_to = $${idx++}`); params.push(updates.assigned_to); }
  if (updates.description) { setClauses.push(`description = $${idx++}`); params.push(updates.description); }
  if (updates.comment) {
    setClauses.push(`comments = COALESCE(comments, '[]'::jsonb) || $${idx}::jsonb`);
    params.push(JSON.stringify([{ user: user.email, timestamp: new Date().toISOString(), text: updates.comment }]));
    idx++;
  }

  setClauses.push('updated_at = NOW()');

  const result = await query(
    `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = $1 AND company_id = $2 RETURNING *`,
    params
  );

  if (result.rows.length === 0) throw new Error('Task not found');

  await logAudit({
    companyId: user.companyId,
    userId: user.id,
    action: 'update_task',
    entityType: 'task',
    entityId: taskId,
    newValues: updates,
  });

  return result.rows[0];
}
