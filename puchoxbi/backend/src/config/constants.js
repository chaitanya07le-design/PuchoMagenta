export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  SALES_MANAGER: 'sales_manager',
  SALES_EXECUTIVE: 'sales_executive',
  ACCOUNTS_MANAGER: 'accounts_manager',
  ACCOUNTS_EXECUTIVE: 'accounts_executive',
  INVENTORY_MANAGER: 'inventory_manager',
  DISPATCH_MANAGER: 'dispatch_manager',
  BRANCH_MANAGER: 'branch_manager',
  READ_ONLY: 'read_only',
};

export const ROLE_HIERARCHY = {
  [ROLES.SUPER_ADMIN]: 10,
  [ROLES.ADMIN]: 9,
  [ROLES.SALES_MANAGER]: 8,
  [ROLES.ACCOUNTS_MANAGER]: 7,
  [ROLES.INVENTORY_MANAGER]: 7,
  [ROLES.DISPATCH_MANAGER]: 7,
  [ROLES.BRANCH_MANAGER]: 6,
  [ROLES.SALES_EXECUTIVE]: 5,
  [ROLES.ACCOUNTS_EXECUTIVE]: 5,
  [ROLES.READ_ONLY]: 1,
};

export const TASK_TYPES = {
  COLLECTION: 'collection',
  DISPATCH: 'dispatch',
  FOLLOW_UP: 'follow_up',
  SALES: 'sales',
  INVENTORY: 'inventory',
  COMPLIANCE: 'compliance',
};

export const TASK_STATUSES = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  OVERDUE: 'overdue',
  CARRIED_FORWARD: 'carried_forward',
};

export const CUSTOMER_HEALTH = {
  ACTIVE: 'active',
  AT_RISK: 'at_risk',
  INACTIVE: 'inactive',
  LOST: 'lost',
  BILLED: 'billed',
  UNBILLED: 'unbilled',
};

export const MODULES = [
  'sales',
  'accounts',
  'inventory',
  'dispatch',
  'compliance',
  'tasks',
  'customers',
  'products',
  'reports',
  'settings',
];

export const PERMISSIONS = {
  VIEW: 'view',
  CREATE: 'create',
  EDIT: 'edit',
  DELETE: 'delete',
  EXPORT: 'export',
  APPROVE: 'approve',
};
