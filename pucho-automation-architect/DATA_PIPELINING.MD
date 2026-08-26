# Pucho Data Pipelining Reference

## 1. How Data Flows Between Steps

In Pucho, data is passed between steps using template expressions:
- **Trigger output**: `{{trigger['field_name']}}`
- **Step output**: `{{step_NAME['field_name']}}`
- **Connection reference**: `{{connections['CONNECTION_ID']}}`

## 2. Common Data Access Patterns

### Webhook Trigger Data
```
{{trigger['body']}}                    → Full request body
{{trigger['body']['email']}}           → Nested field
{{trigger['headers']['authorization']}} → Request header
{{trigger['queryParams']['id']}}       → URL query parameter
```

### Telegram Trigger Data
```
{{trigger['message']['text']}}          → Message text
{{trigger['message']['chat']['id']}}    → Chat ID
{{trigger['message']['from']['first_name']}} → Sender name
```

### Schedule Trigger Data
```
{{trigger}}   → Empty object (schedule triggers have no payload)
```

### LLM Step Output
```
{{step_1['output']}}   → The LLM's text response
```

### Google Sheets (`get_all_rows`) Output
```
{{step_1}}                      → Array of row objects
{{step_1[0]['values']['A']}}    → First row, column A
```

### HTTP Request Output
```
{{step_1['body']}}              → Response body (parsed JSON)
{{step_1['body']['data']}}      → Nested response field
{{step_1['status']}}            → HTTP status code
{{step_1['headers']}}           → Response headers
```

### Code Node Output
```
{{step_1['result_field']}}   → Whatever key the code returns
```

## 3. Loop Item References
Inside a `LOOP_ON_ITEMS` (e.g., loop node is `step_10`):
```
{{step_10['item']}}                → Current item (full object)
{{step_10['item']['values']['A']}} → Nested field from current item
{{step_10['item']['row']}}         → Row number (for Sheets loops)
{{step_10['index']}}               → Current iteration index (0-based)
```

## 4. Store (Persistent State)
The Store tool persists key-value pairs across runs:
```
// Put: Saves {{trigger['body']['name']}} under key "last_user"
// Get: Returns the value stored under "last_user"
{{step_N['value']}}   → Retrieved value from store
```

## 5. Connection References
Connections (OAuth, API keys) are referenced by their Pucho Studio ID:
```json
"input": {
  "auth": "{{connections['kDoJIP28AF8uFXdxq6JPI']}}"
}
```
> NOTE: Connection IDs are specific to your Pucho Studio instance. When generating templates, leave the connection ID as a placeholder and update it after import.

## 6. String Interpolation Rules
- Expressions use double curly braces: `{{ }}`
- Nested access uses bracket notation: `['key']`
- You CAN concatenate: `"Hello {{trigger['body']['name']}}, your ID is {{step_1['id']}}"`
- You CANNOT use dot notation: `{{trigger.body}}` will NOT work.
