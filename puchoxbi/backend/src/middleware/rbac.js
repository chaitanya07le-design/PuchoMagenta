import { ROLE_HIERARCHY } from '../config/constants.js';

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (allowedRoles.length === 0) {
      return next();
    }

    const userRoleLevel = ROLE_HIERARCHY[req.user.role] || 0;
    const requiredMinLevel = Math.min(
      ...allowedRoles.map((r) => ROLE_HIERARCHY[r] || 99)
    );

    if (userRoleLevel < requiredMinLevel && !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Insufficient permissions',
        required: allowedRoles,
        current: req.user.role,
      });
    }

    next();
  };
}

export function requireModule(moduleName, permission = 'view') {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (req.user.role === 'super_admin' || req.user.role === 'admin') {
      return next();
    }

    const modulePermissions = {
      sales_manager: { sales: ['view', 'create', 'edit', 'export'], targets: ['view', 'create', 'edit', 'export'] },
      sales_executive: { sales: ['view', 'create', 'edit'], tasks: ['view', 'edit'] },
      accounts_manager: { accounts: ['view', 'create', 'edit', 'export', 'approve'], receivables: ['view', 'export'] },
      accounts_executive: { accounts: ['view', 'edit'], tasks: ['view', 'edit'] },
      inventory_manager: { inventory: ['view', 'create', 'edit', 'export'], products: ['view', 'edit'] },
      dispatch_manager: { dispatch: ['view', 'create', 'edit', 'export'], tasks: ['view', 'edit'] },
      branch_manager: { sales: ['view'], accounts: ['view'], inventory: ['view'], tasks: ['view', 'edit'] },
      read_only: {},
    };

    const rolePerms = modulePermissions[req.user.role] || {};
    const modulePerms = rolePerms[moduleName] || [];

    if (!modulePerms.includes(permission)) {
      return res.status(403).json({
        error: 'Insufficient module permissions',
        module: moduleName,
        required: permission,
      });
    }

    next();
  };
}

export function restrictToBranch(req, res, next) {
  if (!req.user) return next();
  const roleCanSeeAll = ['super_admin', 'admin', 'sales_manager', 'accounts_manager'].includes(req.user.role);
  if (roleCanSeeAll) return next();
  if (req.user.branchId) {
    req.branchFilter = req.user.branchId;
  }
  next();
}
