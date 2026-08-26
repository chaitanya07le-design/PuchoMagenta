import { query } from '../config/db.js';

// ============================================================================
// Receivables + Payment Reminder Service
// ----------------------------------------------------------------------------
// - Smart status calculation (invoice_not_sent, due_soon, due_today, overdue,
//   partially_paid, paid, payment_pending) derived from real invoice data.
// - Rule-based AI recommendation engine (no random suggestions).
// - Email (Gmail SMTP) + WhatsApp (configurable webhook) sending.
// - Duplicate protection, bulk eligibility, audit/communication history.
// ============================================================================

const DUE_SOON_DAYS = parseInt(process.env.REMINDER_DUE_SOON_DAYS, 10) || 7;
const DUPLICATE_WINDOW_HOURS = parseInt(process.env.REMINDER_DUPLICATE_WINDOW_HOURS, 10) || 24;
const COMPANY_NAME = process.env.GMAIL_FROM_NAME || 'PuchoXBI';

function formatINR(value) {
  const n = Number(value || 0);
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function toDateStr(d) {
  if (!d) return '—';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ---------------------------------------------------------------------------
// Smart status calculation
// ---------------------------------------------------------------------------
export function calculateStatus({ outstanding, invoiceSent, paid, dueDate, overdueDays }) {
  const out = Number(outstanding || 0);
  const paidAmt = Number(paid || 0);
  const days = Number(overdueDays ?? 0);

  if (out <= 0) return 'PAID';
  if (!invoiceSent) return 'INVOICE_NOT_SENT';
  if (paidAmt > 0 && out > 0) return 'PARTIALLY_PAID';
  if (days > 0) return 'OVERDUE';
  if (days === 0) return 'DUE_TODAY';
  if (days >= -DUE_SOON_DAYS) return 'DUE_SOON'; // within reminder window
  return 'PAYMENT_PENDING';
}

// ---------------------------------------------------------------------------
// Rule-based AI recommendation engine
// ---------------------------------------------------------------------------
export function recommendAction({ status, invoiceSent, outstanding, overdueDays, hasEmail, hasPhone, reminderCount, lastReminderDate }) {
  const out = Number(outstanding || 0);
  const days = Number(overdueDays ?? 0);
  const recentlySent = lastReminderDate
    && (Date.now() - new Date(lastReminderDate).getTime()) < DUPLICATE_WINDOW_HOURS * 3600 * 1000;

  if (out <= 0) {
    return { action: 'NO_ACTION', priority: 'NONE', reason: 'Invoice is fully paid.' };
  }

  if (!invoiceSent) {
    return { action: 'SEND_INVOICE', priority: 'HIGH', reason: 'Invoice has not been sent to the customer yet.' };
  }

  // Recently reminded → hold off
  if (recentlySent && days <= 0) {
    return { action: 'NO_ACTION', priority: 'LOW', reason: `A reminder was sent within the last ${DUPLICATE_WINDOW_HOURS}h; waiting before re-engaging.` };
  }

  if (days > 30 && hasEmail && hasPhone) {
    return { action: 'SEND_BOTH', priority: 'HIGH', reason: `Invoice is ${days} days overdue with multiple reminders (${reminderCount || 0}) — escalate via both channels.` };
  }
  if (days > 15 && hasPhone && hasEmail) {
    return { action: 'SEND_BOTH', priority: 'MEDIUM', reason: `Invoice is ${days} days overdue — reach out on both email and WhatsApp.` };
  }
  if (days > 0 && hasPhone && !hasEmail) {
    return { action: 'SEND_WHATSAPP', priority: 'MEDIUM', reason: 'No email on file; WhatsApp is the only available channel.' };
  }
  if (days > 0 && hasEmail && !hasPhone) {
    return { action: 'SEND_EMAIL', priority: 'MEDIUM', reason: 'No WhatsApp number on file; email is the only available channel.' };
  }
  if (days > 0 && hasEmail) {
    return { action: 'SEND_EMAIL', priority: 'MEDIUM', reason: `Invoice is ${days} days overdue.` };
  }
  if (days === 0) {
    return { action: 'SEND_REMINDER', priority: 'MEDIUM', reason: 'Invoice is due today.' };
  }
  if (days < 0 && days >= -DUE_SOON_DAYS) {
    return { action: 'SEND_REMINDER', priority: 'LOW', reason: 'Invoice is due soon.' };
  }

  if (!hasEmail && !hasPhone) {
    return { action: 'NO_ACTION', priority: 'LOW', reason: 'No valid communication channel available.' };
  }

  return { action: 'NO_ACTION', priority: 'LOW', reason: 'Payment not yet due.' };
}

// ---------------------------------------------------------------------------
// Message builders
// ---------------------------------------------------------------------------
function buildInvoiceMessage(customerName, invoiceNo, amount, dueDate, companyName = COMPANY_NAME) {
  const subject = `Invoice ${invoiceNo} — ${formatINR(amount)}`;
  const lines = [
    `Dear ${customerName},`,
    '',
    `Please find attached your invoice ${invoiceNo} for ${formatINR(amount)}, issued by ${companyName}.`,
    `Payment due date: ${toDateStr(dueDate)}.`,
    '',
    'Thank you for your business.',
    companyName,
  ];
  return { subject, body: lines.join('\n') };
}

function buildReminderMessage(customerName, invoiceNo, amount, paid, outstanding, dueDate, overdueDays, paymentLink, companyName = COMPANY_NAME) {
  const out = Number(outstanding || 0);
  const paidAmt = Number(paid || 0);
  const days = Number(overdueDays ?? 0);

  let urgency;
  if (days > 60) urgency = 'Final Notice';
  else if (days > 30) urgency = 'Second Reminder';
  else if (days > 15) urgency = 'Overdue Notice';
  else if (days > 0) urgency = 'Payment Due';
  else if (days === 0) urgency = 'Payment Due Today';
  else urgency = 'Friendly Reminder';

  const daysText = days > 0 ? `overdue by ${days} day(s)` : days === 0 ? 'due today' : `due in ${Math.abs(days)} day(s)`;

  const lines = [
    `Dear ${customerName},`,
    '',
    `${urgency} from ${companyName}.`,
    '',
    `Invoice: ${invoiceNo}`,
    `Invoice amount: ${formatINR(amount)}`,
    paidAmt > 0 ? `Amount paid: ${formatINR(paidAmt)}` : null,
    `Outstanding balance: ${formatINR(out)}`,
    `Due date: ${toDateStr(dueDate)} (${daysText}).`,
    '',
    'We kindly request you to clear the outstanding balance at your earliest convenience.',
  ].filter(Boolean);

  if (paymentLink) {
    lines.push('', `You can pay securely online using this link: ${paymentLink}`);
  } else {
    lines.push('', 'If the payment has already been made, please ignore this message.');
  }

  lines.push('', 'Thank you for your business.', companyName);

  const subject = `${urgency}: Invoice ${invoiceNo} — Balance ${formatINR(out)}`;
  return { subject, body: lines.join('\n') };
}

// ---------------------------------------------------------------------------
// Sending channels
// ---------------------------------------------------------------------------
async function sendEmail({ to, subject, body }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    return { sent: false, reason: 'Email not configured (set GMAIL_USER / GMAIL_APP_PASSWORD in .env)' };
  }
  const nodemailer = (await import('nodemailer')).default;
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
  const info = await transporter.sendMail({
    from: `"${COMPANY_NAME}" <${user}>`,
    to,
    subject,
    text: body,
  });
  return { sent: true, messageId: info.messageId };
}

async function sendWhatsApp({ phone, message }) {
  const url = process.env.WHATSAPP_API_URL;
  if (!url) {
    return { sent: false, reason: 'WhatsApp not configured (set WHATSAPP_API_URL in .env)' };
  }
  const fetch = (await import('node-fetch')).default;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, message, apiKey: process.env.WHATSAPP_API_KEY }),
  });
  if (!res.ok) return { sent: false, reason: `WhatsApp API returned ${res.status}` };
  return { sent: true };
}

// ---------------------------------------------------------------------------
// Record communication (payment_reminders table doubles as comms log)
// ---------------------------------------------------------------------------
async function recordCommunication({ companyId, userId, receivable, actionType, messageType, channel, message, status, errorMessage, recipient }) {
  const result = await query(
    `INSERT INTO payment_reminders
       (company_id, customer_id, receivable_id, invoice_no, customer_name, customer_phone, customer_email, amount, due_date, overdue_days, channel, message, status, error_message, action_type, message_type, recipient)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
     RETURNING id, channel, status, action_type, sent_at`,
    [
      companyId, receivable.customer_id || null, receivable.id || null,
      receivable.invoice_no, receivable.customer_name, receivable.phone, receivable.email,
      receivable.outstanding_amount, receivable.due_date, receivable.overdue_days,
      channel, message, status, errorMessage || null, actionType, messageType, recipient || null,
    ]
  );
  return result.rows[0];
}

async function logAudit({ companyId, userId, action, entityId, entityType = 'receivable' }) {
  try {
    await query(
      `INSERT INTO audit_logs (company_id, user_id, action, entity_type, entity_id, created_at) VALUES ($1,$2,$3,$4,$5,NOW())`,
      [companyId, userId || null, action, entityType, entityId]
    );
  } catch (_) { /* audit failure must not break the flow */ }
}

// ---------------------------------------------------------------------------
// Query: full receivables list with status + recommendation
// ---------------------------------------------------------------------------
export async function getReceivables({ companyId }) {
  const result = await query(
    `SELECT r.id, r.invoice_no, r.invoice_date, r.due_date, r.total_amount as invoice_amount,
            r.paid_amount, r.outstanding_amount, r.overdue_days, r.aging_bucket,
            r.invoice_sent, r.invoice_sent_date, r.payment_link,
            r.reminder_count, r.last_reminder_date, r.follow_up_count,
            r.interest_accrued,
            c.id as customer_id, c.display_name as customer_name, c.phone, c.email, c.health_status
     FROM receivables r
     JOIN customers c ON r.customer_id = c.id
     WHERE r.company_id = $1
     ORDER BY r.outstanding_amount DESC, r.due_date ASC`,
    [companyId]
  );

  return result.rows.map((r) => {
    const status = calculateStatus({
      outstanding: r.outstanding_amount,
      invoiceSent: r.invoice_sent,
      paid: r.paid_amount,
      dueDate: r.due_date,
      overdueDays: r.overdue_days,
    });
    const recommendation = recommendAction({
      status,
      invoiceSent: r.invoice_sent,
      outstanding: r.outstanding_amount,
      overdueDays: r.overdue_days,
      hasEmail: !!r.email,
      hasPhone: !!r.phone,
      reminderCount: r.reminder_count,
      lastReminderDate: r.last_reminder_date,
    });
    return {
      ...r,
      status,
      has_email: !!r.email,
      has_whatsapp: !!r.phone,
      recommendation: recommendation.action,
      recommendation_reason: recommendation.reason,
      priority: recommendation.priority,
    };
  });
}

// ---------------------------------------------------------------------------
// Summary cards (real data)
// ---------------------------------------------------------------------------
export async function getReceivablesSummary({ companyId }) {
  const result = await query(
    `SELECT
       COALESCE(SUM(outstanding_amount), 0) as total_receivables,
       COALESCE(SUM(CASE WHEN overdue_days > 0 THEN outstanding_amount ELSE 0 END), 0) as overdue,
       COALESCE(SUM(CASE WHEN overdue_days <= 0 AND overdue_days >= (-1 * $2) THEN outstanding_amount ELSE 0 END), 0) as due_soon,
       COALESCE(SUM(CASE WHEN invoice_sent = false THEN outstanding_amount ELSE 0 END), 0) as invoice_not_sent,
       COUNT(*) FILTER (WHERE invoice_sent = false) as invoice_not_sent_count,
       COALESCE(SUM(CASE WHEN paid_amount > 0 AND outstanding_amount > 0 THEN outstanding_amount ELSE 0 END), 0) as partially_paid,
       COALESCE(SUM(paid_amount), 0) as paid
     FROM receivables WHERE company_id = $1`,
    [companyId, DUE_SOON_DAYS]
  );
  return result.rows[0];
}

// ---------------------------------------------------------------------------
// Communication history for a receivable
// ---------------------------------------------------------------------------
export async function getCommunicationHistory({ companyId, receivableId }) {
  const result = await query(
    `SELECT id, action_type, message_type, channel, status, recipient, error_message, sent_at, message
     FROM payment_reminders
     WHERE company_id = $1 AND receivable_id = $2
     ORDER BY sent_at DESC`,
    [companyId, receivableId]
  );
  return result.rows;
}

// ---------------------------------------------------------------------------
// Check for recent duplicate communication
// ---------------------------------------------------------------------------
export async function checkDuplicate({ companyId, receivableId, channel }) {
  const result = await query(
    `SELECT id, channel, action_type, sent_at
     FROM payment_reminders
     WHERE company_id = $1 AND receivable_id = $2 AND channel = $3
       AND sent_at > NOW() - ($4 * INTERVAL '1 hour')
     ORDER BY sent_at DESC LIMIT 1`,
    [companyId, receivableId, channel, DUPLICATE_WINDOW_HOURS]
  );
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  const hoursAgo = Math.round((Date.now() - new Date(row.sent_at).getTime()) / 3600000);
  return { id: row.id, channel: row.channel, action_type: row.action_type, sent_at: row.sent_at, hoursAgo };
}

// ---------------------------------------------------------------------------
// Send invoice (mark invoice_sent, record communication)
// ---------------------------------------------------------------------------
export async function sendInvoice({ companyId, userId, receivableIds }) {
  const ids = Array.isArray(receivableIds) ? receivableIds : [receivableIds];
  const result = await query(
    `SELECT r.*, c.display_name as customer_name, c.phone, c.email
     FROM receivables r JOIN customers c ON r.customer_id = c.id
     WHERE r.company_id = $1 AND r.id = ANY($2::uuid[])`,
    [companyId, ids]
  );

  const results = [];
  for (const row of result.rows) {
    if (row.invoice_sent) {
      results.push({ id: row.id, invoice_no: row.invoice_no, skipped: true, reason: 'Invoice already sent' });
      continue;
    }
    const { subject, body } = buildInvoiceMessage(row.customer_name, row.invoice_no, row.total_amount || row.outstanding_amount, row.due_date);

    let status = 'sent';
    let errorMessage = null;
    try {
      if (!row.email) { status = 'failed'; errorMessage = 'No email on file for this customer'; }
      else {
        const out = await sendEmail({ to: row.email, subject, body });
        if (!out.sent) { status = 'pending'; errorMessage = out.reason; }
      }
    } catch (err) { status = 'failed'; errorMessage = err.message; }

    await recordCommunication({
      companyId, userId,
      receivable: { ...row, customer_name: row.customer_name, phone: row.phone, email: row.email, outstanding_amount: row.total_amount || row.outstanding_amount },
      actionType: 'invoice_sent', messageType: 'invoice', channel: 'email', message: body, status, errorMessage, recipient: row.email,
    });

    if (status === 'sent' || status === 'pending') {
      await query(`UPDATE receivables SET invoice_sent = true, invoice_sent_date = NOW() WHERE id = $1`, [row.id]);
    }
    await logAudit({ companyId, userId, action: 'send_invoice', entityId: row.id });

    results.push({ id: row.id, invoice_no: row.invoice_no, status, error_message: errorMessage });
  }
  return results;
}

// ---------------------------------------------------------------------------
// Send reminders (email / whatsapp / both) with eligibility + duplicate check
// ---------------------------------------------------------------------------
export async function sendReminders({ companyId, userId, receivableIds, channel, force = false }) {
  const ids = Array.isArray(receivableIds) ? receivableIds : [receivableIds];
  const validChannels = ['whatsapp', 'email', 'both'];
  const useChannel = validChannels.includes(channel) ? channel : 'email';

  const result = await query(
    `SELECT r.*, c.display_name as customer_name, c.phone, c.email
     FROM receivables r JOIN customers c ON r.customer_id = c.id
     WHERE r.company_id = $1 AND r.id = ANY($2::uuid[])`,
    [companyId, ids]
  );

  const results = [];
  const duplicates = [];
  let eligible = 0;
  let skipped = 0;
  const skipReasons = [];

  for (const row of result.rows) {
    const out = Number(row.outstanding_amount || 0);
    if (out <= 0) {
      skipped++;
      skipReasons.push(`${row.invoice_no}: already fully paid`);
      results.push({ id: row.id, invoice_no: row.invoice_no, skipped: true, reason: 'Fully paid' });
      continue;
    }

    const channels = useChannel === 'both' ? ['whatsapp', 'email'] : [useChannel];
    eligible++;

    for (const ch of channels) {
      // Duplicate protection
      if (!force) {
        const dup = await checkDuplicate({ companyId, receivableId: row.id, channel: ch });
        if (dup) {
          duplicates.push({ id: row.id, invoice_no: row.invoice_no, channel: ch, hoursAgo: dup.hoursAgo });
          results.push({ id: row.id, invoice_no: row.invoice_no, channel: ch, skipped: true, reason: `Already sent ${dup.hoursAgo}h ago`, duplicate: dup });
          continue;
        }
      }

      const { subject, body } = buildReminderMessage(
        row.customer_name, row.invoice_no, row.total_amount, row.paid_amount,
        row.outstanding_amount, row.due_date, row.overdue_days, row.payment_link
      );

      let status = 'sent';
      let errorMessage = null;

      try {
        if (ch === 'email') {
          if (!row.email) { status = 'failed'; errorMessage = 'No email on file for this customer'; }
          else {
            const outRes = await sendEmail({ to: row.email, subject, body });
            if (!outRes.sent) { status = 'pending'; errorMessage = outRes.reason; }
          }
        } else {
          if (!row.phone) { status = 'failed'; errorMessage = 'No phone number on file for this customer'; }
          else {
            const outRes = await sendWhatsApp({ phone: row.phone, message: body });
            if (!outRes.sent) { status = 'pending'; errorMessage = outRes.reason; }
          }
        }
      } catch (err) { status = 'failed'; errorMessage = err.message; }

      await recordCommunication({
        companyId, userId,
        receivable: { ...row, customer_name: row.customer_name, phone: row.phone, email: row.email },
        actionType: 'reminder', messageType: 'payment_reminder', channel: ch, message: body, status, errorMessage,
        recipient: ch === 'email' ? row.email : row.phone,
      });

      await query(
        `UPDATE receivables SET reminder_count = COALESCE(reminder_count, 0) + 1, last_reminder_date = NOW(), last_follow_up_date = NOW(), follow_up_count = COALESCE(follow_up_count, 0) + 1 WHERE id = $1`,
        [row.id]
      );

      await logAudit({ companyId, userId, action: `send_${ch}_reminder`, entityId: row.id });

      results.push({ id: row.id, invoice_no: row.invoice_no, channel: ch, status, error_message: errorMessage });
    }
  }

  return { results, eligible, skipped, skipReasons, duplicates };
}

// ---------------------------------------------------------------------------
// Global reminder history (all customers)
// ---------------------------------------------------------------------------
export async function getReminderHistory({ companyId, limit = 200 }) {
  const result = await query(
    `SELECT id, invoice_no, customer_name, customer_phone, customer_email, amount, due_date,
            overdue_days, channel, status, sent_at, error_message, action_type, message_type, recipient
     FROM payment_reminders
     WHERE company_id = $1
     ORDER BY sent_at DESC LIMIT $2`,
    [companyId, limit]
  );
  return result.rows;
}