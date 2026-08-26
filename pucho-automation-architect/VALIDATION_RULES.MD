# Pucho Validation Rules & Common Errors

This document lists every validation pitfall discovered during workflow generation and how to avoid them.

## 1. FST_ERR_VALIDATION (400 Bad Request)

### Error: `body/request/trigger must have required property 'valid'`
- **Cause**: The `trigger` node is missing `"valid": true`.
- **Fix**: Every trigger AND every action node MUST include `"valid": true`.
```json
// ❌ WRONG
{ "name": "trigger", "type": "PIECE_TRIGGER", "settings": {...} }

// ✅ CORRECT
{ "name": "trigger", "type": "PIECE_TRIGGER", "valid": true, "settings": {...} }
```

### Error: `body/type must be equal to constant`
- **Cause**: A node is missing a required top-level field (`valid`, `skip`, `displayName`).
- **Fix**: Every action node must include ALL of these fields:
```json
{
  "name": "step_1",
  "type": "PIECE",
  "displayName": "Step Name",
  "valid": true,
  "skip": false,
  "settings": { ... },
  "nextAction": null
}
```

### Error: `propertySettings/proxy_settings must have required property 'type'`
- **Cause**: The HTTP Request tool is missing `proxy_settings` in its `propertySettings`.
- **Fix**: Always include ALL auxiliary HTTP fields in `propertySettings`:
```json
"propertySettings": {
  "url": { "type": "MANUAL" },
  "method": { "type": "MANUAL" },
  "headers": { "type": "MANUAL", "schema": {} },
  "queryParams": { "type": "MANUAL", "schema": {} },
  "body": { "type": "MANUAL", "schema": {} },
  "authType": { "type": "MANUAL" },
  "authFields": { "type": "MANUAL", "schema": {} },
  "timeout": { "type": "MANUAL" },
  "stopFlow": { "type": "MANUAL" },
  "failureMode": { "type": "MANUAL" },
  "use_proxy": { "type": "MANUAL" },
  "proxy_settings": { "type": "MANUAL", "schema": {} },
  "response_is_binary": { "type": "MANUAL" },
  "body_type": { "type": "MANUAL" }
}
```

## 2. 409 Conflict (Duplicate)
- **Cause**: A workflow with an identical `name` already exists.
- **Fix**: Append a unique identifier (UUID or timestamp) to workflow names.

## 3. Schema Version Mismatch
- **Cause**: Missing or wrong `schemaVersion`.
- **Fix**: Always include `"schemaVersion": "7"` in the template.

## 4. Constants Must Be Uppercase
These fields use strict constant matching:
| Field | Valid Values |
|-------|------------|
| `authType` | `none`, `BASIC`, `BEARER`, `API_KEY`, `HEADER` |
| `method` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `branchType` | `CONDITION`, `FALLBACK` |
| `executionType` | `EXECUTE_FIRST_MATCH`, `EXECUTE_ALL_MATCH` |
| `body_type` | `none`, `json`, `raw`, `form_data`, `binary` |

## 5. Object vs Scalar Fields in propertySettings
- **Scalar fields** (strings, numbers, booleans): `{ "type": "MANUAL" }`
- **Object fields** (dictionaries, nested structures): `{ "type": "MANUAL", "schema": {} }`

### Known Object Fields
`body`, `headers`, `queryParams`, `authFields`, `proxy_settings`, `values`, `schema`, `references`

## 6. Extra Input Fields
- **NEVER** add fields to `settings.input` that are not part of the tool's registry.
- Example: Adding `"query"` to a Gmail `send_email` action will cause validation failure.

## 7. Checklist Before Export
- [ ] Every node has `"valid": true`
- [ ] Every action node has `"skip": false`
- [ ] Every node has a `"displayName"`
- [ ] `propertySettings` mirrors every key in `input`
- [ ] Object-type fields include `"schema": {}`
- [ ] HTTP nodes include ALL auxiliary fields
- [ ] Router conditions are double-nested: `[[{...}]]`
- [ ] Fallback branch child is `null`
- [ ] `schemaVersion` is `"7"`
- [ ] Workflow name is unique
