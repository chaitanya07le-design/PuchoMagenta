# PuchoXBI — Implementation Guide

## Overview
PuchoXBI is a production-grade enterprise SaaS platform integrated with Tally ERP as the single source of financial truth. It provides 13 executive dashboard modules, AI-powered workflow automation, and role-based access control — all without overwriting Tally financial records.

## Architecture
```
Tally ERP (Master DB) → Pucho Workflows (9 JSONs) → Webhook → puchoxbi-backend (Node.js + PostgreSQL) → puchoxbi-frontend (React + Ant Design)
                                                                                ↓
                                                                     AI Copilot (OpenRouter)
```

Data flows:
1. **Tally → Workflows**: Pucho workflows read Tally data via `@puchoaistudio/tool-tallyconnection`
2. **Workflows → Backend**: Processed JSON returned via webhook to backend APIs
3. **Backend → Frontend**: REST APIs serve filtered, role-scoped data to the React dashboard
4. **AI Copilot**: NL queries processed by OpenRouter LLM, SQL generated against PostgreSQL

**Core Principle:** Tally is NEVER overwritten. Pucho only reads, generates tasks/insights, and writes confirmations to its own PostgreSQL database.

## Prerequisites
- [ ] Pucho AI Studio account (https://studio.pucho.ai)
- [ ] Node.js v18+ installed
- [ ] PostgreSQL 15+ installed and running
- [ ] Tally ERP (with ODBC/API connectivity configured)
- [ ] OpenRouter API key (for AI Copilot — get free key at https://openrouter.ai)

## Step 1: Import Workflows into Pucho Studio

1. Go to https://studio.pucho.ai → **Flows** → **Import Flow**
2. Import these 9 JSON files from the `workflows/` folder:

| # | File | Purpose | Schedule |
|---|------|---------|----------|
| 1 | `wf-1-tally-receivables-sync.json` | Sync receivables, aging, interest from Tally | Daily / Webhook |
| 2 | `wf-4-sales-register-sync.json` | Sync sales invoices with geo/brand/cat enrichment | Daily / Webhook |
| 3 | `wf-2-collection-task-generator.json` | Auto-generate collection tasks for overdue bills | Daily / Webhook |
| 4 | `wf-5-dispatch-task-generator.json` | Create dispatch tasks from new invoices | On invoice sync |
| 5 | `wf-7-payment-followup-generator.json` | D-3 to D+30 payment reminder engine | Daily schedule |
| 6 | `wf-11-ai-task-router.json` | AI-powered task assignment (workload+skill+geo) | On task creation |
| 7 | `wf-cs1-cross-sell-affinity.json` | Market basket analysis — "customers bought X also Y" | Weekly |
| 8 | `wf-cm1-customer-movement.json` | RFM scoring — classify active/at-risk/inactive/lost | Daily |
| 9 | `wf-inv1-inventory-health.json` | Stock velocity, dead stock detection, interest calc | Daily |

3. **For each imported flow:**
   - Click the **trigger step** → for webhook triggers, no connection needed (it's a `catch_webhook`)
   - Click the **Ask Tally** step → Connect your Tally ERP account
   - Click **Test** to verify the Tally connection works
   - If using schedule triggers instead, change trigger to `@puchoaistudio/tool-schedule` with `every_day`
4. **Activate** each flow by toggling it ON
5. **Copy the Webhook URL** from each flow (click the trigger step → copy the webhook URL)

## Step 2: Set Up the Database

1. Create the PostgreSQL database:
   ```bash
   createdb puchoxbi
   ```
2. Copy `.env.example` to `.env` and fill in your database credentials:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Edit `backend/.env`:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=puchoxbi
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=generate_a_random_64_char_string_here
   ```
4. Run the migration:
   ```bash
   cd backend
   npm install
   npm run migrate
   ```
5. Seed demo data (optional):
   ```bash
   npm run seed
   ```

## Step 3: Paste Webhook URLs into Backend .env

Open `backend/.env` and paste the webhook URLs you copied from Pucho Studio:

```
PUCHO_WEBHOOK_SALES_SYNC=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-1
PUCHO_WEBHOOK_RECEIVABLES_SYNC=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-2
PUCHO_WEBHOOK_INVENTORY_SYNC=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-3
PUCHO_WEBHOOK_COLLECTION_TASKS=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-4
PUCHO_WEBHOOK_DISPATCH_TASKS=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-5
PUCHO_WEBHOOK_PAYMENT_REMINDERS=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-6
PUCHO_WEBHOOK_AI_ROUTER=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-7
PUCHO_WEBHOOK_CROSS_SELL=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-8
PUCHO_WEBHOOK_CUSTOMER_MOVEMENT=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-9
PUCHO_WEBHOOK_INVENTORY_HEALTH=https://studio.pucho.ai/api/v1/webhooks/your-actual-id-10
```

Also configure your OpenRouter key for AI Copilot:
```
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

## Step 4: Start the Backend

```bash
cd backend
npm run dev
```

The backend runs on **http://localhost:3001**.

## Step 5: Set Up the Frontend (Phase 2)

> ⛔ **STOP HERE.** The frontend dashboard will be built AFTER you provide the webhook URLs. This follows the Pucho workflow-first rule (see SKILL.md).

When ready, the frontend uses:
- **React + Vite + TypeScript**
- **Ant Design** (chosen UI library)
- **Recharts, React Leaflet** for visualization
- **Tailwind CSS** for custom styling

The frontend will be generated after:
1. You confirm all 9 workflows are imported and activated
2. You provide the actual webhook URLs from Pucho Studio
3. The backend is running and healthy (`curl http://localhost:3001/api/health`)

## Default Login Credentials

After running `npm run seed`:

| Email | Password |
|--------|-----------|
| admin@puchoxbi.com | admin123 |

## Webhook URLs Reference

| Workflow | Purpose | Env Variable |
|----------|---------|-------------|
| WF-1 | Receivables sync + aging | `PUCHO_WEBHOOK_RECEIVABLES_SYNC` |
| WF-4 | Sales register sync | `PUCHO_WEBHOOK_SALES_SYNC` |
| WF-2 | Collection task generation | `PUCHO_WEBHOOK_COLLECTION_TASKS` |
| WF-5 | Dispatch task generation | `PUCHO_WEBHOOK_DISPATCH_TASKS` |
| WF-7 | Payment reminders | `PUCHO_WEBHOOK_PAYMENT_REMINDERS` |
| WF-11 | AI task routing | `PUCHO_WEBHOOK_AI_ROUTER` |
| WF-CS1 | Cross-sell engine | `PUCHO_WEBHOOK_CROSS_SELL` |
| WF-CM1 | Customer movement | `PUCHO_WEBHOOK_CUSTOMER_MOVEMENT` |
| WF-INV1 | Inventory health | `PUCHO_WEBHOOK_INVENTORY_HEALTH` |

## API Endpoints Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/login | No | Login with email+password |
| POST | /api/auth/refresh | No | Refresh access token |
| POST | /api/auth/forgot-password | No | Request password reset |
| POST | /api/auth/reset-password | No | Reset password with token |
| GET | /api/auth/me | Yes | Get current user |
| POST | /api/auth/logout | Yes | Invalidate session |
| GET | /api/sales/dashboard | Yes | Sales KPIs + multi-pivot |
| GET | /api/sales/geo/states | Yes | State-level revenue |
| GET | /api/sales/geo/pincodes | Yes | Pincode-level revenue |
| GET | /api/sales/geo/customers-geo | Yes | Customer geo-data for map pins |
| GET | /api/sales/invoices/:id | Yes | Invoice drilldown with line items |
| GET | /api/sales/targets | Yes | Target vs achievement |
| GET | /api/accounts/dashboard | Yes | AR/AP dashboard |
| GET | /api/accounts/receivables/aging | Yes | Aging buckets + interest |
| GET | /api/accounts/payables | Yes | Payables detail |
| GET | /api/inventory/dashboard | Yes | Stock summary + classifications |
| GET | /api/inventory/stock-movement | Yes | Stock velocity data |
| GET | /api/inventory/product-360 | Yes | Brand→category→product drill |
| GET | /api/tasks/dashboard | Yes | Task summary + due today |
| GET | /api/tasks | Yes | Unified task list with filters |
| POST | /api/tasks | Yes | Create manual task |
| PATCH | /api/tasks/:id | Yes | Update task status/assign |
| GET | /api/customers/dashboard | Yes | Customer health summary |
| GET | /api/customers/:id/360 | Yes | Full customer 360 (orders+AR+products+tasks) |
| POST | /api/copilot/query | Yes | Natural language → SQL |
| GET | /api/admin/users | Yes | User management (super admin/admin) |
| GET | /api/admin/audit-logs | Yes | Audit trail |
| GET | /api/admin/sync-logs | Yes | Workflow sync history |

## Tally Integration Layer

The Tally integration service (`backend/src/services/tallyService.js`) implements:

- **Interest Formula:** `Interest = (Overdue Amount × Annual Rate × Overdue Days) / 365`
- **Read-Only Contract:** Pucho NEVER writes to Tally — only reads data, generates tasks/insights
- **Mock Fallback:** If Tally API is unreachable, the service returns mock data for development
- **Sync Logging:** Every Tally sync is logged to `workflow_sync_logs` for audit

## Troubleshooting

- **"MOCK DATA" badge showing?** → Configure real Tally API connection in workflows
- **Database connection error?** → Check PostgreSQL is running and `.env` has correct credentials
- **Migration fails?** → Ensure database `puchoxbi` exists: `createdb puchoxbi`
- **Login fails with "Invalid email or password"?** → Run `npm run seed` to create demo users
- **Workflow import fails?** → Ensure all JSON files have valid formatting, check `connectionIds: []`
- **Tally connection not working?** → Click the Ask Tally step → Connect your Tally account in Pucho Studio
- **AI Copilot returns generic response?** → Configure `OPENROUTER_API_KEY` in `.env`

## Next Steps

1. Import all 9 workflow JSONs into Pucho Studio
2. Connect Tally accounts in each workflow
3. Activate workflows and copy webhook URLs
4. Paste webhook URLs into `backend/.env`
5. Run database migration: `npm run migrate`
6. Run seed data: `npm run seed`
7. Start backend: `npm run dev`
8. **Paste your webhook URLs here** → I'll generate the React frontend dashboard
