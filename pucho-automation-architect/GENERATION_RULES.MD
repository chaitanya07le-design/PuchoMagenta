# Pucho Generation Rules — Auto-Fill, Prompts & Field Mapping

This file defines the rules for generating **import-ready** workflows. The user should NEVER need to manually map fields after import — only connect their accounts and run.

---

## 1. Human Input Form (`@puchoaistudio/tool-forms`) — Auto-Fill Rules

When a workflow uses a Human Input form as trigger, you MUST auto-generate the form fields in the `inputs` array based on the workflow's requirements.

### Package Details
- **Package:** `@puchoaistudio/tool-forms`
- **Version:** `~2.0.0`
- **Trigger:** `form_submission` (Web Form) or `chat_submission` (Chat UI)
- **Action:** `return_response` (Respond on UI)

### Form Field Types
Each field in the `inputs` array must specify a `type`:

| Type | Use Case | Example |
|------|----------|---------|
| `text` | Short single-line input | Name, Email, Phone |
| `text_area` | Long multi-line input | Description, Complaint Details |
| `file` | File upload | Document, Image, Invoice |
| `toggle` | Yes/No boolean | "Is Urgent?", "Send Copy?" |
| `number` | Numeric input | Quantity, Amount |
| `static_select` | Dropdown with fixed options | Category, Priority |
| `date` | Date picker | Delivery Date, DOB |
| `email` | Email input | Contact Email |
| `phone` | Phone number | Mobile Number |

### Form Trigger JSON Structure
```json
"trigger": {
  "name": "trigger",
  "type": "PIECE_TRIGGER",
  "displayName": "Customer Inquiry Form",
  "valid": true,
  "settings": {
    "pieceName": "@puchoaistudio/tool-forms",
    "pieceVersion": "~2.0.0",
    "triggerName": "form_submission",
    "input": {
      "waitForResponse": false,
      "inputs": [
        {
          "displayName": "Customer Name",
          "type": "text",
          "description": "Enter the customer's full name",
          "required": true
        },
        {
          "displayName": "Issue Description",
          "type": "text_area",
          "description": "Describe the issue in detail",
          "required": true
        },
        {
          "displayName": "Priority",
          "type": "static_select",
          "description": "Select the priority level",
          "required": true,
          "options": [
            { "label": "Low", "value": "low" },
            { "label": "Medium", "value": "medium" },
            { "label": "High", "value": "high" }
          ]
        },
        {
          "displayName": "Attachment",
          "type": "file",
          "description": "Upload relevant document",
          "required": false
        },
        {
          "displayName": "Is Urgent?",
          "type": "toggle",
          "description": "Mark if this needs immediate attention",
          "required": false
        }
      ]
    },
    "propertySettings": {
      "waitForResponse": { "type": "MANUAL" },
      "inputs": { "type": "MANUAL" },
      "about": { "type": "MANUAL" },
      "response": { "type": "MANUAL" }
    },
    "sampleData": {}
  },
  "nextAction": { "..." : "..." }
}
```

### Auto-Fill Strategy
When the user describes a workflow, **automatically determine** which form fields are needed:

| User Says | Generate These Fields |
|-----------|---------------------|
| "customer complaint" | Name (text), Email (email), Phone (phone), Complaint (text_area), Priority (static_select), Attachment (file) |
| "leave request" | Employee Name (text), Leave Type (static_select), From Date (date), To Date (date), Reason (text_area), Urgent (toggle) |
| "invoice submission" | Vendor Name (text), Invoice Number (text), Amount (number), Invoice File (file), Description (text_area) |
| "product inquiry" | Customer Name (text), Product Category (static_select), Description (text_area), Budget (number), Contact Email (email) |
| "job application" | Full Name (text), Email (email), Phone (phone), Position (static_select), Resume (file), Cover Letter (text_area) |

### Accessing Form Data in Subsequent Steps
Form field values are accessed by their `displayName` converted to a key:
```
{{trigger['Customer Name']}}
{{trigger['Issue Description']}}
{{trigger['Priority']}}
{{trigger['Attachment']}}
{{trigger['Is Urgent?']}}
```

### Chat UI Trigger Structure
For chatbot workflows, use `chat_submission`:
```json
"trigger": {
  "name": "trigger",
  "type": "PIECE_TRIGGER",
  "displayName": "Customer Chat",
  "valid": true,
  "settings": {
    "pieceName": "@puchoaistudio/tool-forms",
    "pieceVersion": "~2.0.0",
    "triggerName": "chat_submission",
    "input": {
      "botName": "AI Assistant"
    },
    "propertySettings": {
      "about": { "type": "MANUAL" },
      "responseMarkdown": { "type": "MANUAL" },
      "botName": { "type": "MANUAL" }
    },
    "sampleData": {}
  },
  "nextAction": { "..." : "..." }
}
```
Chat input is accessed via: `{{trigger['message']}}`

### Respond on UI (Action)
To send a response back to the form or chat:
```json
{
  "name": "step_N",
  "type": "PIECE",
  "displayName": "Respond to User",
  "valid": true,
  "skip": false,
  "settings": {
    "pieceName": "@puchoaistudio/tool-forms",
    "actionName": "return_response",
    "pieceVersion": "~2.0.0",
    "input": {
      "markdown": "{{step_1['output']}}",
      "file": ""
    },
    "propertySettings": {
      "markdown": { "type": "MANUAL" },
      "file": { "type": "MANUAL" }
    },
    "sampleData": {},
    "errorHandlingOptions": {
      "retryOnFailure": { "value": false },
      "continueOnFailure": { "value": false }
    }
  },
  "nextAction": null
}
```

---

## 2. LLM AI Prompt Writing Rules

When using `@puchoaistudio/tool-llm-ai`, the prompt MUST:
1. **Include all relevant context** from previous steps or trigger data
2. **Specify the exact output format** (JSON, plain text, list, etc.)
3. **Be domain-specific** — not generic "process this"

### Prompt Template Patterns

#### Classification / Intent Detection
```
Analyze the following input and classify it into exactly ONE of these categories: [{categories}].

Input: {{trigger['body']['description']}}

Rules:
- Return ONLY the category name, nothing else.
- If unsure, return "other".
```

#### Data Extraction
```
Extract the following fields from the text below:
- Customer Name
- Phone Number
- Issue Type
- Priority (Low/Medium/High)

Text: {{trigger['Issue Description']}}

Return the result as a valid JSON object with these exact keys:
{"name": "...", "phone": "...", "issue_type": "...", "priority": "..."}
```

#### Summarization
```
Summarize the following customer complaint in 2-3 sentences. Be professional and factual.

Customer: {{trigger['Customer Name']}}
Complaint: {{trigger['Issue Description']}}
Priority: {{trigger['Priority']}}

Summary:
```

#### Email Drafting
```
Write a professional email response to the customer.

Customer Name: {{trigger['Customer Name']}}
Issue: {{trigger['Issue Description']}}
Resolution: {{step_2['output']}}

Requirements:
- Start with "Dear {{trigger['Customer Name']}},"
- Be empathetic and professional
- Include the resolution details
- End with a call-to-action
- Keep it under 200 words
```

#### Report Generation
```
Generate a structured report based on the following data:

Data: {{step_1['output']}}

Format the report as:
## Summary
[2-3 sentence overview]

## Key Findings
- [Finding 1]
- [Finding 2]
- [Finding 3]

## Recommendations
1. [Action item 1]
2. [Action item 2]
```

### Dynamic Field Mapping in Prompts
ALWAYS map form fields dynamically into the LLM prompt:
```json
"input": {
  "model": "gemini/gemini-1.5-pro",
  "query": "Customer {{trigger['Customer Name']}} submitted a {{trigger['Priority']}} priority complaint:\n\n{{trigger['Issue Description']}}\n\nClassify and suggest resolution.",
  "temperature": 0.7
}
```

---

## 3. Image AI Rules (`@puchoaistudio/tool-image-ai`)

When generating images, write descriptive, detailed prompts:

### Prompt Pattern
```
"query": "Professional, high-quality {{trigger['Product Category']}} design: {{trigger['Description']}}. Style: modern, clean, photorealistic. Background: white studio lighting."
```

### Always Specify
- `model`: Use `"dall-e-3"` or `"stability/stable-diffusion"` etc.
- `aspect_ratio`: Match the use case (`"1:1"` for products, `"16:9"` for banners)

---

## 4. OCR Analytics Rules (`@puchoaistudio/tool-ocr-analytics`)

When reading documents/images:
```json
"input": {
  "model": "gemini/gemini-1.5-flash",
  "url": "{{trigger['Attachment']}}",
  "query": "Extract all text from this {{document_type}}. Return as structured JSON with fields: {relevant_fields}."
}
```

---

## 5. Google Sheets Auto-Mapping

When logging data to Google Sheets, map form fields to columns:
```json
"input": {
  "spreadsheetId": "PLACEHOLDER_SHEET_ID",
  "sheetId": 0,
  "values": {
    "A": "{{trigger['Customer Name']}}",
    "B": "{{trigger['Email']}}",
    "C": "{{trigger['Issue Description']}}",
    "D": "{{trigger['Priority']}}",
    "E": "{{step_1['output']}}"
  },
  "first_row_headers": true
}
```
> Use `PLACEHOLDER_SHEET_ID` — user replaces this with their actual sheet ID after import.

---

## 6. Telegram / Email Response Mapping

### Telegram
```json
"input": {
  "chat_id": "PLACEHOLDER_CHAT_ID",
  "message": "New {{trigger['Priority']}} request from {{trigger['Customer Name']}}:\n\n{{trigger['Issue Description']}}\n\nAI Analysis: {{step_1['output']}}",
  "format": "HTML"
}
```

### Gmail
```json
"input": {
  "receiver": ["{{trigger['Email']}}"],
  "subject": "Re: Your {{trigger['Priority']}} Request — {{trigger['Customer Name']}}",
  "body": "<h3>Thank you, {{trigger['Customer Name']}}</h3><p>{{step_2['output']}}</p>",
  "body_type": "html"
}
```

---

## 7. Store (State Persistence)

Use `@puchoaistudio/tool-store` for stateful workflows:
```json
"input": {
  "key": "{{trigger['message']['chat']['id']}}_context",
  "value": "{{step_1['output']}}",
  "store_scope": "COLLECTION"
}
```

---

## 8. Placeholder Convention

For values the user must fill after import, use these standard placeholders:

| Placeholder | Meaning |
|-------------|---------|
| `PLACEHOLDER_SHEET_ID` | Google Sheets spreadsheet ID |
| `PLACEHOLDER_CHAT_ID` | Telegram chat ID |
| `PLACEHOLDER_EMAIL` | Default recipient email |
| `PLACEHOLDER_FOLDER` | OneDrive/Drive folder path |
| `PLACEHOLDER_API_KEY` | External API key |

> Connection IDs (`{{connections['...']}}`): Leave empty — the user connects accounts via the Studio UI which auto-fills these.

---

## 9. End-to-End Workflow Generation Checklist

When given a prompt like "Create a workflow for X", follow this sequence:

1. **Identify the trigger type** — Is it form-based, chat-based, webhook, schedule, or event-driven?
2. **Auto-generate form fields** (if Human Input) with proper types and descriptions
3. **Map trigger data** into the first processing step using `{{trigger['field']}}`
4. **Write domain-specific LLM prompts** that reference all relevant fields dynamically
5. **Chain outputs** — each step's output feeds into the next via `{{step_N['output']}}`
6. **Add notification/storage steps** — Email, Telegram, Google Sheets as needed
7. **Include error handling** — Use Router for conditional paths
8. **Use Respond on UI** if the trigger is a form/chat (so user sees results)
9. **Validate** against the checklist in SKILL.MD Section 8
10. **Output** a single, complete JSON file ready for import
