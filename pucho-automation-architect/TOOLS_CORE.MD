# Pucho Core & Utility Tools — Complete Reference

These are Pucho AI Studio's built-in tools: LLM AI, Image AI, OCR Analytics, Human Input, Store, HTTP, Webhook, Schedule, and all utility tools. These should be your FIRST choice when building workflows.

| Stat | Count |
|------|-------|
| Tools | 20 |
| Actions | 45 |
| Triggers | 10 |
| Total Parameters | 168 |

---

## Table of Contents

1. **Approval (Legacy)** (v2.0.0) — 2 actions, 0 triggers
2. **Connections** (v2.0.0) — 1 actions, 0 triggers
3. **Data Mapper** (v2.0.0) — 1 actions, 0 triggers
4. **Date Helper** (v2.0.0) — 7 actions, 0 triggers
5. **Delay** (v2.0.0) — 2 actions, 0 triggers
6. **Files Helper** (v2.0.0) — 6 actions, 0 triggers
7. **HTTP** (v2.0.0) — 1 actions, 0 triggers
8. **Human Input** (v2.0.0) — 1 actions, 2 triggers
9. **Image AI** (v2.0.11) — 1 actions, 0 triggers
10. **LLM AI** (v2.0.11) — 1 actions, 0 triggers
11. **MCP** (v2.0.0) — 1 actions, 1 triggers
12. **Math Helper** (v2.0.0) — 6 actions, 0 triggers
13. **OCR Analytics** (v2.0.11) — 1 actions, 0 triggers
14. **Schedule** (v2.0.0) — 0 actions, 6 triggers
15. **Storage** (v2.0.0) — 6 actions, 0 triggers
16. **Tags** (v2.0.0) — 1 actions, 0 triggers
17. **Text AI** (v2.0.10) — 1 actions, 0 triggers
18. **Todos** (v2.0.0) — 3 actions, 0 triggers
19. **Webhook** (v2.0.0) — 2 actions, 1 triggers
20. **XML** (v2.0.0) — 1 actions, 0 triggers

---

## Approval (Legacy) (v2.0.0)

- **Package:** `@puchoaistudio/tool-approval`
- **Version:** `2.0.0`
- **Categories:** CORE, FLOW_CONTROL
- **Description:** Build approval process in your workflows

**Authentication:** None required

### Actions (2)

#### 1. `wait_for_approval` — Wait for Approval

> Pauses the flow and wait for the approval from the user

- **Requires Auth:** True

**Parameters:** None

#### 2. `create_approval_links` — Create Approval Links

> Create links only without pausing the flow, use wait for approval to pause

- **Requires Auth:** True

**Parameters:** None

---

## Connections (v2.0.0)

- **Package:** `@puchoaistudio/tool-connections`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Read connections dynamically

**Authentication:** None required

### Actions (1)

#### 1. `read_connection` — Read Connection

> Fetch connection by name

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  **Advanced Piece** <br> Use this piece if you are unsure which connection to use beforehand, such as when the connec... |
| 2 | `connection_name` | Connection External ID | `SHORT_TEXT` | True | — |

**propertySettings for `read_connection`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "connection_name": { "type": "MANUAL" }
}
```

---

## Data Mapper (v2.0.0)

- **Package:** `@puchoaistudio/tool-data-mapper`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** tools to manipulate data structure

**Authentication:** None required

### Actions (1)

#### 1. `advanced_mapping` — Advanced Mapping

> Map data from one format to another

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `mapping` | Mapping | `JSON` | True | The mapping to use |

**propertySettings for `advanced_mapping`:**
```json
"propertySettings": {
  "mapping": { "type": "MANUAL" }
}
```

---

## Date Helper (v2.0.0)

- **Package:** `@puchoaistudio/tool-date-helper`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Manipulate, format, and extract time units for all your date and time needs.

**Authentication:** None required

### Actions (7)

#### 1. `get_current_date` — Get Current Date

> Get the current date

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timeFormat` | To Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 2 | `timeZone` | Time Zone | `STATIC_DROPDOWN` | True | — |

**propertySettings for `get_current_date`:**
```json
"propertySettings": {
  "timeFormat": { "type": "MANUAL" },
  "timeZone": { "type": "MANUAL" }
}
```

#### 2. `format_date` — Format Date

> Converts a date from one format to another

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `inputDate` | Input Date | `SHORT_TEXT` | True | Enter the input date |
| 2 | `inputFormat` | From Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 3 | `inputTimeZone` | From Time Zone | `STATIC_DROPDOWN` | True | — |
| 4 | `outputFormat` | To Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 5 | `outputTimeZone` | To Time Zone | `STATIC_DROPDOWN` | True | — |

**propertySettings for `format_date`:**
```json
"propertySettings": {
  "inputDate": { "type": "MANUAL" },
  "inputFormat": { "type": "MANUAL" },
  "inputTimeZone": { "type": "MANUAL" },
  "outputFormat": { "type": "MANUAL" },
  "outputTimeZone": { "type": "MANUAL" }
}
```

#### 3. `extract_date_parts` — Extract Date Units

> Extract date units ( year , month , day , hour , minute , second , day of week , month name ) from a date

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `inputDate` | Input Date | `SHORT_TEXT` | True | Enter the input date |
| 2 | `inputFormat` | From Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 3 | `unitExtract` | Unit to Extract | `STATIC_MULTI_SELECT_DROPDOWN` | True | Select the unit to extract from the date |

**propertySettings for `extract_date_parts`:**
```json
"propertySettings": {
  "inputDate": { "type": "MANUAL" },
  "inputFormat": { "type": "MANUAL" },
  "unitExtract": { "type": "MANUAL" }
}
```

#### 4. `date_difference` — Date Difference

> Get the difference between two dates

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `startDate` | Starting Date | `SHORT_TEXT` | True | Enter the starting date |
| 2 | `startDateFormat` | Starting date format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 3 | `endDate` | Ending Date | `SHORT_TEXT` | True | Enter the ending date |
| 4 | `endDateFormat` | Ending date format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 5 | `unitDifference` | Unit | `STATIC_MULTI_SELECT_DROPDOWN` | True | Select the unit of difference between the two dates |

**propertySettings for `date_difference`:**
```json
"propertySettings": {
  "startDate": { "type": "MANUAL" },
  "startDateFormat": { "type": "MANUAL" },
  "endDate": { "type": "MANUAL" },
  "endDateFormat": { "type": "MANUAL" },
  "unitDifference": { "type": "MANUAL" }
}
```

#### 5. `add_subtract_date` — Add/Subtract Time

> Add or subtract time from a date

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `inputDate` | Input Date | `SHORT_TEXT` | True | Enter the input date |
| 2 | `inputDateFormat` | From Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 3 | `outputFormat` | To Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 4 | `expression` | Expression | `LONG_TEXT` | True | Provide an expression to add or subtract using the following units (year , month , day , hour , minute or second).   ... |

**propertySettings for `add_subtract_date`:**
```json
"propertySettings": {
  "inputDate": { "type": "MANUAL" },
  "inputDateFormat": { "type": "MANUAL" },
  "outputFormat": { "type": "MANUAL" },
  "expression": { "type": "MANUAL" }
}
```

#### 6. `next_day_of_week` — Next Day of Week

> Get the date and time of the next day of the week

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `weekday` | Weekday | `STATIC_DROPDOWN` | True | The weekday that you would like to get the date and time of. |
| 2 | `time` | 24h Time | `SHORT_TEXT` | False | The time that you would like to get the date and time of. This must be in 24h format. |
| 3 | `currentTime` | Use Current Time | `CHECKBOX` | False | If checked, the current time will be used instead of the time specified above. |
| 4 | `timeFormat` | To Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 5 | `timeZone` | Time Zone | `STATIC_DROPDOWN` | True | — |

**propertySettings for `next_day_of_week`:**
```json
"propertySettings": {
  "weekday": { "type": "MANUAL" },
  "time": { "type": "MANUAL" },
  "currentTime": { "type": "MANUAL" },
  "timeFormat": { "type": "MANUAL" },
  "timeZone": { "type": "MANUAL" }
}
```

#### 7. `next_day_of_year` — Next Day of Year

> Get the date and time of the next day of the year

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `month` | Month | `STATIC_DROPDOWN` | True | The month that you would like to get the date and time of. |
| 2 | `day` | Day of Month | `NUMBER` | True | The day of the month that you would like to get the date and time of. |
| 3 | `time` | 24h Time | `SHORT_TEXT` | False | The time that you would like to get the date and time of. This must be in 24h format. |
| 4 | `currentTime` | Use Current Time | `CHECKBOX` | False | If checked, the current time will be used instead of the time specified above. |
| 5 | `timeFormat` | To Time Format | `STATIC_DROPDOWN` | True | Here's what each part of the format (e.g., YYYY) represents:  YYYY : Year (4 digits) - Example: 2023  YY : Year (2 di... |
| 6 | `timeZone` | Time Zone | `STATIC_DROPDOWN` | True | — |

**propertySettings for `next_day_of_year`:**
```json
"propertySettings": {
  "month": { "type": "MANUAL" },
  "day": { "type": "MANUAL" },
  "time": { "type": "MANUAL" },
  "currentTime": { "type": "MANUAL" },
  "timeFormat": { "type": "MANUAL" },
  "timeZone": { "type": "MANUAL" }
}
```

---

## Delay (v2.0.0)

- **Package:** `@puchoaistudio/tool-delay`
- **Version:** `2.0.0`
- **Categories:** CORE, FLOW_CONTROL
- **Description:** Use it to delay the execution of the next action

**Authentication:** None required

### Actions (2)

#### 1. `delayFor` — Delay For

> Delays the execution of the next action for a given duration

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `unit` | Unit | `STATIC_DROPDOWN` | True | The unit of time to delay the execution of the next action |
| 2 | `delayFor` | Amount | `NUMBER` | True | The number of units to delay the execution of the next action |

**propertySettings for `delayFor`:**
```json
"propertySettings": {
  "unit": { "type": "MANUAL" },
  "delayFor": { "type": "MANUAL" }
}
```

#### 2. `delay_until` — Delay Until

> Delays the execution of the next action until a given timestamp

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `delayUntilTimestamp` | Date and Time | `DATE_TIME` | True | Specifies the date and time until which the execution of the next action should be delayed. It supports multiple form... |

**propertySettings for `delay_until`:**
```json
"propertySettings": {
  "delayUntilTimestamp": { "type": "MANUAL" }
}
```

---

## Files Helper (v2.0.0)

- **Package:** `@puchoaistudio/tool-file-helper`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Read file content and return it in different formats.

**Authentication:** None required

### Actions (6)

#### 1. `read_file` — Read File

> Read a file from the file system

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | File | `FILE` | True | — |
| 2 | `readOptions` | Output format | `STATIC_DROPDOWN` | True | The output format |

**propertySettings for `read_file`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "readOptions": { "type": "MANUAL" }
}
```

#### 2. `createFile` — Create file

> Create file from content

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `content` | Content | `LONG_TEXT` | True | — |
| 2 | `fileName` | File name | `SHORT_TEXT` | True | — |
| 3 | `encoding` | Encoding | `STATIC_DROPDOWN` | True | — |

**propertySettings for `createFile`:**
```json
"propertySettings": {
  "content": { "type": "MANUAL" },
  "fileName": { "type": "MANUAL" },
  "encoding": { "type": "MANUAL" }
}
```

#### 3. `change_file_encoding` — Change File Encoding

> Changes the encoding of a file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `inputFile` | Source file | `FILE` | True | — |
| 2 | `inputEncoding` | Source encoding | `STATIC_DROPDOWN` | True | — |
| 3 | `outputFileName` | Output file name | `SHORT_TEXT` | True | — |
| 4 | `outputEncoding` | Output encoding | `STATIC_DROPDOWN` | True | — |

**propertySettings for `change_file_encoding`:**
```json
"propertySettings": {
  "inputFile": { "type": "MANUAL" },
  "inputEncoding": { "type": "MANUAL" },
  "outputFileName": { "type": "MANUAL" },
  "outputEncoding": { "type": "MANUAL" }
}
```

#### 4. `checkFileType` — Check file type

> Check MIME type of a file and filter based on selected types

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | File to Check | `FILE` | True | — |
| 2 | `mimeTypes` | Select MIME Types | `STATIC_DROPDOWN` | True | Choose one or more MIME types to check against the file. |

**propertySettings for `checkFileType`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "mimeTypes": { "type": "MANUAL" }
}
```

#### 5. `zipFiles` — Zip Files

> Create compressed zip file from one or many files

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `files` | Files | `ARRAY` | True | — |
| 2 | `outputFileName` | Name of zipped file | `SHORT_TEXT` | True | — |

**propertySettings for `zipFiles`:**
```json
"propertySettings": {
  "files": { "type": "MANUAL" },
  "outputFileName": { "type": "MANUAL" }
}
```

#### 6. `unzipFile` — Unzip File

> Unzip compressed zip file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | Zip File | `FILE` | True | — |
| 2 | `maxResults` | Max Results | `NUMBER` | False |  Throw an error if zip file has more than expected entries. - This is a safe measure when working with untrusted zip ... |

**propertySettings for `unzipFile`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" }
}
```

---

## HTTP (v2.0.0)

- **Package:** `@puchoaistudio/tool-http`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Sends HTTP requests and return responses

**Authentication:** None required

### Actions (1)

#### 1. `send_request` — Send HTTP request

> Send HTTP request

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 2 | `url` | URL | `SHORT_TEXT` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | — |
| 4 | `queryParams` | Query params | `OBJECT` | True | — |
| 5 | `authType` | Authentication | `STATIC_DROPDOWN` | True | — |
| 6 | `authFields` | Authentication Fields | `DYNAMIC` | False | — |
| 7 | `body_type` | Body Type | `STATIC_DROPDOWN` | False | — |
| 8 | `body` | Body | `DYNAMIC` | False | — |
| 9 | `response_is_binary` | Response is Binary | `CHECKBOX` | False | Enable for files like PDFs, images, etc. A base64 body will be returned. |
| 10 | `use_proxy` | Use Proxy | `CHECKBOX` | False | Use a proxy for this request |
| 11 | `proxy_settings` | Proxy Settings | `DYNAMIC` | False | — |
| 12 | `timeout` | Timeout(in seconds) | `NUMBER` | False | — |
| 13 | `failureMode` | On Failure | `STATIC_DROPDOWN` | False | — |
| 14 | `stopFlow` | Stop the flow on Failure ? | `CHECKBOX` | False | — |

**propertySettings for `send_request`:**
```json
"propertySettings": {
  "method": { "type": "MANUAL" },
  "url": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "authType": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} },
  "body_type": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "use_proxy": { "type": "MANUAL" },
  "proxy_settings": { "type": "MANUAL", "schema": {} },
  "timeout": { "type": "MANUAL" },
  "failureMode": { "type": "MANUAL" },
  "stopFlow": { "type": "MANUAL" }
}
```

---

## Human Input (v2.0.0)

- **Package:** `@puchoaistudio/tool-forms`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Trigger a flow through human input.

**Authentication:** None required

### Actions (1)

#### 1. `return_response` — Respond on UI

> Return a file or text (markdown) as a response.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | Attachment | `FILE` | False | — |

**propertySettings for `return_response`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `form_submission` — Web Form

- **Trigger Type:** `WEBHOOK`
- **Description:** Trigger the flow by submitting a form.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `about` | Markdown | `MARKDOWN` | False | **Published Form URL:** ```text {{formUrl}} ``` Use this for production, views the published version of the form. <br... |
| 2 | `response` | Markdown | `MARKDOWN` | False |  If **Wait for Response** is enabled, use **Respond on UI** in your flow to provide a response back to the form.  |
| 3 | `waitForResponse` | Wait for Response | `CHECKBOX` | True | — |
| 4 | `inputs` | Inputs | `ARRAY` | True | — |

#### 2. 🔔 `chat_submission` — Chat UI

- **Trigger Type:** `WEBHOOK`
- **Description:** Trigger the flow by sending a message

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `about` | Markdown | `MARKDOWN` | False |  **Published Chat URL:** ```text {{chatUrl}} ``` Use this for production, views the published version of the chat flo... |
| 2 | `responseMarkdown` | Markdown | `MARKDOWN` | False |  This trigger sets up a chat interface. Ensure that **Respond on UI** is used in your flow |
| 3 | `botName` | Bot Name | `SHORT_TEXT` | True | The name of the chatbot |

---

## Image AI (v2.0.11)

- **Package:** `@puchoaistudio/tool-image-ai`
- **Version:** `2.0.11`
- **Categories:** ARTIFICIAL_INTELLIGENCE, UNIVERSAL_AI, CORE
- **Description:** Generate images from text prompts using AI models

**Authentication:** None required

### Actions (1)

#### 1. `generateImage` — Generate Image

> Generate images using AI models

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `model` | Model | `DROPDOWN` | True | Select the AI model to use for generating images |
| 2 | `puchoModelKey` | Pucho Model Key | `CUSTOM` | False | Hidden field for Pucho Model Key |
| 3 | `puchoProviderName` | Pucho Provider Name | `CUSTOM` | False | Hidden field for Pucho Provider Name |
| 4 | `query` | Query | `LONG_TEXT` | True | Enter your prompt or description for image generation |
| 5 | `aspect_ratio` | Aspect Ratio | `DROPDOWN` | False | Select the aspect ratio for the generated image |
| 6 | `references` | Reference Images | `DYNAMIC` | False | Reference images for models that support them |

**propertySettings for `generateImage`:**
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL", "schema": {} },
  "puchoProviderName": { "type": "MANUAL", "schema": {} },
  "query": { "type": "MANUAL" },
  "aspect_ratio": { "type": "MANUAL" },
  "references": { "type": "MANUAL", "schema": {} }
}
```

---

## LLM AI (v2.0.11)

- **Package:** `@puchoaistudio/tool-llm-ai`
- **Version:** `2.0.11`
- **Categories:** ARTIFICIAL_INTELLIGENCE, UNIVERSAL_AI, CORE
- **Description:** Query multiple AI language models with custom prompts

**Authentication:** None required

### Actions (1)

#### 1. `askLlm` — Ask LLM

> Ask any AI model supported by PuchoAI

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `model` | Model | `DROPDOWN` | True | Select the AI model to use for generating responses |
| 2 | `puchoModelKey` | Pucho Model Key | `CUSTOM` | False | Hidden field for Pucho Model Key |
| 3 | `puchoProviderName` | Pucho Provider Name | `CUSTOM` | False | Hidden field for Pucho Provider Name |
| 4 | `query` | Query | `LONG_TEXT` | True | Enter your question or prompt for the selected model |
| 5 | `temperature` | Temperature | `NUMBER` | False | Controls randomness in the response (0.0 to 1.0) |
| 6 | `maxTokens` | Max Tokens | `STATIC_DROPDOWN` | False | Maximum number of tokens to generate |
| 7 | `maxTokensNote` | Markdown | `MARKDOWN` | False | If you do not select any value, the max limit will be considered based on the selected model. |

**propertySettings for `askLlm`:**
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL", "schema": {} },
  "puchoProviderName": { "type": "MANUAL", "schema": {} },
  "query": { "type": "MANUAL" },
  "temperature": { "type": "MANUAL" },
  "maxTokens": { "type": "MANUAL" },
  "maxTokensNote": { "type": "MANUAL" }
}
```

---

## MCP (v2.0.0)

- **Package:** `@puchoaistudio/tool-mcp`
- **Version:** `2.0.0`
- **Categories:** UNIVERSAL_AI
- **Description:** Connect to your hosted MCP Server using any MCP client to communicate with tools

**Authentication:** None required

### Actions (1)

#### 1. `reply_to_mcp_client` — Reply to MCP Client

> Return a response to the MCP client that called the tool.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `note` | Markdown | `MARKDOWN` | False | **Important**: Make sure your MCP trigger has (Wait for Response) turned on. |
| 2 | `mode` | Mode | `STATIC_DROPDOWN` | True | Choose Simple for key-value or Advanced for JSON. |
| 3 | `response` | Response | `DYNAMIC` | True | — |
| 4 | `respond` | Flow Execution | `STATIC_DROPDOWN` | False | — |

**propertySettings for `reply_to_mcp_client`:**
```json
"propertySettings": {
  "note": { "type": "MANUAL" },
  "mode": { "type": "MANUAL" },
  "response": { "type": "MANUAL", "schema": {} },
  "respond": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `mcp_tool` — MCP Tool

- **Trigger Type:** `WEBHOOK`
- **Description:** Creates a tool that MCP clients can call to execute this flow

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `toolName` | Name | `SHORT_TEXT` | True | Used to call this tool from MCP clients like Claude Desktop, Cursor, or Windsurf |
| 2 | `toolDescription` | Description | `LONG_TEXT` | True | Used to describe what this tool does and when to use it |
| 3 | `inputSchema` | Parameters | `ARRAY` | False | Define the input parameters that this tool accepts. Parameters will be shown to users when calling the tool. |
| 4 | `returnsResponse` | Wait for Response | `CHECKBOX` | True | Keep the MCP client waiting until it receives a response via the Reply to MCP Client action |

---

## Math Helper (v2.0.0)

- **Package:** `@puchoaistudio/tool-math-helper`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** 
Perform mathematical operations.


**Authentication:** None required

### Actions (6)

#### 1. `addition_math` — Addition

> Add the first number and the second number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `addition_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

#### 2. `subtraction_math` — Subtraction

> Subtract the first number from the second number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `subtraction_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

#### 3. `multiplication_math` — Multiplication

> Multiply first number by the second number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `multiplication_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

#### 4. `division_math` — Division

> Divide first number by the second number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `division_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

#### 5. `modulo_math` — Modulo

> Get the remainder of the first number divided by second number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `modulo_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

#### 6. `generateRandom_math` — Generate Random Number

> Generate random number between two numbers (inclusive)

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `first_number` | First Number | `NUMBER` | True | — |
| 2 | `second_number` | Second Number | `NUMBER` | True | — |

**propertySettings for `generateRandom_math`:**
```json
"propertySettings": {
  "first_number": { "type": "MANUAL" },
  "second_number": { "type": "MANUAL" }
}
```

---

## OCR Analytics (v2.0.11)

- **Package:** `@puchoaistudio/tool-ocr-analytics`
- **Version:** `2.0.11`
- **Categories:** ARTIFICIAL_INTELLIGENCE, UNIVERSAL_AI, CORE
- **Description:** Extract and analyze text from images and PDFs

**Authentication:** None required

### Actions (1)

#### 1. `askImage/PDF` — OCR Analytics - Ask Image/PDF

> Extract and analyze text from images or PDFs using OCR and AI models

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `model` | Model | `DROPDOWN` | True | Select the AI model to use for processing the image/PDF |
| 2 | `url` | Image/PDF URL | `SHORT_TEXT` | True | Enter the URL of the image or PDF file. Only .pdf, .png, .jpg, .jpeg formats are allowed. |
| 3 | `puchoModelKey` | Pucho Model Key | `CUSTOM` | False | Hidden field for Pucho Model Key |
| 4 | `puchoProviderName` | Pucho Provider Name | `CUSTOM` | False | Hidden field for Pucho Provider Name |
| 5 | `query` | Query | `LONG_TEXT` | True | Enter your question about the image or PDF |

**propertySettings for `askImage/PDF`:**
```json
"propertySettings": {
  "model": { "type": "MANUAL" },
  "url": { "type": "MANUAL" },
  "puchoModelKey": { "type": "MANUAL", "schema": {} },
  "puchoProviderName": { "type": "MANUAL", "schema": {} },
  "query": { "type": "MANUAL" }
}
```

---

## Schedule (v2.0.0)

- **Package:** `@puchoaistudio/tool-schedule`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Trigger flow with fixed schedule

**Authentication:** None required

### Triggers (6)

#### 1. 🔔 `every_x_minutes` — Every X Minutes

- **Trigger Type:** `POLLING`
- **Description:** Triggers the current flow every X minutes

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `minutes` | Minutes | `STATIC_DROPDOWN` | True | Valid value between 1 to 59. |

#### 2. 🔔 `every_hour` — Every Hour

- **Trigger Type:** `POLLING`
- **Description:** Triggers the current flow every hour

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `run_on_weekends` | Run on weekends (Sat,Sun) | `CHECKBOX` | True | — |

#### 3. 🔔 `every_day` — Every Day

- **Trigger Type:** `POLLING`
- **Description:** Triggers the current flow every day

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `hour_of_the_day` | Hour of the day | `STATIC_DROPDOWN` | True | — |
| 2 | `timezone` | Timezone | `STATIC_DROPDOWN` | True | — |
| 3 | `run_on_weekends` | Run on weekends (Sat,Sun) | `CHECKBOX` | True | — |

#### 4. 🔔 `every_week` — Every Week

- **Trigger Type:** `POLLING`
- **Description:** Triggers the current flow every week

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `day_of_the_week` | Day of the week | `STATIC_DROPDOWN` | True | — |
| 2 | `hour_of_the_day` | Hour of the day | `STATIC_DROPDOWN` | True | — |
| 3 | `timezone` | Timezone | `STATIC_DROPDOWN` | True | — |

#### 5. 🔔 `every_month` — Every Month

- **Trigger Type:** `POLLING`
- **Description:** Triggers the current flow every month

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `day_of_the_month` | Day of the month | `STATIC_DROPDOWN` | True | — |
| 2 | `hour_of_the_day` | Hour of the day | `STATIC_DROPDOWN` | True | — |
| 3 | `timezone` | Timezone | `STATIC_DROPDOWN` | True | — |

#### 6. 🔔 `cron_expression` — Cron Expression

- **Trigger Type:** `POLLING`
- **Description:** Trigger based on cron expression

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `cronExpression` | Cron Expression | `SHORT_TEXT` | True | Cron expression to trigger |
| 2 | `timezone` | Timezone | `STATIC_DROPDOWN` | True | — |

---

## Storage (v2.0.0)

- **Package:** `@puchoaistudio/tool-store`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Store or retrieve data from key/value database

**Authentication:** None required

### Actions (6)

#### 1. `get` — Get

> Get a value from storage

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `defaultValue` | Default Value | `SHORT_TEXT` | False | — |
| 3 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `get`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "defaultValue": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

#### 2. `put` — Put

> Put a value in storage

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `value` | Value | `SHORT_TEXT` | True | — |
| 3 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `put`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

#### 3. `append` — Append

> Append to a value in storage

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `value` | Value | `SHORT_TEXT` | True | — |
| 3 | `separator` | Separator | `SHORT_TEXT` | False | Separator between added values, use \n for newlines |
| 4 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `append`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "separator": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

#### 4. `remove_value` — Remove

> Remove a value from storage

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `remove_value`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

#### 5. `add_to_list` — Add To List

> Add Items to a list.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `value` | Value | `ARRAY` | True | — |
| 3 | `ignore_if_exists` | Ignore if value exists | `CHECKBOX` | False | — |
| 4 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `add_to_list`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "ignore_if_exists": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

#### 6. `remove_from_list` — Remove from List

> Remove Item from a list

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | — |
| 2 | `value` | Value | `SHORT_TEXT` | True | — |
| 3 | `store_scope` | Store Scope | `STATIC_DROPDOWN` | True | The storage scope of the value. |

**propertySettings for `remove_from_list`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "value": { "type": "MANUAL" },
  "store_scope": { "type": "MANUAL" }
}
```

---

## Tags (v2.0.0)

- **Package:** `@puchoaistudio/tool-tags`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Add custom tags to your run for filtration

**Authentication:** None required

### Actions (1)

#### 1. `add_tag` — Add Tag

> Add a tag to the current execution

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False |  This action add a tag to the current execution, this tag can be used to filter the execution in the **API** only at ... |
| 2 | `name` | Tag Name | `SHORT_TEXT` | True | — |

**propertySettings for `add_tag`:**
```json
"propertySettings": {
  "info": { "type": "MANUAL" },
  "name": { "type": "MANUAL" }
}
```

---

## Text AI (v2.0.10)

- **Package:** `@puchoaistudio/tool-text-ai`
- **Version:** `2.0.10`
- **Categories:** ARTIFICIAL_INTELLIGENCE, UNIVERSAL_AI, CORE
- **Description:** Generate intelligent text content and responses

**Authentication:** None required

### Actions (1)

#### 1. `askTextAI` — Generate Text

> Generate intelligent text responses using AI. Send a query or prompt and receive AI-powered text generation for various use cases including content creation, Q&A, summarization, and more.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Query | `LONG_TEXT` | True | Enter your question, prompt, or text generation request |

**propertySettings for `askTextAI`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" }
}
```

---

## Todos (v2.0.0)

- **Package:** `@puchoaistudio/tool-todos`
- **Version:** `2.0.0`
- **Categories:** CORE, FLOW_CONTROL
- **Description:** Create tasks for project members to take actions, useful for approvals, reviews, and manual actions performed by humans

**Authentication:** None required

### Actions (3)

#### 1. `createTodo` — Create Todo

> Creates a todo for a user, requiring them to respond or take action.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Title | `SHORT_TEXT` | True | — |
| 2 | `description` | Description | `LONG_TEXT` | False | These details will be displayed for the assignee. Add the full context so they can take proper action, You can also u... |
| 3 | `assigneeId` | Assignee | `DROPDOWN` | False | — |
| 4 | `statusOptions` | Status Options | `ARRAY` | True | — |

**propertySettings for `createTodo`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "assigneeId": { "type": "MANUAL" },
  "statusOptions": { "type": "MANUAL" }
}
```

#### 2. `wait_for_approval` — Wait for Approval

> Pauses the flow and wait for the approval from the user

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `taskId` | Task ID | `SHORT_TEXT` | True | The ID of the task to wait for approval |

**propertySettings for `wait_for_approval`:**
```json
"propertySettings": {
  "taskId": { "type": "MANUAL" }
}
```

#### 3. `createTodoAndWait` — Create Todo and Wait

> Creates a todo for a user and wait for their response or take action.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Title | `SHORT_TEXT` | True | — |
| 2 | `description` | Description | `LONG_TEXT` | False | These details will be displayed for the assignee. Add the full context so they can take proper action, You can also u... |
| 3 | `assigneeId` | Assignee | `DROPDOWN` | False | — |
| 4 | `statusOptions` | Status Options | `ARRAY` | True | — |

**propertySettings for `createTodoAndWait`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "assigneeId": { "type": "MANUAL" },
  "statusOptions": { "type": "MANUAL" }
}
```

---

## Webhook (v2.0.0)

- **Package:** `@puchoaistudio/tool-webhook`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Receive HTTP requests and trigger flows using unique URLs.

**Authentication:** None required

### Actions (2)

#### 1. `return_response` — Return Response

> return a response

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `responseType` | Response Type | `STATIC_DROPDOWN` | False | — |
| 2 | `fields` | Response | `DYNAMIC` | True | — |
| 3 | `respond` | Flow Execution | `STATIC_DROPDOWN` | False | — |

**propertySettings for `return_response`:**
```json
"propertySettings": {
  "responseType": { "type": "MANUAL" },
  "fields": { "type": "MANUAL", "schema": {} },
  "respond": { "type": "MANUAL" }
}
```

#### 2. `return_response_and_wait_for_next_webhook` — Respond and Wait for Next Webhook

> return a response and wait for the next webhook to resume the flow

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `responseType` | Response Type | `STATIC_DROPDOWN` | False | — |
| 2 | `fields` | Response | `DYNAMIC` | True | — |

**propertySettings for `return_response_and_wait_for_next_webhook`:**
```json
"propertySettings": {
  "responseType": { "type": "MANUAL" },
  "fields": { "type": "MANUAL", "schema": {} }
}
```

### Triggers (1)

#### 1. 🔔 `catch_webhook` — Catch Webhook

- **Trigger Type:** `WEBHOOK`
- **Description:** Receive incoming HTTP/webhooks using any HTTP method such as GET, POST, PUT, DELETE, etc.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `liveMarkdown` | Markdown | `MARKDOWN` | False | **Live URL:** ```text {{webhookUrl}} ``` generate sample data & triggers published flow.   |
| 2 | `syncMarkdown` | Markdown | `MARKDOWN` | False | **Synchronous Requests:**  If you expect a response from this webhook, add `/sync` to the end of the URL.  If it take... |
| 3 | `testMarkdown` | Markdown | `MARKDOWN` | False |  **Test URL:**  if you want to generate sample data without triggering the flow, append `/test` to your webhook URL.   |
| 4 | `authType` | Authentication | `STATIC_DROPDOWN` | True | — |
| 5 | `authFields` | Authentication Fields | `DYNAMIC` | False | — |

---

## XML (v2.0.0)

- **Package:** `@puchoaistudio/tool-xml`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Extensible Markup Language for storing and transporting data

**Authentication:** None required

### Actions (1)

#### 1. `convert-json-to-xml` — Convert JSON to XML

> Convert JSON to XML

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `json` | JSON | `JSON` | True | — |
| 2 | `attributes_key` | Attribute field | `SHORT_TEXT` | False | Field to add your tag's attributes |
| 3 | `header` | Header | `CHECKBOX` | False | Add XML header |

**propertySettings for `convert-json-to-xml`:**
```json
"propertySettings": {
  "json": { "type": "MANUAL" },
  "attributes_key": { "type": "MANUAL" },
  "header": { "type": "MANUAL" }
}
```

---
