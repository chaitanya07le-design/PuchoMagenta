import { query } from '../config/db.js';

export async function logAudit({ companyId, userId, action, entityType, entityId, oldValues, newValues, req }) {
  try {
    await query(
      `INSERT INTO audit_logs (company_id, user_id, action, entity_type, entity_id, old_values, new_values, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        companyId,
        userId,
        action,
        entityType,
        String(entityId || ''),
        oldValues ? JSON.stringify(oldValues) : null,
        newValues ? JSON.stringify(newValues) : null,
        req?.ip || null,
        req?.headers?.['user-agent'] || null,
      ]
    );
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
}

export function auditMiddleware(action, entityType, getEntityId) {
  return (req, res, next) => {
    const originalJson = res.json.bind(res);
    res.json = function (body) {
      if (res.statusCode >= 200 && res.statusCode < 300 && req.user) {
        const entityId = getEntityId ? getEntityId(req, body) : req.params.id || '';
        logAudit({
          companyId: req.user.companyId,
          userId: req.user.id,
          action,
          entityType,
          entityId,
          newValues: body,
          req,
        }).catch(() => {});
      }
      return originalJson(body);
    };
    next();
  };
}
