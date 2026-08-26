import { query } from '../config/db.js';
import { triggerFullTallySync } from './tallySyncService.js';

export async function triggerTallySync(template) {
  const WEBHOOK_URL = process.env.PUCHO_WEBHOOK_TALLY_CONNECTION;

  if (!WEBHOOK_URL) {
    console.warn('[Sync] PUCHO_WEBHOOK_TALLY_CONNECTION not configured - skipping sync');
    return { skipped: true, reason: 'Webhook URL not configured' };
  }

  console.log('[Sync] Starting full Tally sync via tallySyncService...');

  try {
    const results = await triggerFullTallySync();
    console.log('[Sync] Tally sync completed:', JSON.stringify(results));
    return { status: 'completed', data: results };
  } catch (err) {
    console.error(`[Sync] Tally sync failed: ${err.message}`);

    // Log failure to workflow_sync_logs
    try {
      let companyId = null;
      try {
        const c = await query('SELECT id FROM companies LIMIT 1');
        if (c.rows.length > 0) companyId = c.rows[0].id;
      } catch {}

      await query(
        `INSERT INTO workflow_sync_logs (id, company_id, workflow_name, workflow_type, status, records_processed, records_failed, error_message, completed_at)
         VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, NOW())`,
        [
          companyId,
          'Tally Full Sync',
          'tally_sync',
          'failed',
          0,
          1,
          err.message,
        ]
      );
    } catch (dbErr) {
      console.warn(`[Sync] Failed to log sync failure: ${dbErr.message}`);
    }

    return { status: 'failed', error: err.message };
  }
}