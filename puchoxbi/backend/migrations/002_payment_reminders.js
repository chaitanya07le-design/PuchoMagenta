import { query } from '../src/config/db.js';

const migration = `
-- ============================================================
-- Payment Reminders Table
-- ============================================================
CREATE TABLE IF NOT EXISTS payment_reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id),
  receivable_id UUID REFERENCES receivables(id),
  invoice_no VARCHAR(100),
  customer_name VARCHAR(255),
  customer_phone VARCHAR(20),
  customer_email VARCHAR(255),
  amount NUMERIC(15,2),
  due_date DATE,
  overdue_days INT,
  channel VARCHAR(20) NOT NULL DEFAULT 'email',
  message TEXT,
  status VARCHAR(20) DEFAULT 'sent',
  sent_at TIMESTAMPTZ DEFAULT NOW(),
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reminders_company ON payment_reminders(company_id);
CREATE INDEX IF NOT EXISTS idx_reminders_customer ON payment_reminders(customer_id);
CREATE INDEX IF NOT EXISTS idx_reminders_status ON payment_reminders(company_id, status);
`;

async function run() {
  const client = await (await import('../src/config/db.js')).getClient();
  try {
    await client.query('BEGIN');
    await client.query(migration);
    await client.query('COMMIT');
    console.log('Payment reminders migration completed.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

run().then(() => process.exit(0)).catch(() => process.exit(1));