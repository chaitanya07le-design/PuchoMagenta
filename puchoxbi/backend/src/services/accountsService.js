import { query } from '../config/db.js';

export async function getAccountsDashboard({ companyId }) {
  const [receivablesAging, collectionSummary, payablesAging, interestSummary] = await Promise.all([
    query(
      `SELECT aging_bucket, COUNT(*) as count, COALESCE(SUM(outstanding_amount), 0) as total_outstanding, COALESCE(SUM(interest_accrued), 0) as total_interest
       FROM receivables WHERE company_id = $1 AND outstanding_amount > 0 GROUP BY aging_bucket ORDER BY aging_bucket`,
      [companyId]
    ),
    query(
      `SELECT COALESCE(SUM(outstanding_amount), 0) as total_receivables, COUNT(*) as overdue_count,
              COALESCE(SUM(CASE WHEN overdue_days <= 30 THEN outstanding_amount ELSE 0 END), 0) as bucket_0_30,
              COALESCE(SUM(CASE WHEN overdue_days > 30 AND overdue_days <= 60 THEN outstanding_amount ELSE 0 END), 0) as bucket_31_60,
              COALESCE(SUM(CASE WHEN overdue_days > 60 AND overdue_days <= 90 THEN outstanding_amount ELSE 0 END), 0) as bucket_61_90,
              COALESCE(SUM(CASE WHEN overdue_days > 90 THEN outstanding_amount ELSE 0 END), 0) as bucket_90_plus
       FROM receivables WHERE company_id = $1 AND outstanding_amount > 0`,
      [companyId]
    ),
    query(
      `SELECT aging_bucket, COUNT(*) as count, COALESCE(SUM(outstanding_amount), 0) as total_outstanding, COALESCE(SUM(interest_liability), 0) as total_interest
       FROM payables WHERE company_id = $1 AND outstanding_amount > 0 GROUP BY aging_bucket ORDER BY aging_bucket`,
      [companyId]
    ),
    query(
      `SELECT COALESCE(SUM(interest_accrued), 0) as total_interest_ar, COALESCE(SUM(r.interest_accrued), 0) as interest_ar,
              COALESCE(SUM(p.interest_liability), 0) as interest_ap
       FROM receivables r CROSS JOIN (SELECT COALESCE(SUM(interest_liability), 0) as interest_liability FROM payables WHERE company_id = $2) p
       WHERE r.company_id = $1 AND r.outstanding_amount > 0`,
      [companyId, companyId]
    ),
  ]);

  return {
    receivablesAging: receivablesAging.rows,
    collectionSummary: collectionSummary.rows[0],
    payablesAging: payablesAging.rows,
    interestSummary: interestSummary.rows[0],
  };
}

export async function getReceivablesAging({ companyId }) {
  const result = await query(
    `SELECT r.*, c.display_name as customer_name, c.phone as customer_phone, c.health_status
     FROM receivables r JOIN customers c ON r.customer_id = c.id
     WHERE r.company_id = $1 AND r.outstanding_amount > 0
     ORDER BY r.outstanding_amount DESC LIMIT 100`,
    [companyId]
  );
  return result.rows;
}

export async function getCollectionForecast({ companyId }) {
  const result = await query(
    `SELECT
       SUM(CASE WHEN collection_probability >= 0.8 THEN outstanding_amount ELSE 0 END) as high_probability,
       SUM(CASE WHEN collection_probability >= 0.5 AND collection_probability < 0.8 THEN outstanding_amount ELSE 0 END) as medium_probability,
       SUM(CASE WHEN collection_probability < 0.5 THEN outstanding_amount ELSE 0 END) as low_probability,
       COUNT(*) as total_accounts,
       COALESCE(SUM(outstanding_amount), 0) as total_outstanding
     FROM receivables WHERE company_id = $1 AND outstanding_amount > 0`,
    [companyId]
  );
  return result.rows[0];
}

export async function getPayablesDashboard({ companyId }) {
  const result = await query(
    `SELECT * FROM payables WHERE company_id = $1 AND outstanding_amount > 0 ORDER BY due_date LIMIT 50`,
    [companyId]
  );
  return result.rows;
}
