# Data, Storage & Productivity Tools — Complete Reference

Google Workspace, Microsoft 365, databases (Postgres, MySQL, MongoDB, Supabase), cloud storage (S3, OneDrive, Dropbox), and spreadsheet tools.

| Stat | Count |
|------|-------|
| Tools | 23 |
| Actions | 237 |
| Triggers | 60 |
| Total Parameters | 1147 |

---

## Table of Contents

1. **Airtable** (v2.0.0) — 14 actions, 2 triggers
2. **Amazon S3** (v2.0.0) — 6 actions, 1 triggers
3. **Box** (v2.0.0) — 1 actions, 3 triggers
4. **CSV** (v2.0.0) — 2 actions, 0 triggers
5. **Coda** (v2.0.0) — 8 actions, 1 triggers
6. **Dropbox** (v2.0.0) — 14 actions, 0 triggers
7. **Google Calendar** (v2.0.0) — 13 actions, 7 triggers
8. **Google Contacts** (v2.0.0) — 8 actions, 3 triggers
9. **Google Docs** (v2.0.0) — 10 actions, 2 triggers
10. **Google Drive** (v2.0.0) — 30 actions, 4 triggers
11. **Google Forms** (v2.0.1) — 5 actions, 2 triggers
12. **Google My Business** (v2.0.0) — 2 actions, 1 triggers
13. **Google Sheets** (v2.0.0) — 23 actions, 6 triggers
14. **Google Tasks** (v2.0.0) — 2 actions, 1 triggers
15. **Microsoft Excel 365** (v2.0.1) — 32 actions, 4 triggers
16. **Microsoft OneDrive** (v2.0.2) — 20 actions, 3 triggers
17. **Microsoft OneNote** (v2.0.0) — 6 actions, 1 triggers
18. **MongoDB** (v2.0.0) — 7 actions, 0 triggers
19. **MySQL** (v2.0.0) — 6 actions, 0 triggers
20. **Notion** (v2.0.1) — 15 actions, 14 triggers
21. **Postgres** (v2.0.0) — 1 actions, 1 triggers
22. **Supabase** (v2.0.0) — 7 actions, 1 triggers
23. **Tables** (v2.0.0) — 5 actions, 3 triggers

---

## Airtable (v2.0.0)

- **Package:** `@puchoaistudio/tool-airtable`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Low‒code platform to build apps.

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (14)

#### 1. `airtable_create_record` — Create Airtable Record

> Adds a record into an airtable

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `fields` | Table | `DYNAMIC` | True | — |

**propertySettings for `airtable_create_record`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "fields": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `airtable_find_record` — Find Airtable Record

> Find a record in airtable

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `searchField` | Search Field | `DROPDOWN` | True | — |
| 4 | `searchValue` | Search Value | `SHORT_TEXT` | True | — |
| 5 | `limitToView` | View | `DROPDOWN` | False | — |

**propertySettings for `airtable_find_record`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "searchField": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "limitToView": { "type": "MANUAL" }
}
```

#### 3. `airtable_update_record` — Update Airtable Record

> Update a record in airtable

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `recordId` | Record ID | `SHORT_TEXT` | True | The ID of the record. |
| 4 | `fields` | Table | `DYNAMIC` | True | — |

**propertySettings for `airtable_update_record`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "recordId": { "type": "MANUAL" },
  "fields": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `airtable_delete_record` — Delete Airtable Record

> Deletes a record in airtable

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `recordId` | Record ID | `SHORT_TEXT` | True | The ID of the record. |

**propertySettings for `airtable_delete_record`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "recordId": { "type": "MANUAL" }
}
```

#### 5. `airtable_upload_file_to_column` — Upload File to Column

> Uploads a file to attachment type column.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `attachment_column` | Attachment Column | `DROPDOWN` | True | — |
| 4 | `recordId` | Record ID | `SHORT_TEXT` | True | The ID of the record to which you want to upload the file. |
| 5 | `file` | File | `FILE` | True | The file to be uploaded, which can be provided either as a public file URL or in Base64 encoded format. |
| 6 | `file_content_type` | File Content Type | `SHORT_TEXT` | True | Specifies the MIME type of the file being uploaded (e.g., 'image/png', 'application/pdf'). |
| 7 | `filename` | File Name | `SHORT_TEXT` | False | The name of the file as it should appear after upload. |

**propertySettings for `airtable_upload_file_to_column`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "attachment_column": { "type": "MANUAL" },
  "recordId": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "file_content_type": { "type": "MANUAL" },
  "filename": { "type": "MANUAL" }
}
```

#### 6. `airtable_add_comment_to_record` — Add Comment to Record

> Adds a comment to an existing record.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `recordId` | Record ID | `SHORT_TEXT` | True | The ID of the record. |
| 4 | `text` | Comment Text | `LONG_TEXT` | True | The content of the comment. To mention a user, use the format `@[userId]` or `@[userEmail]`. |
| 5 | `parentCommentId` | Parent Comment ID | `SHORT_TEXT` | False | Optional. The ID of a parent comment to create a threaded reply. |

**propertySettings for `airtable_add_comment_to_record`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "recordId": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "parentCommentId": { "type": "MANUAL" }
}
```

#### 7. `airtable_create_base` — Create Base

> Create a new base with a specified table structure.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workspaceId` | Workspace | `DROPDOWN` | True | — |
| 2 | `name` | Base Name | `SHORT_TEXT` | True | The name for the new base. |
| 3 | `tables` | Tables | `JSON` | True | Define the tables for the new base. Use the default value as a template. The first field for each table will be its p... |

**propertySettings for `airtable_create_base`:**
```json
"propertySettings": {
  "workspaceId": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "tables": { "type": "MANUAL" }
}
```

#### 8. `airtable_create_table` — Create Table

> Create a new table in an existing base.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `name` | Table Name | `SHORT_TEXT` | True | The name for the new table. |
| 3 | `description` | Description | `LONG_TEXT` | False | An optional description for the new table. |
| 4 | `fields` | Fields | `JSON` | True | A JSON array of fields for the new table. The first field in the array will become the primary field. |

**propertySettings for `airtable_create_table`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "fields": { "type": "MANUAL" }
}
```

#### 9. `airtable_find_base` — Find Base

> Find a base by its name or a keyword.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `baseName` | Base Name or Keyword | `SHORT_TEXT` | True | The name or keyword to search for within your base names. |

**propertySettings for `airtable_find_base`:**
```json
"propertySettings": {
  "baseName": { "type": "MANUAL" }
}
```

#### 10. `airtable_find_table_by_id` — Find Table by ID

> Get a table's details and schema using its ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |

**propertySettings for `airtable_find_table_by_id`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" }
}
```

#### 11. `airtable_get_record_by_id` — Get Record by ID

> Retrieve a single record from a table by its unique ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `recordId` | Record | `DROPDOWN` | True | — |

**propertySettings for `airtable_get_record_by_id`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "recordId": { "type": "MANUAL" }
}
```

#### 12. `airtable_find_table` — Find Table

> Find a table in a given base by its name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableName` | Table Name | `SHORT_TEXT` | True | The exact name of the table you want to find. |

**propertySettings for `airtable_find_table`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" },
  "tableName": { "type": "MANUAL" }
}
```

#### 13. `airtable_get_base_schema` — Get Base Schema

> Retrieve the schema for a specific base, including all its tables and fields.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |

**propertySettings for `airtable_get_base_schema`:**
```json
"propertySettings": {
  "base": { "type": "MANUAL" }
}
```

#### 14. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `new_record` — New Record

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new record is added to the selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `viewId` | View | `DROPDOWN` | False | — |

#### 2. 🔔 `updated_record` — New or Updated Record

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a record is created or updated in selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `base` | Base | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `sortFields` | Trigger field | `DROPDOWN` | True | **Last Modified Time** field will be used to watch new or updated records.Please create **Last Modified Time** field ... |
| 4 | `viewId` | View | `DROPDOWN` | False | — |

---

## Amazon S3 (v2.0.0)

- **Package:** `@puchoaistudio/tool-amazon-s3`
- **Version:** `2.0.0`
- **Categories:** DEVELOPER_TOOLS
- **Description:** Scalable storage in the cloud

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (6)

#### 1. `upload-file` — Upload File

> Upload an File to S3

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | File | `FILE` | True | — |
| 2 | `fileName` | File Name | `SHORT_TEXT` | False | The File Name to use, if not set the API will try to figure out the file name. |
| 3 | `acl` | ACL | `STATIC_DROPDOWN` | False | — |
| 4 | `type` | Content Type | `SHORT_TEXT` | False | Content Type of the uploaded file, if not set the API will try to figure out the content type. |

**propertySettings for `upload-file`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "fileName": { "type": "MANUAL" },
  "acl": { "type": "MANUAL" },
  "type": { "type": "MANUAL" }
}
```

#### 2. `read-file` — Read File

> Read a file from S3 to use it in other steps

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | The key of the file to read |

**propertySettings for `read-file`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" }
}
```

#### 3. `generate-signed-url` — Generate signed URL

> Generate a signed URL for a file in a s3 bucket

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | The path/filename of the file to get |
| 2 | `expiresIn` | Expires In (minutes) | `NUMBER` | True | How long the URL should remain valid (in minutes). |

**propertySettings for `generate-signed-url`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" },
  "expiresIn": { "type": "MANUAL" }
}
```

#### 4. `moveFile` — Move File

> Move a File to Another Folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileKey` | File Key | `SHORT_TEXT` | True | The key of the file to move |
| 2 | `folderKey` | Folder Key | `SHORT_TEXT` | True | The key of the folder to move the file to |

**propertySettings for `moveFile`:**
```json
"propertySettings": {
  "fileKey": { "type": "MANUAL" },
  "folderKey": { "type": "MANUAL" }
}
```

#### 5. `deleteFile` — Delete File

> Deletes an existing file.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `key` | Key | `SHORT_TEXT` | True | The key of the file to delete. |

**propertySettings for `deleteFile`:**
```json
"propertySettings": {
  "key": { "type": "MANUAL" }
}
```

#### 6. `list-files` — List Files

> List all files from an S3 bucket folder/prefix.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `prefix` | Folder path | `SHORT_TEXT` | False | The folder path to list files from (e.g., "folder/"). Leave empty to list from root. |
| 2 | `maxKeys` | Maximum Files | `NUMBER` | False | Maximum number of files to return (1-1000) |

**propertySettings for `list-files`:**
```json
"propertySettings": {
  "prefix": { "type": "MANUAL" },
  "maxKeys": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_file` — New or Updated File

- **Trigger Type:** `POLLING`
- **Description:** Triggers when you add or update a file in your bucket. The bucket/folder you choose must not contain more than 10,000 files.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderPath` | Folder Path | `SHORT_TEXT` | False | — |

---

## Box (v2.0.0)

- **Package:** `@puchoaistudio/tool-box`
- **Version:** `2.0.0`
- **Categories:** CONTENT_AND_FILES
- **Description:** Secure content management and collaboration

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** manage_webhook, root_readonly, root_readwrite

### Actions (1)

#### 1. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (3)

#### 1. 🔔 `new_file` — New File

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a file is uploaded

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folder` | Folder ID | `SHORT_TEXT` | True | The ID of the folder in which file uploads will trigger this webhook |

#### 2. 🔔 `new_folder` — New Folder

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a folder is created

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folder` | Folder ID | `SHORT_TEXT` | True | The ID of the folder in which file uploads will trigger this webhook |

#### 3. 🔔 `new_comment` — New Comment

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a comment is created

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `id` | File/Folder ID | `SHORT_TEXT` | True | The ID of the item to trigger a webhook |
| 2 | `type` | Item Type | `STATIC_DROPDOWN` | True | The type of the item to trigger a webhook |

---

## CSV (v2.0.0)

- **Package:** `@puchoaistudio/tool-csv`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Manipulate CSV text

**Authentication:** None required

### Actions (2)

#### 1. `convert_csv_to_json` — Convert CSV to JSON

> This function reads a CSV string and converts it into JSON array format.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `csv_text` | CSV Text | `LONG_TEXT` | True | — |
| 2 | `has_headers` | Does the CSV have headers? | `CHECKBOX` | True | — |
| 3 | `delimiter_type` | Delimiter Type | `STATIC_DROPDOWN` | True | Select the delimiter type for the CSV text. |

**propertySettings for `convert_csv_to_json`:**
```json
"propertySettings": {
  "csv_text": { "type": "MANUAL" },
  "has_headers": { "type": "MANUAL" },
  "delimiter_type": { "type": "MANUAL" }
}
```

#### 2. `convert_json_to_csv` — Convert JSON to CSV

> This function reads a JSON array and converts it into CSV format.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `json_array` | JSON Array | `JSON` | True | Provide a JSON array to convert to CSV format. |
| 2 | `delimiter_type` | Delimiter Type | `STATIC_DROPDOWN` | True | Select the delimiter type for the CSV file. |

**propertySettings for `convert_json_to_csv`:**
```json
"propertySettings": {
  "json_array": { "type": "MANUAL" },
  "delimiter_type": { "type": "MANUAL" }
}
```

---

## Coda (v2.0.0)

- **Package:** `@puchoaistudio/tool-coda`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Automate Coda docs by creating, updating, and fetching rows, managing tables, and tracking new entries.

**Authentication:** `SECRET_TEXT` (Required: True)

### Actions (8)

#### 1. `create-row` — Create Row

> Creates a new row in the selected table.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `rowData` | Row Data | `DYNAMIC` | True | Define the data for the new row based on table columns. |

**propertySettings for `create-row`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "rowData": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `update-row` — Update Row

> Updates an existing row in the selected table.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `rowIdOrName` | Row ID or Name | `SHORT_TEXT` | True | — |
| 4 | `rowData` | Row Data | `DYNAMIC` | True | Define the data for the new row based on table columns. |

**propertySettings for `update-row`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "rowIdOrName": { "type": "MANUAL" },
  "rowData": { "type": "MANUAL", "schema": {} }
}
```

#### 3. `upsert-row` — Upsert Row

> Creates a new row or updates an existing one if it matches key columns.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `keyColumns` | Matching Columns | `MULTI_SELECT_DROPDOWN` | True | — |
| 4 | `rowData` | Row Data | `DYNAMIC` | True | Define the data for the new row based on table columns. |

**propertySettings for `upsert-row`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "keyColumns": { "type": "MANUAL" },
  "rowData": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `find-row` — Find Row(s)

> Find specific rows in the selected table using a column match search.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `searchColumn` | Search Column | `DROPDOWN` | True | — |
| 4 | `searchValue` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `find-row`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "searchColumn": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" }
}
```

#### 5. `get-row` — Get Row

> Retrieves a single row by specified ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |
| 3 | `rowIdOrName` | Row ID or Name | `SHORT_TEXT` | True | — |

**propertySettings for `get-row`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" },
  "rowIdOrName": { "type": "MANUAL" }
}
```

#### 6. `list-tables` — List Table(s)

> List tables in a selected document.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `max` | Max Tables | `NUMBER` | True | Maximum number of results to return. |

**propertySettings for `list-tables`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "max": { "type": "MANUAL" }
}
```

#### 7. `get-table` — Get Table

> Get structure and details of a specific table (e.g., columns, schema).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |

**propertySettings for `get-table`:**
```json
"propertySettings": {
  "docId": { "type": "MANUAL" },
  "tableId": { "type": "MANUAL" }
}
```

#### 8. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new-row-created` — New Row Created

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new row is added to the selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `docId` | Document | `DROPDOWN` | True | — |
| 2 | `tableId` | Table | `DROPDOWN` | True | — |

---

## Dropbox (v2.0.0)

- **Package:** `@puchoaistudio/tool-dropbox`
- **Version:** `2.0.0`
- **Categories:** CONTENT_AND_FILES
- **Description:** Cloud storage and file synchronization

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** files.metadata.write, files.metadata.read, files.content.write, files.content.read

### Actions (14)

#### 1. `search_dropbox` — Search

> Search for files and folders

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Query | `SHORT_TEXT` | True | The search string. Must be at least 3 characters. |
| 2 | `path` | Path | `SHORT_TEXT` | False | The path to search in. If not specified, the search is performed from the root. |
| 3 | `max_results` | Max Results | `NUMBER` | False | The maximum number of search results to return (up to 1000). Default is 100 if not specified. |
| 4 | `order_by` | Order By | `STATIC_DROPDOWN` | False | Specified property of the order of search results. |
| 5 | `file_status` | File Status | `STATIC_DROPDOWN` | False | Restricts search to the given file status. |
| 6 | `filename_only` | Filename Only | `CHECKBOX` | False | Restricts search to only match on filenames. |
| 7 | `file_extensions` | File Extensions | `SHORT_TEXT` | False | Restricts search to only the extensions specified (comma-separated). |
| 8 | `file_categories` | File Categories | `SHORT_TEXT` | False | Restricts search to only the file categories specified (comma-separated). |
| 9 | `account_id` | Account ID | `SHORT_TEXT` | False | Restricts results to the given account id. |

**propertySettings for `search_dropbox`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "path": { "type": "MANUAL" },
  "max_results": { "type": "MANUAL" },
  "order_by": { "type": "MANUAL" },
  "file_status": { "type": "MANUAL" },
  "filename_only": { "type": "MANUAL" },
  "file_extensions": { "type": "MANUAL" },
  "file_categories": { "type": "MANUAL" },
  "account_id": { "type": "MANUAL" }
}
```

#### 2. `create_new_dropbox_text_file` — Create New Text File

> Create a new text file from text input

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the new folder e.g. /Homework/math |
| 2 | `text` | Text | `LONG_TEXT` | True | The text to write into the file. |
| 3 | `autorename` | Autorename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the folder to avoid the conflict. The default for th... |
| 4 | `mute` | Mute | `CHECKBOX` | False | Normally, users are made aware of any file modifications in their Dropbox account via notifications in the client sof... |
| 5 | `strict_conflict` | Strict conflict | `CHECKBOX` | False | Be more strict about how each WriteMode detects conflict. For example, always return a conflict error when mode = Wri... |

**propertySettings for `create_new_dropbox_text_file`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "mute": { "type": "MANUAL" },
  "strict_conflict": { "type": "MANUAL" }
}
```

#### 3. `upload_dropbox_file` — Upload file

> Upload a file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path where the file should be saved (e.g. /folder1/file.txt) |
| 2 | `file` | File | `FILE` | True | The file URL or base64 to upload |
| 3 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, as determined by mode, have the Dropbox server try to autorename the file to avoid conflict. |
| 4 | `mute` | Mute | `CHECKBOX` | False | Normally, users are made aware of any file modifications in their Dropbox account via notifications in the client sof... |
| 5 | `strict_conflict` | Strict conflict | `CHECKBOX` | False | Be more strict about how each WriteMode detects conflict. For example, always return a conflict error when mode = Wri... |

**propertySettings for `upload_dropbox_file`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "mute": { "type": "MANUAL" },
  "strict_conflict": { "type": "MANUAL" }
}
```

#### 4. `downloadFile` — Download File

> Download a File from Dropbox

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the file (e.g. /folder1/file.txt) |

**propertySettings for `downloadFile`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" }
}
```

#### 5. `get_dropbox_file_link` — Get temporary file link

> Get a temporary file link

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the file (e.g. /folder1/file.txt) |

**propertySettings for `get_dropbox_file_link`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" }
}
```

#### 6. `delete_dropbox_file` — Delete file

> Delete a file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the file to be deleted (e.g. /folder1/file.txt) |

**propertySettings for `delete_dropbox_file`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" }
}
```

#### 7. `move_dropbox_file` — Move file

> Move a file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from_path` | From Path | `SHORT_TEXT` | True | The current path of the file (e.g. /folder1/oldfile.txt) |
| 2 | `to_path` | To Path | `SHORT_TEXT` | True | The new path for the file (e.g. /folder2/newfile.txt) |
| 3 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the file to avoid conflict. |
| 4 | `allow_ownership_transfer` | Allow Ownership Transfer | `CHECKBOX` | False | Allows moves by owner even if it would result in an ownership transfer. |

**propertySettings for `move_dropbox_file`:**
```json
"propertySettings": {
  "from_path": { "type": "MANUAL" },
  "to_path": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "allow_ownership_transfer": { "type": "MANUAL" }
}
```

#### 8. `copy_dropbox_file` — Copy file

> Copy a file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from_path` | From Path | `SHORT_TEXT` | True | The source path of the file (e.g. /folder1/sourcefile.txt) |
| 2 | `to_path` | To Path | `SHORT_TEXT` | True | The destination path for the copied (e.g. /folder2/destinationfile.txt) |
| 3 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the file to avoid conflict. |
| 4 | `allow_ownership_transfer` | Allow Ownership Transfer | `CHECKBOX` | False | Allows copy by owner even if it would result in an ownership transfer. |

**propertySettings for `copy_dropbox_file`:**
```json
"propertySettings": {
  "from_path": { "type": "MANUAL" },
  "to_path": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "allow_ownership_transfer": { "type": "MANUAL" }
}
```

#### 9. `create_new_dropbox_folder` — Create New Folder

> Create a new empty folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the new folder e.g. /Homework/math |
| 2 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the folder to avoid the conflict. The default for th... |

**propertySettings for `create_new_dropbox_folder`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" }
}
```

#### 10. `delete_dropbox_folder` — Delete folder

> Delete a folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the folder to be deleted (e.g. /folder1) |

**propertySettings for `delete_dropbox_folder`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" }
}
```

#### 11. `move_dropbox_folder` — Move folder

> Move a folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from_path` | From Path | `SHORT_TEXT` | True | The current path of the folder (e.g. /folder1/sourceFolder) |
| 2 | `to_path` | To Path | `SHORT_TEXT` | True | The new path for the folder (e.g. /folder2/destinationFolder) |
| 3 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the folder to avoid conflict. |
| 4 | `allow_ownership_transfer` | Allow Ownership Transfer | `CHECKBOX` | False | Allows moves by owner even if it would result in an ownership transfer. |

**propertySettings for `move_dropbox_folder`:**
```json
"propertySettings": {
  "from_path": { "type": "MANUAL" },
  "to_path": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "allow_ownership_transfer": { "type": "MANUAL" }
}
```

#### 12. `copy_dropbox_folder` — Copy folder

> Copy a folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `from_path` | From Path | `SHORT_TEXT` | True | The source path of the folder (e.g. /folder1/sourceFolder) |
| 2 | `to_path` | To Path | `SHORT_TEXT` | True | The destination path for the copied folder (e.g. /folder2/destinationFolder) |
| 3 | `autorename` | Auto Rename | `CHECKBOX` | False | If there's a conflict, have the Dropbox server try to autorename the folder to avoid conflict. |
| 4 | `allow_ownership_transfer` | Allow Ownership Transfer | `CHECKBOX` | False | Allows copy by owner even if it would result in an ownership transfer. |

**propertySettings for `copy_dropbox_folder`:**
```json
"propertySettings": {
  "from_path": { "type": "MANUAL" },
  "to_path": { "type": "MANUAL" },
  "autorename": { "type": "MANUAL" },
  "allow_ownership_transfer": { "type": "MANUAL" }
}
```

#### 13. `list_dropbox_folder` — List a folder

> List the contents of a folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `path` | Path | `SHORT_TEXT` | True | The path of the folder to be listed (e.g. /folder1). Use an empty string for the root folder. |
| 2 | `recursive` | Recursive | `CHECKBOX` | False | If set to true, the list folder operation will be applied recursively to all subfolders and the response will contain... |
| 3 | `limit` | Limit | `NUMBER` | False | The maximum number of results to return (between 1 and 2000). Default is 2000 if not specified. |

**propertySettings for `list_dropbox_folder`:**
```json
"propertySettings": {
  "path": { "type": "MANUAL" },
  "recursive": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 14. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

---

## Google Calendar (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-calendar`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Get organized and stay on schedule

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/calendar.events, https://www.googleapis.com/auth/calendar.readonly, https://www.googleapis.com/auth/calendar, https://www.googleapis.com/auth/calendar.settings.readonly

### Actions (13)

#### 1. `google-calendar-add-attendees` — Add Attendees to Event

> Add one or more person to existing event.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `eventId` | Event ID | `SHORT_TEXT` | True | — |
| 3 | `attendees` | Attendees | `ARRAY` | True | Emails of the attendees (guests) |

**propertySettings for `google-calendar-add-attendees`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "eventId": { "type": "MANUAL" },
  "attendees": { "type": "MANUAL" }
}
```

#### 2. `create_google_calendar` — Create Calendar

> Create a new Google Calendar with custom settings

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `summary` | Calendar Name | `SHORT_TEXT` | True | The name/title of the calendar |
| 2 | `description` | Description | `LONG_TEXT` | False | Description of the calendar |
| 3 | `location` | Location | `SHORT_TEXT` | False | Geographic location of the calendar (e.g., "San Francisco, CA") |
| 4 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the calendar (e.g., "America/New_York", "Europe/London") |
| 5 | `colorId` | Color | `DROPDOWN` | False | — |
| 6 | `default_reminders_enabled` | Enable Default Reminders | `CHECKBOX` | False | Whether to set default reminders for events in this calendar |
| 7 | `default_reminder_popup_minutes` | Default Popup Reminder (minutes) | `NUMBER` | False | Default minutes before event to show popup reminder |
| 8 | `default_reminder_email_minutes` | Default Email Reminder (minutes) | `NUMBER` | False | Default minutes before event to send email reminder |
| 9 | `notification_email_enabled` | Enable Email Notifications | `CHECKBOX` | False | Whether to send email notifications for calendar events |
| 10 | `notification_popup_enabled` | Enable Popup Notifications | `CHECKBOX` | False | Whether to show popup notifications for calendar events |
| 11 | `conference_properties_enabled` | Enable Conference Properties | `CHECKBOX` | False | Whether to allow conference creation in events |
| 12 | `conference_google_meet` | Allow Google Meet | `CHECKBOX` | False | Whether to allow Google Meet conferences |
| 13 | `conference_addon` | Allow Add-on Conferences | `CHECKBOX` | False | Whether to allow add-on conference solutions |
| 14 | `selected` | Selected by Default | `CHECKBOX` | False | Whether this calendar should be selected by default in the UI |
| 15 | `hidden` | Hidden | `CHECKBOX` | False | Whether this calendar should be hidden from the UI |
| 16 | `access_role` | Default Access Role | `STATIC_DROPDOWN` | False | Default access role for the calendar |

**propertySettings for `create_google_calendar`:**
```json
"propertySettings": {
  "summary": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "location": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "colorId": { "type": "MANUAL" },
  "default_reminders_enabled": { "type": "MANUAL" },
  "default_reminder_popup_minutes": { "type": "MANUAL" },
  "default_reminder_email_minutes": { "type": "MANUAL" },
  "notification_email_enabled": { "type": "MANUAL" },
  "notification_popup_enabled": { "type": "MANUAL" },
  "conference_properties_enabled": { "type": "MANUAL" },
  "conference_google_meet": { "type": "MANUAL" },
  "conference_addon": { "type": "MANUAL" },
  "selected": { "type": "MANUAL" },
  "hidden": { "type": "MANUAL" },
  "access_role": { "type": "MANUAL" }
}
```

#### 3. `create_quick_event` — Create Quick Event

> Add Quick Calendar Event

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `text` | Summary | `LONG_TEXT` | True | The text describing the event to be created |
| 3 | `send_updates` | Send Updates | `STATIC_DROPDOWN` | False | Guests who should receive notifications about the creation of the new event. |

**propertySettings for `create_quick_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "send_updates": { "type": "MANUAL" }
}
```

#### 4. `create_google_calendar_event` — Create Event

> Add Event

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `title` | Title of the event | `SHORT_TEXT` | True | — |
| 3 | `start_date_time` | Start date time of the event | `DATE_TIME` | True | — |
| 4 | `end_date_time` | End date time of the event | `DATE_TIME` | False | By default it'll be 30 min post start time |
| 5 | `location` | Location | `SHORT_TEXT` | False | — |
| 6 | `description` | Description | `LONG_TEXT` | False | Description of the event. You can use HTML tags here. |
| 7 | `colorId` | Color | `DROPDOWN` | False | — |
| 8 | `attendees` | Attendees | `ARRAY` | False | Emails of the attendees (guests) |
| 9 | `guests_can_modify` | Guests can modify | `CHECKBOX` | False | — |
| 10 | `guests_can_invite_others` | Guests can invite others | `CHECKBOX` | False | — |
| 11 | `guests_can_see_other_guests` | Guests can see other guests | `CHECKBOX` | False | — |
| 12 | `send_notifications` | Send Notifications | `STATIC_DROPDOWN` | True | — |

**propertySettings for `create_google_calendar_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "start_date_time": { "type": "MANUAL" },
  "end_date_time": { "type": "MANUAL" },
  "location": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "colorId": { "type": "MANUAL" },
  "attendees": { "type": "MANUAL" },
  "guests_can_modify": { "type": "MANUAL" },
  "guests_can_invite_others": { "type": "MANUAL" },
  "guests_can_see_other_guests": { "type": "MANUAL" },
  "send_notifications": { "type": "MANUAL" }
}
```

#### 5. `create_detailed_google_calendar_event` — Create Detailed Event

> Create a detailed event with advanced options like recurrence, reminders, conference data, and more

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `title` | Event Title | `SHORT_TEXT` | True | The title/summary of the event |
| 3 | `description` | Description | `LONG_TEXT` | False | Description of the event. You can use HTML tags here. |
| 4 | `location` | Location | `SHORT_TEXT` | False | Location of the event |
| 5 | `start_date_time` | Start Date & Time | `DATE_TIME` | True | When the event starts |
| 6 | `end_date_time` | End Date & Time | `DATE_TIME` | False | When the event ends. If not specified, will be 30 minutes after start time. |
| 7 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the event (e.g., "America/New_York", "Europe/London") |
| 8 | `all_day` | All Day Event | `CHECKBOX` | False | Whether this is an all-day event |
| 9 | `colorId` | Color | `DROPDOWN` | False | — |
| 10 | `attendees` | Attendees | `ARRAY` | False | Email addresses of attendees |
| 11 | `attendees_optional` | Optional Attendees | `ARRAY` | False | Email addresses of optional attendees |
| 12 | `guests_can_modify` | Guests Can Modify Event | `CHECKBOX` | False | Whether guests can modify the event |
| 13 | `guests_can_invite_others` | Guests Can Invite Others | `CHECKBOX` | False | Whether guests can invite other people |
| 14 | `guests_can_see_other_guests` | Guests Can See Other Guests | `CHECKBOX` | False | Whether guests can see other guests |
| 15 | `anyone_can_add_self` | Anyone Can Add Self | `CHECKBOX` | False | Whether anyone can add themselves to the event |
| 16 | `send_notifications` | Send Notifications | `STATIC_DROPDOWN` | True | Who should receive notifications about this event |
| 17 | `visibility` | Event Visibility | `STATIC_DROPDOWN` | False | Who can see this event |
| 18 | `transparency` | Transparency | `STATIC_DROPDOWN` | False | Whether the event blocks time on the calendar |
| 19 | `recurrence_enabled` | Enable Recurrence | `CHECKBOX` | False | Whether this event should repeat |
| 20 | `recurrence_frequency` | Recurrence Frequency | `STATIC_DROPDOWN` | False | How often the event should repeat |
| 21 | `recurrence_interval` | Recurrence Interval | `NUMBER` | False | Interval between recurrences (e.g., every 2 weeks) |
| 22 | `recurrence_count` | Number of Occurrences | `NUMBER` | False | How many times the event should repeat (leave empty for no end) |
| 23 | `recurrence_until` | Recur Until | `DATE_TIME` | False | Date until which the event should repeat (leave empty for no end) |
| 24 | `recurrence_by_day` | Recur on Days | `ARRAY` | False | Days of the week for weekly recurrence (e.g., ["MO", "WE", "FR"]) |
| 25 | `reminders_use_default` | Use Default Reminders | `CHECKBOX` | False | Whether to use the calendar's default reminders |
| 26 | `reminder_popup_minutes` | Popup Reminder (minutes before) | `NUMBER` | False | Minutes before event to show popup reminder |
| 27 | `reminder_email_minutes` | Email Reminder (minutes before) | `NUMBER` | False | Minutes before event to send email reminder |
| 28 | `conference_enabled` | Enable Video Conference | `CHECKBOX` | False | Whether to add video conference to the event |
| 29 | `conference_type` | Conference Type | `STATIC_DROPDOWN` | False | Type of video conference to create |
| 30 | `extended_properties_private` | Private Extended Properties | `JSON` | False | Private custom properties for the event (JSON object) |
| 31 | `extended_properties_shared` | Shared Extended Properties | `JSON` | False | Shared custom properties for the event (JSON object) |
| 32 | `source_url` | Source URL | `SHORT_TEXT` | False | URL of the source of this event |
| 33 | `source_title` | Source Title | `SHORT_TEXT` | False | Title of the source of this event |

**propertySettings for `create_detailed_google_calendar_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "location": { "type": "MANUAL" },
  "start_date_time": { "type": "MANUAL" },
  "end_date_time": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "all_day": { "type": "MANUAL" },
  "colorId": { "type": "MANUAL" },
  "attendees": { "type": "MANUAL" },
  "attendees_optional": { "type": "MANUAL" },
  "guests_can_modify": { "type": "MANUAL" },
  "guests_can_invite_others": { "type": "MANUAL" },
  "guests_can_see_other_guests": { "type": "MANUAL" },
  "anyone_can_add_self": { "type": "MANUAL" },
  "send_notifications": { "type": "MANUAL" },
  "visibility": { "type": "MANUAL" },
  "transparency": { "type": "MANUAL" },
  "recurrence_enabled": { "type": "MANUAL" },
  "recurrence_frequency": { "type": "MANUAL" },
  "recurrence_interval": { "type": "MANUAL" },
  "recurrence_count": { "type": "MANUAL" },
  "recurrence_until": { "type": "MANUAL" },
  "recurrence_by_day": { "type": "MANUAL" },
  "reminders_use_default": { "type": "MANUAL" },
  "reminder_popup_minutes": { "type": "MANUAL" },
  "reminder_email_minutes": { "type": "MANUAL" },
  "conference_enabled": { "type": "MANUAL" },
  "conference_type": { "type": "MANUAL" },
  "extended_properties_private": { "type": "MANUAL" },
  "extended_properties_shared": { "type": "MANUAL" },
  "source_url": { "type": "MANUAL" },
  "source_title": { "type": "MANUAL" }
}
```

#### 6. `retrieve_event_by_id` — Retrieve Event by ID

> Retrieve a specific Google Calendar event by its ID with detailed information

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `event_id` | Event ID | `SHORT_TEXT` | True | The unique identifier of the event to retrieve |
| 3 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the event (e.g., "America/New_York", "Europe/London"). If not specified, uses the calendar's default tim... |
| 4 | `always_include_email` | Always Include Email | `CHECKBOX` | False | Whether to always include a value in the email field for the organizer, creator and attendees, even if no real email ... |
| 5 | `max_attendees` | Maximum Attendees | `NUMBER` | False | Maximum number of attendees to include in the response. If there are more than the specified number of attendees, onl... |
| 6 | `single_events` | Single Events | `CHECKBOX` | False | Whether to expand recurring events into instances and only return single one-off events and instances of recurring ev... |
| 7 | `show_deleted` | Show Deleted | `CHECKBOX` | False | Whether to include deleted events in the result |
| 8 | `show_hidden_invitations` | Show Hidden Invitations | `CHECKBOX` | False | Whether to include hidden invitations in the result |

**propertySettings for `retrieve_event_by_id`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "event_id": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "always_include_email": { "type": "MANUAL" },
  "max_attendees": { "type": "MANUAL" },
  "single_events": { "type": "MANUAL" },
  "show_deleted": { "type": "MANUAL" },
  "show_hidden_invitations": { "type": "MANUAL" }
}
```

#### 7. `find_event` — Find Event

> Find Google Calendar events using advanced search criteria including text, dates, attendees, location, and more

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `search_text` | Search Text | `SHORT_TEXT` | False | Search for events containing this text in title, description, or location |
| 3 | `start_date` | Start Date | `DATE_TIME` | False | Find events starting from this date/time |
| 4 | `end_date` | End Date | `DATE_TIME` | False | Find events ending before this date/time |
| 5 | `event_types` | Event Types | `STATIC_MULTI_SELECT_DROPDOWN` | False | Filter by event types |
| 6 | `attendee_email` | Attendee Email | `SHORT_TEXT` | False | Find events where this person is an attendee |
| 7 | `organizer_email` | Organizer Email | `SHORT_TEXT` | False | Find events organized by this person |
| 8 | `location_contains` | Location Contains | `SHORT_TEXT` | False | Find events with location containing this text |
| 9 | `event_status` | Event Status | `STATIC_DROPDOWN` | False | Filter by event status |
| 10 | `single_events` | Expand Recurring Events | `CHECKBOX` | False | Whether to expand recurring events into instances |
| 11 | `show_deleted` | Show Deleted Events | `CHECKBOX` | False | Whether to include deleted events in results |
| 12 | `show_hidden_invitations` | Show Hidden Invitations | `CHECKBOX` | False | Whether to include hidden invitations |
| 13 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for date/time formatting (e.g., "America/New_York") |
| 14 | `max_results` | Maximum Results | `NUMBER` | False | Maximum number of events to return (1-2500) |
| 15 | `order_by` | Order By | `STATIC_DROPDOWN` | False | How to order the results. Note: "Start Time" and "Updated Time" ordering are not available when using text search. "U... |
| 16 | `page_token` | Page Token | `SHORT_TEXT` | False | Token for pagination (for getting next page of results) |

**propertySettings for `find_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "search_text": { "type": "MANUAL" },
  "start_date": { "type": "MANUAL" },
  "end_date": { "type": "MANUAL" },
  "event_types": { "type": "MANUAL" },
  "attendee_email": { "type": "MANUAL" },
  "organizer_email": { "type": "MANUAL" },
  "location_contains": { "type": "MANUAL" },
  "event_status": { "type": "MANUAL" },
  "single_events": { "type": "MANUAL" },
  "show_deleted": { "type": "MANUAL" },
  "show_hidden_invitations": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "max_results": { "type": "MANUAL" },
  "order_by": { "type": "MANUAL" },
  "page_token": { "type": "MANUAL" }
}
```

#### 8. `find_multiple_events` — Find Multiple Events

> Find multiple Google Calendar events using various search criteria with bulk processing and structured results

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_ids` | Calendar IDs | `ARRAY` | False | List of calendar IDs to search in (leave empty to search all accessible calendars) |
| 2 | `search_criteria` | Search Criteria | `JSON` | False | JSON object with search criteria. Can include: search_text, start_date, end_date, event_types, attendee_email, organi... |
| 3 | `search_scenarios` | Search Scenarios | `ARRAY` | False | Array of different search scenarios to execute. Each scenario should be a JSON object with search criteria. |
| 4 | `date_range_type` | Date Range Type | `STATIC_DROPDOWN` | False | Type of date range to use for search |
| 5 | `event_type_filters` | Event Type Filters | `STATIC_MULTI_SELECT_DROPDOWN` | False | Filter events by type |
| 6 | `status_filters` | Status Filters | `STATIC_MULTI_SELECT_DROPDOWN` | False | Filter events by status |
| 7 | `attendee_emails` | Attendee Emails | `ARRAY` | False | Array of attendee emails to search for |
| 8 | `organizer_emails` | Organizer Emails | `ARRAY` | False | Array of organizer emails to search for |
| 9 | `location_keywords` | Location Keywords | `ARRAY` | False | Array of location keywords to search for |
| 10 | `expand_recurring` | Expand Recurring Events | `CHECKBOX` | False | Whether to expand recurring events into instances |
| 11 | `include_deleted` | Include Deleted Events | `CHECKBOX` | False | Whether to include deleted events in results |
| 12 | `include_hidden` | Include Hidden Invitations | `CHECKBOX` | False | Whether to include hidden invitations |
| 13 | `max_results_per_search` | Max Results Per Search | `NUMBER` | False | Maximum number of events to return per search (1-2500) |
| 14 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for date/time formatting (e.g., "America/New_York") |
| 15 | `group_by_calendar` | Group Results by Calendar | `CHECKBOX` | False | Whether to group results by calendar |
| 16 | `include_summary` | Include Summary Statistics | `CHECKBOX` | False | Whether to include summary statistics in results |

**propertySettings for `find_multiple_events`:**
```json
"propertySettings": {
  "calendar_ids": { "type": "MANUAL" },
  "search_criteria": { "type": "MANUAL" },
  "search_scenarios": { "type": "MANUAL" },
  "date_range_type": { "type": "MANUAL" },
  "event_type_filters": { "type": "MANUAL" },
  "status_filters": { "type": "MANUAL" },
  "attendee_emails": { "type": "MANUAL" },
  "organizer_emails": { "type": "MANUAL" },
  "location_keywords": { "type": "MANUAL" },
  "expand_recurring": { "type": "MANUAL" },
  "include_deleted": { "type": "MANUAL" },
  "include_hidden": { "type": "MANUAL" },
  "max_results_per_search": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "group_by_calendar": { "type": "MANUAL" },
  "include_summary": { "type": "MANUAL" }
}
```

#### 9. `find_or_create_event` — Find or Create Event

> Find an existing Google Calendar event by criteria, or create a new one if none exists. Prevents duplicate events and ensures data consistency.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar ID | `SHORT_TEXT` | False | Calendar ID where to search/create the event (default: primary) |
| 2 | `search_criteria` | Search Criteria | `JSON` | True | JSON object with criteria to search for existing events. Must include at least one of: summary, start_date, end_date,... |
| 3 | `search_time_window` | Search Time Window (minutes) | `NUMBER` | False | Time window in minutes to search around the event start time for duplicates |
| 4 | `exact_match_required` | Require Exact Match | `CHECKBOX` | False | Whether to require exact matches for all search criteria (if false, partial matches are allowed) |
| 5 | `event_summary` | Event Summary | `SHORT_TEXT` | True | Title/summary of the event to create (if not found) |
| 6 | `event_description` | Event Description | `LONG_TEXT` | False | Description of the event to create (if not found) |
| 7 | `event_location` | Event Location | `SHORT_TEXT` | False | Location of the event to create (if not found) |
| 8 | `start_date_time` | Start Date & Time | `DATE_TIME` | True | Start date and time of the event to create (if not found) |
| 9 | `end_date_time` | End Date & Time | `DATE_TIME` | True | End date and time of the event to create (if not found) |
| 10 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the event (e.g., "America/New_York") |
| 11 | `attendee_emails` | Attendee Emails | `ARRAY` | False | Array of attendee email addresses |
| 12 | `optional_attendee_emails` | Optional Attendee Emails | `ARRAY` | False | Array of optional attendee email addresses |
| 13 | `event_visibility` | Event Visibility | `STATIC_DROPDOWN` | False | Visibility of the event |
| 14 | `event_transparency` | Event Transparency | `STATIC_DROPDOWN` | False | Whether the event blocks time on the calendar |
| 15 | `guests_can_modify` | Guests Can Modify | `CHECKBOX` | False | Whether guests can modify the event |
| 16 | `guests_can_invite_others` | Guests Can Invite Others | `CHECKBOX` | False | Whether guests can invite other people |
| 17 | `guests_can_see_other_guests` | Guests Can See Other Guests | `CHECKBOX` | False | Whether guests can see other guests |
| 18 | `anyone_can_add_self` | Anyone Can Add Self | `CHECKBOX` | False | Whether anyone can add themselves to the event |
| 19 | `add_conference` | Add Conference | `CHECKBOX` | False | Whether to add a conference (Google Meet) to the event |
| 20 | `conference_type` | Conference Type | `STATIC_DROPDOWN` | False | Type of conference to add |
| 21 | `use_default_reminders` | Use Default Reminders | `CHECKBOX` | False | Whether to use default calendar reminders |
| 22 | `custom_reminders` | Custom Reminders | `JSON` | False | JSON array of custom reminders. Each reminder should have "method" (email/popup) and "minutes" fields |
| 23 | `private_properties` | Private Extended Properties | `JSON` | False | JSON object with private extended properties (key-value pairs) |
| 24 | `shared_properties` | Shared Extended Properties | `JSON` | False | JSON object with shared extended properties (key-value pairs) |
| 25 | `source_title` | Source Title | `SHORT_TEXT` | False | Title of the source that created this event |
| 26 | `source_url` | Source URL | `SHORT_TEXT` | False | URL of the source that created this event |
| 27 | `update_existing` | Update Existing Event | `CHECKBOX` | False | Whether to update existing event if found (instead of just returning it) |
| 28 | `return_detailed_info` | Return Detailed Information | `CHECKBOX` | False | Whether to return detailed information about the action taken |

**propertySettings for `find_or_create_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "search_criteria": { "type": "MANUAL" },
  "search_time_window": { "type": "MANUAL" },
  "exact_match_required": { "type": "MANUAL" },
  "event_summary": { "type": "MANUAL" },
  "event_description": { "type": "MANUAL" },
  "event_location": { "type": "MANUAL" },
  "start_date_time": { "type": "MANUAL" },
  "end_date_time": { "type": "MANUAL" },
  "timezone": { "type": "MANUAL" },
  "attendee_emails": { "type": "MANUAL" },
  "optional_attendee_emails": { "type": "MANUAL" },
  "event_visibility": { "type": "MANUAL" },
  "event_transparency": { "type": "MANUAL" },
  "guests_can_modify": { "type": "MANUAL" },
  "guests_can_invite_others": { "type": "MANUAL" },
  "guests_can_see_other_guests": { "type": "MANUAL" },
  "anyone_can_add_self": { "type": "MANUAL" },
  "add_conference": { "type": "MANUAL" },
  "conference_type": { "type": "MANUAL" },
  "use_default_reminders": { "type": "MANUAL" },
  "custom_reminders": { "type": "MANUAL" },
  "private_properties": { "type": "MANUAL" },
  "shared_properties": { "type": "MANUAL" },
  "source_title": { "type": "MANUAL" },
  "source_url": { "type": "MANUAL" },
  "update_existing": { "type": "MANUAL" },
  "return_detailed_info": { "type": "MANUAL" }
}
```

#### 10. `google_calendar_get_events` — Get all Events

> Get Events

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `event_types` | Event types | `STATIC_MULTI_SELECT_DROPDOWN` | True | Select event types |
| 3 | `search` | Search Term | `SHORT_TEXT` | False | — |
| 4 | `start_date` | Date from | `DATE_TIME` | False | — |
| 5 | `end_date` | Date to | `DATE_TIME` | False | — |
| 6 | `singleEvents` | Expand Recurring Event? | `CHECKBOX` | True | Whether to expand recurring events into instances and only return single one-off events and instances of recurring ev... |

**propertySettings for `google_calendar_get_events`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "event_types": { "type": "MANUAL" },
  "search": { "type": "MANUAL" },
  "start_date": { "type": "MANUAL" },
  "end_date": { "type": "MANUAL" },
  "singleEvents": { "type": "MANUAL" }
}
```

#### 11. `update_event` — Update Event

> Updates an event in Google Calendar.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `eventId` | Event ID | `SHORT_TEXT` | True | — |
| 3 | `title` | Title of the event | `SHORT_TEXT` | False | — |
| 4 | `start_date_time` | Start date time of the event | `DATE_TIME` | False | — |
| 5 | `end_date_time` | End date time of the event | `DATE_TIME` | False | — |
| 6 | `location` | Location | `SHORT_TEXT` | False | — |
| 7 | `description` | Description | `LONG_TEXT` | False | Description of the event. You can use HTML tags here. |
| 8 | `colorId` | Color | `DROPDOWN` | False | — |
| 9 | `attendees` | Attendees | `ARRAY` | False | Emails of the attendees (guests) |
| 10 | `guests_can_modify` | Guests can modify | `CHECKBOX` | False | — |
| 11 | `guests_can_invite_others` | Guests can invite others | `CHECKBOX` | False | — |
| 12 | `guests_can_see_other_guests` | Guests can see other guests | `CHECKBOX` | False | — |

**propertySettings for `update_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "eventId": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "start_date_time": { "type": "MANUAL" },
  "end_date_time": { "type": "MANUAL" },
  "location": { "type": "MANUAL" },
  "description": { "type": "MANUAL" },
  "colorId": { "type": "MANUAL" },
  "attendees": { "type": "MANUAL" },
  "guests_can_modify": { "type": "MANUAL" },
  "guests_can_invite_others": { "type": "MANUAL" },
  "guests_can_see_other_guests": { "type": "MANUAL" }
}
```

#### 12. `delete_event` — Delete Event

> Deletes an event from Google Calendar.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `eventId` | Event ID | `SHORT_TEXT` | True | — |

**propertySettings for `delete_event`:**
```json
"propertySettings": {
  "calendar_id": { "type": "MANUAL" },
  "eventId": { "type": "MANUAL" }
}
```

#### 13. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (7)

#### 1. 🔔 `event_calendar` — Event Calendar

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an event is created or updated in a specific Google Calendar.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendar_id` | Calendar | `DROPDOWN` | True | — |
| 2 | `expandRecurringEvent` | Expand Recurring Event? | `CHECKBOX` | True | If true, the trigger will activate for every occurrence of a recurring event. |

#### 2. 🔔 `new_calendar` — New Calendar

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new calendar is created in your Google account.

**Parameters:** None — this trigger fires automatically.

#### 3. 🔔 `event_ended` — Event Ended

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an event in your Google Calendar has ended.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendarId` | Calendar ID | `SHORT_TEXT` | True | The ID of the calendar to watch for ended events. Use "primary" for your main calendar. |

#### 4. 🔔 `event_started` — Event Started

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an event in your Google Calendar is about to start or has started.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendarId` | Calendar | `SHORT_TEXT` | True | The calendar to watch for events. Use "primary" for your main calendar. |
| 2 | `timeBefore` | Time Before | `NUMBER` | True | How much time before the event starts to trigger. |
| 3 | `timeUnit` | Time Before (Unit) | `STATIC_DROPDOWN` | True | The unit of time for the "Time Before" setting. |
| 4 | `searchTerm` | Search Term | `SHORT_TEXT` | False | Optional search term to filter events by title or description. |

#### 5. 🔔 `new_event` — New Event

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new event is created in your Google Calendar.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendarId` | Calendar | `SHORT_TEXT` | True | The calendar to watch for new events. Use "primary" for your main calendar. |
| 2 | `timeBefore` | Time Before | `NUMBER` | True | How much time before the event starts to trigger. |
| 3 | `timeUnit` | Time Before (Unit) | `STATIC_DROPDOWN` | True | The unit of time for the "Time Before" setting. |
| 4 | `searchTerm` | Search Term | `SHORT_TEXT` | False | Optional search term to filter events by title or description. |

#### 6. 🔔 `updated_event` — Event Updated

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an event is updated in your Google Calendar.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendarId` | Calendar ID | `SHORT_TEXT` | False | Leave blank for primary calendar, or specify another calendar ID. |

#### 7. 🔔 `new_event_matching_search` — New Event Matching Search

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new event matching your search is created in your Google Calendar.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `calendarId` | Calendar ID | `SHORT_TEXT` | True | The ID of the calendar to watch (usually "primary" for main calendar). |
| 2 | `search` | Search Query | `SHORT_TEXT` | True | Text to search for in event summary or description. |

---

## Google Contacts (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-contacts`
- **Version:** `2.0.0`
- **Categories:** SALES_AND_CRM
- **Description:** Stay connected and organized

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/contacts, https://www.googleapis.com/auth/contacts.readonly

### Actions (8)

#### 1. `create_contact` — Create Contact

> Create a contact in a Google Contacts account

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `firstName` | First Name | `SHORT_TEXT` | True | The first name of the contact |
| 2 | `middleName` | Middle Name | `SHORT_TEXT` | False | The middle name of the contact |
| 3 | `lastName` | Last Name | `SHORT_TEXT` | True | The last name of the contact |
| 4 | `jobTitle` | Job Title | `SHORT_TEXT` | False | The job title of the contact |
| 5 | `company` | Company | `SHORT_TEXT` | False | The company of the contact |
| 6 | `email` | Email | `SHORT_TEXT` | False | The email address of the contact |
| 7 | `phoneNumber` | Phone Number | `SHORT_TEXT` | False | The phone number of the contact |

**propertySettings for `create_contact`:**
```json
"propertySettings": {
  "firstName": { "type": "MANUAL" },
  "middleName": { "type": "MANUAL" },
  "lastName": { "type": "MANUAL" },
  "jobTitle": { "type": "MANUAL" },
  "company": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "phoneNumber": { "type": "MANUAL" }
}
```

#### 2. `update_contact` — Update Contact

> Update a contact in Google Contacts account.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `resourceName` | Resource Name | `SHORT_TEXT` | True | The resource name for the person, assigned by the server. An ASCII string in the form of people/{person_id}. |
| 2 | `etag` | Etag | `SHORT_TEXT` | True | The `etag` ensures contact updates only apply if the contact hasn't changed since last retrieved. |
| 3 | `updatePersonFields` | Update Field Mask | `STATIC_MULTI_SELECT_DROPDOWN` | True | A field mask to restrict which fields on the person are updated. |
| 4 | `firstName` | First Name | `SHORT_TEXT` | False | The first name of the contact |
| 5 | `middleName` | Middle Name | `SHORT_TEXT` | False | The middle name of the contact |
| 6 | `lastName` | Last Name | `SHORT_TEXT` | False | The last name of the contact |
| 7 | `jobTitle` | Job Title | `SHORT_TEXT` | False | The job title of the contact |
| 8 | `company` | Company | `SHORT_TEXT` | False | The company of the contact |
| 9 | `email` | Email | `SHORT_TEXT` | False | The email address of the contact |
| 10 | `phoneNumber` | Phone Number | `SHORT_TEXT` | False | The phone number of the contact |

**propertySettings for `update_contact`:**
```json
"propertySettings": {
  "resourceName": { "type": "MANUAL" },
  "etag": { "type": "MANUAL" },
  "updatePersonFields": { "type": "MANUAL" },
  "firstName": { "type": "MANUAL" },
  "middleName": { "type": "MANUAL" },
  "lastName": { "type": "MANUAL" },
  "jobTitle": { "type": "MANUAL" },
  "company": { "type": "MANUAL" },
  "email": { "type": "MANUAL" },
  "phoneNumber": { "type": "MANUAL" }
}
```

#### 3. `search_contact` — Search Contacts

> Search contacts in Google Contacts account.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Query | `SHORT_TEXT` | True | The plain-text query for the request.The query is used to match prefix phrases of the fields on a person. For example... |
| 2 | `readMask` | Read Mask | `STATIC_MULTI_SELECT_DROPDOWN` | True | A field mask to restrict which fields on each person are returned. |
| 3 | `pageSize` | Page Size | `NUMBER` | False | The number of results to return. Maximum 30. |

**propertySettings for `search_contact`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "readMask": { "type": "MANUAL" },
  "pageSize": { "type": "MANUAL" }
}
```

#### 4. `add_contact_to_group` — Add Contact to Group

> Add a contact to a specific group in Google Contacts

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `contactResourceName` | Contact Resource Name | `SHORT_TEXT` | True | The resource name of the contact (e.g., people/c123456789) |
| 2 | `groupResourceName` | Group Resource Name | `SHORT_TEXT` | True | The resource name of the group (e.g., contactGroups/g123456789) |

**propertySettings for `add_contact_to_group`:**
```json
"propertySettings": {
  "contactResourceName": { "type": "MANUAL" },
  "groupResourceName": { "type": "MANUAL" }
}
```

#### 5. `remove_contact_from_group` — Remove Contact from Group

> Remove a contact from a specific group in Google Contacts

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `contactResourceName` | Contact Resource Name | `SHORT_TEXT` | True | The resource name of the contact (e.g., people/c123456789) |
| 2 | `groupResourceName` | Group Resource Name | `SHORT_TEXT` | True | The resource name of the group (e.g., contactGroups/g123456789) |

**propertySettings for `remove_contact_from_group`:**
```json
"propertySettings": {
  "contactResourceName": { "type": "MANUAL" },
  "groupResourceName": { "type": "MANUAL" }
}
```

#### 6. `create_group` — Create Group

> Create a new contact group in Google Contacts

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `groupName` | Group Name | `SHORT_TEXT` | True | The name of the contact group to create |
| 2 | `description` | Description | `LONG_TEXT` | False | Optional description for the contact group |

**propertySettings for `create_group`:**
```json
"propertySettings": {
  "groupName": { "type": "MANUAL" },
  "description": { "type": "MANUAL" }
}
```

#### 7. `upload_contact_photo` — Upload Contact Photo

> Upload a photo for a contact in Google Contacts

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `contactResourceName` | Contact Resource Name | `SHORT_TEXT` | True | The resource name of the contact (e.g., people/c123456789) |
| 2 | `photoUrl` | Photo URL | `SHORT_TEXT` | False | URL of the photo to upload (must be a complete HTTP/HTTPS URL) |
| 3 | `photoFile` | Photo File | `FILE` | False | Photo file to upload (preferred method for reliability) |
| 4 | `photoDataUrl` | Photo Data URL | `SHORT_TEXT` | False | Base64 encoded photo data URL (e.g., data:image/jpeg;base64,/9j/4AAQ...) |

**propertySettings for `upload_contact_photo`:**
```json
"propertySettings": {
  "contactResourceName": { "type": "MANUAL" },
  "photoUrl": { "type": "MANUAL" },
  "photoFile": { "type": "MANUAL" },
  "photoDataUrl": { "type": "MANUAL" }
}
```

#### 8. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (3)

#### 1. 🔔 `new_contact_only` — New Contact

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is a new contact created (not updates)

**Parameters:** None — this trigger fires automatically.

#### 2. 🔔 `new_group` — New Group

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is a new contact group created

**Parameters:** None — this trigger fires automatically.

#### 3. 🔔 `new_or_updated_contact` — New Or Updated Contact

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is a new or updated contact

**Parameters:** None — this trigger fires automatically.

---

## Google Docs (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-docs`
- **Version:** `2.0.0`
- **Categories:** CONTENT_AND_FILES
- **Description:** Create and edit documents online

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/documents, https://www.googleapis.com/auth/drive.readonly, https://www.googleapis.com/auth/drive, https://www.googleapis.com/auth/documents.readonly

### Actions (10)

#### 1. `create_document` — Create Document

> Create a document on Google Docs

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Document Title | `SHORT_TEXT` | True | — |
| 2 | `body` | Document Content | `LONG_TEXT` | True | — |

**propertySettings for `create_document`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "body": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `create_document_based_on_template` — Edit template file

> Edit a template file and replace the values with the ones provided

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `template` | Destination File | `SHORT_TEXT` | True | The ID of the file to replace the values |
| 2 | `values` | Variables | `OBJECT` | True | Dont include the placeholder format "[[]]" or "{{}}", only the key name and its value |
| 3 | `images` | Images | `OBJECT` | True | Key: Image ID (get it manually from the Read File Action), Value: Image URL |
| 4 | `placeholder_format` | Placeholder Format | `STATIC_DROPDOWN` | True | Choose the format of placeholders in your template |

**propertySettings for `create_document_based_on_template`:**
```json
"propertySettings": {
  "template": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "images": { "type": "MANUAL", "schema": {} },
  "placeholder_format": { "type": "MANUAL" }
}
```

#### 3. `create_document_from_template` — Create Document From Template

> Create a new document by copying from a template and replacing placeholders

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `templateId` | Template Document ID | `SHORT_TEXT` | True | The ID of the template document to copy from |
| 2 | `newDocumentTitle` | New Document Title | `SHORT_TEXT` | True | The title for the new document |
| 3 | `folderId` | Folder ID (Optional) | `SHORT_TEXT` | False | The ID of the folder where to create the new document. Leave empty for root folder. |
| 4 | `replacePlaceholders` | Replace Placeholders | `CHECKBOX` | False | Enable to replace placeholders in the template with provided values |
| 5 | `placeholders` | Placeholder Values | `OBJECT` | False | Key-value pairs to replace placeholders. Keys should be placeholder names without brackets. |
| 6 | `placeholderFormat` | Placeholder Format | `STATIC_DROPDOWN` | False | Choose the format of placeholders in your template |
| 7 | `replaceImages` | Replace Images | `CHECKBOX` | False | Enable to replace images in the template with new URLs |
| 8 | `images` | Image Replacements | `OBJECT` | False | Key: Image ID (get it from Read Document Action), Value: New Image URL |

**propertySettings for `create_document_from_template`:**
```json
"propertySettings": {
  "templateId": { "type": "MANUAL" },
  "newDocumentTitle": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "replacePlaceholders": { "type": "MANUAL" },
  "placeholders": { "type": "MANUAL", "schema": {} },
  "placeholderFormat": { "type": "MANUAL" },
  "replaceImages": { "type": "MANUAL" },
  "images": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `create_document_from_text` — Create Document From Text

> Create a new Google Docs document from text content with formatting options

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Document Title | `SHORT_TEXT` | True | The title of the new document |
| 2 | `content` | Document Content | `LONG_TEXT` | True | The text content to add to the document |
| 3 | `folderId` | Folder ID (Optional) | `SHORT_TEXT` | False | The ID of the folder where to create the document. Leave empty for root folder. |
| 4 | `formatAsMarkdown` | Format as Markdown | `CHECKBOX` | False | Convert markdown formatting to Google Docs formatting (headers, bold, italic, etc.) |
| 5 | `includeTimestamp` | Include Creation Timestamp | `CHECKBOX` | False | Add a timestamp at the beginning of the document |

**propertySettings for `create_document_from_text`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "formatAsMarkdown": { "type": "MANUAL" },
  "includeTimestamp": { "type": "MANUAL" }
}
```

#### 5. `upload_document` — Upload Document

> Upload a document file from a local path or URL and convert it to Google Docs format. Supports file paths (e.g., C:/Users/username/file.pdf) and URLs.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `file` | Document File | `LONG_TEXT` | True | Enter a file path (Windows: C:/Users/username/file.pdf, Linux/Mac: /home/user/file.pdf) or URL (e.g., https://example... |
| 2 | `title` | Document Title (Optional) | `SHORT_TEXT` | False | Custom title for the uploaded document. If not provided, the original filename will be used. |
| 3 | `folderId` | Folder ID (Optional) | `SHORT_TEXT` | False | The ID of the folder where to store the uploaded document. Leave empty for root folder. |
| 4 | `convertToGoogleDocs` | Convert to Google Docs | `CHECKBOX` | False | Convert the uploaded file to Google Docs format. If disabled, the file will be uploaded as-is. |
| 5 | `ocrLanguage` | OCR Language (for PDFs) | `STATIC_DROPDOWN` | False | Language for OCR processing when converting PDFs with images |

**propertySettings for `upload_document`:**
```json
"propertySettings": {
  "file": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "convertToGoogleDocs": { "type": "MANUAL" },
  "ocrLanguage": { "type": "MANUAL" }
}
```

#### 6. `read_document` — Read Document

> Read a document from Google Docs

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `documentId` | Document ID | `SHORT_TEXT` | True | The ID of the document to read |

**propertySettings for `read_document`:**
```json
"propertySettings": {
  "documentId": { "type": "MANUAL" }
}
```

#### 7. `google-docs-find-document` — Find Document

> Search for document by name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `name` | Document Name | `SHORT_TEXT` | True | — |
| 2 | `folderId` | Folder | `DROPDOWN` | False | — |
| 3 | `createIfNotFound` | Create a new document if not found? | `CHECKBOX` | False | — |
| 4 | `newDocumentProps` | New Document Properties | `DYNAMIC` | False | — |

**propertySettings for `google-docs-find-document`:**
```json
"propertySettings": {
  "name": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "createIfNotFound": { "type": "MANUAL" },
  "newDocumentProps": { "type": "MANUAL", "schema": {} }
}
```

#### 8. `api_request` — API Request (Beta)

> Make a custom API request to Google Docs API with enhanced options

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `method` | HTTP Method | `STATIC_DROPDOWN` | True | The HTTP method to use for the request |
| 2 | `endpoint` | API Endpoint | `SHORT_TEXT` | True | The API endpoint (e.g., /documents, /documents/{documentId}, /documents/{documentId}:batchUpdate) |
| 3 | `documentId` | Document ID (Optional) | `SHORT_TEXT` | False | Document ID to use in the endpoint. Will replace {documentId} in the endpoint. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | False | Query parameters to include in the request URL |
| 5 | `headers` | Headers | `OBJECT` | False | Additional headers to include in the request |
| 6 | `body` | Request Body | `JSON` | False | JSON body for POST, PUT, PATCH requests |
| 7 | `includeAuth` | Include Authentication | `CHECKBOX` | False | Include OAuth2 authentication headers (recommended) |

**propertySettings for `api_request`:**
```json
"propertySettings": {
  "method": { "type": "MANUAL" },
  "endpoint": { "type": "MANUAL" },
  "documentId": { "type": "MANUAL" },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "headers": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "includeAuth": { "type": "MANUAL" }
}
```

#### 9. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

#### 10. `append_text` — Append text to google docs

> Appends text to google docs

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `text` | Text to append | `LONG_TEXT` | True | The text to append to the document |
| 2 | `documentId` | Document ID | `SHORT_TEXT` | True | The ID of the document to append text to |

**propertySettings for `append_text`:**
```json
"propertySettings": {
  "text": { "type": "MANUAL" },
  "documentId": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `new-document` — New Document

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new document is added to a specific folder(optional).

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder | `DROPDOWN` | False | — |

#### 2. 🔔 `new_document_in_folder` — New Document in Folder

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new Google Docs document is created in a specific folder.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

---

## Google Drive (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-drive`
- **Version:** `2.0.0`
- **Categories:** CONTENT_AND_FILES
- **Description:** Cloud storage and file backup

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/drive, https://www.googleapis.com/auth/drive.readonly

### Actions (30)

#### 1. `create_new_gdrive_folder` — Create new folder

> Create a new empty folder in your Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderName` | Folder name | `SHORT_TEXT` | True | The name of the new folder |
| 2 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 3 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `create_new_gdrive_folder`:**
```json
"propertySettings": {
  "folderName": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 2. `create_new_gdrive_file` — Create new file

> Create a new text file in your Google Drive from text

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File name | `SHORT_TEXT` | True | The name of the new text file |
| 2 | `text` | Text | `LONG_TEXT` | True | The text content to add to file |
| 3 | `fileType` | Content type | `STATIC_DROPDOWN` | True | Select file type |
| 4 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `create_new_gdrive_file`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" },
  "text": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 3. `upload_gdrive_file` — Upload file

> Upload a file in your Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File name | `SHORT_TEXT` | True | The name of the file |
| 2 | `file` | File | `FILE` | True | The file URL or base64 to upload |
| 3 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 4 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `upload_gdrive_file`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" },
  "file": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 4. `read-file` — Read file

> Read a selected file from google drive file

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | File ID coming from \| New File -> id \| |
| 2 | `fileName` | Destination File name | `SHORT_TEXT` | False | — |

**propertySettings for `read-file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "fileName": { "type": "MANUAL" }
}
```

#### 5. `get-file-or-folder-by-id` — Get File

> Get a file folder for files/sub-folders

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `id` | File / Folder Id | `SHORT_TEXT` | True | The Id of the file/folder to search for. |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `get-file-or-folder-by-id`:**
```json
"propertySettings": {
  "id": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 6. `list-files` — List files

> List files from a Google Drive folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder ID | `SHORT_TEXT` | True | Folder ID coming from \| New Folder -> id \| (or any other source) |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |
| 3 | `includeTrashed` | Include Trashed | `CHECKBOX` | False | Include new files that have been trashed. |
| 4 | `downloadFiles` | Download Files | `CHECKBOX` | False | Download all file contents in a list |

**propertySettings for `list-files`:**
```json
"propertySettings": {
  "folderId": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" },
  "includeTrashed": { "type": "MANUAL" },
  "downloadFiles": { "type": "MANUAL" }
}
```

#### 7. `search-folder` — Search

> Search a Google Drive folder for files/sub-folders

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `queryTerm` | Query Term | `STATIC_DROPDOWN` | True | The Query term or field of file/folder to search upon. |
| 2 | `operator` | Operator | `STATIC_DROPDOWN` | True | The operator to create criteria. |
| 3 | `query` | Value | `SHORT_TEXT` | True | Value of the field of file/folder to search for. |
| 4 | `type` | File Type | `STATIC_DROPDOWN` | False | (Optional) Choose between files and folders. |
| 5 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 6 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `search-folder`:**
```json
"propertySettings": {
  "queryTerm": { "type": "MANUAL" },
  "operator": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "type": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 8. `duplicate_file` — Duplicate File

> Duplicate a file from Google Drive. Returns the new file ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to duplicate |
| 2 | `name` | Name | `SHORT_TEXT` | True | The name of the new file |
| 3 | `folderId` | Folder ID | `SHORT_TEXT` | True | The ID of the folder where the file will be duplicated |
| 4 | `mimeType` | Duplicate as | `STATIC_DROPDOWN` | False | If left unselected the file will be duplicated as it is |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `duplicate_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "mimeType": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 9. `save_file_as_pdf` — Save Document as PDF

> Save a document as PDF in a Google Drive folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `documentId` | Document ID | `SHORT_TEXT` | True | The ID of the document to export |
| 2 | `folderId` | Folder ID | `SHORT_TEXT` | True | The ID of the folder where the file will be exported |
| 3 | `name` | Name | `SHORT_TEXT` | True | The name of the new file (do not include the extension) |
| 4 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `save_file_as_pdf`:**
```json
"propertySettings": {
  "documentId": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 10. `update_permissions` — Update permissions

> Update permissions for a file or folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File or Folder ID | `SHORT_TEXT` | True | The ID of the file or folder to update permissions for |
| 2 | `user_email` | User email | `SHORT_TEXT` | True | The email address of the user to update permissions for |
| 3 | `permission_name` | Role | `STATIC_DROPDOWN` | True | The role to grant to user. See more at: https://developers.google.com/drive/api/guides/ref-roles |
| 4 | `send_invitation_email` | Send invitation email | `CHECKBOX` | True | Send an email to the user to notify them of the new permissions |

**propertySettings for `update_permissions`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "user_email": { "type": "MANUAL" },
  "permission_name": { "type": "MANUAL" },
  "send_invitation_email": { "type": "MANUAL" }
}
```

#### 11. `delete_permissions` — Delete permissions

> Removes a role from an user for a file or folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File or Folder ID | `SHORT_TEXT` | True | The ID of the file or folder to update permissions for |
| 2 | `user_email` | User email | `SHORT_TEXT` | True | The email address of the user to update permissions for |
| 3 | `permission_name` | Role | `STATIC_DROPDOWN` | True | The role to remove from user. |

**propertySettings for `delete_permissions`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "user_email": { "type": "MANUAL" },
  "permission_name": { "type": "MANUAL" }
}
```

#### 12. `set_public_access` — Set public access

> Set public access for a file or folder

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File or Folder ID | `SHORT_TEXT` | True | The ID of the file or folder to update permissions for |

**propertySettings for `set_public_access`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" }
}
```

#### 13. `google-drive-move-file` — Move File

> Moves a file from one folder to another.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | You can use **Search Folder/File** action to retrieve ID. |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |
| 3 | `folderId` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `google-drive-move-file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" },
  "folderId": { "type": "MANUAL" }
}
```

#### 14. `delete_gdrive_file` — Delete file

> Delete permanently a file from your Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to delete |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `delete_gdrive_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 15. `trash_gdrive_file` — Trash file

> Move a file to the trash in your Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to trash |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `trash_gdrive_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 16. `copy_file` — Copy File

> Copy a file to a different location with a new name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `sourceFileId` | Source File ID | `SHORT_TEXT` | True | The ID of the file you want to copy. You can use the "Search Folder/File" action to find the file ID. |
| 2 | `newFileName` | New File Name | `SHORT_TEXT` | True | The name for the copied file |
| 3 | `destinationFolder` | Destination Folder | `DROPDOWN` | False | Select the folder where you want to copy the file to |
| 4 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `copy_file`:**
```json
"propertySettings": {
  "sourceFileId": { "type": "MANUAL" },
  "newFileName": { "type": "MANUAL" },
  "destinationFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 17. `create_file_from_text` — Create File from Text

> Create a new file in Google Drive from text content with various file types

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File Name | `SHORT_TEXT` | True | The name of the file (including extension). You can use {{trigger.responseId}} to include the trigger ID. |
| 2 | `content` | File Content | `LONG_TEXT` | True | The text content to add to the file |
| 3 | `fileType` | File Type | `STATIC_DROPDOWN` | True | Select the type of file you want to create |
| 4 | `destinationFolder` | Destination Folder | `DROPDOWN` | False | Select the folder where you want to create the file |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `create_file_from_text`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "destinationFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 18. `replace_file` — Replace File

> Replace the content of an existing file with new content while keeping the same file ID

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file you want to replace. You can use the "Search Folder/File" action to find the file ID. |
| 2 | `newContent` | New Content | `LONG_TEXT` | False | The new content to replace the existing file content |
| 3 | `newFileName` | New File Name | `SHORT_TEXT` | False | Optionally provide a new name for the file. Leave empty to keep the original name. |
| 4 | `fileType` | File Type | `STATIC_DROPDOWN` | False | Select the type of file (this will override the original file type) |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `replace_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "newContent": { "type": "MANUAL" },
  "newFileName": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 19. `add_file_sharing_preference` — Add File Sharing Preference

> Set sharing preferences for a file or folder with specific permissions

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File or Folder ID | `SHORT_TEXT` | True | The ID of the file or folder to set sharing preferences for. You can use the "Search Folder/File" action to find the ID. |
| 2 | `sharingType` | Sharing Preference | `STATIC_DROPDOWN` | True | Select how you want to share the file or folder |
| 3 | `emailAddress` | Email Address | `SHORT_TEXT` | False | The email address of the user or group to share with (required for email sharing) |
| 4 | `sendNotificationEmail` | Send Notification Email | `CHECKBOX` | False | Send an email notification to the user/group about the shared access |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `add_file_sharing_preference`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "sharingType": { "type": "MANUAL" },
  "emailAddress": { "type": "MANUAL" },
  "sendNotificationEmail": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 20. `create_shortcut` — Create Shortcut

> Create a shortcut to a file or folder in Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `targetFileId` | Target File/Folder ID | `SHORT_TEXT` | True | The ID of the file or folder you want to create a shortcut to. You can use the "Search Folder/File" action to find th... |
| 2 | `shortcutName` | Shortcut Name | `SHORT_TEXT` | False | The name for the shortcut (optional - will use original name if not provided) |
| 3 | `destinationFolder` | Destination Folder | `DROPDOWN` | False | Select the folder where you want to create the shortcut |
| 4 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `create_shortcut`:**
```json
"propertySettings": {
  "targetFileId": { "type": "MANUAL" },
  "shortcutName": { "type": "MANUAL" },
  "destinationFolder": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 21. `update_file_folder_name` — Rename File/Folder

> Rename a file or folder in Google Drive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File to Replace | `SHORT_TEXT` | True | The ID of the file or folder you want to rename. You can use the "Search Folder/File" action to find the ID. |
| 2 | `newName` | File/Folder Name | `SHORT_TEXT` | True | The new name for the file or folder |
| 3 | `renameFolder` | Rename Folder? | `CHECKBOX` | False | Check this if you are renaming a folder. Leave unchecked for files. |
| 4 | `folderOptions` | Folder Options | `STATIC_DROPDOWN` | False | Additional options when renaming folders |
| 5 | `preserveSubfolders` | Preserve Subfolders | `CHECKBOX` | False | Keep all subfolders and their contents when renaming a folder |
| 6 | `updateSharingSettings` | Update Sharing Settings | `CHECKBOX` | False | Update sharing settings for the renamed folder |
| 7 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `update_file_folder_name`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "newName": { "type": "MANUAL" },
  "renameFolder": { "type": "MANUAL" },
  "folderOptions": { "type": "MANUAL" },
  "preserveSubfolders": { "type": "MANUAL" },
  "updateSharingSettings": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 22. `api_request` — API Request (Beta)

> Make custom API requests to Google Drive (Beta)

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `method` | HTTP Method | `STATIC_DROPDOWN` | True | The HTTP method to use for the request |
| 2 | `endpoint` | API Endpoint | `SHORT_TEXT` | True | The Google Drive API endpoint (e.g., /files, /files/{fileId}, /files/{fileId}/permissions) |
| 3 | `queryParams` | Query Parameters (JSON) | `LONG_TEXT` | False | Query parameters as JSON object (e.g., {"pageSize": "10", "fields": "files(id,name)"}) |
| 4 | `requestBody` | Request Body (JSON) | `LONG_TEXT` | False | Request body as JSON (for POST, PUT, PATCH requests) |
| 5 | `includeTeamDrives` | Include Team Drives | `CHECKBOX` | False | Include files from Team Drives in the response |

**propertySettings for `api_request`:**
```json
"propertySettings": {
  "method": { "type": "MANUAL" },
  "endpoint": { "type": "MANUAL" },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "requestBody": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

#### 23. `retrieve_files` — Retrieve Files from Google Drive

> Retrieve files from Google Drive with advanced filtering and sorting options

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder (Optional) | `DROPDOWN` | False | Select a specific folder to retrieve files from, or leave empty to search all files |
| 2 | `fileType` | File Type Filter | `STATIC_DROPDOWN` | False | Filter by specific file types |
| 3 | `includeTrashed` | Include Trashed Files | `CHECKBOX` | False | Include files that have been moved to trash |
| 4 | `sortBy` | Sort By | `STATIC_DROPDOWN` | False | Sort the results by this field |
| 5 | `maxResults` | Maximum Results | `NUMBER` | False | Maximum number of files to retrieve (1-1000) |
| 6 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `retrieve_files`:**
```json
"propertySettings": {
  "parentFolder": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "includeTrashed": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 24. `find_file` — Find a File

> Find a specific file or files in Google Drive with advanced search criteria

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchType` | Search Type | `STATIC_DROPDOWN` | True | Choose how you want to search for files |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | The value to search for (file name, ID, content type, etc.) |
| 3 | `searchOperator` | Search Operator | `STATIC_DROPDOWN` | False | The operator to use for the search (only applies to name and content type searches) |
| 4 | `searchDrive` | Search in Drive | `DROPDOWN` | False | Select the drive to search in |
| 5 | `parentFolder` | Search in Folder (Optional) | `DROPDOWN` | False | Limit search to a specific folder |
| 6 | `fileType` | File Type Filter | `STATIC_DROPDOWN` | False | Filter results by file type |
| 7 | `includeTrashed` | Include Trashed Files | `CHECKBOX` | False | Include files that have been moved to trash |
| 8 | `maxResults` | Maximum Results | `NUMBER` | False | Maximum number of files to return (1-100) |
| 9 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `find_file`:**
```json
"propertySettings": {
  "searchType": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "searchOperator": { "type": "MANUAL" },
  "searchDrive": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "includeTrashed": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 25. `retrieve_file_by_id` — Retrieve File or Folder by ID

> Retrieve detailed information about a file or folder by its ID

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File or Folder ID | `SHORT_TEXT` | True | The ID of the file or folder you want to retrieve. You can get this from other Google Drive actions or from the file ... |
| 2 | `includePermissions` | Include Permissions | `CHECKBOX` | False | Include permission information for the file/folder |
| 3 | `includeRevisions` | Include Revisions | `CHECKBOX` | False | Include revision history for the file (only applies to files, not folders) |
| 4 | `includeTeamDrives` | Include Team Drives | `CHECKBOX` | False | Include files from Team Drives in the search |

**propertySettings for `retrieve_file_by_id`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "includePermissions": { "type": "MANUAL" },
  "includeRevisions": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" }
}
```

#### 26. `find_folder` — Find a Folder

> Find folders in Google Drive with specific search criteria

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchType` | Search Type | `STATIC_DROPDOWN` | True | Choose how you want to search for folders |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | The value to search for (folder name, ID, owner email, or date in YYYY-MM-DD format) |
| 3 | `searchOperator` | Search Operator | `STATIC_DROPDOWN` | False | The operator to use for the search (only applies to name searches) |
| 4 | `parentFolder` | Search in Parent Folder (Optional) | `DROPDOWN` | False | Limit search to folders within a specific parent folder |
| 5 | `includeTrashed` | Include Trashed Folders | `CHECKBOX` | False | Include folders that have been moved to trash |
| 6 | `includeSubfolders` | Include Subfolders | `CHECKBOX` | False | Search recursively in subfolders (may take longer) |
| 7 | `maxResults` | Maximum Results | `NUMBER` | False | Maximum number of folders to return (1-100) |
| 8 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `find_folder`:**
```json
"propertySettings": {
  "searchType": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "searchOperator": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "includeTrashed": { "type": "MANUAL" },
  "includeSubfolders": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 27. `find_multiple_files` — Find Multiple Files

> Find multiple files in Google Drive with advanced search and filtering options

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `searchCriteria` | Search Criteria | `STATIC_DROPDOWN` | True | Choose the primary search criteria for finding files |
| 2 | `searchValue` | Search Value | `SHORT_TEXT` | True | The value to search for (file name, content type, owner email, date in YYYY-MM-DD format, or size in bytes) |
| 3 | `searchOperator` | Search Operator | `STATIC_DROPDOWN` | False | The operator to use for the search |
| 4 | `parentFolder` | Search in Folder (Optional) | `DROPDOWN` | False | Limit search to files within a specific folder |
| 5 | `fileTypeFilter` | File Type Filter | `STATIC_DROPDOWN` | False | Filter results by specific file types |
| 6 | `includeTrashed` | Include Trashed Files | `CHECKBOX` | False | Include files that have been moved to trash |
| 7 | `sortBy` | Sort By | `STATIC_DROPDOWN` | False | Sort the results by this field |
| 8 | `maxResults` | Maximum Results | `NUMBER` | False | Maximum number of files to return (1-1000) |
| 9 | `includeFileDetails` | Include Detailed File Information | `CHECKBOX` | False | Include comprehensive file metadata (owners, permissions, etc.) |
| 10 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `find_multiple_files`:**
```json
"propertySettings": {
  "searchCriteria": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "searchOperator": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "fileTypeFilter": { "type": "MANUAL" },
  "includeTrashed": { "type": "MANUAL" },
  "sortBy": { "type": "MANUAL" },
  "maxResults": { "type": "MANUAL" },
  "includeFileDetails": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 28. `find_or_create_folder` — Find or Create Folder

> Find a folder by name and create it if it doesn't exist

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderName` | Folder Name | `SHORT_TEXT` | True | The name of the folder to find or create |
| 2 | `parentFolder` | Parent Folder (Optional) | `DROPDOWN` | False | Select the parent folder where to search/create the folder. Leave empty for root folder. |
| 3 | `createIfNotFound` | Create if Not Found | `CHECKBOX` | False | Create the folder if it doesn't exist (default: true) |
| 4 | `folderDescription` | Folder Description (Optional) | `LONG_TEXT` | False | Description for the folder (only used when creating a new folder) |
| 5 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `find_or_create_folder`:**
```json
"propertySettings": {
  "folderName": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "createIfNotFound": { "type": "MANUAL" },
  "folderDescription": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 29. `find_or_create_file` — Find or Create File

> Find a file by name and create it if it doesn't exist

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File Name | `SHORT_TEXT` | True | The name of the file to find or create (including extension) |
| 2 | `parentFolder` | Parent Folder (Optional) | `DROPDOWN` | False | Select the parent folder where to search/create the file. Leave empty for root folder. |
| 3 | `createIfNotFound` | Create if Not Found | `CHECKBOX` | False | Create the file if it doesn't exist (default: true) |
| 4 | `fileType` | File Type (for new files) | `STATIC_DROPDOWN` | False | Select the type of file to create if it doesn't exist |
| 5 | `initialContent` | Initial Content (Optional) | `LONG_TEXT` | False | Initial content for the file (only used when creating a new file) |
| 6 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

**propertySettings for `find_or_create_file`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" },
  "createIfNotFound": { "type": "MANUAL" },
  "fileType": { "type": "MANUAL" },
  "initialContent": { "type": "MANUAL" },
  "include_team_drives": { "type": "MANUAL" }
}
```

#### 30. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (4)

#### 1. 🔔 `new_file` — New File

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new file is uploaded.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |
| 3 | `include_file_content` | Include File Content | `CHECKBOX` | False | Include the file content in the output. This will increase the time taken to fetch the files and might cause issues w... |

#### 2. 🔔 `new_folder` — New Folder

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new folder is created or uploaded.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |

#### 3. 🔔 `new_file_in_folder` — New File in Folder

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new file is uploaded to a specific folder.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Folder to Monitor | `DROPDOWN` | True | Select the specific folder you want to monitor for new files |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if folders from Team Drives should be included in the results. |
| 3 | `include_file_content` | Include File Content | `CHECKBOX` | False | Include the file content in the output. This will increase the time taken to fetch the files and might cause issues w... |

#### 4. 🔔 `updated_file` — Updated File

- **Trigger Type:** `POLLING`
- **Description:** Trigger when an existing file is modified or updated.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder (Optional) | `DROPDOWN` | False | Select a specific folder to monitor, or leave empty to monitor all files |
| 2 | `include_team_drives` | Include Team Drives | `CHECKBOX` | False | Determines if files from Team Drives should be included in the results. |
| 3 | `include_file_content` | Include File Content | `CHECKBOX` | False | Include the file content in the output. This will increase the time taken to fetch the files and might cause issues w... |

---

## Google Forms (v2.0.1)

- **Package:** `@puchoaistudio/tool-google-forms`
- **Version:** `2.0.1`
- **Categories:** FORMS_AND_SURVEYS
- **Description:** Receive form responses from Google Forms

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/forms.responses.readonly, https://www.googleapis.com/auth/forms.body.readonly, https://www.googleapis.com/auth/drive.readonly

### Actions (5)

#### 1. `list_forms` — List Forms

> List all Google Forms in your Google Drive. Use this when the user wants to see available forms, find a form by name, or get a form ID to use in other actions. Optionally include forms from Team Drives. Returns form names and IDs.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Include forms from shared Team Drives in the results. |
| 2 | `search_query` | Search by Name (optional) | `SHORT_TEXT` | False | Filter forms by name. Leave empty to list all forms. |
| 3 | `max_results` | Max Results | `NUMBER` | False | Maximum number of forms to return. Defaults to 20. |

**propertySettings for `list_forms`:**
```json
"propertySettings": {
  "include_team_drives": { "type": "MANUAL" },
  "search_query": { "type": "MANUAL" },
  "max_results": { "type": "MANUAL" }
}
```

#### 2. `get_form` — Get Form

> Get the structure and details of a Google Form including its title, description, and all questions with their IDs, types, and options. Use this when the user wants to see what questions a form has, inspect form settings, or retrieve question IDs for filtering responses. Output: form metadata and full list of questions.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Determines if forms from Team Drives should be included in the results. |
| 2 | `form_id` | Form | `DROPDOWN` | True | — |

**propertySettings for `get_form`:**
```json
"propertySettings": {
  "include_team_drives": { "type": "MANUAL" },
  "form_id": { "type": "MANUAL" }
}
```

#### 3. `get_form_responses` — Get Form Responses

> Get all responses submitted to a Google Form. Use this when the user wants to read, list, view, fetch, or analyze form submissions/answers. Supports filtering by submission date range and limiting the number of results. Returns each response with its answers keyed by question ID, plus submission timestamps.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Determines if forms from Team Drives should be included in the results. |
| 2 | `form_id` | Form | `DROPDOWN` | True | — |
| 3 | `after_date` | After Date (optional) | `SHORT_TEXT` | False | Only return responses submitted after this date/time. Use ISO 8601 format, e.g. 2024-01-01T00:00:00Z. Leave empty to ... |
| 4 | `max_results` | Max Results | `NUMBER` | False | Maximum number of responses to return. Defaults to 50. |

**propertySettings for `get_form_responses`:**
```json
"propertySettings": {
  "include_team_drives": { "type": "MANUAL" },
  "form_id": { "type": "MANUAL" },
  "after_date": { "type": "MANUAL" },
  "max_results": { "type": "MANUAL" }
}
```

#### 4. `get_form_response` — Get Form Response

> Get a single specific response from a Google Form by its response ID. Use this when you already have a response ID (from a trigger or list) and need the full details of that one submission. Returns the complete response with all answers, timestamps, and respondent email if available. Prerequisite: you need the response ID — use "Get Form Responses" first if you do not have it.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Determines if forms from Team Drives should be included in the results. |
| 2 | `form_id` | Form | `DROPDOWN` | True | — |
| 3 | `response_id` | Response ID | `SHORT_TEXT` | True | The unique ID of the response to retrieve. This is returned by the "Get Form Responses" action or form triggers. |

**propertySettings for `get_form_response`:**
```json
"propertySettings": {
  "include_team_drives": { "type": "MANUAL" },
  "form_id": { "type": "MANUAL" },
  "response_id": { "type": "MANUAL" }
}
```

#### 5. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (2)

#### 1. 🔔 `new_response` — New Response

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is new response

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `form_id` | Form | `DROPDOWN` | True | — |
| 2 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Determines if forms from Team Drives should be included in the results. |

#### 2. 🔔 `new_or_updated_response` — New or Updated Form Response

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is a new response or when an existing response is updated

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `form_id` | Form | `DROPDOWN` | True | — |
| 2 | `include_team_drives` | Include Team Drive Forms | `CHECKBOX` | False | Determines if forms from Team Drives should be included in the results. |
| 3 | `trigger_question` | Trigger Question | `DROPDOWN` | False | Only trigger when a specific question has a certain answer. Leave as "Any Question" to trigger on all responses. |
| 4 | `include_response_content` | Include Response Content | `CHECKBOX` | False | Include the full response content in the output. This will increase the time taken to fetch the responses. |

---

## Google My Business (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-my-business`
- **Version:** `2.0.0`
- **Categories:** MARKETING
- **Description:** Manage your business on Google

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/business.manage

### Actions (2)

#### 1. `create-reply` — Create or Update Reply

> Create or update a reply to a review if it already exists

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `reviewName` | Review Name | `SHORT_TEXT` | True | You can find the review name from new review trigger |
| 2 | `comment` | Comment | `LONG_TEXT` | True | Comment to be added to the review |

**propertySettings for `create-reply`:**
```json
"propertySettings": {
  "reviewName": { "type": "MANUAL" },
  "comment": { "type": "MANUAL" }
}
```

#### 2. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_review` — New Review

- **Trigger Type:** `POLLING`
- **Description:** Triggers when there is new review

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `account` | Account | `DROPDOWN` | True | — |
| 2 | `location` | Location | `DROPDOWN` | True | — |

---

## Google Sheets (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-sheets`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Create, edit, and collaborate on spreadsheets online

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/spreadsheets, https://www.googleapis.com/auth/drive.readonly, https://www.googleapis.com/auth/drive

### Actions (23)

#### 1. `insert_row` — Insert Row

> Append a row of values to an existing sheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `as_string` | As String | `CHECKBOX` | False | Inserted values that are dates and formulas will be entered strings and have no effect |
| 5 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 6 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `insert_row`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "as_string": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `google-sheets-insert-multiple-rows` — Insert Multiple Rows

> Add one or more new rows in a specific spreadsheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `input_type` | Rows Input Format | `STATIC_DROPDOWN` | True | Select the format of the input values to be inserted into the sheet. |
| 5 | `values` | Values | `DYNAMIC` | True | The values to insert. |
| 6 | `overwrite` | Overwrite Existing Data? | `CHECKBOX` | False | Enable this option to replace all existing data in the sheet with new data from your input. This will clear any extra... |
| 7 | `check_for_duplicate` | Avoid Duplicates? | `CHECKBOX` | False | Enable this option to check for duplicate values before inserting data into the sheet. Only unique rows will be added... |
| 8 | `check_for_duplicate_column` | Duplicate Value Column | `DYNAMIC` | False | The column to check for duplicate values. |
| 9 | `as_string` | As String | `CHECKBOX` | False | Inserted values that are dates and formulas will be entered as strings and have no effect |

**propertySettings for `google-sheets-insert-multiple-rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "input_type": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "overwrite": { "type": "MANUAL" },
  "check_for_duplicate": { "type": "MANUAL" },
  "check_for_duplicate_column": { "type": "MANUAL", "schema": {} },
  "as_string": { "type": "MANUAL" }
}
```

#### 3. `delete_row` — Delete Row

> Delete a row on an existing sheet you have access to

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `rowId` | Row Number | `NUMBER` | True | The row number to remove |

**propertySettings for `delete_row`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "rowId": { "type": "MANUAL" }
}
```

#### 4. `update_row` — Update Row

> Overwrite values in an existing row

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `row_id` | Row Number | `NUMBER` | True | The row number to update |
| 5 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 6 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `update_row`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "row_id": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 5. `find_rows` — Find Rows

> Find or get rows in a Google Sheet by column name and search value

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `columnName` | The name of the column to search in | `DROPDOWN` | True | Column Name |
| 5 | `searchValue` | Search Value | `SHORT_TEXT` | False | The value to search for in the specified column. If left empty, all rows will be returned. |
| 6 | `matchCase` | Exact match | `CHECKBOX` | True | Whether to choose the rows with exact match or choose the rows that contain the search value |
| 7 | `startingRow` | Starting Row | `NUMBER` | False | The row number to start searching from |
| 8 | `numberOfRows` | Number of Rows | `NUMBER` | False | The number of rows to return ( the default is 1 if not specified ) |

**propertySettings for `find_rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "columnName": { "type": "MANUAL" },
  "searchValue": { "type": "MANUAL" },
  "matchCase": { "type": "MANUAL" },
  "startingRow": { "type": "MANUAL" },
  "numberOfRows": { "type": "MANUAL" }
}
```

#### 6. `create-spreadsheet` — Create Spreadsheet

> Creates a blank spreadsheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Title | `SHORT_TEXT` | True | The title of the new spreadsheet. |
| 2 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 3 | `folder` | Parent Folder | `DROPDOWN` | False | The folder to create the worksheet in.By default, the new worksheet is created in the root folder of drive. |

**propertySettings for `create-spreadsheet`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "includeTeamDrives": { "type": "MANUAL" },
  "folder": { "type": "MANUAL" }
}
```

#### 7. `create-worksheet` — Create Worksheet

> Create a blank worksheet with a title.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | — |
| 3 | `title` | Title | `SHORT_TEXT` | True | The title of the new worksheet. |
| 4 | `headers` | Headers | `ARRAY` | False | — |

**propertySettings for `create-worksheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} }
}
```

#### 8. `clear_sheet` — Clear Sheet

> Clears all rows on an existing sheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `is_first_row_headers` | Is First row Headers? | `CHECKBOX` | True | If the first row is headers |

**propertySettings for `clear_sheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "is_first_row_headers": { "type": "MANUAL" }
}
```

#### 9. `find_row_by_num` — Get Row

> Get a row in a Google Sheet by row number

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `rowNumber` | Row Number | `NUMBER` | True | The row number to get from the sheet |

**propertySettings for `find_row_by_num`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "rowNumber": { "type": "MANUAL" }
}
```

#### 10. `get_next_rows` — Get Many Spreadsheet Rows (Advanced)

> Get next group of rows from a Google Sheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `startRow` | Start Row | `NUMBER` | True | Which row to start from? |
| 5 | `memKey` | Memory Key | `SHORT_TEXT` | True | The key used to store the current row number in memory |
| 6 | `groupSize` | Group Size | `NUMBER` | True | The number of rows to get |

**propertySettings for `get_next_rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "startRow": { "type": "MANUAL" },
  "memKey": { "type": "MANUAL" },
  "groupSize": { "type": "MANUAL" }
}
```

#### 11. `get_all_rows` — Get All Spreadsheet Rows

> Get all rows from a Google Sheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `startRow` | Start Row | `NUMBER` | True | Which row to start from? |
| 5 | `memKey` | Memory Key | `SHORT_TEXT` | False | The key used to store the current row number in memory |
| 6 | `groupSize` | Group Size | `NUMBER` | True | The number of rows to get |

**propertySettings for `get_all_rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "startRow": { "type": "MANUAL" },
  "memKey": { "type": "MANUAL" },
  "groupSize": { "type": "MANUAL" }
}
```

#### 12. `find_spreadsheets` — Find Spreadsheet(s)

> Find spreadsheet(s) by name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheet_name` | Spreadsheet Name | `SHORT_TEXT` | True | The name of the spreadsheet(s) to find. |
| 3 | `exact_match` | Exact Match | `CHECKBOX` | False | If true, only return spreadsheets that exactly match the name. If false, return spreadsheets that contain the name. |

**propertySettings for `find_spreadsheets`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheet_name": { "type": "MANUAL" },
  "exact_match": { "type": "MANUAL" }
}
```

#### 13. `find-worksheet` — Find Worksheet(s)

> Finds a worksheet(s) by title.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | — |
| 3 | `title` | Title | `SHORT_TEXT` | True | — |
| 4 | `exact_match` | Exact Match | `CHECKBOX` | False | If true, only return worksheets that exactly match the name. If false, return worksheets that contain the name. |

**propertySettings for `find-worksheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "exact_match": { "type": "MANUAL" }
}
```

#### 14. `copy-worksheet` — Copy Worksheet

> Creates a new worksheet by copying an existing one.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet Containing the Worksheet to Copy | `DROPDOWN` | True | — |
| 3 | `sheetId` | Worksheet to Copy | `DROPDOWN` | True | — |
| 4 | `desinationSpeadsheetId` | Spreadsheet to paste in | `DROPDOWN` | True | — |

**propertySettings for `copy-worksheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "desinationSpeadsheetId": { "type": "MANUAL" }
}
```

#### 15. `update-multiple-rows` — Update Multiple Rows

> Updates multiple rows in a specific spreadsheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `values` | Values | `DYNAMIC` | True | The values to update. |
| 5 | `as_string` | As String | `CHECKBOX` | False | Inserted values that are dates and formulas will be entered as strings and have no effect |

**propertySettings for `update-multiple-rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "as_string": { "type": "MANUAL" }
}
```

#### 16. `create-column` — Create Spreadsheet Column

> Adds a new column to a spreadsheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `columnName` | Column Name | `SHORT_TEXT` | True | — |
| 5 | `columnIndex` | Column Index | `NUMBER` | False | The column index starts from 1.For example, if you want to add a column to the third column, enter 3.Ff the input is ... |

**propertySettings for `create-column`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "columnName": { "type": "MANUAL" },
  "columnIndex": { "type": "MANUAL" }
}
```

#### 17. `export_sheet` — Export Sheet

> Export a Google Sheets tab to CSV or TSV format.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `format` | Export Format | `STATIC_DROPDOWN` | True | The format to export the sheet to. |
| 5 | `returnAsText` | Return as Text | `CHECKBOX` | False | Return the exported data as text instead of a file. |

**propertySettings for `export_sheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "format": { "type": "MANUAL" },
  "returnAsText": { "type": "MANUAL" }
}
```

#### 18. `find-or-create-worksheet` — Find or Create Worksheet

> Find a worksheet by title, or create it if it does not exist.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | — |
| 3 | `title` | Worksheet Title | `SHORT_TEXT` | True | The title of the worksheet to find or create. |
| 4 | `headers` | Headers (optional) | `ARRAY` | False | Headers to add if a new worksheet is created. |

**propertySettings for `find-or-create-worksheet`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} }
}
```

#### 19. `find-or-create-row` — Find or Create Row

> Find a row by column value, or create it if it does not exist.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 5 | `search_column` | Search Column Name | `SHORT_TEXT` | True | The column name to search in (case-sensitive, must match header exactly). |
| 6 | `search_value` | Search Value | `SHORT_TEXT` | True | The value to search for in the specified column. |
| 7 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `find-or-create-row`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "search_column": { "type": "MANUAL" },
  "search_value": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 20. `insert_row_at_top` — Insert Row at Top

> Insert a row of values at the top of an existing sheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 5 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `insert_row_at_top`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 21. `clear_rows` — Clear Spreadsheet Row(s)

> Clear the contents of one or more rows in a Google Sheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `row_numbers` | Row Numbers | `ARRAY` | True | The row numbers to clear (1-based, e.g. 2 for the second row). |

**propertySettings for `clear_rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "row_numbers": { "type": "MANUAL" }
}
```

#### 22. `lookup_spreadsheet_rows` — Lookup Spreadsheet Rows (Advanced)

> Advanced lookup for rows in a Google Sheet, like VLOOKUP/XLOOKUP, with support for partial match and multiple results.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 3 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 4 | `lookupColumn` | The name of the column to search in | `DROPDOWN` | True | Column Name |
| 5 | `lookupValue` | Lookup Value | `SHORT_TEXT` | True | Value to search for in the lookup column. |
| 6 | `returnColumn` | The name of the column to search in | `DROPDOWN` | True | Column Name |
| 7 | `exactMatch` | Exact Match | `CHECKBOX` | True | Should the lookup be an exact match? |
| 8 | `returnAllMatches` | Return All Matches | `CHECKBOX` | True | Return all matching rows, not just the first. |

**propertySettings for `lookup_spreadsheet_rows`:**
```json
"propertySettings": {
  "includeTeamDrives": { "type": "MANUAL" },
  "spreadsheetId": { "type": "MANUAL" },
  "sheetId": { "type": "MANUAL" },
  "lookupColumn": { "type": "MANUAL" },
  "lookupValue": { "type": "MANUAL" },
  "returnColumn": { "type": "MANUAL" },
  "exactMatch": { "type": "MANUAL" },
  "returnAllMatches": { "type": "MANUAL" }
}
```

#### 23. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (6)

#### 1. 🔔 `googlesheets_new_row_added` — New Row Added

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new row is added to bottom of a spreadsheet.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False | Please note that there might be a delay of up to 3 minutes for the trigger to be fired, due to a delay from Google. |
| 2 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 3 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 4 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |

#### 2. 🔔 `google-sheets-new-or-updated-row` — New or Updated Row

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new row is added or modified in a spreadsheet.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False | Please note that there might be a delay of up to 3 minutes for the trigger to be fired, due to a delay from Google. |
| 2 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 3 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 4 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 5 | `trigger_column` | Trigger Column | `DROPDOWN` | False | Trigger on changes to cells in this column only.Select **All Columns** if you want the flow to trigger on changes to ... |

#### 3. 🔔 `new-spreadsheet` — New Spreadsheet

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new spreadsheet is created.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |

#### 4. 🔔 `new-worksheet` — New Worksheet

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a worksheet is created in a spreadsheet.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 2 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | — |

#### 5. 🔔 `googlesheets_new_row_added_team_drive` — New Spreadsheet Row (Team Drive)

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new row is added to the bottom of a spreadsheet in a Team Drive.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False | Please note that there might be a delay of up to 3 minutes for the trigger to be fired, due to a delay from Google. |
| 2 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 3 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 4 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |

#### 6. 🔔 `google-sheets-new-or-updated-row-team-drive` — New or Updated Spreadsheet Row (Team Drive)

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new row is added or modified in a spreadsheet in a Team Drive.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `info` | Markdown | `MARKDOWN` | False | Please note that there might be a delay of up to 3 minutes for the trigger to be fired, due to a delay from Google. |
| 2 | `includeTeamDrives` | Include Team Drive Sheets ? | `CHECKBOX` | False | Determines if sheets from Team Drives should be included in the results. |
| 3 | `spreadsheetId` | Spreadsheet | `DROPDOWN` | True | The ID of the spreadsheet to use. |
| 4 | `sheetId` | Sheet | `DROPDOWN` | True | The ID of the sheet to use. |
| 5 | `trigger_column` | Trigger Column | `DROPDOWN` | False | Trigger on changes to cells in this column only. Select **All Columns** if you want the flow to trigger on changes to... |

---

## Google Tasks (v2.0.0)

- **Package:** `@puchoaistudio/tool-google-tasks`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Task list management application

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** https://www.googleapis.com/auth/tasks

### Actions (2)

#### 1. `add_task` — Add Task

> Add a new task to a specified task list

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `tasks_list` | Tasks List | `DROPDOWN` | True | — |
| 2 | `title` | Title | `SHORT_TEXT` | True | — |
| 3 | `notes` | Notes | `LONG_TEXT` | False | — |
| 4 | `due` | Due Date | `DATE_TIME` | False | Due date of the task (YYYY-MM-DD) |
| 5 | `completed` | Completed | `CHECKBOX` | False | Mark task as completed |

**propertySettings for `add_task`:**
```json
"propertySettings": {
  "tasks_list": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "notes": { "type": "MANUAL" },
  "due": { "type": "MANUAL" },
  "completed": { "type": "MANUAL" }
}
```

#### 2. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_task` — New Task

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a task is created

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `tasks_list` | Tasks List | `DROPDOWN` | True | — |

---

## Microsoft Excel 365 (v2.0.1)

- **Package:** `@puchoaistudio/tool-microsoft-excel-365`
- **Version:** `2.0.1`
- **Categories:** PRODUCTIVITY
- **Description:** Spreadsheet software by Microsoft

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** Files.ReadWrite, offline_access

### Actions (32)

#### 1. `append_row` — Append Row to Worksheet

> Append row of values to a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 4 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `append_row`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `get_worksheets` — Get Worksheets

> Retrieve worksheets from a workbook

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook` | Workbook | `DROPDOWN` | True | — |
| 2 | `returnAll` | Return All | `CHECKBOX` | False | If checked, all worksheets will be returned |
| 3 | `limit` | Limit | `NUMBER` | False | Limit the number of worksheets returned |

**propertySettings for `get_worksheets`:**
```json
"propertySettings": {
  "workbook": { "type": "MANUAL" },
  "returnAll": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 3. `get_worksheet_rows` — Get Worksheet Rows

> Retrieve rows from a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `range` | Range | `SHORT_TEXT` | False | Range of the rows to retrieve (e.g., A2:B2) |
| 4 | `headerRow` | Header Row | `NUMBER` | False | Row number of the header |
| 5 | `firstDataRow` | First Data Row | `NUMBER` | False | Row number of the first data row |

**propertySettings for `get_worksheet_rows`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "range": { "type": "MANUAL" },
  "headerRow": { "type": "MANUAL" },
  "firstDataRow": { "type": "MANUAL" }
}
```

#### 4. `update_row` — Update Worksheet Rows

> Update a row in a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `row_number` | Row number | `NUMBER` | True | The row number to update |
| 4 | `first_row_headers` | Does the first row contain headers? | `CHECKBOX` | True | If the first row is headers |
| 5 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `update_row`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "row_number": { "type": "MANUAL" },
  "first_row_headers": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 5. `update_table_row` — Update Table Row

> Updates the data of a specific row in a table.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `row_index` | Row Index | `NUMBER` | True | The zero-based index of the row to update (0 = first data row, 1 = second, etc.). Header row is not included. |
| 5 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `update_table_row`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "row_index": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 6. `clear_worksheet` — Clear Worksheet

> Clear a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `range` | Range | `SHORT_TEXT` | False | The range in A1 notation (e.g., A2:B2) to clear in the worksheet, if not provided, clear the entire worksheet |

**propertySettings for `clear_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "range": { "type": "MANUAL" }
}
```

#### 7. `delete_worksheet` — Delete Worksheet

> Delete a worksheet in a workbook

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |

**propertySettings for `delete_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" }
}
```

#### 8. `get_workbooks` — Get Workbooks

> Retrieve a list of workbooks

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `limit` | Limit | `NUMBER` | False | Limits the number of workbooks returned, returns all workbooks if empty |

**propertySettings for `get_workbooks`:**
```json
"propertySettings": {
  "limit": { "type": "MANUAL" }
}
```

#### 9. `delete_workbook` — Delete Workbook

> Delete a workbook

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |

**propertySettings for `delete_workbook`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" }
}
```

#### 10. `add_worksheet` — Add a Worksheet to a Workbook

> Add a worksheet to a workbook

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_name` | Worksheet Name | `SHORT_TEXT` | False | The name of the new worksheet |

**propertySettings for `add_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_name": { "type": "MANUAL" }
}
```

#### 11. `get_table_rows` — Get Table Rows

> List rows of a table in a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table` | Table | `DROPDOWN` | True | — |
| 4 | `skip` | Skip | `NUMBER` | False | Number of rows to skip from the start (for pagination). |
| 5 | `limit` | Limit | `NUMBER` | False | Limit the number of rows retrieved. |

**propertySettings for `get_table_rows`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "skip": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 12. `get_table_columns` — Get Table Columns

> List columns of a table in a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table` | Table | `DROPDOWN` | True | — |
| 4 | `limit` | Limit | `NUMBER` | False | Limit the number of columns retrieved |

**propertySettings for `get_table_columns`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 13. `create_table` — Create Table

> Create a table in a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `selectRange` | Select Range | `DROPDOWN` | True | How to select the range for the table |
| 4 | `range` | Range | `SHORT_TEXT` | False | The range of cells in A1 notation (e.g., A2:B2) that will be converted to a table |
| 5 | `hasHeaders` | Has Headers | `CHECKBOX` | True | Whether the range has column labels |

**propertySettings for `create_table`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "selectRange": { "type": "MANUAL" },
  "range": { "type": "MANUAL" },
  "hasHeaders": { "type": "MANUAL" }
}
```

#### 14. `delete_table` — Delete Table

> Delete a table from a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |

**propertySettings for `delete_table`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" }
}
```

#### 15. `lookup_table_column` — Lookup Table Column

> Lookup a value in a table column in a worksheet

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `lookup_column` | Lookup Column | `SHORT_TEXT` | True | The column name to lookup the value in |
| 5 | `lookup_value` | Lookup Value | `SHORT_TEXT` | True | The value to lookup |
| 6 | `return_all_matches` | Return All Matches | `CHECKBOX` | False | If checked, all matching rows will be returned |

**propertySettings for `lookup_table_column`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "lookup_column": { "type": "MANUAL" },
  "lookup_value": { "type": "MANUAL" },
  "return_all_matches": { "type": "MANUAL" }
}
```

#### 16. `append_table_rows` — Append Rows to a Table

> Append rows to a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `values` | Values | `DYNAMIC` | True | The values to insert |

**propertySettings for `append_table_rows`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 17. `convert_to_range` — Convert to Range

> Converts a table to a range

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |

**propertySettings for `convert_to_range`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" }
}
```

#### 18. `createWorkbook` — Create Workbook

> Create a new workbook at the specified location

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `name` | Name | `SHORT_TEXT` | True | The name of the new workbook |
| 2 | `parentFolder` | Parent Folder | `DROPDOWN` | True | The parent folder to use |

**propertySettings for `createWorkbook`:**
```json
"propertySettings": {
  "name": { "type": "MANUAL" },
  "parentFolder": { "type": "MANUAL" }
}
```

#### 19. `clear_column` — Clear Column by Index

> Clear contents/formatting of a column by its index.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `column_index` | Column Index | `NUMBER` | True | The 1-based index of the column to be cleared (e.g., 1 for column A, 2 for column B). |
| 4 | `applyTo` | Clear Type | `STATIC_DROPDOWN` | True | Specify what to clear from the column. |

**propertySettings for `clear_column`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "column_index": { "type": "MANUAL" },
  "applyTo": { "type": "MANUAL" }
}
```

#### 20. `clear_range` — Clear Cells by Range

> Clear a block of cells (range) content or formatting.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `range` | Range | `SHORT_TEXT` | True | The range of cells to clear, in A1 notation (e.g., "A1:C5"). |
| 4 | `applyTo` | Clear Type | `STATIC_DROPDOWN` | True | Specify what to clear from the range. |

**propertySettings for `clear_range`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "range": { "type": "MANUAL" },
  "applyTo": { "type": "MANUAL" }
}
```

#### 21. `clear_row` — Clear Row by ID

> Clear contents/formatting of an entire row by its ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `row_id` | Row Number | `NUMBER` | True | The number of the row to be cleared (e.g., 5 for the 5th row). |
| 4 | `applyTo` | Clear Type | `STATIC_DROPDOWN` | True | Specify what to clear from the row. |

**propertySettings for `clear_row`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "row_id": { "type": "MANUAL" },
  "applyTo": { "type": "MANUAL" }
}
```

#### 22. `create_worksheet` — Create Worksheet

> Add a new worksheet (tab) to an existing workbook with optional default headers.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `name` | Worksheet Name | `SHORT_TEXT` | False | The name for the new worksheet. If not provided, a default name like 'Sheet1' will be assigned. |
| 3 | `headers` | Headers | `ARRAY` | False | Optional: A list of headers to add to the first row. A table will be created from these headers. |

**propertySettings for `create_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "name": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} }
}
```

#### 23. `find_row` — Find Row

> Locate a row by specifying a lookup column and value (e.g. find a row where “ID” = 123).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `lookup_column` | Lookup Column | `DROPDOWN` | True | The column to search in. |
| 5 | `lookup_value` | Lookup Value | `SHORT_TEXT` | True | The value to find in the lookup column. |

**propertySettings for `find_row`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "lookup_column": { "type": "MANUAL" },
  "lookup_value": { "type": "MANUAL" }
}
```

#### 24. `get_range` — Get Cells in Range

> Retrieve the values in a given cell range (e.g., “A1:C10”).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `range` | Range | `SHORT_TEXT` | True | The range of cells to retrieve, in A1 notation (e.g., "A1:C10"). |

**propertySettings for `get_range`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "range": { "type": "MANUAL" }
}
```

#### 25. `getRowById` — Get Row by ID

>   Retrieve the entire content of a row by its row ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `row_id` | Row ID (Index) | `NUMBER` | True | The zero-based index of the row to retrieve (e.g., 0 for the first row, 1 for the second). |

**propertySettings for `getRowById`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "row_id": { "type": "MANUAL" }
}
```

#### 26. `get_row_item_at` — Get Row Item At

> Retrieves a specific cell value from a row in a table based on the column name or position.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `row_index` | Row Index | `NUMBER` | True | The zero-based index of the row (0 = first data row, 1 = second, etc.). |
| 5 | `column_identifier` | Column By | `STATIC_DROPDOWN` | True | Identify the column by name or by index (0-based). |
| 6 | `column_name` | Column Name | `DROPDOWN` | False | The column name (header) to get the value from. |
| 7 | `column_index` | Column Index | `NUMBER` | False | The zero-based index of the column (0 = first column). |

**propertySettings for `get_row_item_at`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "table_id": { "type": "MANUAL" },
  "row_index": { "type": "MANUAL" },
  "column_identifier": { "type": "MANUAL" },
  "column_name": { "type": "MANUAL" },
  "column_index": { "type": "MANUAL" }
}
```

#### 27. `get_worksheet` — Get Worksheet by ID

> Retrieve metadata of a worksheet by its ID.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |

**propertySettings for `get_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" }
}
```

#### 28. `rename_worksheet` — Rename Worksheet

> Change the name of an existing worksheet.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `new_name` | New Worksheet Name | `SHORT_TEXT` | True |  The new name for the worksheet. The name must adhere to the following rules: - Cannot be blank. - Cannot exceed 31 c... |

**propertySettings for `rename_worksheet`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "new_name": { "type": "MANUAL" }
}
```

#### 29. `count_if_column` — Count If in Column

> Counts the number of cells in a column (or range) that match a specified value or criteria.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `range` | Range | `SHORT_TEXT` | True | The cell range to count in, in A1 notation (e.g., "A2:A100" for a column, or "B2:D50"). |
| 4 | `match_value` | Match Value | `SHORT_TEXT` | True | The value to count (e.g., "Yes", "100"). Cells that equal this value will be counted. |
| 5 | `match_exact` | Exact Match | `CHECKBOX` | False | If checked, only cells that exactly equal the match value are counted. If unchecked, comparison is done after convert... |

**propertySettings for `count_if_column`:**
```json
"propertySettings": {
  "workbook_id": { "type": "MANUAL" },
  "worksheet_id": { "type": "MANUAL" },
  "range": { "type": "MANUAL" },
  "match_value": { "type": "MANUAL" },
  "match_exact": { "type": "MANUAL" }
}
```

#### 30. `search_files` — Search File in My Drive

> Retrieves files from your drive based on a search query (filename, metadata, content).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Search Query | `SHORT_TEXT` | True | The text to search for (matched against filename, metadata, and file content). |
| 2 | `limit` | Limit | `NUMBER` | False | Maximum number of results to return (1–200). |

**propertySettings for `search_files`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 31. `search_shared_files` — Search Shared Files

> Retrieves files that have been shared with you.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `limit` | Limit | `NUMBER` | False | Maximum number of items to return (1–200). |

**propertySettings for `search_shared_files`:**
```json
"propertySettings": {
  "limit": { "type": "MANUAL" }
}
```

#### 32. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (4)

#### 1. 🔔 `new_row` — New Row

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new row is added, and it can include existing rows as well.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `max_rows_to_poll` | Max Rows to Poll | `NUMBER` | False | The maximum number of rows to poll, the rest will be polled on the next run. |

#### 2. 🔔 `new_row_in_table` — New Row in Table

- **Trigger Type:** `POLLING`
- **Description:** Fires when a new row is added to a table within a worksheet.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `table_id` | Table | `DROPDOWN` | True | — |
| 4 | `has_headers` | My table has headers | `CHECKBOX` | True | Enable this if the first row of your table is a header row. |

#### 3. 🔔 `new_worksheet` — New Worksheet

- **Trigger Type:** `POLLING`
- **Description:** Fires when a new worksheet is created in a workbook.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |

#### 4. 🔔 `updated_row` — Updated Row

- **Trigger Type:** `POLLING`
- **Description:** Fires when a row (in a worksheet) is added or updated.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `workbook_id` | Workbook | `DROPDOWN` | True | — |
| 2 | `worksheet_id` | Worksheet | `DROPDOWN` | True | — |
| 3 | `has_headers` | First row has headers | `CHECKBOX` | True | Enable this if the first row of your worksheet should be treated as headers. |

---

## Microsoft OneDrive (v2.0.2)

- **Package:** `@puchoaistudio/tool-microsoft-onedrive`
- **Version:** `2.0.2`
- **Categories:** CONTENT_AND_FILES
- **Description:** Cloud storage by Microsoft

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** Files.ReadWrite, offline_access

### Actions (20)

#### 1. `create_root_folder` — Create Root Folder

> Create a new folder in the root of your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderName` | Folder Name | `SHORT_TEXT` | True | The name of the folder to create |

**propertySettings for `create_root_folder`:**
```json
"propertySettings": {
  "folderName": { "type": "MANUAL" }
}
```

#### 2. `create_child_folder` — Create Root Folder's Child Folder

> Create a new child folder inside an existing folder in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |
| 2 | `folderName` | Folder Name | `SHORT_TEXT` | True | The name of the child folder to create |

**propertySettings for `create_child_folder`:**
```json
"propertySettings": {
  "parentFolder": { "type": "MANUAL" },
  "folderName": { "type": "MANUAL" }
}
```

#### 3. `create_text_file` — Create Text File

> Create a new text file in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File Name | `SHORT_TEXT` | True | The name of the file to create (e.g. notes.txt) |
| 2 | `content` | Content | `LONG_TEXT` | True | The text content of the file |
| 3 | `parentId` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `create_text_file`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "parentId": { "type": "MANUAL" }
}
```

#### 4. `get_file_by_id` — Get File by ID

> Get file metadata by its ID from your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to retrieve |

**propertySettings for `get_file_by_id`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" }
}
```

#### 5. `find_file` — Find File

> Search for a file by name in your Microsoft OneDrive. Use this to find files when you know the file name or part of it.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileName` | File Name | `SHORT_TEXT` | True | The name (or part of the name) of the file to search for (e.g. "index.html", "report") |

**propertySettings for `find_file`:**
```json
"propertySettings": {
  "fileName": { "type": "MANUAL" }
}
```

#### 6. `find_folder` — Find Folder

> Search for a folder by name in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderName` | Folder Name | `SHORT_TEXT` | True | The name of the folder to search for |

**propertySettings for `find_folder`:**
```json
"propertySettings": {
  "folderName": { "type": "MANUAL" }
}
```

#### 7. `download_file` — Download file

> Download a file from your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to download |

**propertySettings for `download_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" }
}
```

#### 8. `list_files` — List Files

> List all files in a specific OneDrive folder. Use "Find File" instead if you need to search for a file by name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `list_files`:**
```json
"propertySettings": {
  "parentFolder": { "type": "MANUAL" }
}
```

#### 9. `list_folders` — List Folders

> List all folders in a specific OneDrive folder. Use "Find Folder" instead if you need to search for a folder by name.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `list_folders`:**
```json
"propertySettings": {
  "parentFolder": { "type": "MANUAL" }
}
```

#### 10. `create_sharing_link` — Create Sharing Link

> Create a sharing link for a file or folder in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `itemId` | Item ID | `SHORT_TEXT` | True | The ID of the file or folder to share |
| 2 | `type` | Link Type | `STATIC_DROPDOWN` | True | The type of sharing link to create |
| 3 | `scope` | Scope | `STATIC_DROPDOWN` | False | The scope of the sharing link |

**propertySettings for `create_sharing_link`:**
```json
"propertySettings": {
  "itemId": { "type": "MANUAL" },
  "type": { "type": "MANUAL" },
  "scope": { "type": "MANUAL" }
}
```

#### 11. `new_activity` — New Activity

> Get recent activities on files and folders in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `itemId` | Item ID | `SHORT_TEXT` | False | The ID of the file or folder to get activities for. Leave empty to get activities for the entire drive. |

**propertySettings for `new_activity`:**
```json
"propertySettings": {
  "itemId": { "type": "MANUAL" }
}
```

#### 12. `delete_file` — Delete File

> Delete a file from your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to delete |

**propertySettings for `delete_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" }
}
```

#### 13. `delete_folder` — Delete Folder

> Delete a folder from your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `delete_folder`:**
```json
"propertySettings": {
  "folderId": { "type": "MANUAL" }
}
```

#### 14. `export_file` — Export File

> Export an Office file (Word, Excel, PowerPoint) to a different format such as PDF. Only Office documents are supported — plain text, images, and other non-Office files cannot be exported.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the Office file to export (Word, Excel, or PowerPoint only) |
| 2 | `format` | Export Format | `STATIC_DROPDOWN` | True | The format to export the file to |

**propertySettings for `export_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "format": { "type": "MANUAL" }
}
```

#### 15. `move_file` — Move File

> Move a file to a different folder in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to move |
| 2 | `destinationFolder` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `move_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "destinationFolder": { "type": "MANUAL" }
}
```

#### 16. `move_folder` — Move Folder

> Move a folder to a different location in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder ID | `SHORT_TEXT` | True | The ID of the folder to move |
| 2 | `destinationFolder` | Parent Folder | `DROPDOWN` | False | — |

**propertySettings for `move_folder`:**
```json
"propertySettings": {
  "folderId": { "type": "MANUAL" },
  "destinationFolder": { "type": "MANUAL" }
}
```

#### 17. `rename_file` — Rename File

> Rename a file in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `fileId` | File ID | `SHORT_TEXT` | True | The ID of the file to rename |
| 2 | `newName` | New Name | `SHORT_TEXT` | True | The new name for the file (e.g. report.pdf) |

**propertySettings for `rename_file`:**
```json
"propertySettings": {
  "fileId": { "type": "MANUAL" },
  "newName": { "type": "MANUAL" }
}
```

#### 18. `rename_folder` — Rename Folder

> Rename a folder in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `folderId` | Folder ID | `SHORT_TEXT` | True | The ID of the folder to rename |
| 2 | `newName` | New Name | `SHORT_TEXT` | True | The new name for the folder |

**propertySettings for `rename_folder`:**
```json
"propertySettings": {
  "folderId": { "type": "MANUAL" },
  "newName": { "type": "MANUAL" }
}
```

#### 19. `remove_item_permission` — Remove Item Permission

> Remove a sharing permission from a file or folder in your Microsoft OneDrive

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `itemId` | Item ID | `SHORT_TEXT` | True | The ID of the file or folder |
| 2 | `permissionId` | Permission ID | `SHORT_TEXT` | True | The ID of the permission to remove |

**propertySettings for `remove_item_permission`:**
```json
"propertySettings": {
  "itemId": { "type": "MANUAL" },
  "permissionId": { "type": "MANUAL" }
}
```

#### 20. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (3)

#### 1. 🔔 `new_file` — New File

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new file is uploaded.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |

#### 2. 🔔 `new_folder` — New Folder

- **Trigger Type:** `POLLING`
- **Description:** Trigger when a new folder is created.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentFolder` | Parent Folder | `DROPDOWN` | False | — |

#### 3. 🔔 `new_activity_trigger` — New Activity

- **Trigger Type:** `POLLING`
- **Description:** Trigger when new activity occurs on files or folders in your OneDrive.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `itemId` | Item ID | `SHORT_TEXT` | False | The ID of a specific file or folder to monitor. Leave empty to monitor the entire drive. |

---

## Microsoft OneNote (v2.0.0)

- **Package:** `@puchoaistudio/tool-microsoft-onenote`
- **Version:** `2.0.0`
- **Categories:** PRODUCTIVITY
- **Description:** Microsoft OneNote is a note-taking app that allows you to create, edit, and share notes with others.

**Authentication:** `OAUTH2` (Required: True)

**Scopes:** Notes.ReadWrite, User.Read, offline_access

### Actions (6)

#### 1. `create_notebook` — Create Notebook

> Creates a notebook.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `displayName` | Notebook Name | `SHORT_TEXT` | True | The name of the notebook. Must be unique and cannot contain more than 128 characters or the following characters: ?*/... |

**propertySettings for `create_notebook`:**
```json
"propertySettings": {
  "displayName": { "type": "MANUAL" }
}
```

#### 2. `create_section` — Create Section

> Creates a new section in notebook.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook to create the section in. |
| 2 | `displayName` | Section Name | `SHORT_TEXT` | True | The name of the section. Must be unique within the notebook and cannot contain more than 50 characters or the followi... |

**propertySettings for `create_section`:**
```json
"propertySettings": {
  "notebook_id": { "type": "MANUAL" },
  "displayName": { "type": "MANUAL" }
}
```

#### 3. `create_note_in_section` — Create Note in Section

> Create a new note in a specific section with title and content.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook to create the note in. |
| 2 | `section_id` | Section | `DROPDOWN` | True | The section to create the note in. |
| 3 | `title` | Note Title | `SHORT_TEXT` | True | The title of the note. |
| 4 | `content` | Note Content | `LONG_TEXT` | False | The content of the note. Use basic HTML tags like <p>, <h1>, <h2>, <ul>, <li>, etc. |

**propertySettings for `create_note_in_section`:**
```json
"propertySettings": {
  "notebook_id": { "type": "MANUAL" },
  "section_id": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 4. `create_page` — Create Page

> Creates a page in section.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook to create the page in. |
| 2 | `section_id` | Section | `DROPDOWN` | True | The section to create the page in. |
| 3 | `title` | Page Title | `SHORT_TEXT` | True | The title of the page. |
| 4 | `content` | Page Content | `LONG_TEXT` | False | The HTML content of the page. Use basic HTML tags like <p>, <h1>, <h2>, <ul>, <li>, etc. |

**propertySettings for `create_page`:**
```json
"propertySettings": {
  "notebook_id": { "type": "MANUAL" },
  "section_id": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 5. `create_image_note` — Create Image Note

> Create a note containing an embedded image via a public image URL.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook to create the image note in. |
| 2 | `section_id` | Section | `DROPDOWN` | True | The section to create the image note in. |
| 3 | `title` | Page Title | `SHORT_TEXT` | True | The title of the image note page. |
| 4 | `image_url` | Image URL | `SHORT_TEXT` | True | The public URL of the image to embed (must be publicly accessible). |
| 5 | `image_width` | Image Width | `NUMBER` | False | The width of the image in pixels (optional). |
| 6 | `image_alt_text` | Image Alt Text | `SHORT_TEXT` | False | Alternative text for the image (for accessibility). |
| 7 | `description` | Description | `LONG_TEXT` | False | Optional description text to include with the image. |

**propertySettings for `create_image_note`:**
```json
"propertySettings": {
  "notebook_id": { "type": "MANUAL" },
  "section_id": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "image_url": { "type": "MANUAL" },
  "image_width": { "type": "MANUAL" },
  "image_alt_text": { "type": "MANUAL" },
  "description": { "type": "MANUAL" }
}
```

#### 6. `append_note` — Append Note

> Append content to the end of an existing note.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook containing the page to append to. |
| 2 | `section_id` | Section | `DROPDOWN` | True | The section containing the page to append to. |
| 3 | `page_id` | Page | `DROPDOWN` | True | The page to append content to. |
| 4 | `content_type` | Content Type | `STATIC_DROPDOWN` | True | The type of content to append. |
| 5 | `content` | Content | `LONG_TEXT` | True | The content to append to the page. |
| 6 | `heading_level` | Heading Level | `STATIC_DROPDOWN` | False | The heading level (only for heading content type). |

**propertySettings for `append_note`:**
```json
"propertySettings": {
  "notebook_id": { "type": "MANUAL" },
  "section_id": { "type": "MANUAL" },
  "page_id": { "type": "MANUAL" },
  "content_type": { "type": "MANUAL" },
  "content": { "type": "MANUAL" },
  "heading_level": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_note_in_section` — New Note in Section

- **Trigger Type:** `POLLING`
- **Description:** Fires when a new note is created in a specified section.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `notebook_id` | Notebook | `DROPDOWN` | True | The notebook to monitor for new notes. |
| 2 | `section_id` | Section | `DROPDOWN` | True | The section to monitor for new notes. |

---

## MongoDB (v2.0.0)

- **Package:** `@puchoaistudio/tool-mongodb`
- **Version:** `2.0.0`
- **Categories:** DEVELOPER_TOOLS
- **Description:** Interact with your MongoDB databases. Perform CRUD operations, execute commands, and manage collections with ease.

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (7)

#### 1. `find_documents` — Find Documents

> Find documents in a collection

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `query` | Query | `JSON` | False | MongoDB query to filter documents (e.g., {"status": "active"}) |
| 4 | `projection` | Projection | `JSON` | False | Fields to include or exclude (e.g., {"name": 1, "_id": 0}) |
| 5 | `sort` | Sort | `JSON` | False | Sort criteria (e.g., {"createdAt": -1}) |
| 6 | `limit` | Limit | `NUMBER` | False | Maximum number of documents to return |
| 7 | `skip` | Skip | `NUMBER` | False | Number of documents to skip |

**propertySettings for `find_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "projection": { "type": "MANUAL" },
  "sort": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" },
  "skip": { "type": "MANUAL" }
}
```

#### 2. `insert_documents` — Insert Documents

> Insert one or more documents into a collection

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `documents` | Documents | `JSON` | True | Document(s) to insert. Can be a single document object or an array of documents. |

**propertySettings for `insert_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "documents": { "type": "MANUAL" }
}
```

#### 3. `update_documents` — Update Documents

> Update multiple documents in a collection

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `filter` | Filter | `JSON` | True | MongoDB query to select documents to update (e.g., {"status": "pending"}) |
| 4 | `update` | Update | `JSON` | True | MongoDB update operations (e.g., {"$set": {"status": "completed"}}) |
| 5 | `upsert` | Upsert | `CHECKBOX` | False | Insert a document if no documents match the filter |

**propertySettings for `update_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "filter": { "type": "MANUAL" },
  "update": { "type": "MANUAL" },
  "upsert": { "type": "MANUAL" }
}
```

#### 4. `delete_documents` — Delete Documents

> Delete documents from a collection

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `filter` | Filter | `JSON` | True | MongoDB query to select documents to delete (e.g., {"status": "archived"}) |

**propertySettings for `delete_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "filter": { "type": "MANUAL" }
}
```

#### 5. `find_and_update_documents` — Find and Update Documents

> Find documents and update them, returning the updated documents

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `filter` | Filter | `JSON` | True | MongoDB query to select documents to update (e.g., {"status": "pending"}) |
| 4 | `update` | Update | `JSON` | True | MongoDB update operations (e.g., {"$set": {"status": "completed"}}) |
| 5 | `upsert` | Upsert | `CHECKBOX` | False | Insert a document if no documents match the filter |
| 6 | `returnUpdated` | Return Updated Documents | `CHECKBOX` | False | Return the documents after updates are applied |

**propertySettings for `find_and_update_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "filter": { "type": "MANUAL" },
  "update": { "type": "MANUAL" },
  "upsert": { "type": "MANUAL" },
  "returnUpdated": { "type": "MANUAL" }
}
```

#### 6. `find_and_replace_documents` — Find and Replace Documents

> Replace documents that match a filter with a new document

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `filter` | Filter | `JSON` | True | MongoDB query to select documents to replace (e.g., {"_id": "123"}) |
| 4 | `replacement` | Replacement Document | `JSON` | True | New document that will replace the matched documents |
| 5 | `upsert` | Upsert | `CHECKBOX` | False | Insert the document if no documents match the filter |
| 6 | `returnDocument` | Return Document | `STATIC_DROPDOWN` | False | Which version of the document to return |

**propertySettings for `find_and_replace_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "filter": { "type": "MANUAL" },
  "replacement": { "type": "MANUAL" },
  "upsert": { "type": "MANUAL" },
  "returnDocument": { "type": "MANUAL" }
}
```

#### 7. `aggregate_documents` — Aggregate Documents

> Perform aggregation operations on documents in a collection

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database` | Database | `SHORT_TEXT` | False | The MongoDB database to connect to (from your authentication) |
| 2 | `collection` | Collection | `DROPDOWN` | True | — |
| 3 | `pipeline` | Aggregation Pipeline | `JSON` | True | Array of aggregation stages (e.g., [{"$match": {"status": "active"}}, {"$group": {"_id": "$category", "count": {"$sum... |

**propertySettings for `aggregate_documents`:**
```json
"propertySettings": {
  "database": { "type": "MANUAL" },
  "collection": { "type": "MANUAL" },
  "pipeline": { "type": "MANUAL" }
}
```

---

## MySQL (v2.0.0)

- **Package:** `@puchoaistudio/tool-mysql`
- **Version:** `2.0.0`
- **Categories:** DEVELOPER_TOOLS
- **Description:** The world's most popular open-source database

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (6)

#### 1. `find_rows` — Find Rows

> Reads rows from a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the MySQL server to use |
| 2 | `table` | Table | `DROPDOWN` | True | — |
| 3 | `condition` | Condition | `SHORT_TEXT` | True | SQL condition, can also include logic operators, etc. |
| 4 | `args` | Arguments | `ARRAY` | False | Arguments can be used using ? in the condition |
| 5 | `columns` | Columns | `ARRAY` | False | Specify the columns you want to select |

**propertySettings for `find_rows`:**
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "condition": { "type": "MANUAL" },
  "args": { "type": "MANUAL" },
  "columns": { "type": "MANUAL" }
}
```

#### 2. `insert_row` — Insert Row

> Inserts a new row into a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the MySQL server to use |
| 2 | `table` | Table | `DROPDOWN` | True | — |
| 3 | `values` | Values | `OBJECT` | True | — |

**propertySettings for `insert_row`:**
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 3. `update_row` — Update Row

> Updates one or more rows in a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the MySQL server to use |
| 2 | `table` | Table | `DROPDOWN` | True | — |
| 3 | `values` | Values | `OBJECT` | True | — |
| 4 | `search_column` | Search Column | `SHORT_TEXT` | True | — |
| 5 | `search_value` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `update_row`:**
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} },
  "search_column": { "type": "MANUAL" },
  "search_value": { "type": "MANUAL" }
}
```

#### 4. `delete_row` — Delete Row

> Deletes one or more rows from a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the MySQL server to use |
| 2 | `table` | Table | `DROPDOWN` | True | — |
| 3 | `search_column` | Search Column | `SHORT_TEXT` | True | — |
| 4 | `search_value` | Search Value | `SHORT_TEXT` | True | — |

**propertySettings for `delete_row`:**
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "table": { "type": "MANUAL" },
  "search_column": { "type": "MANUAL" },
  "search_value": { "type": "MANUAL" }
}
```

#### 5. `get_tables` — Get Tables

> Returns a list of tables in the database

- **Requires Auth:** True

**Parameters:** None

#### 6. `execute_query` — Execute Query

> Executes a query on the mysql database and returns the results

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `timezone` | Timezone | `SHORT_TEXT` | False | Timezone for the MySQL server to use |
| 2 | `query` | Query | `SHORT_TEXT` | True | The query string to execute, use ? for arguments to avoid SQL injection. |
| 3 | `args` | Arguments | `ARRAY` | False | Arguments to use in the query, if any. Should be in the same order as the ? in the query string.. |

**propertySettings for `execute_query`:**
```json
"propertySettings": {
  "timezone": { "type": "MANUAL" },
  "query": { "type": "MANUAL" },
  "args": { "type": "MANUAL" }
}
```

---

## Notion (v2.0.1)

- **Package:** `@puchoaistudio/tool-notion`
- **Version:** `2.0.1`
- **Categories:** PRODUCTIVITY
- **Description:** The all-in-one workspace

**Authentication:** `OAUTH2` (Required: True)

### Actions (15)

#### 1. `create_database_item` — Create Database Item

> Add a new item to a Notion database with custom field values and optional content. Ideal for creating tasks, records, or entries in structured databases.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |
| 2 | `databaseFields` | Fields | `DYNAMIC` | True | — |
| 3 | `content` | Content | `LONG_TEXT` | False | The content you want to append to your item. |

**propertySettings for `create_database_item`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" },
  "databaseFields": { "type": "MANUAL", "schema": {} },
  "content": { "type": "MANUAL" }
}
```

#### 2. `update_database_item` — Update Database Item

> Update specific fields in a Notion database item. Perfect for maintaining data, tracking changes, or syncing information across systems.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |
| 2 | `database_item_id` | Database Item | `DROPDOWN` | True | Select the item you want to update |
| 3 | `databaseFields` | Fields | `DYNAMIC` | True | — |

**propertySettings for `update_database_item`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" },
  "database_item_id": { "type": "MANUAL" },
  "databaseFields": { "type": "MANUAL", "schema": {} }
}
```

#### 3. `notion-find-database-item` — Find Database Item

> Searches for an item in database by field.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |
| 2 | `filterDatabaseFields` | Fields | `DYNAMIC` | True | — |

**propertySettings for `notion-find-database-item`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" },
  "filterDatabaseFields": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `createPage` — Create Page

> Create a new Notion page as a sub-page with custom title and content. Perfect for organizing documentation, notes, or creating structured page hierarchies.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `pageId` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |
| 2 | `title` | Title | `SHORT_TEXT` | False | The title of the page. |
| 3 | `content` | Content | `LONG_TEXT` | False | The content of the page. |

**propertySettings for `createPage`:**
```json
"propertySettings": {
  "pageId": { "type": "MANUAL" },
  "title": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 5. `append_to_page` — Append to Page

> Appends content to the end of a page.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `pageId` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |
| 2 | `content` | Content | `LONG_TEXT` | True | The content you want to append. You can use markdown formatting. |

**propertySettings for `append_to_page`:**
```json
"propertySettings": {
  "pageId": { "type": "MANUAL" },
  "content": { "type": "MANUAL" }
}
```

#### 6. `getPageOrBlockChildren` — Get block content

> Retrieve the actual content of a page (represented by blocks).

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `parentId` | Page or parent block ID | `SHORT_TEXT` | True | — |
| 2 | `dynamic` | Dynamic properties | `DYNAMIC` | True | — |

**propertySettings for `getPageOrBlockChildren`:**
```json
"propertySettings": {
  "parentId": { "type": "MANUAL" },
  "dynamic": { "type": "MANUAL", "schema": {} }
}
```

#### 7. `archive_database_item` — Archive Database Item

> Archive (soft-delete) a database item without permanently removing it. Archived items can be restored later if needed.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |
| 2 | `database_item_id` | Database Item | `DROPDOWN` | True | Select the item you want to update |

**propertySettings for `archive_database_item`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" },
  "database_item_id": { "type": "MANUAL" }
}
```

#### 8. `restore_database_item` — Restore Database Item

> Restore an archived database item back to active status. Perfect for recovering accidentally archived tasks, projects, or records.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |
| 2 | `archived_item_id` | Archived Item | `DROPDOWN` | True | Choose which archived item to restore from the selected database |

**propertySettings for `restore_database_item`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" },
  "archived_item_id": { "type": "MANUAL" }
}
```

#### 9. `add_comment` — Add Comment

> Add a comment to any Notion page to start discussions, provide feedback, or leave notes for team collaboration.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |
| 2 | `comment_text` | Comment Text | `LONG_TEXT` | True | Enter your comment text. Supports plain text and will be posted as a new comment thread on the selected page. |

**propertySettings for `add_comment`:**
```json
"propertySettings": {
  "page_id": { "type": "MANUAL" },
  "comment_text": { "type": "MANUAL" }
}
```

#### 10. `retrieve_database` — Retrieve Database Structure

> Get detailed information about a Notion database including all its properties, field types, and configuration. Perfect for building dynamic forms, validation rules, or understanding database schemas.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |

**propertySettings for `retrieve_database`:**
```json
"propertySettings": {
  "database_id": { "type": "MANUAL" }
}
```

#### 11. `get_page_comments` — Get Page Comments

> Retrieve all comments from a Notion page, organized by discussion threads. Perfect for tracking feedback, managing reviews, or monitoring page discussions.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |

**propertySettings for `get_page_comments`:**
```json
"propertySettings": {
  "page_id": { "type": "MANUAL" }
}
```

#### 12. `find_page` — Find Page

> Search for Notion pages by title with flexible matching options. Perfect for finding specific pages, building page references, or creating automated workflows based on page discovery.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `title` | Page Title | `SHORT_TEXT` | True | Enter the page title or part of the title you want to search for |
| 2 | `exact_match` | Exact Match | `CHECKBOX` | False | Enable this to find pages with exactly the same title. Disable for partial matching (finds pages containing your sear... |
| 3 | `limit` | Maximum Results | `NUMBER` | False | How many pages to return at most (between 1 and 100) |

**propertySettings for `find_page`:**
```json
"propertySettings": {
  "title": { "type": "MANUAL" },
  "exact_match": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" }
}
```

#### 13. `retrieve_block_children` — Retrieve Block Children

> Retrieve the child blocks of a specific block. Use this to read the nested content within any Notion block, such as items inside a toggle, bullet list, or column.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `block_id` | Block ID | `SHORT_TEXT` | True | The ID of the block whose children you want to retrieve. You can find this in the block URL or from the output of oth... |
| 2 | `recursive` | Recursive | `CHECKBOX` | True | When enabled, retrieves all nested children at every level (not just immediate children). This is useful for reading ... |

**propertySettings for `retrieve_block_children`:**
```json
"propertySettings": {
  "block_id": { "type": "MANUAL" },
  "recursive": { "type": "MANUAL" }
}
```

#### 14. `find_or_create_comment` — Find or Create Comment

> Search for an existing comment on a Notion page by its text content. If a matching comment is found, it is returned. If no match is found, a new comment is created with the given text.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |
| 2 | `search_text` | Search Text | `SHORT_TEXT` | True | The text to search for in existing comments. If a comment containing this text is found, it will be returned instead ... |
| 3 | `comment_text` | Comment Text | `LONG_TEXT` | False | The comment text to use when creating a new comment. If left empty, the search text will be used as the comment content. |
| 4 | `exact_match` | Exact Match | `CHECKBOX` | True | When enabled, only matches comments with exactly the same text. When disabled, matches comments that contain the sear... |
| 5 | `case_sensitive` | Case Sensitive | `CHECKBOX` | True | When enabled, the search will be case-sensitive. When disabled, "Hello" will match "hello". |

**propertySettings for `find_or_create_comment`:**
```json
"propertySettings": {
  "page_id": { "type": "MANUAL" },
  "search_text": { "type": "MANUAL" },
  "comment_text": { "type": "MANUAL" },
  "exact_match": { "type": "MANUAL" },
  "case_sensitive": { "type": "MANUAL" }
}
```

#### 15. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (14)

#### 1. 🔔 `new_database_item` — New Database Item

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an item is added to a database.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |

#### 2. 🔔 `updated_database_item` — Updated Database Item

- **Trigger Type:** `POLLING`
- **Description:** Triggers when an item is updated in a database.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |

#### 3. 🔔 `new_comment` — New Comment

- **Trigger Type:** `POLLING`
- **Description:** Triggers whenever someone adds a new comment to a specific Notion page. Perfect for notifications, review workflows, or automated responses to team feedback.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |

#### 4. 🔔 `updated_page` — Updated Page

- **Trigger Type:** `POLLING`
- **Description:** Triggers whenever any page in your Notion workspace is modified or updated. Ideal for syncing content changes, backup processes, or notifying teams about documentation updates.

**Parameters:** None — this trigger fires automatically.

#### 5. 🔔 `new_page_created` — New Page Created

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new page is created in your Notion workspace. Returns the full page metadata along with all block content (with block IDs) inside the page.

**Parameters:** None — this trigger fires automatically.

#### 6. 🔔 `page_locked` — Page Locked

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a page in your workspace is locked.

**Parameters:** None — this trigger fires automatically.

#### 7. 🔔 `page_unlocked` — Page Unlocked

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a page in your workspace is unlocked.

**Parameters:** None — this trigger fires automatically.

#### 8. 🔔 `page_deleted` — Page Deleted (Archived)

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a page is moved to the trash (archived).

**Parameters:** None — this trigger fires automatically.

#### 9. 🔔 `updated_comment` — Updated Comment

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a comment on a specific page is updated.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |

#### 10. 🔔 `deleted_comment` — Deleted Comment

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a comment on a specific page is deleted.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `page_id` | Page | `DROPDOWN` | True | Choose the Notion page you want to work with. This list shows your 100 most recently edited pages for easy selection. |

#### 11. 🔔 `database_deleted` — Database Deleted (Archived)

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a database is moved to the trash (archived).

**Parameters:** None — this trigger fires automatically.

#### 12. 🔔 `database_schema_updated` — Database Schema Updated

- **Trigger Type:** `POLLING`
- **Description:** Triggers when the schema (properties/columns) of a database is updated.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |

#### 13. 🔔 `new_database` — New Database Created

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a new database is created in your Notion workspace.

**Parameters:** None — this trigger fires automatically.

#### 14. 🔔 `database_moved` — Database Moved

- **Trigger Type:** `POLLING`
- **Description:** Triggers when a database is moved to a different parent (page or workspace).

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `database_id` | Database | `DROPDOWN` | True | Choose the Notion database you want to work with from your workspace |

---

## Postgres (v2.0.0)

- **Package:** `@puchoaistudio/tool-postgres`
- **Version:** `2.0.0`
- **Categories:** DEVELOPER_TOOLS
- **Description:** The world's most advanced open-source relational database

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (1)

#### 1. `run-query` — Run Query

> Run Query

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `query` | Query | `SHORT_TEXT` | True | Please use $1, $2, etc. for parameterized queries to avoid SQL injection. |
| 2 | `args` | Arguments | `ARRAY` | False | Arguments to be used in the query |
| 3 | `query_timeout` | Query Timeout | `NUMBER` | False | An integer indicating the maximum number of milliseconds to wait for a query to complete before timing out. |
| 4 | `connection_timeout_ms` | Connection Timeout (ms) | `NUMBER` | False | An integer indicating the maximum number of milliseconds to wait for a connection to be established before timing out. |
| 5 | `application_name` | Application Name | `SHORT_TEXT` | False | A string indicating the name of the client application connecting to the server. |

**propertySettings for `run-query`:**
```json
"propertySettings": {
  "query": { "type": "MANUAL" },
  "args": { "type": "MANUAL" },
  "query_timeout": { "type": "MANUAL" },
  "connection_timeout_ms": { "type": "MANUAL" },
  "application_name": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new-row` — New Row

- **Trigger Type:** `POLLING`
- **Description:** triggered when a new row is added

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `description` | Markdown | `MARKDOWN` | False | **NOTE:** The trigger fetches the latest rows using the provided order by column (newest first), and then will keep p... |
| 2 | `table` | Table name | `DROPDOWN` | True | — |
| 3 | `order_by` | Column to order by | `DROPDOWN` | True | Use something like a created timestamp or an auto-incrementing ID. |
| 4 | `order_direction` | Order Direction | `STATIC_DROPDOWN` | True | The direction to sort by such that the newest rows are fetched first. |

---

## Supabase (v2.0.0)

- **Package:** `@puchoaistudio/tool-supabase`
- **Version:** `2.0.0`
- **Categories:** DEVELOPER_TOOLS
- **Description:** The open-source Firebase alternative

**Authentication:** `CUSTOM_AUTH` (Required: True)

### Actions (7)

#### 1. `upload-file` — Upload File

> Upload a file to Supabase Storage

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `filePath` | File path | `SHORT_TEXT` | True | — |
| 2 | `bucket` | Bucket | `SHORT_TEXT` | True | — |
| 3 | `file` | Base64 or URL | `FILE` | True | — |

**propertySettings for `upload-file`:**
```json
"propertySettings": {
  "filePath": { "type": "MANUAL" },
  "bucket": { "type": "MANUAL" },
  "file": { "type": "MANUAL" }
}
```

#### 2. `create_row` — Create Row

> Create a new row in a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 2 | `row_data` | Row Data | `DYNAMIC` | True | Enter the data for each column |
| 3 | `return_row` | Return Created Row | `CHECKBOX` | False | Whether to return the created row |

**propertySettings for `create_row`:**
```json
"propertySettings": {
  "table_name": { "type": "MANUAL" },
  "row_data": { "type": "MANUAL", "schema": {} },
  "return_row": { "type": "MANUAL" }
}
```

#### 3. `update_row` — Update Row

> Update rows in a table based on filter criteria

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 2 | `filter_type` | Filter Type | `STATIC_DROPDOWN` | True | How to identify rows to update |
| 3 | `filter_column` | Filter Column | `DROPDOWN` | True | Select the column to filter on |
| 4 | `filter_value` | Filter Value | `SHORT_TEXT` | False | The value to match against (not used for "in list" filter) |
| 5 | `filter_values` | Filter Values | `ARRAY` | False | List of values for "in list" filter type |
| 6 | `update_data` | Update Data | `DYNAMIC` | True | Select which columns to update (auto-generated fields excluded) |
| 7 | `count_updated` | Count Updated Rows | `CHECKBOX` | False | Whether to count the number of updated rows |
| 8 | `return_updated` | Return Updated Rows | `CHECKBOX` | False | Whether to return the updated rows data |

**propertySettings for `update_row`:**
```json
"propertySettings": {
  "table_name": { "type": "MANUAL" },
  "filter_type": { "type": "MANUAL" },
  "filter_column": { "type": "MANUAL" },
  "filter_value": { "type": "MANUAL" },
  "filter_values": { "type": "MANUAL" },
  "update_data": { "type": "MANUAL", "schema": {} },
  "count_updated": { "type": "MANUAL" },
  "return_updated": { "type": "MANUAL" }
}
```

#### 4. `upsert_row` — Upsert Row

> Insert or update a row in a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 2 | `on_conflict` | Conflict Column | `DROPDOWN` | True | Select the unique column to determine duplicates (required for upsert to work) |
| 3 | `row_data` | Row Data | `DYNAMIC` | True | Enter data for the row (conflict detection handled separately) |
| 4 | `count_upserted` | Count Upserted Rows | `CHECKBOX` | False | Whether to count the number of upserted rows |
| 5 | `return_upserted` | Return Upserted Rows | `CHECKBOX` | False | Whether to return the upserted rows data |

**propertySettings for `upsert_row`:**
```json
"propertySettings": {
  "table_name": { "type": "MANUAL" },
  "on_conflict": { "type": "MANUAL" },
  "row_data": { "type": "MANUAL", "schema": {} },
  "count_upserted": { "type": "MANUAL" },
  "return_upserted": { "type": "MANUAL" }
}
```

#### 5. `delete_rows` — Delete Rows

> Remove rows matching filter criteria from a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 2 | `filter_type` | Filter Type | `STATIC_DROPDOWN` | True | How to filter rows for deletion |
| 3 | `filter_column` | Filter Column | `DROPDOWN` | True | Select the column to filter on |
| 4 | `filter_value` | Filter Value | `SHORT_TEXT` | False | The value to match against (not used for null checks) |
| 5 | `filter_values` | Filter Values | `ARRAY` | False | List of values for "in" filter type |
| 6 | `count_deleted` | Count Deleted Rows | `CHECKBOX` | False | Whether to count the number of deleted rows |
| 7 | `return_deleted` | Return Deleted Rows | `CHECKBOX` | False | Whether to return the deleted rows data |

**propertySettings for `delete_rows`:**
```json
"propertySettings": {
  "table_name": { "type": "MANUAL" },
  "filter_type": { "type": "MANUAL" },
  "filter_column": { "type": "MANUAL" },
  "filter_value": { "type": "MANUAL" },
  "filter_values": { "type": "MANUAL" },
  "count_deleted": { "type": "MANUAL" },
  "return_deleted": { "type": "MANUAL" }
}
```

#### 6. `search_rows` — Search Rows

> Search for rows in a table with filters and pagination

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 2 | `columns` | Columns | `SHORT_TEXT` | False | Columns to return (comma-separated). Leave empty to return all columns. |
| 3 | `filters` | Filters | `ARRAY` | False | List of filters to apply |
| 4 | `page` | Page | `NUMBER` | False | Page number for pagination (starts from 1) |
| 5 | `pageSize` | Page Size | `NUMBER` | False | Number of records per page (max 1000) |
| 6 | `countOption` | Count Algorithm | `STATIC_DROPDOWN` | False | Algorithm to use for counting rows |

**propertySettings for `search_rows`:**
```json
"propertySettings": {
  "table_name": { "type": "MANUAL" },
  "columns": { "type": "MANUAL" },
  "filters": { "type": "MANUAL" },
  "page": { "type": "MANUAL" },
  "pageSize": { "type": "MANUAL" },
  "countOption": { "type": "MANUAL" }
}
```

#### 7. `custom_api_call` — Custom API Call

> Make a custom API call to a specific endpoint

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `url` |  | `DYNAMIC` | True | — |
| 2 | `method` | Method | `STATIC_DROPDOWN` | True | — |
| 3 | `headers` | Headers | `OBJECT` | True | Authorization headers are injected automatically from your connection. |
| 4 | `queryParams` | Query Parameters | `OBJECT` | True | — |
| 5 | `body` | Body | `JSON` | False | — |
| 6 | `response_is_binary` | Response is Binary ? | `CHECKBOX` | False | Enable for files like PDFs, images, etc.. |
| 7 | `failsafe` | No Error on Failure | `CHECKBOX` | False | — |
| 8 | `timeout` | Timeout (in seconds) | `NUMBER` | False | — |

**propertySettings for `custom_api_call`:**
```json
"propertySettings": {
  "url": { "type": "MANUAL", "schema": {} },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "failsafe": { "type": "MANUAL" },
  "timeout": { "type": "MANUAL" }
}
```

### Triggers (1)

#### 1. 🔔 `new_row` — New Row

- **Trigger Type:** `WEBHOOK`
- **Description:** Fires when a new row is created in a table

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `instructions` | Markdown | `MARKDOWN` | False | ## Setup Instructions  1. **Go to your Supabase Dashboard** → Database → Webhooks 2. **Click "Create a new hook"** 3.... |
| 2 | `table_name` | Table Name | `DROPDOWN` | True | Select a table from your database |
| 3 | `schema` | Schema | `SHORT_TEXT` | False | Database schema (default: public) |

---

## Tables (v2.0.0)

- **Package:** `@puchoaistudio/tool-tables`
- **Version:** `2.0.0`
- **Categories:** CORE
- **Description:** Store and manage your data in structured tables. Create, update, delete, and search for records, and trigger workflows on table activity like new, updated, or deleted entries.

**Authentication:** None required

### Actions (5)

#### 1. `tables-create-records` — Create Record(s)

> Insert one or more new records to a table.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |
| 2 | `values` | Records | `DYNAMIC` | True | The records to create. |

**propertySettings for `tables-create-records`:**
```json
"propertySettings": {
  "table_id": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 2. `tables-delete-record` — Delete Record(s)

> Delete record(s) from a table

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |
| 2 | `records_ids` | Records IDs | `ARRAY` | True | The IDs of the records to delete |

**propertySettings for `tables-delete-record`:**
```json
"propertySettings": {
  "table_id": { "type": "MANUAL" },
  "records_ids": { "type": "MANUAL" }
}
```

#### 3. `tables-update-record` — Update Record

> Update values in an existing record

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |
| 2 | `record_id` | Record ID | `SHORT_TEXT` | True | The ID of the record to do the action on. |
| 3 | `values` | Values | `DYNAMIC` | True | The values to update. Leave empty to keep current value. |

**propertySettings for `tables-update-record`:**
```json
"propertySettings": {
  "table_id": { "type": "MANUAL" },
  "record_id": { "type": "MANUAL" },
  "values": { "type": "MANUAL", "schema": {} }
}
```

#### 4. `tables-get-record` — Get Record

> Get single record by its id.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |
| 2 | `record_id` | Record ID | `SHORT_TEXT` | True | The ID of the record to do the action on. |

**propertySettings for `tables-get-record`:**
```json
"propertySettings": {
  "table_id": { "type": "MANUAL" },
  "record_id": { "type": "MANUAL" }
}
```

#### 5. `tables-find-records` — Find Records

> Find records in a table with filters.

- **Requires Auth:** True

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |
| 2 | `limit` | Limit | `NUMBER` | False | Maximum number of records to return (default no limit). |
| 3 | `filters` | Filters | `DYNAMIC` | False | Filter conditions to apply |

**propertySettings for `tables-find-records`:**
```json
"propertySettings": {
  "table_id": { "type": "MANUAL" },
  "limit": { "type": "MANUAL" },
  "filters": { "type": "MANUAL", "schema": {} }
}
```

### Triggers (3)

#### 1. 🔔 `newRecord` — New Record Created

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a new record is added to the selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |

#### 2. 🔔 `updatedRecord` — Record Updated

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a record is updated in the selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |

#### 3. 🔔 `deletedRecord` — Record Deleted

- **Trigger Type:** `WEBHOOK`
- **Description:** Triggers when a record is deleted from the selected table.

| # | Parameter | Display Name | Type | Required | Description |
|---|-----------|-------------|------|----------|-------------|
| 1 | `table_id` | Table Name | `DROPDOWN` | True | — |

---
