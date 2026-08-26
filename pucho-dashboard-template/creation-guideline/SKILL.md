# Pucho Project Creation Guideline & Orchestration

This skill defines the strict order of operations you must follow when a user requests to build a system involving Pucho automation workflows, React dashboards, or Google Sheets.

> ⛔ **ABSOLUTE RULE: WORKFLOWS FIRST, DASHBOARD SECOND. NEVER REVERSE THIS ORDER.**

## 1. Multi-Component Orchestration (Workflows + Dashboard)

When a user's request involves BOTH a workflow AND a dashboard (e.g., "build me a dashboard with a chatbot", "create a sales system with a dashboard"), you MUST follow this EXACT order. **VIOLATING THIS ORDER WILL BREAK THE ENTIRE PROJECT.**

### Step 1: Generate ALL Workflows FIRST (MANDATORY)
- Analyze the user's requirements and determine how many workflows are needed (1, 2, 5, etc.)
- Generate ALL the required Pucho workflow JSON files FIRST
- Each workflow that connects to a dashboard MUST use `catch_webhook` as its trigger

### ⛔ STOP HERE — DO NOT PROCEED TO DASHBOARD
After generating workflows, you MUST:
1. **STOP generating code immediately**
2. Tell the user:
   ```
   ✅ I've generated your workflow(s). Before I create the dashboard, please:
   1. Import these JSON files into Pucho Studio (Flows → Import Flow)
   2. Activate each flow
   3. Copy the Webhook URL from each flow
   4. Paste the Webhook URLs back here
   
   I'll then build your dashboard connected to these live URLs.
   ```
3. **WAIT for the user to reply with the webhook URLs**
4. **DO NOT generate ANY dashboard code, React components, or package.json until you have the URLs**

### Step 2: Generate Dashboard ONLY AFTER Receiving URLs
- ONLY after the user provides real Webhook URLs, generate the React dashboard
- Inject the URLs into `.env` variables, NOT hardcoded in components
- Reference them as `import.meta.env.VITE_WEBHOOK_QUOTATION`, `import.meta.env.VITE_WEBHOOK_CHATBOT`, etc.

> **WHY THIS ORDER?** If you generate the dashboard first, the webhook URLs will be placeholders. The user will have to manually find and replace every URL. By waiting, the dashboard works immediately on first run.

> **EXCEPTION:** If the user asks for ONLY workflows (no dashboard) or ONLY a dashboard (no workflows), generate what they asked for immediately — this pause rule does not apply.

## 1.5 Chat / Form / Chatbot UI Routing (IMPORTANT)

When a user asks for a chatbot, form, or any interactive UI, you MUST decide between two approaches:

### IF user asks for a DASHBOARD with a chatbot/form:
- **Build the chat/form UI INSIDE the React dashboard** as a custom component
- **Use `catch_webhook` trigger** in the Pucho workflow (NOT `chat_submission` or `form_submission`)
- The dashboard sends user input to the webhook via `fetch()` / POST request
- The workflow processes the data and returns a response via the webhook
- This gives the user a premium, branded, custom UI — not Pucho's default form

**Example:** "Build me a customer support dashboard with a chatbot" → Build a custom ChatWidget component in React + Webhook trigger workflow

### IF user asks for JUST a chatbot/form (NO dashboard):
- **Use Pucho's native `chat_submission` or `form_submission` trigger** directly
- The user gets Pucho's built-in Chat UI or Web Form — no React dashboard needed
- This is simpler and faster for standalone use

**Example:** "Create a chatbot flow" → Use `chat_submission` trigger from `tool-forms`

### Decision Table

| User Says | Trigger to Use | UI |
|-----------|---------------|-----|
| "Dashboard with chatbot" | `catch_webhook` | Custom React ChatWidget |
| "Dashboard with form" | `catch_webhook` | Custom React Form component |
| "Dashboard with search" | `catch_webhook` | Custom React SearchBar component |
| "Chatbot flow" (no dashboard) | `chat_submission` | Pucho's native Chat UI |
| "Form flow" (no dashboard) | `form_submission` | Pucho's native Web Form |
| "WhatsApp bot" (no dashboard) | Telegram/WhatsApp trigger | Native messaging platform |

> **NEVER** use `chat_submission` or `form_submission` triggers when building a React dashboard. The dashboard IS the UI — it talks to the workflow via webhooks.

## 2. Google Sheets Integration Rule

If the user's requirement mentions fetching, reading, or syncing data from a **Google Sheet**:
- Before writing the code, you MUST ask the user to share the direct link to the Google Sheet.
- You MUST explicitly remind the user: *"Please ensure the Google Sheet sharing permissions are set to 'Anyone with the link can view' so the data can be parsed."*

## 3. Mandatory Implementation Guideline File

For **EVERY** requirement you fulfill (whether generating workflows, a dashboard, or both), you MUST ALWAYS generate an `implementation_guideline.md` file as part of your final output.

This file serves as the master setup manual for the end-user. It must explicitly detail:
1. **The Overall Flow:** A clear explanation of how the generated components (workflows, Google Sheets, React dashboard) interact with each other to solve the user's problem.
2. **Import & Setup Instructions:** Step-by-step instructions on how to import the generated Pucho JSON workflows into the AI Studio platform.
3. **Configuration Requirements:** A list of any webhook URLs that need to be pasted into the code, dependencies to install (e.g., `npm install`), or specific Google Sheet sharing settings.
4. **Next Steps:** Clear, actionable instructions on what the user should do immediately after copying your code to get the project running.

You must generate this `implementation_guideline.md` file alongside the actual code and JSON outputs for every single request, without fail.

**USE THIS EXACT TEMPLATE — fill in the `{PLACEHOLDERS}`:**

```markdown
# {PROJECT_NAME} — Implementation Guide

## Overview
{1-2 sentence description of what was built and how the pieces connect}

## Architecture
```
{Describe the flow: Trigger → Step 1 → Step 2 → ... → Output}
```

## Prerequisites
- [ ] Pucho AI Studio account (https://studio.pucho.ai)
- [ ] Node.js v18+ installed
- [ ] {Any Google/API accounts needed}

## Step 1: Import Workflows into Pucho Studio
1. Go to https://studio.pucho.ai → **Flows** → **Import Flow**
2. Import these JSON files:
   - `{workflow_1_name}.json` — {what it does}
   - `{workflow_2_name}.json` — {what it does}
3. For each imported flow:
   - Click on the trigger step → Connect your {Google/API} account
   - Click **Test** to verify the connection works
4. **Activate** each flow by toggling it ON
5. Copy the Webhook URL from each flow (if applicable)

## Step 2: Set Up the Dashboard
1. Open terminal in the project folder
2. Run:
   ```bash
   npm install
   ```
3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Paste your Webhook URLs into `.env`:
   ```
   VITE_PUCHO_WEBHOOK_URL=https://your-actual-webhook-url
   ```
5. Start the dev server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:5173 in your browser

## Step 3: Connect Google Sheets (if applicable)
1. Open your Google Sheet
2. Click **Share** → Set to **"Anyone with the link can view"**
3. Copy the sheet URL and paste into `.env`:
   ```
   VITE_GOOGLE_SHEET_URL=https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=csv
   ```

## Webhook URLs Reference
| Workflow | Purpose | Env Variable |
|----------|---------|-------------|
| {Workflow 1} | {Purpose} | `VITE_PUCHO_WEBHOOK_URL` |

## Troubleshooting
- **"MOCK DATA" badge showing?** → You haven't connected real webhook URLs yet
- **Charts not rendering?** → Ensure `recharts` is installed: `npm install recharts`
- **Blank page?** → Check browser console for errors, ensure all imports are correct
- **"No connection found" in Pucho?** → Click the action step → Re-select your account connection
```

Before finalizing the workflow JSON and Dashboard code, you MUST perform a sanity check on the data flow between steps:
1. **Tool Existence:** Double-check that every tool you used in the workflow actually exists in the Pucho documentation. Do not invent integrations (e.g., if there's no "OneDrive Search File", find the documented alternative).
2. **Tool I/O Chains:** Remember that "Search" tools (like Google Drive `search-folder` or `find_file`) usually return a list of **File IDs**, not the actual file content or a direct URL. If your workflow needs to process the file's contents, you must explicitly chain a `read-file` action after the search. Always trace the inputs and outputs to ensure the data format matches what the next step expects.
