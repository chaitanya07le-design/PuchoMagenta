import { query } from '../src/config/db.js';

const schema = `
-- ============================================================
-- PUCHO XBI ENTERPRISE SCHEMA - PostgreSQL
-- ============================================================

-- ENUMS
CREATE TYPE user_role AS ENUM (
  'super_admin', 'admin', 'sales_manager', 'sales_executive',
  'accounts_manager', 'accounts_executive', 'inventory_manager',
  'dispatch_manager', 'branch_manager', 'read_only'
);

CREATE TYPE task_type AS ENUM (
  'collection', 'dispatch', 'follow_up', 'sales', 'inventory', 'compliance'
);

CREATE TYPE task_status AS ENUM (
  'open', 'in_progress', 'completed', 'cancelled', 'overdue', 'carried_forward'
);

CREATE TYPE customer_health AS ENUM (
  'active', 'at_risk', 'inactive', 'lost', 'billed', 'unbilled'
);

CREATE TYPE workflow_sync_status AS ENUM (
  'pending', 'in_progress', 'completed', 'failed', 'partial'
);

-- COMPANIES (multi-tenant)
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  gstin VARCHAR(15),
  pan VARCHAR(10),
  address JSONB,
  tally_company_name VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- BRANCHES
CREATE TABLE branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) NOT NULL,
  state VARCHAR(100),
  city VARCHAR(100),
  pincode VARCHAR(10),
  address JSONB,
  is_active BOOLEAN DEFAULT true,
  tally_branch_mapping VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(company_id, code)
);

-- USERS
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role user_role NOT NULL DEFAULT 'read_only',
  is_active BOOLEAN DEFAULT true,
  avatar_url TEXT,
  last_login_at TIMESTAMPTZ,
  otp_code VARCHAR(6),
  otp_expires_at TIMESTAMPTZ,
  refresh_token_hash VARCHAR(255),
  permissions_override JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_company ON users(company_id);
CREATE INDEX idx_users_branch ON users(branch_id);
CREATE INDEX idx_users_email ON users(email);

-- CUSTOMERS (synced from Tally)
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  tally_ledger_name VARCHAR(255) NOT NULL,
  tally_ledger_id VARCHAR(100),
  display_name VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(255),
  gstin VARCHAR(15),
  billing_address JSONB,
  shipping_address JSONB,
  billing_pincode VARCHAR(10),
  shipping_pincode VARCHAR(10),
  state VARCHAR(100),
  city VARCHAR(100),
  branch_id UUID REFERENCES branches(id),
  salesperson_id UUID REFERENCES users(id),
  credit_limit NUMERIC(15,2) DEFAULT 0,
  credit_days INT DEFAULT 30,
  annual_interest_rate NUMERIC(5,2) DEFAULT 18,
  health_status customer_health DEFAULT 'active',
  health_score INT DEFAULT 100,
  rfm_recency INT,
  rfm_frequency INT,
  rfm_monetary NUMERIC(15,2),
  days_since_last_bill INT,
  total_outstanding NUMERIC(15,2) DEFAULT 0,
  total_revenue NUMERIC(15,2) DEFAULT 0,
  interest_accrued NUMERIC(15,2) DEFAULT 0,
  last_bill_date DATE,
  first_bill_date DATE,
  is_active BOOLEAN DEFAULT true,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_customers_company ON customers(company_id);
CREATE INDEX idx_customers_health ON customers(company_id, health_status);
CREATE INDEX idx_customers_salesperson ON customers(salesperson_id);
CREATE INDEX idx_customers_state ON customers(state);

-- PRODUCTS / ITEMS
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  tally_item_name VARCHAR(255) NOT NULL,
  tally_item_id VARCHAR(100),
  brand VARCHAR(255),
  category VARCHAR(255),
  sub_category VARCHAR(255),
  hsn_code VARCHAR(10),
  unit VARCHAR(20),
  sale_rate NUMERIC(15,2) DEFAULT 0,
  purchase_rate NUMERIC(15,2) DEFAULT 0,
  tax_percent NUMERIC(5,2) DEFAULT 0,
  current_stock NUMERIC(15,2) DEFAULT 0,
  stock_value NUMERIC(15,2) DEFAULT 0,
  warehouse VARCHAR(100),
  avg_daily_movement NUMERIC(15,2) DEFAULT 0,
  days_on_hand INT DEFAULT 0,
  stock_status VARCHAR(20) DEFAULT 'normal',
  stuck_days INT DEFAULT 0,
  stuck_value NUMERIC(15,2) DEFAULT 0,
  interest_cost_stuck NUMERIC(15,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_products_company ON products(company_id);
CREATE INDEX idx_products_brand ON products(company_id, brand);
CREATE INDEX idx_products_category ON products(company_id, category);

-- CROSS-SELL PAIRS
CREATE TABLE cross_sell_pairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  source_product_id UUID REFERENCES products(id),
  recommended_product_id UUID REFERENCES products(id),
  affinity_score NUMERIC(5,2),
  confidence_score NUMERIC(5,2),
  lift_score NUMERIC(5,2),
  pair_count INT DEFAULT 0,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_cross_sell_company ON cross_sell_pairs(company_id);
CREATE INDEX idx_cross_sell_source ON cross_sell_pairs(source_product_id);

-- SALES INVOICES (synced from Tally)
CREATE TABLE sales_invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  tally_voucher_no VARCHAR(100) NOT NULL,
  tally_voucher_key VARCHAR(255),
  invoice_no VARCHAR(100) NOT NULL,
  invoice_date DATE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  salesperson_id UUID REFERENCES users(id),
  state VARCHAR(100),
  city VARCHAR(100),
  pincode VARCHAR(10),
  lat NUMERIC(10,6),
  lng NUMERIC(10,6),
  gross_amount NUMERIC(15,2) DEFAULT 0,
  tax_amount NUMERIC(15,2) DEFAULT 0,
  total_amount NUMERIC(15,2) DEFAULT 0,
  outstanding_amount NUMERIC(15,2) DEFAULT 0,
  due_date DATE,
  status VARCHAR(20) DEFAULT 'open',
  order_type VARCHAR(20),
  is_sales_order BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  synced_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_invoices_company ON sales_invoices(company_id);
CREATE INDEX idx_invoices_customer ON sales_invoices(customer_id);
CREATE INDEX idx_invoices_date ON sales_invoices(invoice_date);
CREATE INDEX idx_invoices_salesperson ON sales_invoices(salesperson_id);
CREATE INDEX idx_invoices_state ON sales_invoices(state);
CREATE INDEX idx_invoices_pincode ON sales_invoices(pincode);

-- INVOICE LINE ITEMS
CREATE TABLE invoice_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES sales_invoices(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  brand VARCHAR(255),
  category VARCHAR(255),
  sub_category VARCHAR(255),
  item_name VARCHAR(255),
  hsn_code VARCHAR(10),
  quantity NUMERIC(15,2) DEFAULT 0,
  rate NUMERIC(15,2) DEFAULT 0,
  gross_amount NUMERIC(15,2) DEFAULT 0,
  tax_amount NUMERIC(15,2) DEFAULT 0,
  total_amount NUMERIC(15,2) DEFAULT 0
);

CREATE INDEX idx_line_items_invoice ON invoice_line_items(invoice_id);
CREATE INDEX idx_line_items_product ON invoice_line_items(product_id);

-- RECEIVABLES AGING
CREATE TABLE receivables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id),
  invoice_id UUID REFERENCES sales_invoices(id),
  invoice_no VARCHAR(100),
  invoice_date DATE,
  due_date DATE,
  total_amount NUMERIC(15,2) DEFAULT 0,
  outstanding_amount NUMERIC(15,2) DEFAULT 0,
  overdue_days INT DEFAULT 0,
  aging_bucket VARCHAR(20),
  interest_accrued NUMERIC(15,2) DEFAULT 0,
  annual_interest_rate NUMERIC(5,2) DEFAULT 18,
  collection_probability NUMERIC(3,2) DEFAULT 1,
  promise_to_pay_date DATE,
  promise_to_pay_amount NUMERIC(15,2),
  last_follow_up_date TIMESTAMPTZ,
  follow_up_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_receivables_company ON receivables(company_id);
CREATE INDEX idx_receivables_customer ON receivables(customer_id);
CREATE INDEX idx_receivables_aging ON receivables(company_id, aging_bucket);

-- PAYABLES
CREATE TABLE payables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  vendor_name VARCHAR(255),
  vendor_gstin VARCHAR(15),
  invoice_no VARCHAR(100),
  invoice_date DATE,
  due_date DATE,
  total_amount NUMERIC(15,2) DEFAULT 0,
  outstanding_amount NUMERIC(15,2) DEFAULT 0,
  overdue_days INT DEFAULT 0,
  aging_bucket VARCHAR(20),
  interest_liability NUMERIC(15,2) DEFAULT 0,
  annual_interest_rate NUMERIC(5,2) DEFAULT 18,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_payables_company ON payables(company_id);

-- TASKS
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  task_type task_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority INT DEFAULT 3,
  status task_status DEFAULT 'open',
  due_date DATE,
  original_due_date DATE,
  assigned_by_type VARCHAR(20) DEFAULT 'manual',
  assigned_to UUID REFERENCES users(id),
  assigned_by UUID REFERENCES users(id),
  linked_tally_ref VARCHAR(255),
  linked_customer_id UUID REFERENCES customers(id),
  linked_invoice_id UUID REFERENCES sales_invoices(id),
  linked_product_id UUID REFERENCES products(id),
  source_module VARCHAR(50),
  carry_count INT DEFAULT 0,
  escalation_level INT DEFAULT 0,
  ai_reason TEXT,
  ai_confidence NUMERIC(3,2),
  comments JSONB DEFAULT '[]',
  follow_up_history JSONB DEFAULT '[]',
  sla_breach BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_tasks_company ON tasks(company_id);
CREATE INDEX idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX idx_tasks_status ON tasks(company_id, status);
CREATE INDEX idx_tasks_type ON tasks(company_id, task_type);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- TARGETS
CREATE TABLE targets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES branches(id),
  target_type VARCHAR(50) NOT NULL,
  target_entity_id UUID,
  target_entity_type VARCHAR(50),
  period_type VARCHAR(20) NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  target_amount NUMERIC(15,2) NOT NULL,
  achieved_amount NUMERIC(15,2) DEFAULT 0,
  achievement_percent NUMERIC(5,2) DEFAULT 0,
  variance_amount NUMERIC(15,2) DEFAULT 0,
  status VARCHAR(10) DEFAULT 'yellow',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_targets_company ON targets(company_id);
CREATE INDEX idx_targets_entity ON targets(target_entity_type, target_entity_id);

-- UDF FIELDS
CREATE TABLE udf_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  field_name VARCHAR(255) NOT NULL,
  display_name VARCHAR(255) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  field_type VARCHAR(50) DEFAULT 'text',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AUDIT LOGS
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id VARCHAR(255),
  old_values JSONB,
  new_values JSONB,
  ip_address VARCHAR(50),
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_company ON audit_logs(company_id);
CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at DESC);

-- WORKFLOW SYNC LOGS
CREATE TABLE workflow_sync_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  workflow_name VARCHAR(100) NOT NULL,
  workflow_type VARCHAR(50) NOT NULL,
  status workflow_sync_status DEFAULT 'pending',
  records_processed INT DEFAULT 0,
  records_failed INT DEFAULT 0,
  error_message TEXT,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  payload JSONB,
  response JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sync_logs_company ON workflow_sync_logs(company_id);
CREATE INDEX idx_sync_logs_workflow ON workflow_sync_logs(workflow_type);

-- PASSWORD RESET TOKENS
CREATE TABLE password_reset_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(255) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- REFRESH TOKENS
CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_refresh_tokens_hash ON refresh_tokens(token_hash);
`;

async function runMigration() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(schema);
    await client.query('COMMIT');
    console.log('Migration completed successfully.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

import pool from '../src/config/db.js';
export default runMigration;

runMigration().then(() => process.exit(0)).catch(() => process.exit(1));
