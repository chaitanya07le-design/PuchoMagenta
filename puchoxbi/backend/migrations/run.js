// Run all database migrations in order
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const migrations = [
  '001_initial_schema.js',
  '002_payment_reminders.js',
  '003_receivables_enhancement.js',
];

for (const migration of migrations) {
  console.log(`Running ${migration}...`);
  try {
    execSync(`node "${path.join(__dirname, migration)}"`, { stdio: 'inherit' });
  } catch (err) {
    console.error(`Migration ${migration} failed.`);
    process.exit(1);
  }
}

console.log('All migrations completed successfully.');
process.exit(0);