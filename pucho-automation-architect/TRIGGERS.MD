# Pucho Triggers & Actions Reference (Ground Truth)

> **SOURCE:** All propertySettings extracted from REAL Pucho Studio exports. NEVER guess fields.

---

## 1. VERIFIED TRIGGERS

### Webhook (`catch_webhook`) — `@puchoaistudio/tool-webhook` `^2.0.4`
```json
"triggerName": "catch_webhook",
"input": { "authType": "none", "authFields": {} },
"propertySettings": {
  "authType": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} },
  "liveMarkdown": { "type": "MANUAL" },
  "syncMarkdown": { "type": "MANUAL" },
  "testMarkdown": { "type": "MANUAL" }
}
```

### Web Form (`form_submission`) — `@puchoaistudio/tool-forms` `^2.0.0`
```json
"triggerName": "form_submission",
"input": {
  "inputs": [
    { "type": "text", "required": true, "displayName": "Name", "description": "" }
  ],
  "waitForResponse": false
},
"propertySettings": {
  "about": { "type": "MANUAL" },
  "inputs": { "type": "MANUAL" },
  "response": { "type": "MANUAL" },
  "waitForResponse": { "type": "MANUAL" }
}
```

### Chat UI (`chat_submission`) — `@puchoaistudio/tool-forms` `^2.0.0`
```json
"triggerName": "chat_submission",
"input": { "botName": "AI Bot" },
"propertySettings": {
  "about": { "type": "MANUAL" },
  "botName": { "type": "MANUAL" },
  "responseMarkdown": { "type": "MANUAL" }
}
```

### Every X Minutes (`every_x_minutes`) — `@puchoaistudio/tool-schedule` `^2.0.0`
```json
"triggerName": "every_x_minutes",
"input": { "minutes": 5 },
"propertySettings": {
  "minutes": { "type": "MANUAL" }
}
```

### Every Day (`every_day`) — `@puchoaistudio/tool-schedule` `^2.0.0`
```json
"triggerName": "every_day",
"input": { "timezone": "UTC", "hour_of_the_day": 0, "run_on_weekends": false },
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "hour_of_the_day": { "type": "MANUAL" },
  "run_on_weekends": { "type": "MANUAL" }
}
```

### Every Week (`every_week`) — `@puchoaistudio/tool-schedule` `^2.0.0`
```json
"triggerName": "every_week",
"input": { "timezone": "UTC" },
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "day_of_the_week": { "type": "MANUAL" },
  "hour_of_the_day": { "type": "MANUAL" }
}
```

### Gmail — New Email (`gmail_new_email_received`) — `@puchoaistudio/tool-gmail` `^2.0.1`
```json
"triggerName": "gmail_new_email_received",
"input": {},
"propertySettings": {
  "to": { "type": "MANUAL" },
  "auth": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "label": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "category": { "type": "MANUAL" }
}
```

### Google Sheets — New Row Added (`googlesheets_new_row_added`) — `@puchoaistudio/tool-google-sheets` `^2.0.0`
```json
"triggerName": "googlesheets_new_row_added",
"input": { "auth": "", "sheetId": null, "spreadsheetId": "", "includeTeamDrives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "info": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

### Google Drive — New Folder (`new_folder`) — `@puchoaistudio/tool-google-drive` `^2.0.0`
```json
"triggerName": "new_folder",
"input": { "auth": "", "parentFolder": null, "include_team_drives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

---

## 2. VERIFIED ACTIONS

### Ask LLM (`askLlm`) — `@puchoaistudio/tool-llm-ai` `^2.0.11`
```json
"actionName": "askLlm",
"input": {
  "model": "{\"modelValue\":\"openai/gpt-5-mini\",\"providerName\":\"OpenRouter\"}",
  "temperature": 0.7,
  "puchoModelKey": "openai/gpt-5-mini",
  "puchoProviderName": "OpenRouter"
},
"propertySettings": {
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "maxTokens": { "type": "MANUAL" },
  "temperature": { "type": "MANUAL" },
  "maxTokensNote": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL" },
  "puchoProviderName": { "type": "MANUAL" }
}
```

### OCR Analytics (`askImage/PDF`) — `@puchoaistudio/tool-ocr-analytics` `^2.0.11`
```json
"actionName": "askImage/PDF",
"input": {},
"propertySettings": {
  "url": { "type": "MANUAL" },
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL" },
  "puchoProviderName": { "type": "MANUAL" }
}
```

### Generate Image (`generateImage`) — `@puchoaistudio/tool-image-ai` `^2.0.11`
```json
"actionName": "generateImage",
"input": { "references": {} },
"propertySettings": {
  "model": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "references": { "type": "MANUAL", "schema": {} },
  "aspect_ratio": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL" },
  "puchoProviderName": { "type": "MANUAL" }
}
```

### Send Email — Gmail (`send_email`) — `@puchoaistudio/tool-gmail` `^2.0.1`
```json
"actionName": "send_email",
"input": { "cc": [], "bcc": [], "draft": false, "receiver": [], "reply_to": [], "body_type": "plain_text" },
"propertySettings": {
  "cc": { "type": "MANUAL" },
  "bcc": { "type": "MANUAL" },
  "auth": { "type": "MANUAL" },
  "body": { "type": "MANUAL" },
  "from": { "type": "MANUAL" },
  "draft": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "receiver": { "type": "MANUAL" },
  "reply_to": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "attachment": { "type": "MANUAL" },
  "in_reply_to": { "type": "MANUAL" },
  "sender_name": { "type": "MANUAL" },
  "attachment_name": { "type": "MANUAL" }
}
```

### Send HTTP Request (`send_request`) — `@puchoaistudio/tool-http` `^2.0.0`
```json
"actionName": "send_request",
"input": { "body": {}, "headers": {}, "authType": "NONE", "stopFlow": false, "body_type": "none", "use_proxy": false, "authFields": {}, "failureMode": "continue_none", "queryParams": {}, "proxy_settings": {}, "response_is_binary": false },
"propertySettings": {
  "url": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" },
  "authType": { "type": "MANUAL" },
  "stopFlow": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" },
  "use_proxy": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} },
  "failureMode": { "type": "MANUAL" },
  "queryParams": { "type": "MANUAL" },
  "proxy_settings": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" }
}
```

### Find Rows — Sheets (`find_rows`) — `@puchoaistudio/tool-google-sheets` `^2.0.0`
```json
"actionName": "find_rows",
"input": { "matchCase": false, "numberOfRows": 1, "includeTeamDrives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "matchCase": { "type": "MANUAL" },
  "columnName": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "startingRow": { "type": "MANUAL" },
  "numberOfRows": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

### Insert Row — Sheets (`insert_row`) — `@puchoaistudio/tool-google-sheets` `^2.0.0`
```json
"actionName": "insert_row",
"input": { "auth": "", "values": null, "sheetId": 0, "as_string": false, "spreadsheetId": "", "first_row_headers": false, "includeTeamDrives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "sheetId": { "type": "MANUAL" },
  "as_string": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

### Update Row — Sheets (`update_row`) — `@puchoaistudio/tool-google-sheets` `^2.0.0`
```json
"actionName": "update_row",
"input": { "values": {}, "first_row_headers": false, "includeTeamDrives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "row_id": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "sheetId": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

### Read File — Drive (`read-file`) — `@puchoaistudio/tool-google-drive` `^2.0.0`
```json
"actionName": "read-file",
"input": { "auth": "" },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "fileId": { "type": "MANUAL" },
  "fileName": { "type": "MANUAL" }
}
```

### Search Folder — Drive (`search-folder`) — `@puchoaistudio/tool-google-drive` `^2.0.0`
```json
"actionName": "search-folder",
"input": { "type": "all", "operator": "contains", "queryTerm": "", "include_team_drives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "type": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "operator": { "type": "MANUAL" },
  "queryTerm": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

### Upload File — Drive (`upload_gdrive_file`) — `@puchoaistudio/tool-google-drive` `^2.0.0`
```json
"actionName": "upload_gdrive_file",
"input": { "include_team_drives": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "fileName": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

### Respond on UI (`return_response`) — `@puchoaistudio/tool-forms` `^2.0.0`
> **USE WHEN:** Trigger is `form_submission` or `chat_submission` (returns markdown/file to Pucho's built-in UI)
```json
"actionName": "return_response",
"input": {},
"propertySettings": {
  "file": { "type": "MANUAL" },
  "markdown": { "type": "MANUAL" }
}
```

### Return HTTP Response (`return_response`) — `@puchoaistudio/tool-webhook` `^2.0.4`
> **USE WHEN:** Trigger is `catch_webhook` (returns JSON/HTTP response back to the calling dashboard/API)
```json
"actionName": "return_response",
"input": {},
"propertySettings": {
  "responseType": { "type": "MANUAL" },
  "fields": { "type": "MANUAL", "schema": {} },
  "respond": { "type": "MANUAL" }
}
```

### Send Text Message — Telegram (`send_text_message`) — `@puchoaistudio/tool-telegram-bot` `^2.0.0`
```json
"actionName": "send_text_message",
"input": { "format": "MarkdownV2", "web_page_preview": false },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "format": { "type": "MANUAL" },
  "chat_id": { "type": "MANUAL" },
  "message": { "type": "MANUAL" },
  "instructions": { "type": "MANUAL" },
  "reply_markup": { "type": "MANUAL" },
  "web_page_preview": { "type": "MANUAL" },
  "message_thread_id": { "type": "MANUAL" },
  "instructions_format": { "type": "MANUAL" }
}
```

### Send Message — WhatsApp (`sendMessage`) — `@puchoaistudio/tool-whatsapp` `^2.0.11`
```json
"actionName": "sendMessage",
"input": {},
"propertySettings": {
  "to": { "type": "MANUAL" },
  "auth": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "phone_number_id": { "type": "MANUAL" }
}
```

### Send Template Message — WhatsApp (`send-template-message-variable`) — `@puchoaistudio/tool-whatsapp` `^2.0.11`
```json
"actionName": "send-template-message-variable",
"input": { "connectionDetails": {} },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "connectionDetails": { "type": "MANUAL", "schema": {} },
  "whatsappconnection": { "type": "MANUAL" }
}
```

### Get File by ID — OneDrive (`get_file_by_id`) — `@puchoaistudio/tool-microsoft-onedrive` `^2.0.2`
```json
"actionName": "get_file_by_id",
"input": {},
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "fileId": { "type": "MANUAL" }
}
```

### Reply Email — Outlook (`reply-email`) — `@puchoaistudio/tool-microsoft-outlook` `^2.0.2`
```json
"actionName": "reply-email",
"input": { "draft": false, "bodyFormat": "text", "attachments": [], "ccRecipients": [], "bccRecipients": [] },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "draft": { "type": "MANUAL" },
  "messageId": { "type": "MANUAL" },
  "replyBody": { "type": "MANUAL" },
  "bodyFormat": { "type": "MANUAL" },
  "attachments": { "type": "MANUAL" },
  "ccRecipients": { "type": "MANUAL" },
  "bccRecipients": { "type": "MANUAL" }
}
```

### Create Draft Email — Outlook (`createDraftEmail`) — `@puchoaistudio/tool-microsoft-outlook` `^2.0.2`
```json
"actionName": "createDraftEmail",
"input": { "bodyFormat": "text", "recipients": [], "attachments": [], "ccRecipients": [], "bccRecipients": [] },
"propertySettings": {
  "auth": { "type": "MANUAL" },
  "body": { "type": "MANUAL" },
  "subject": { "type": "MANUAL" },
  "bodyFormat": { "type": "MANUAL" },
  "recipients": { "type": "MANUAL" },
  "attachments": { "type": "MANUAL" },
  "ccRecipients": { "type": "MANUAL" },
  "bccRecipients": { "type": "MANUAL" }
}
```

### Delay For (`delayFor`) — `@puchoaistudio/tool-delay` `^2.0.0`
```json
"actionName": "delayFor",
"input": { "unit": "seconds" },
"propertySettings": {
  "unit": { "type": "MANUAL" },
  "delayFor": { "type": "MANUAL" },
  "markdown": { "type": "MANUAL" }
}
```

### Ask Tally (`askTally`) — `@puchoaistudio/tool-tallyconnection` `^2.0.11`
```json
"actionName": "askTally",
"input": {},
"propertySettings": {
  "query": { "type": "MANUAL" },
  "tallyconnection": { "type": "MANUAL" }
}
```

### Ask Tally Template (`ask_tally_template`) — `@puchoaistudio/tool-tallyconnection` `^2.0.11`
```json
"actionName": "ask_tally_template",
"input": { "variables": {} },
"propertySettings": {
  "template": { "type": "MANUAL" },
  "variables": { "type": "MANUAL", "schema": {} },
  "tallyconnection": { "type": "MANUAL" }
}
```

---

## 3. CRITICAL RULES

### Rule 1: Connection Handling
- `"auth"` in input → `""` (empty string) — NEVER hardcode `{{connections['ID']}}`
- `"connectionIds"` → `[]` — NEVER embed specific IDs
- `"tallyconnection"` in input → `""` (empty string) — same rule for Tally
- User connects accounts after import

### Rule 2: sampleData & errorHandling
- `"sampleData": {}` — always empty
- Every action MUST have `"errorHandlingOptions": { "retryOnFailure": { "value": false }, "continueOnFailure": { "value": false } }`

### Rule 3: Naming
- Trigger node: `"name": "trigger"` (never step_0)
- Actions: `step_1`, `step_2`, etc.
- `pieceVersion` uses caret: `"^2.0.0"`

### Rule 4: Dynamic Fields Need schema
Fields with `{}` objects in propertySettings MUST include `"schema": {}`:
- `values`, `authFields`, `body`, `proxy_settings`, `references`, `connectionDetails`, `variables`
