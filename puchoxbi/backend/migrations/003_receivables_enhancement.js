import { query } from '../src/config/db.js';

const migration = `
-- Add invoice/payment tracking to receivables
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS invoice_sent BOOLEAN DEFAULT false;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS invoice_date DATE;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS paid_amount NUMERIC(15,2) DEFAULT 0;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS payment_link TEXT;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS invoice_sent_date TIMESTAMPTZ;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS reminder_count INT DEFAULT 0;
ALTER TABLE receivables ADD COLUMN IF NOT EXISTS last_reminder_date TIMESTAMPTZ;

-- Add action_type to payment_reminders for tracking invoice sends vs reminders
ALTER TABLE payment_reminders ADD COLUMN IF NOT EXISTS action_type VARCHAR(30) DEFAULT 'reminder';
ALTER TABLE payment_reminders ADD COLUMN IF NOT EXISTS message_type VARCHAR(30);
ALTER TABLE payment_reminders ADD COLUMN IF NOT EXISTS recipient VARCHAR(255);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_receivables_sent ON receivables(company_id, invoice_sent);
CREATE INDEX IF NOT EXISTS idx_receivables_status ON receivables(company_id, outstanding_amount, invoice_sent, due_date);
`;

async function run() {
  const client = await (await import('../src/config/db.js')).getClient();
  try {
    await client.query('BEGIN');
    await client.query(migration);
    await client.query('COMMIT');
    console.log('Receivables enhancement migration completed.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

run().then(() => process.exit(0)).catch(() => process.exit(1));